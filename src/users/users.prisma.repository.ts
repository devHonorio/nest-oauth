import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './User';
import { UserCreateInput } from '../generated/prisma/models';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersPrismaRepository extends UsersRepository {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async create(data: UserCreateInput): Promise<User> {
    const response = await this.prisma.user.create({ data });
    const user = new User(response);
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    const response = await this.prisma.user.findUnique({ where: { email } });

    if (!response) {
      return null;
    }
    return new User(response);
  }
}
