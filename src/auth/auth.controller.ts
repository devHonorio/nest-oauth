import { Controller, Post, UseGuards, Req, Get } from '@nestjs/common';
import { type Request } from 'express';
import { GoogleAuthGuard } from './strategy/google.guard';

@Controller()
export class AuthController {
  @UseGuards(GoogleAuthGuard)
  @Get('auth/login')
  async login() {}
}
