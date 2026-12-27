import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as argon2 from 'argon2';
import { randomBytes } from 'node:crypto';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { hashToken } from './auth.guard';
import { LoginDto } from './login.dto';
import { RegisterDto } from './register.dto';

const SESSION_HOURS = 8;

@Injectable()
export class AuthService {
  // Used for unknown emails, so both failures take similar time
  private readonly dummyHash = argon2.hash('dummy-password');

  constructor(private readonly prisma: PrismaService) {}

  async register(dto: RegisterDto) {
    const password_hash = await argon2.hash(dto.password);

    try {
      return await this.prisma.$transaction(
        async (tx) => {
          const tenant = await tx.tenant.create({
            data: { name: dto.companyName },
          });
          const tenant_id = tenant.id;

          await tx.branch.create({
            data: { tenant_id, code: 'HQ', name: 'Head office' },
          });
          const user = await tx.app_user.create({
            data: { tenant_id, email: dto.email.toLowerCase(), password_hash },
          });
          const role = await tx.role.create({
            data: { tenant_id, name: 'Admin' },
          });

          const permissions = await tx.permission.findMany();
          await tx.role_permission.createMany({
            data: permissions.map((p) => ({
              role_id: role.id,
              permission_code: p.code,
            })),
          });
          await tx.user_role.create({
            data: { tenant_id, user_id: user.id, role_id: role.id, approval_limit: 100000 },
          });

          return {
            tenantId: tenant_id.toString(),
            userId: user.id.toString(),
          };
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

  async login(dto: LoginDto) {
    const user = await this.prisma.app_user.findFirst({
      where: { email: dto.email.toLowerCase() },
    });
    const valid = await argon2.verify(
      user?.password_hash ?? (await this.dummyHash),
      dto.password,
    );

    if (!user || !user.is_active || !valid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const token = randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + SESSION_HOURS * 60 * 60 * 1000);

    await this.prisma.user_session.create({
      data: {
        token_hash: hashToken(token),
        user_id: user.id,
        expires_at: expiresAt,
      },
    });

    return { token, expiresAt };
  }

  async logout(tokenHash: string) {
    await this.prisma.user_session.update({
      where: { token_hash: tokenHash },
      data: { revoked_at: new Date() },
    });
  }
}
