import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './User';

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UsersRepository) {}

  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findByEmail(email);
  }

  async create(user: User): Promise<User> {
    return await this.userRepository.create(user);
  }
}
