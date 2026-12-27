import {
  BadRequestException,
  ConflictException,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { PrismaService } from '../prisma/prisma.service';

@Controller('ledger/periods')
@UseGuards(AuthGuard, PermissionGuard)
export class PeriodsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @RequirePermission('period.close')
  async list(@Req() { auth }: AuthRequest) {
    const periods = await this.prisma.fiscal_period.findMany({
      where: { tenant_id: auth.tenantId },
      orderBy: { start_date: 'asc' },
    });
    return periods.map((p) => ({
      id: p.id.toString(),
      startDate: p.start_date.toISOString().slice(0, 10),
      endDate: p.end_date.toISOString().slice(0, 10),
      isClosed: p.is_closed,
    }));
  }

  @Post(':id/close')
  @RequirePermission('period.close')
  async close(@Param('id') id: string, @Req() { auth }: AuthRequest) {
    if (!/^\d{1,18}$/.test(id)) throw new BadRequestException('Invalid id');
    const tenant_id = auth.tenantId;

    const period = await this.prisma.fiscal_period.findFirst({
      where: { id: BigInt(id), tenant_id },
    });
    if (!period) throw new NotFoundException('Period not found');

    const drafts = await this.prisma.journal_entry.count({
      where: { tenant_id, period_id: period.id, status: 'draft' },
    });
    if (drafts > 0) {
      throw new ConflictException(`Post the ${drafts} draft journal(s) first`);
    }

    await this.prisma.$transaction(
      async (tx) => {
        const result = await tx.fiscal_period.updateMany({
          where: { id: period.id, tenant_id, is_closed: false },
          data: { is_closed: true },
        });
        if (result.count === 0) throw new ConflictException('Already closed');

        await tx.audit_log.create({
          data: {
            tenant_id,
            user_id: auth.userId,
            action: 'close',
            entity: 'fiscal_period',
            entity_id: period.id,
          },
        });
      },
      { timeout: 20000 },
    );
    return { id, isClosed: true };
  }
}