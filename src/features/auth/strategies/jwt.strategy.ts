import { DbService } from "src/db/db.service";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, "jwt") {
  constructor(
    config: ConfigService,
    private db: DbService
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get<string>("JWT_ACCESS_TOKEN_SECRET")
    });
  }

  async validate({ id, sessionId }: { id: string; sessionId: string; iat: number; exp: number }) {
    const user = await this.db.user.findFirst({
      where: { id, sessions: { some: { id: sessionId } } },
      include: { asClient: true, asAdmin: true }
    });

    return user && { ...user, sessionId };
  }
}
