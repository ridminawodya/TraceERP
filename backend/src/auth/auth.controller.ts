import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthGuard } from './auth.guard';
import type { AuthRequest } from './auth.guard';
import { AuthService } from './auth.service';
import { LoginDto } from './login.dto';
import { RateLimit } from './rate-limit.guard';
import { RegisterDto } from './register.dto';
import { RegistrationGuard } from './registration.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly prisma: PrismaService,
  ) {}

  @Post('register')
  @UseGuards(RateLimit(5, 60 * 60 * 1000), RegistrationGuard)
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto);
  }

  @Post('login')
  @HttpCode(200)
  @UseGuards(RateLimit(10, 60 * 1000))
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  async me(@Req() request: AuthRequest) {
    const { userId, tenantId, email } = request.auth;
    const grants = await this.prisma.role_permission.findMany({
      where: {
        role: {
          tenant_id: tenantId,
          user_role: { some: { user_id: userId, branch_id: null } },
        },
      },
    });
    return {
      userId: userId.toString(),
      tenantId: tenantId.toString(),
      email,
      permissions: [...new Set(grants.map((g) => g.permission_code))],
    };
  }

  @Post('logout')
  @HttpCode(204)
  @UseGuards(AuthGuard)
  logout(@Req() request: AuthRequest) {
    return this.auth.logout(request.auth.tokenHash);
  }
}