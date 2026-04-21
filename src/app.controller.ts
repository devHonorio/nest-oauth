import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { type Request } from 'express';
import { GoogleAuthGuard } from './auth/strategy/google/google.guard';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
  @UseGuards(GoogleAuthGuard)
  @Get()
  getHello(@Req() req: Request) {
    return req.user ? 'Authenticated' : 'Not authenticated';
  }
}
