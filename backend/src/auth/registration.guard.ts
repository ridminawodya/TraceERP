import {
  CanActivate,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

// Closed by default: must be switched on explicitly
@Injectable()
export class RegistrationGuard implements CanActivate {
  canActivate(): boolean {
    if (process.env.REGISTRATION_OPEN !== 'true') {
      throw new ForbiddenException('Registration is closed');
    }
    return true;
  }
}