import { Controller, Post, UseGuards, Req, Get, Res } from '@nestjs/common';
import { type Response, type Request } from 'express';
import { AuthService } from './auth.service';
import { User } from '../users/User';
import { JwtAuthGuard } from './strategy/jwt/jwt.guard';
import { GoogleAuthGuard } from './strategy/google/google.guard';
import { ConfigService } from '@nestjs/config';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  @UseGuards(GoogleAuthGuard)
  @Get('login')
  async login(@Req() req: Request, @Res() res: Response) {
    const { access_token } = await this.authService.login(req.user as User);

    res.cookie('access_token', access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });

    return res.redirect(
      this.configService.get<string>('auth.redirect.success')!,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@Req() req: Request) {
    return req.user;
  }
}
