import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { Injectable } from '@nestjs/common';
import { UsersService } from '../../../users/users.service';
import { User } from '../../../users/User';

interface GoogleProfile {
  name: {
    givenName: string;
    familyName: string;
  };
  emails: [{ value: string }];
  photos: [{ value: string }];
}

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    private readonly configService: ConfigService,
    private readonly userService: UsersService,
  ) {
    super({
      clientID: configService.get<string>('auth.google.clientID')!,
      clientSecret: configService.get<string>('auth.google.clientSecret')!,
      callbackURL: configService.get<string>('auth.google.callbackURL'),
      scope: ['email', 'profile'],
    });
  }

  async validate(
    _accessToken: string,
    _refreshToken: string,
    profile: GoogleProfile,
  ) {
    const { name, emails, photos } = profile;

    const userGoogle = {
      email: emails[0].value,
      name: `${name.givenName} ${name.familyName}`,
      picture: photos[0].value,
    };

    const user = await this.userService.findByEmail(userGoogle.email);

    if (!user) {
      const user = await this.userService.create(
        new User({
          email: userGoogle.email,
          name: userGoogle.name,
          profilePicture: userGoogle.picture,
          isAdmin: false,
          features: [],
          id: '',
        }),
      );

      return user;
    }

    return user;
  }
}
