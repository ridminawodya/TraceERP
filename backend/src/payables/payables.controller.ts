import {
  BadRequestException, Body, ConflictException, Controller, ForbiddenException,
  Get, NotFoundException, Param, Post, Req, UseGuards,
} from '@nestjs/common';
import { IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

const ID = /^\d{1,18}$/;
const MONEY = /^\d{1,13}(\.\d{1,2})?$/;

class SupplierDto {
  @IsString() @IsNotEmpty() @MaxLength(100) name!: string;
}
class InvoiceDto {
  @Matches(ID) supplierId!: string;
  @IsString() @IsNotEmpty() @MaxLength(50) invoiceNo!: string;
  @Matches(MONEY) amount!: string;
  @Matches(ID) expenseAccountId!: string;
  @Matches(ID) payableAccountId!: string;
}
class PayDto {
  @Matches(ID) cashAccountId!: string;
}
class LimitDto {
  @Matches(ID) userId!: string;
  @Matches(MONEY) limit!: string;
}

type Auth = AuthRequest['auth'];

@Controller('payables')
@UseGuards(AuthGuard, PermissionGuard)
export class PayablesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('options')
  @RequirePermission('invoice.view')
  async options(@Req() { auth }: AuthRequest) {
    const where = { tenant_id: auth.tenantId };
    const suppliers = await this.prisma.supplier.findMany({ where });
    const accounts = await this.prisma.account.findMany({ where, orderBy: { code: 'asc' } });
    return {
      suppliers: suppliers.map((s) => ({ id: s.id.toString(), name: s.name })),
      accounts: accounts.map((a) => ({ id: a.id.toString(), code: a.code, name: a.name, type: a.type })),
    };
  }

  @Post('suppliers')
  @RequirePermission('supplier.manage')
  async addSupplier(@Body() dto: SupplierDto, @Req() { auth }: AuthRequest) {
    return this.prisma.$transaction(async (tx) => {
      const s = await tx.supplier.create({ data: { tenant_id: auth.tenantId, name: dto.name } });
      await this.log(tx, auth, 'create', 'supplier', s.id);
      return { id: s.id.toString(), name: s.name };
    }, { timeout: 20000 });
  }

  @Get('invoices')
  @RequirePermission('invoice.view')
  async list(@Req() { auth }: AuthRequest) {
    const where = { tenant_id: auth.tenantId };
    const invoices = await this.prisma.supplier_invoice.findMany({ where, orderBy: { id: 'desc' } });
    const suppliers = await this.prisma.supplier.findMany({ where });
    const users = await this.prisma.app_user.findMany({ where });
    const email = (id: bigint | null) => users.find((u) => u.id === id)?.email ?? null;
    const approvals = await this.prisma.invoice_approval.findMany({ where, orderBy: { created_at: 'asc' } });
    return invoices.map((i) => ({
      id: i.id.toString(),
      supplier: suppliers.find((s) => s.id === i.supplier_id)?.name ?? '',
      invoiceNo: i.invoice_no,
      amount: i.amount.toFixed(2),
      status: i.status,
      createdBy: email(i.created_by), createdAt: i.created_at,
      approvedBy: email(i.approved_by), approvedAt: i.approved_at,
      paidBy: email(i.paid_by), paidAt: i.paid_at,
      required: i.required_approvals,
      approvals: approvals.filter((a) => a.invoice_id === i.id).map((a) => email(a.user_id)),
    }));
  }

  @Post('invoices')
  @RequirePermission('invoice.create')
  async create(@Body() dto: InvoiceDto, @Req() { auth }: AuthRequest) {
    const tenant_id = auth.tenantId;
    const amount = new Prisma.Decimal(dto.amount);
    if (amount.isZero()) throw new BadRequestException('Amount must be above zero');

    const supplier = await this.prisma.supplier.findFirst({
      where: { id: BigInt(dto.supplierId), tenant_id },
    });
    if (!supplier) throw new BadRequestException('Unknown supplier');
    await this.account(tenant_id, dto.expenseAccountId, 'expense');
    await this.account(tenant_id, dto.payableAccountId, 'liability');

    const rule = await this.prisma.approval_rule.findFirst({
      where: { tenant_id, above: { lt: amount } },
      orderBy: { above: 'desc' },
    });

    try {
      return await this.prisma.$transaction(async (tx) => {
        const invoice = await tx.supplier_invoice.create({
          data: {
            tenant_id, supplier_id: supplier.id, invoice_no: dto.invoiceNo.trim(), amount,
            expense_account_id: BigInt(dto.expenseAccountId),
            payable_account_id: BigInt(dto.payableAccountId),
            created_by: auth.userId,
            required_approvals: rule?.approvers ?? 1,
          },
        });
        await this.log(tx, auth, 'create', 'supplier_invoice', invoice.id);
        return { id: invoice.id.toString() };
      }, { timeout: 20000 });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('This supplier invoice number already exists');
      }
      throw error;
    }
  }

  @Post('invoices/:id/approve')
  @RequirePermission('invoice.approve')
  async approve(@Param('id') id: string, @Req() { auth }: AuthRequest) {
    const invoice = await this.invoice(auth.tenantId, id);
    if (invoice.created_by === auth.userId) {
      throw new ForbiddenException('You cannot approve your own invoice');
    }
    const limit = await this.limitOf(auth);
    if (!limit || invoice.amount.greaterThan(limit)) {
      throw new ForbiddenException('Amount is above your approval limit');
    }

    const status = await this.prisma.$transaction(async (tx) => {
      // This update locks the invoice, so approvals are counted one at a time
      const changed = await tx.supplier_invoice.updateMany({
        where: { id: invoice.id, status: 'submitted' },
        data: { status: 'submitted' },
      });
      if (changed.count === 0) throw new ConflictException('Invoice is not waiting for approval');
      const key = { invoice_id: invoice.id, user_id: auth.userId };
      if (await tx.invoice_approval.count({ where: key })) {
        throw new ConflictException('You have already approved this invoice');
      }
      await tx.invoice_approval.create({ data: { ...key, tenant_id: auth.tenantId } });
      await this.log(tx, auth, 'approve', 'supplier_invoice', invoice.id);

      const count = await tx.invoice_approval.count({ where: { invoice_id: invoice.id } });
      if (count < invoice.required_approvals) return 'submitted';
      await tx.supplier_invoice.update({
        where: { id: invoice.id },
        data: { status: 'approved', approved_by: auth.userId, approved_at: new Date() },
      });
      await this.postJournal(tx, auth, invoice.created_by, `Invoice ${invoice.invoice_no}`,
        invoice.expense_account_id, invoice.payable_account_id, invoice.amount);
      return 'approved';
    }, { timeout: 30000 });
    return { id, status };
  }

  @Post('invoices/:id/pay')
  @RequirePermission('invoice.pay')
  async pay(@Param('id') id: string, @Body() dto: PayDto, @Req() { auth }: AuthRequest) {
    const invoice = await this.invoice(auth.tenantId, id);
    if (invoice.created_by === auth.userId) {
      throw new ForbiddenException('You cannot pay an invoice you entered');
    }
    await this.account(auth.tenantId, dto.cashAccountId, 'asset');

    await this.prisma.$transaction(async (tx) => {
      const changed = await tx.supplier_invoice.updateMany({
        where: { id: invoice.id, status: 'approved' },
        data: { status: 'paid', paid_by: auth.userId, paid_at: new Date() },
      });
      if (changed.count === 0) throw new ConflictException('Invoice is not ready for payment');
      await this.postJournal(tx, auth, auth.userId, `Payment of invoice ${invoice.invoice_no}`,
        invoice.payable_account_id, BigInt(dto.cashAccountId), invoice.amount);
      await this.log(tx, auth, 'pay', 'supplier_invoice', invoice.id);
    }, { timeout: 30000 });
    return { id, status: 'paid' };
  }

  @Post('limits')
  @RequirePermission('user.manage')
  async setLimit(@Body() dto: LimitDto, @Req() { auth }: AuthRequest) {
    const userId = BigInt(dto.userId);
    if (userId === auth.userId) throw new ForbiddenException('You cannot set your own limit');
    const own = await this.limitOf(auth);
    if (!own || new Prisma.Decimal(dto.limit).greaterThan(own)) {
      throw new ForbiddenException('You cannot grant more than your own limit');
    }
    await this.prisma.$transaction(async (tx) => {
      const changed = await tx.user_role.updateMany({
        where: { tenant_id: auth.tenantId, user_id: userId, branch_id: null },
        data: { approval_limit: dto.limit },
      });
      if (changed.count === 0) throw new NotFoundException('Give the user a role first');
      await this.log(tx, auth, `set_limit_${dto.limit}`, 'app_user', userId);
    }, { timeout: 20000 });
    return dto;
  }

  private async limitOf(auth: Auth) {
    const result = await this.prisma.user_role.aggregate({
      where: { tenant_id: auth.tenantId, user_id: auth.userId, branch_id: null },
      _max: { approval_limit: true },
    });
    return result._max.approval_limit;
  }

  private async invoice(tenant_id: bigint, id: string) {
    if (!ID.test(id)) throw new BadRequestException('Invalid id');
    const invoice = await this.prisma.supplier_invoice.findFirst({
      where: { id: BigInt(id), tenant_id },
    });
    if (!invoice) throw new NotFoundException('Invoice not found');
    return invoice;
  }

  private async account(tenant_id: bigint, id: string, type: string) {
    const found = await this.prisma.account.findFirst({ where: { id: BigInt(id), tenant_id, type } });
    if (!found) throw new BadRequestException(`Choose a valid ${type} account`);
  }

  private async log(tx: Prisma.TransactionClient, auth: Auth, action: string, entity: string, entity_id: bigint) {
    await tx.audit_log.create({
      data: { tenant_id: auth.tenantId, user_id: auth.userId, action, entity, entity_id },
    });
  }

  private async postJournal(
    tx: Prisma.TransactionClient, auth: Auth, created_by: bigint, memo: string,
    debitId: bigint, creditId: bigint, amount: Prisma.Decimal,
  ) {
    const tenant_id = auth.tenantId;
    const day = new Intl.DateTimeFormat('en-CA', { timeZone: process.env.TIME_ZONE ?? 'Asia/Colombo' })
      .format(new Date());
    const date = new Date(day);
    const period = await tx.fiscal_period.findFirst({
      where: { tenant_id, is_closed: false, start_date: { lte: date }, end_date: { gte: date } },
    });
    if (!period) throw new BadRequestException('No open period for today');
    const branch = await tx.branch.findFirstOrThrow({ where: { tenant_id, code: 'HQ' } });

    const entry = await tx.journal_entry.create({
      data: { tenant_id, branch_id: branch.id, period_id: period.id, entry_date: date, memo, created_by },
    });
    await tx.journal_line.createMany({
      data: [
        { tenant_id, entry_id: entry.id, account_id: debitId, debit: amount },
        { tenant_id, entry_id: entry.id, account_id: creditId, credit: amount },
      ],
    });
    await tx.journal_entry.update({ where: { id: entry.id }, data: { status: 'posted' } });
    await this.log(tx, auth, 'post', 'journal_entry', entry.id);
  }
}
