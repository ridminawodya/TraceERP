import {
  CanActivate,
  ExecutionContext,
  HttpException,
  Injectable,
  mixin,
  Type,
} from '@nestjs/common';
import type { Request } from 'express';

// Allows `limit` requests per IP address within each time window
export function RateLimit(limit: number, windowMs: number): Type<CanActivate> {
  const hits = new Map<string, { count: number; resetAt: number }>();

  @Injectable()
  class RateLimitGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
      const request = context.switchToHttp().getRequest<Request>();
      const now = Date.now();

      // Remove expired entries so memory doesn't keep growing
      for (const [key, value] of hits) {
        if (value.resetAt <= now) hits.delete(key);
      }

      const key = request.ip ?? 'unknown';
      const entry = hits.get(key) ?? { count: 0, resetAt: now + windowMs };
      entry.count++;
      hits.set(key, entry);

      if (entry.count > limit) {
        throw new HttpException('Too many attempts. Try again later.', 429);
      }
      return true;
    }
  }

  return mixin(RateLimitGuard);
}