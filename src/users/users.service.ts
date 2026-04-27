import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './User';
import { UserCreateInput } from '../generated/prisma/models';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findByEmail(email: string): Promise<User | null> {
    return await this.usersRepository.findByEmail(email);
  }

  async create(user: UserCreateInput): Promise<User> {
    return await this.usersRepository.create(user);
  }
}
