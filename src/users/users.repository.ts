import { UserCreateInput } from '../generated/prisma/models';
import { User } from './User';

export abstract class UsersRepository {
  abstract findByEmail(email: string): Promise<User | null>;
  abstract create(user: UserCreateInput): Promise<User>;
}
