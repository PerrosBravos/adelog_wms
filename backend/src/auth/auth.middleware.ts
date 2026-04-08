import { Injectable, NestMiddleware } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) {}
  async use(req: Request, res: Response, next: NextFunction) {
    try {
      if (
        req.headers.authorization &&
        typeof req.headers.authorization === 'string' &&
        req.headers.authorization.split(' ').length > 1
      ) {
        const tokenResponse = await this.jwtService.verifyAsync(
          req.headers.authorization.split(' ')[1],
        );
        if (tokenResponse) {
          req['currentUser'] = tokenResponse;
        }
      }
      next();
    } catch (error) {
      next();
    }
  }
}
