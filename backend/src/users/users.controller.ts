import {
  Body,
  ConflictException,
  Controller,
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

@Controller('users')
@UseGuards(AuthGuard, PermissionGuard)
export class UsersController {
  constructor(private readonly prisma: PrismaService) {}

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
}