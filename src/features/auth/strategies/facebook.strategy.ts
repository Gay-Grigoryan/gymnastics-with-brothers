// src/features/auth/strategies/facebook/facebook.strategy.ts
import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, Profile } from "passport-facebook";
import { ConfigService } from "@nestjs/config";
import type { OAuthProfile } from "@/common/types/auth.types";
import { FacebookMissingEmailException } from "@/features/auth/exceptions/auth.exception";

@Injectable()
export class FacebookStrategy extends PassportStrategy(Strategy, "facebook") {
  constructor(private readonly config: ConfigService) {
    super({
      clientID: config.get<string>("FACEBOOK_APP_ID")!,
      clientSecret: config.get<string>("FACEBOOK_APP_SECRET")!,
      callbackURL: config.get<string>("FACEBOOK_CALLBACK_URL")!,
      profileFields: ["id", "emails", "name"],
      scope: ["email", "public_profile"],
      passReqToCallback: false
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: Profile) {
    if (!profile.emails || profile.emails.length === 0) {
      throw new FacebookMissingEmailException();
    }

    const user: OAuthProfile = {
      providerAccountId: profile.id,
      email: profile.emails[0].value,
      name: `${profile.name?.givenName} ${profile.name?.familyName}`
    };

    return user;
  }
}
