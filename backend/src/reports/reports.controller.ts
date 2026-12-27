import { BadRequestException, Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

const toDate = (value: string | undefined) => {
  const date = new Date(value ?? '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '') || Number.isNaN(date.getTime())) {
    throw new BadRequestException('Use a date in YYYY-MM-DD format');
  }
  return date;
};

@Controller('reports')
@UseGuards(AuthGuard, PermissionGuard)
export class ReportsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('profit-loss')
  @RequirePermission('journal.post')
  async profitLoss(
    @Query('from') from: string,
    @Query('to') to: string,
    @Req() { auth }: AuthRequest,
  ) {
    const rows = await this.balances(auth.tenantId, { gte: toDate(from), lte: toDate(to) });
    const income = this.section(rows, 'income', -1);
    const expenses = this.section(rows, 'expense', 1);
    return { income, expenses, profit: income.total.minus(expenses.total).toFixed(2) };
  }

  @Get('balance-sheet')
  @RequirePermission('journal.post')
  async balanceSheet(@Query('asOf') asOf: string, @Req() { auth }: AuthRequest) {
    const rows = await this.balances(auth.tenantId, { lte: toDate(asOf) });
    const assets = this.section(rows, 'asset', 1);
    const liabilities = this.section(rows, 'liability', -1);
    const equity = this.section(rows, 'equity', -1);
    // Profit not yet closed into equity
    const earnings = this.section(rows, 'income', -1).total
      .minus(this.section(rows, 'expense', 1).total);
    const claims = liabilities.total.plus(equity.total).plus(earnings);
    return {
      assets, liabilities, equity,
      earnings: earnings.toFixed(2),
      claims: claims.toFixed(2),
      balanced: assets.total.equals(claims),
    };
  }

  @Get('audit')
  @RequirePermission('audit.view')
  async audit(@Req() { auth }: AuthRequest) {
    const where = { tenant_id: auth.tenantId };
    const logs = await this.prisma.audit_log.findMany({ where, orderBy: { id: 'desc' }, take: 200 });
    const users = await this.prisma.app_user.findMany({ where });
    return logs.map((l) => ({
      id: l.id.toString(),
      time: l.created_at,
      user: users.find((u) => u.id === l.user_id)?.email ?? 'system',
      action: l.action,
      entity: l.entity,
      entityId: l.entity_id?.toString() ?? '',
      details: l.new_value ?? l.old_value,
    }));
  }

  // Debit minus credit of posted entries, per account
  private async balances(tenant_id: bigint, entry_date: { gte?: Date; lte: Date }) {
    const totals = await this.prisma.journal_line.groupBy({
      by: ['account_id'],
      where: { tenant_id, journal_entry: { is: { status: 'posted', entry_date } } },
      _sum: { debit: true, credit: true },
    });
    const accounts = await this.prisma.account.findMany({ where: { tenant_id }, orderBy: { code: 'asc' } });
    return accounts.map((a) => {
      const sum = totals.find((t) => t.account_id === a.id)?._sum;
      const net = new Prisma.Decimal(sum?.debit ?? 0).minus(sum?.credit ?? 0);
      return { name: a.name, type: a.type, net };
    });
  }

  private section(rows: { name: string; type: string; net: Prisma.Decimal }[], type: string, sign: 1 | -1) {
    const lines = rows.filter((r) => r.type === type)
      .map((r) => ({ name: r.name, amount: r.net.times(sign) }));
    const total = lines.reduce((sum, l) => sum.plus(l.amount), new Prisma.Decimal(0));
    return { lines, total };
  }
}
