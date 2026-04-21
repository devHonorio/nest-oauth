import { Module } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { UsersMockRepository } from './users.mock.repository';
import { UsersService } from './users.service';

@Module({
  providers: [
    UsersService,
    { provide: UsersRepository, useClass: UsersMockRepository },
  ],
  exports: [UsersService],
})
export class UserModule {}
