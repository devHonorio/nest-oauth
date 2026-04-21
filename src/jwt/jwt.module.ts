import { Module } from '@nestjs/common';
import { JwtModule as JwtM } from '@nestjs/jwt';
import { ConfigurationModule } from '../config/configuration.module';
import { ConfigService } from '@nestjs/config';
import { JwtService } from './jwt.service';
@Module({
  imports: [
    JwtM.registerAsync({
      imports: [ConfigurationModule],
      inject: [ConfigService],
      async useFactory(configService: ConfigService) {
        return {
          secret: configService.get<string>('jwt.secret'),
          signOptions: { expiresIn: '60s' },
        };
      },
    }),
  ],
  providers: [JwtService],
  exports: [JwtService],
})
export class JwtModule {}
