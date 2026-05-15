import { Module } from "@nestjs/common";
import { AuthController } from "@/routes/auth/controllers/auth.controller";
import { AuthModule as Feature_AuthModule } from "@/features/auth/auth.module";
import { OAuthController } from "@/routes/auth/controllers/oauth.controller";

@Module({
  imports: [Feature_AuthModule],
  controllers: [AuthController, OAuthController]
})
export class AuthModule {}
