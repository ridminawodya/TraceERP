import {
  Body,
  ConflictException,
  Controller,
  ForbiddenException,
  Get,
  NotFoundException,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { AssignRoleDto, CreateRoleDto } from './roles.dto';

const isDuplicate = (error: unknown) =>
  error instanceof Prisma.PrismaClientKnownRequestError &&
  error.code === 'P2002';

@Controller('roles')
@UseGuards(AuthGuard, PermissionGuard)
export class RolesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @RequirePermission('user.manage')
  async list(@Req() { auth }: AuthRequest) {
    const roles = await this.prisma.role.findMany({
      where: { tenant_id: auth.tenantId },
      include: { role_permission: true },
    });
    return roles.map((r) => ({
      id: r.id.toString(),
      name: r.name,
      permissions: r.role_permission.map((p) => p.permission_code),
    }));
  }

  @Post()
  @RequirePermission('user.manage')
  async create(@Body() dto: CreateRoleDto, @Req() { auth }: AuthRequest) {
    await this.ensureActorHas(auth, dto.permissions);

    try {
      return await this.prisma.$transaction(
        async (tx) => {
          const role = await tx.role.create({
            data: { tenant_id: auth.tenantId, name: dto.name },
          });
          await tx.role_permission.createMany({
            data: dto.permissions.map((code) => ({
              role_id: role.id,
              permission_code: code,
            })),
          });
          await tx.audit_log.create({
            data: {
              tenant_id: auth.tenantId,
              user_id: auth.userId,
              action: 'create',
              entity: 'role',
              entity_id: role.id,
              new_value: { name: dto.name, permissions: dto.permissions },
            },
          });
          return { id: role.id.toString(), name: role.name };
        },
        { timeout: 20000 },
      );
    } catch (error) {
      if (isDuplicate(error)) {
        throw new ConflictException('Role name already exists');
      }
      throw error;
    }
  }

  @Post('assign')
  @RequirePermission('user.manage')
  async assign(@Body() dto: AssignRoleDto, @Req() { auth }: AuthRequest) {
    const userId = BigInt(dto.userId);
    const roleId = BigInt(dto.roleId);
    if (userId === auth.userId) {
      throw new ForbiddenException('You cannot assign a role to yourself');
    }

    const user = await this.prisma.app_user.findFirst({
      where: { id: userId, tenant_id: auth.tenantId },
    });
    const role = await this.prisma.role.findFirst({
      where: { id: roleId, tenant_id: auth.tenantId },
      include: { role_permission: true },
    });
    if (!user || !role) throw new NotFoundException('User or role not found');

    await this.ensureActorHas(
      auth,
      role.role_permission.map((p) => p.permission_code),
    );

    try {
      await this.prisma.$transaction(
        async (tx) => {
          await tx.user_role.create({
            data: {
              tenant_id: auth.tenantId,
              user_id: userId,
              role_id: roleId,
            },
          });
          await tx.audit_log.create({
            data: {
              tenant_id: auth.tenantId,
              user_id: auth.userId,
              action: 'assign_role',
              entity: 'app_user',
              entity_id: userId,
              new_value: { roleId: dto.roleId },
            },
          });
        },
        { timeout: 20000 },
      );
    } catch (error) {
      if (isDuplicate(error)) {
        throw new ConflictException('User already has this role');
      }
      throw error;
    }
    return { userId: dto.userId, roleId: dto.roleId };
  }

  private async ensureActorHas(auth: AuthRequest['auth'], codes: string[]) {
    const owned = await this.prisma.role_permission.findMany({
      where: {
        permission_code: { in: codes },
        role: {
          tenant_id: auth.tenantId,
          user_role: { some: { user_id: auth.userId, branch_id: null } },
        },
      },
    });
    const ownedCodes = new Set(owned.map((p) => p.permission_code));
    if (codes.some((code) => !ownedCodes.has(code))) {
      throw new ForbiddenException('You cannot grant a permission you lack');
    }
  }
}