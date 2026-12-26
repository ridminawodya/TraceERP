import {
  Body,
  ConflictException,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/auth.guard';
import { PermissionGuard, RequirePermission } from '../auth/permission.guard';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAccountDto } from './create-account.dto';

@Controller('accounts')
@UseGuards(AuthGuard, PermissionGuard)
export class AccountsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @RequirePermission('account.manage')
  async list(@Req() { auth }: AuthRequest) {
    const accounts = await this.prisma.account.findMany({
      where: { tenant_id: auth.tenantId },
      orderBy: { code: 'asc' },
    });
    return accounts.map((a) => ({
      id: a.id.toString(),
      code: a.code,
      name: a.name,
      type: a.type,
    }));
  }

  @Post()
  @RequirePermission('account.manage')
  async create(@Body() dto: CreateAccountDto, @Req() { auth }: AuthRequest) {
    try {
      return await this.prisma.$transaction(
        async (tx) => {
          const account = await tx.account.create({
            data: {
              tenant_id: auth.tenantId,
              code: dto.code,
              name: dto.name,
              type: dto.type,
            },
          });
          await tx.audit_log.create({
            data: {
              tenant_id: auth.tenantId,
              user_id: auth.userId,
              action: 'create',
              entity: 'account',
              entity_id: account.id,
              new_value: { code: dto.code, name: dto.name, type: dto.type },
            },
          });
          return { id: account.id.toString(), code: account.code };
        },
        { timeout: 20000 },
      );
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Account code already exists');
      }
      throw error;
    }
  }
}