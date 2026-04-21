import { Controller, Post, UseGuards, Req, Get } from '@nestjs/common';
import { type Request } from 'express';
import { AuthService } from './auth.service';
import { User } from '../users/User';
import { JwtAuthGuard } from './strategy/jwt/jwt.guard';
import { GoogleAuthGuard } from './strategy/google/google.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(GoogleAuthGuard)
  @Get('login')
  async login(@Req() req: Request) {
    return await this.authService.login(req.user as User);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@Req() req: Request) {
    return req.user;
  }
}
