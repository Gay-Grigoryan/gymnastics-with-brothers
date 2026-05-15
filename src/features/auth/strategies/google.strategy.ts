import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy, VerifyCallback } from "passport-google-oauth20";
import { ConfigService } from "@nestjs/config";
import type { OAuthProfile } from "@/common/types/auth.types";

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, "google") {
  constructor(private readonly configService: ConfigService) {
    super({
      clientID: configService.get<string>("GOOGLE_CLIENT_ID")!,
      clientSecret: configService.get<string>("GOOGLE_CLIENT_SECRET")!,
      callbackURL: configService.get<string>("GOOGLE_REDIRECT_URI")!,
      passReqToCallback: false,
      scope: ["openid", "email", "profile"]
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any, done: VerifyCallback): Promise<any> {
    const user: OAuthProfile = {
      providerAccountId: profile.id,
      email: profile.emails[0].value,
      name: profile.name.givenName + (profile.name.familyName ? ` ${profile.name.familyName}` : "")
    };

    done(null, user);
  }
}
