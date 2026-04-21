import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './User';

@Injectable()
export class UsersMockRepository extends UsersRepository {
  private users: User[] = [];

  create(user: User): Promise<User> {
    const newUser = new User({
      email: user.email,
      name: user.name,
      isAdmin: user.isAdmin,
      features: user.features,
      id: crypto.randomUUID(),
      profilePicture: user.profilePicture,
    });
    this.users.push(newUser);
    return Promise.resolve(newUser);
  }

  findByEmail(email: string): Promise<User | null> {
    const user = this.users.find((user) => user.email === email);

    if (!user) {
      return Promise.resolve(null);
    }
    return Promise.resolve(user);
  }
}
