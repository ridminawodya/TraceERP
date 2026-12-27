import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { PrismaService } from '../prisma/prisma.service';

@Controller('ledger')
@UseGuards(AuthGuard, PermissionGuard)
export class DraftsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('accounts')
  @RequirePermission('journal.create')
  async accounts(@Req() { auth }: AuthRequest) {
    const accounts = await this.prisma.account.findMany({
      where: { tenant_id: auth.tenantId },
      orderBy: { code: 'asc' },
    });
    return accounts.map((a) => ({
      id: a.id.toString(),
      code: a.code,
      name: a.name,
    }));
  }

  @Get('journals/drafts')
  @RequirePermission('journal.post')
  async drafts(@Req() { auth }: AuthRequest) {
    const entries = await this.prisma.journal_entry.findMany({
      where: { tenant_id: auth.tenantId, status: 'draft' },
      include: { journal_line: true },
      orderBy: { id: 'asc' },
    });
    const users = await this.prisma.app_user.findMany({
      where: { tenant_id: auth.tenantId },
    });

    return entries.map((e) => ({
      id: e.id.toString(),
      date: e.entry_date.toISOString().slice(0, 10),
      memo: e.memo,
      amount: e.journal_line
        .reduce((sum, l) => sum + Number(l.debit), 0)
        .toFixed(2),
      createdBy: users.find((u) => u.id === e.created_by)?.email ?? '',
    }));
  }
}