import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  ForbiddenException,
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
import { CreateJournalDto, CreatePeriodDto } from './ledger.dto';

// Today's date (YYYY-MM-DD) in the business time zone
const today = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: process.env.TIME_ZONE ?? 'Asia/Colombo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

@Controller('ledger')
@UseGuards(AuthGuard, PermissionGuard)
export class LedgerController {
  constructor(private readonly prisma: PrismaService) {}

  @Post('periods')
  @RequirePermission('period.close')
  async createPeriod(@Body() dto: CreatePeriodDto, @Req() { auth }: AuthRequest) {
    const start = new Date(dto.startDate);
    const end = new Date(dto.endDate);
    if (end < start) throw new BadRequestException('End date is before start date');

    const overlap = await this.prisma.fiscal_period.findFirst({
      where: {
        tenant_id: auth.tenantId,
        start_date: { lte: end },
        end_date: { gte: start },
      },
    });
    if (overlap) throw new ConflictException('Period overlaps an existing one');

    return this.prisma.$transaction(
      async (tx) => {
        const period = await tx.fiscal_period.create({
          data: { tenant_id: auth.tenantId, start_date: start, end_date: end },
        });
        await tx.audit_log.create({
          data: {
            tenant_id: auth.tenantId,
            user_id: auth.userId,
            action: 'create',
            entity: 'fiscal_period',
            entity_id: period.id,
            new_value: { startDate: dto.startDate, endDate: dto.endDate },
          },
        });
        return { id: period.id.toString() };
      },
      { timeout: 20000 },
    );
  }

  @Post('journals')
  @RequirePermission('journal.create')
  async createJournal(@Body() dto: CreateJournalDto, @Req() { auth }: AuthRequest) {
    const tenant_id = auth.tenantId;
    const date = new Date(dto.date);

    const lines = dto.lines.map((line) => ({
      account_id: BigInt(line.accountId),
      debit: new Prisma.Decimal(line.debit ?? 0),
      credit: new Prisma.Decimal(line.credit ?? 0),
    }));
    if (lines.some((l) => l.debit.isZero() === l.credit.isZero())) {
      throw new BadRequestException('Each line needs either a debit or a credit');
    }
    const total = lines.reduce(
      (sum, l) => sum.plus(l.debit).minus(l.credit),
      new Prisma.Decimal(0),
    );
    if (!total.isZero()) throw new BadRequestException('Entry does not balance');

    const accountIds = [...new Set(lines.map((l) => l.account_id))];
    const found = await this.prisma.account.count({
      where: { tenant_id, id: { in: accountIds } },
    });
    if (found !== accountIds.length) throw new BadRequestException('Unknown account');

    const period = await this.prisma.fiscal_period.findFirst({
      where: {
        tenant_id,
        is_closed: false,
        start_date: { lte: date },
        end_date: { gte: date },
      },
    });
    if (!period) throw new BadRequestException('No open period for this date');

    const branch = await this.prisma.branch.findFirstOrThrow({
      where: { tenant_id, code: 'HQ' },
    });

    return this.prisma.$transaction(
      async (tx) => {
        const entry = await tx.journal_entry.create({
          data: {
            tenant_id,
            branch_id: branch.id,
            period_id: period.id,
            entry_date: date,
            memo: dto.memo,
            created_by: auth.userId,
          },
        });
        await tx.journal_line.createMany({
          data: lines.map((l) => ({ ...l, tenant_id, entry_id: entry.id })),
        });
        await tx.audit_log.create({
          data: {
            tenant_id,
            user_id: auth.userId,
            action: 'create',
            entity: 'journal_entry',
            entity_id: entry.id,
            new_value: { ...dto, lines: dto.lines.map((l) => ({ ...l })) },
          },
        });
        return { id: entry.id.toString(), status: entry.status };
      },
      { timeout: 20000 },
    );
  }

  @Post('journals/:id/post')
  @RequirePermission('journal.post')
  async postJournal(@Param('id') id: string, @Req() { auth }: AuthRequest) {
    if (!/^\d{1,18}$/.test(id)) throw new BadRequestException('Invalid id');

    const entry = await this.prisma.journal_entry.findFirst({
      where: { id: BigInt(id), tenant_id: auth.tenantId },
    });
    if (!entry) throw new NotFoundException('Journal not found');
    if (entry.created_by === auth.userId) {
      throw new ForbiddenException('You cannot post your own journal');
    }

    await this.prisma.$transaction(
      async (tx) => {
        const result = await tx.journal_entry.updateMany({
          where: { id: entry.id, tenant_id: auth.tenantId, status: 'draft' },
          data: { status: 'posted' },
        });
        if (result.count === 0) throw new ConflictException('Already posted');

        await tx.audit_log.create({
          data: {
            tenant_id: auth.tenantId,
            user_id: auth.userId,
            action: 'post',
            entity: 'journal_entry',
            entity_id: entry.id,
          },
        });
      },
      { timeout: 20000 },
    );
    return { id, status: 'posted' };
  }

  @Get('trial-balance')
  @RequirePermission('journal.post')
  async trialBalance(
    @Query('asOf') asOf: string | undefined,
    @Req() { auth }: AuthRequest,
  ) {
    const day = asOf ?? today();
    const date = new Date(day);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || Number.isNaN(date.getTime())) {
      throw new BadRequestException('Use a date in YYYY-MM-DD format');
    }

    const totals = await this.prisma.journal_line.groupBy({
      by: ['account_id'],
      where: {
        tenant_id: auth.tenantId,
        journal_entry: { is: { status: 'posted', entry_date: { lte: date } } },
      },
      _sum: { debit: true, credit: true },
    });
    const accounts = await this.prisma.account.findMany({
      where: { tenant_id: auth.tenantId },
      orderBy: { code: 'asc' },
    });

    return accounts.map((a) => {
      const sum = totals.find((t) => t.account_id === a.id)?._sum;
      return {
        id: a.id.toString(), code: a.code,
        name: a.name,
        debit: sum?.debit?.toFixed(2) ?? '0.00',
        credit: sum?.credit?.toFixed(2) ?? '0.00',
      };
    });
  }
}
