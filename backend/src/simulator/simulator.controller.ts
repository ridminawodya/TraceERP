import { BadRequestException, Controller, Get, NotFoundException, Param, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { PrismaService } from '../prisma/prisma.service';

@Controller('simulator')
@UseGuards(AuthGuard, PermissionGuard)
export class SimulatorController {
  constructor(private readonly prisma: PrismaService) {}

  @Get(':userId')
  @RequirePermission('user.manage')
  async inspect(@Param('userId') id: string, @Req() { auth }: AuthRequest) {
    if (!/^\d{1,18}$/.test(id)) throw new BadRequestException('Invalid id');
    const tenant_id = auth.tenantId;
    const user = await this.prisma.app_user.findFirst({ where: { id: BigInt(id), tenant_id } });
    if (!user) throw new NotFoundException('User not found');

    // Same rule as the permission guard: company-wide roles only
    const assigned = await this.prisma.user_role.findMany({
      where: { tenant_id, user_id: user.id, branch_id: null },
    });
    const roles = await this.prisma.role.findMany({
      where: { tenant_id, id: { in: assigned.map((a) => a.role_id) } },
      include: { role_permission: true },
    });
    const all = await this.prisma.permission.findMany({ orderBy: { code: 'asc' } });
    const limits = assigned.flatMap((a) => (a.approval_limit ? [a.approval_limit.toNumber()] : []));

    return {
      active: user.is_active,
      approvalLimit: limits.length ? Math.max(...limits) : null,
      permissions: all.map((p) => ({
        code: p.code,
        description: p.description,
        grantedBy: roles
          .filter((r) => r.role_permission.some((x) => x.permission_code === p.code))
          .map((r) => r.name),
      })),
    };
  }
}
