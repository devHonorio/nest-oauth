import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { StrategyModule } from './strategy/strategy.module';

@Module({ imports: [StrategyModule], controllers: [AuthController] })
export class AuthModule {}
