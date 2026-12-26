import {
  BadRequestException,
  ConflictException,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

const today = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: process.env.TIME_ZONE ?? 'Asia/Colombo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

const toId = (value: string) => {
  if (!/^\d{1,18}$/.test(value)) throw new BadRequestException('Invalid id');
  return BigInt(value);
};

@Controller('ledger')
@UseGuards(AuthGuard, PermissionGuard)
export class TraceController {
  constructor(private readonly prisma: PrismaService) {}

  @Post('journals/:id/reverse')
  @RequirePermission('journal.create')
  async reverse(@Param('id') id: string, @Req() { auth }: AuthRequest) {
    const tenant_id = auth.tenantId;
    const original = await this.prisma.journal_entry.findFirst({
      where: { id: toId(id), tenant_id, status: 'posted' },
    });
    if (!original) throw new NotFoundException('Posted journal not found');

    const date = new Date(today());
    const period = await this.prisma.fiscal_period.findFirst({
      where: {
        tenant_id,
        is_closed: false,
        start_date: { lte: date },
        end_date: { gte: date },
      },
    });
    if (!period) throw new BadRequestException('No open period for today');

    const lines = await this.prisma.journal_line.findMany({
      where: { entry_id: original.id, tenant_id },
    });

    try {
      return await this.prisma.$transaction(
        async (tx) => {
          const entry = await tx.journal_entry.create({
            data: {
              tenant_id,
              branch_id: original.branch_id,
              period_id: period.id,
              entry_date: date,
              memo: `Reversal of journal ${id}`,
              created_by: auth.userId,
              reverses_id: original.id,
            },
          });
          await tx.journal_line.createMany({
            data: lines.map((l) => ({
              tenant_id,
              entry_id: entry.id,
              account_id: l.account_id,
              debit: l.credit,
              credit: l.debit,
            })),
          });
          await tx.audit_log.create({
            data: {
              tenant_id,
              user_id: auth.userId,
              action: 'reverse',
              entity: 'journal_entry',
              entity_id: entry.id,
              new_value: { reverses: id },
            },
          });
          return { id: entry.id.toString(), status: entry.status };
        },
        { timeout: 20000 },
      );
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('This journal already has a reversal');
      }
      throw error;
    }
  }

  @Get('explain/:accountId')
  @RequirePermission('journal.post')
  async explain(
    @Param('accountId') accountId: string,
    @Query('asOf') asOf: string | undefined,
    @Req() { auth }: AuthRequest,
  ) {
    const tenant_id = auth.tenantId;
    const day = asOf ?? today();
    const date = new Date(day);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || Number.isNaN(date.getTime())) {
      throw new BadRequestException('Use a date in YYYY-MM-DD format');
    }

    const account = await this.prisma.account.findFirst({
      where: { id: toId(accountId), tenant_id },
    });
    if (!account) throw new NotFoundException('Account not found');

    const lines = await this.prisma.journal_line.findMany({
      where: {
        tenant_id,
        account_id: account.id,
        journal_entry: { is: { status: 'posted', entry_date: { lte: date } } },
      },
      include: { journal_entry: true },
      orderBy: { id: 'asc' },
    });

    const users = await this.prisma.app_user.findMany({ where: { tenant_id } });
    const posts = await this.prisma.audit_log.findMany({
      where: {
        tenant_id,
        action: 'post',
        entity: 'journal_entry',
        entity_id: { in: lines.map((l) => l.entry_id) },
      },
    });
    const email = (userId?: bigint | null) =>
      users.find((u) => u.id === userId)?.email ?? null;

    const balance = lines.reduce(
      (sum, l) => sum.plus(l.debit).minus(l.credit),
      new Prisma.Decimal(0),
    );

    return {
      account: `${account.code} ${account.name}`,
      asOf: day,
      debitMinusCredit: balance.toFixed(2),
      entries: lines.map((l) => ({
        journalId: l.entry_id.toString(),
        date: l.journal_entry.entry_date.toISOString().slice(0, 10),
        memo: l.journal_entry.memo,
        debit: l.debit.toFixed(2),
        credit: l.credit.toFixed(2),
        createdBy: email(l.journal_entry.created_by),
        postedBy: email(posts.find((p) => p.entity_id === l.entry_id)?.user_id),
        reverses: l.journal_entry.reverses_id?.toString() ?? null,
      })),
    };
  }
}