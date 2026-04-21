import { Module } from '@nestjs/common';
import { GoogleStrategy } from './google.strategy';
import { ConfigurationModule } from '../../config/configuration.module';
import { UserModule } from '../../users/user.module';

@Module({
  imports: [ConfigurationModule, UserModule],
  providers: [GoogleStrategy],
})
export class StrategyModule {}
