import { Module } from '@nestjs/common';
import { GoogleStrategy } from './google.strategy';
import { ConfigurationModule } from '../../config/configuration.module';

@Module({ imports: [ConfigurationModule], providers: [GoogleStrategy] })
export class StrategyModule {}
