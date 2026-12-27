import { BadRequestException, Body, ConflictException, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { IsIn, Matches } from 'class-validator';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

class RuleDto {
  @Matches(/^\d{1,13}(\.\d{1,2})?$/) above!: string;
  @IsIn([1, 2, 3]) approvers!: number;
}

@Controller('workflow')
@UseGuards(AuthGuard, PermissionGuard)
export class WorkflowController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @RequirePermission('workflow.manage')
  async list(@Req() { auth }: AuthRequest) {
    const rules = await this.prisma.approval_rule.findMany({
      where: { tenant_id: auth.tenantId },
      orderBy: { above: 'asc' },
    });
    return rules.map((r) => ({ id: r.id.toString(), above: r.above.toFixed(2), approvers: r.approvers }));
  }

  @Post()
  @RequirePermission('workflow.manage')
  async add(@Body() dto: RuleDto, @Req() { auth }: AuthRequest) {
    const tenant_id = auth.tenantId;
    try {
      await this.prisma.$transaction([
        this.prisma.approval_rule.create({ data: { tenant_id, above: dto.above, approvers: dto.approvers } }),
        this.prisma.audit_log.create({
          data: { tenant_id, user_id: auth.userId, action: 'create', entity: 'approval_rule', new_value: { ...dto } },
        }),
      ]);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('A rule for this amount already exists');
      }
      throw error;
    }
    return dto;
  }

  @Post(':id/remove')
  @RequirePermission('workflow.manage')
  async remove(@Param('id') id: string, @Req() { auth }: AuthRequest) {
    if (!/^\d{1,18}$/.test(id)) throw new BadRequestException('Invalid id');
    const tenant_id = auth.tenantId;
    await this.prisma.$transaction([
      this.prisma.approval_rule.deleteMany({ where: { id: BigInt(id), tenant_id } }),
      this.prisma.audit_log.create({
        data: { tenant_id, user_id: auth.userId, action: 'remove', entity: 'approval_rule', entity_id: BigInt(id) },
      }),
    ]);
    return { id };
  }
}
