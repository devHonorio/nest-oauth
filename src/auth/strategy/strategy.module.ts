import { Module } from '@nestjs/common';
import { ConfigurationModule } from '../../config/configuration.module';
import { UserModule } from '../../users/user.module';
import { JwtStrategy } from './jwt/jwt.strategy';
import { GoogleStrategy } from './google/google.strategy';

@Module({
  imports: [ConfigurationModule, UserModule],
  providers: [GoogleStrategy, JwtStrategy],
})
export class StrategyModule {}
