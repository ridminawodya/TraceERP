import { ConflictException, Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './register.dto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async register(dto: RegisterDto) {
    const password_hash = await argon2.hash(dto.password);

    try {
      return await this.prisma.$transaction(async (tx) => {
        const tenant = await tx.tenant.create({ data: { name: dto.companyName } });
        const tenant_id = tenant.id;

        await tx.branch.create({ data: { tenant_id, code: 'HQ', name: 'Head office' } });
        const user = await tx.app_user.create({
          data: { tenant_id, email: dto.email.toLowerCase(), password_hash },
        });
        const role = await tx.role.create({ data: { tenant_id, name: 'Admin' } });

        const permissions = await tx.permission.findMany();
        await tx.role_permission.createMany({
          data: permissions.map((p) => ({ role_id: role.id, permission_code: p.code })),
        });
        await tx.user_role.create({ data: { tenant_id, user_id: user.id, role_id: role.id } });

        return { tenantId: tenant_id.toString(), userId: user.id.toString() };
      }, { timeout: 20000 });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('Email is already registered');
      }
      throw error;
    }
  }
}