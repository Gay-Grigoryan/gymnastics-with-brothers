import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from "@/features/auth/services/auth.service";
import { DBModule } from "@/db/db.module";
import { JwtStrategy } from "@/features/auth/strategies/jwt.strategy";
import { GoogleStrategy } from "@/features/auth/strategies/google.strategy";
import { FacebookStrategy } from "@/features/auth/strategies/facebook.strategy";
import { ResendService } from "@/features/resend/resend.service";
import { OAuthService } from "@/features/auth/services/oauth.service";

@Module({
  imports: [
    DBModule,
    PassportModule.register({ defaultStrategy: "jwt" }),
    JwtModule.register({
      secret: process.env.JWT_ACCESS_TOKEN_SECRET,
      signOptions: { expiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRATION }
    })
  ],
  providers: [AuthService, OAuthService, JwtStrategy, GoogleStrategy, FacebookStrategy, ResendService],
  exports: [AuthService, OAuthService, PassportModule, JwtModule]
})
export class AuthModule {}
