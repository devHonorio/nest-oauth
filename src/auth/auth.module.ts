import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { StrategyModule } from './strategy/strategy.module';
import { JwtModule } from '../jwt/jwt.module';
import { AuthService } from './auth.service';

@Module({
  imports: [StrategyModule, JwtModule],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
