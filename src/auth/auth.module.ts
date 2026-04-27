import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { StrategyModule } from './strategy/strategy.module';
import { JwtModule } from '../jwt/jwt.module';
import { AuthService } from './auth.service';
import { ConfigurationModule } from '../config/configuration.module';

@Module({
  imports: [StrategyModule, JwtModule, ConfigurationModule],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
