import { Injectable } from '@nestjs/common';
import { JwtService } from '../jwt/jwt.service';
import { User } from '../users/User';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(user: User) {
    return await this.jwtService.login(user);
  }
}
