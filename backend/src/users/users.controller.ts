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
  Req,
  UseGuards,
} from '@nestjs/common';
import * as argon2 from 'argon2';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './create-user.dto';

const toId = (value: string) => {
  if (!/^\d{1,18}$/.test(value)) throw new BadRequestException('Invalid id');
  return BigInt(value);
};

@Controller('users')
@UseGuards(AuthGuard, PermissionGuard)
export class UsersController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @RequirePermission('user.manage')
  async list(@Req() { auth }: AuthRequest) {
    const where = { tenant_id: auth.tenantId };
    const users = await this.prisma.app_user.findMany({
      where,
      orderBy: { id: 'asc' },
    });
    const assigned = await this.prisma.user_role.findMany({
      where: { ...where, branch_id: null },
    });
    return users.map((u) => ({
      id: u.id.toString(),
      email: u.email,
      roleIds: assigned
        .filter((a) => a.user_id === u.id)
        .map((a) => a.role_id.toString()),
    }));
  }

  @Get('permissions')
  @RequirePermission('user.manage')
  async permissions() {
    return this.prisma.permission.findMany({ orderBy: { code: 'asc' } });
  }

  @Post()
  @RequirePermission('user.manage')
  async create(@Body() dto: CreateUserDto, @Req() { auth }: AuthRequest) {
    const password_hash = await argon2.hash(dto.password);
    const email = dto.email.toLowerCase();

    try {
      return await this.prisma.$transaction(
        async (tx) => {
          const user = await tx.app_user.create({
            data: { tenant_id: auth.tenantId, email, password_hash },
          });
          await tx.audit_log.create({
            data: {
              tenant_id: auth.tenantId,
              user_id: auth.userId,
              action: 'create',
              entity: 'app_user',
              entity_id: user.id,
              new_value: { email },
            },
          });
          return { id: user.id.toString(), email };
        },
        { timeout: 20000 },
      );
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email is already registered');
      }
      throw error;
    }
  }

  @Post(':userId/roles/:roleId/remove')
  @RequirePermission('user.manage')
  async removeRole(
    @Param('userId') userParam: string,
    @Param('roleId') roleParam: string,
    @Req() { auth }: AuthRequest,
  ) {
    const userId = toId(userParam);
    const roleId = toId(roleParam);
    const tenant_id = auth.tenantId;
    if (userId === auth.userId) {
      throw new ForbiddenException('You cannot change your own roles');
    }

    // You can only remove a role whose permissions you also hold
    const needed = await this.prisma.role_permission.findMany({
      where: { role_id: roleId, role: { tenant_id } },
    });
    const owned = await this.prisma.role_permission.findMany({
      where: {
        role: {
          tenant_id,
          user_role: { some: { user_id: auth.userId, branch_id: null } },
        },
      },
    });
    const ownedCodes = new Set(owned.map((p) => p.permission_code));
    if (needed.some((p) => !ownedCodes.has(p.permission_code))) {
      throw new ForbiddenException('You cannot remove a role above your own access');
    }

    await this.prisma.$transaction(
      async (tx) => {
        const result = await tx.user_role.deleteMany({
          where: { tenant_id, user_id: userId, role_id: roleId, branch_id: null },
        });
        if (result.count === 0) throw new NotFoundException('Assignment not found');

        await tx.audit_log.create({
          data: {
            tenant_id,
            user_id: auth.userId,
            action: 'remove_role',
            entity: 'app_user',
            entity_id: userId,
            old_value: { roleId: roleParam },
          },
        });
      },
      { timeout: 20000 },
    );
    return { userId: userParam, roleId: roleParam };
  }
}