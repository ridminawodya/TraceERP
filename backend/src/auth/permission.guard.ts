import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../prisma/prisma.service';
import type { AuthRequest } from './auth.guard';

export const RequirePermission = (code: string) =>
  SetMetadata('permission', code);

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const code = this.reflector.get<string | undefined>(
      'permission',
      context.getHandler(),
    );
    // Deny by default if a route forgot to declare a permission
    if (!code) throw new ForbiddenException();

    const { auth } = context.switchToHttp().getRequest<AuthRequest>();
    const grant = await this.prisma.role_permission.findFirst({
      where: {
        permission_code: code,
        role: {
          tenant_id: auth.tenantId,
          user_role: { some: { user_id: auth.userId, branch_id: null } },
        },
      },
    });
    if (!grant) throw new ForbiddenException(`Missing permission: ${code}`);
    return true;
  }
}