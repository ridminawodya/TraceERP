import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { createHash } from 'node:crypto';
import type { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';

export const hashToken = (token: string) =>
  createHash('sha256').update(token).digest('hex');

export interface AuthRequest extends Request {
  auth: { userId: bigint; tenantId: bigint; email: string; tokenHash: string };
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    if (type !== 'Bearer' || !token) throw new UnauthorizedException();

    const session = await this.prisma.user_session.findUnique({
      where: { token_hash: hashToken(token) },
      include: { app_user: true },
    });

    if (
      !session ||
      session.revoked_at ||
      session.expires_at < new Date() ||
      !session.app_user.is_active
    ) {
      throw new UnauthorizedException();
    }

    request.auth = {
      userId: session.app_user.id,
      tenantId: session.app_user.tenant_id,
      email: session.app_user.email,
      tokenHash: session.token_hash,
    };
    return true;
  }
}