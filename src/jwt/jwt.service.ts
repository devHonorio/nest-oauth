import { Injectable } from '@nestjs/common';
import { JwtService as Jwt } from '@nestjs/jwt';
import { User } from '../users/User';

@Injectable()
export class JwtService {
  constructor(private jwt: Jwt) {}

  async login(user: User) {
    const { id, name, features } = user;

    const payload = { name, sub: id, features };

    return {
      access_token: this.jwt.sign(payload),
    };
  }
}
