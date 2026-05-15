import { DbService } from "@/db/db.service";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as bcryptjs from "bcryptjs";
import * as ms from "ms";
import { JwtService } from "@nestjs/jwt";
import type { AdminLoginInput, GenerateSessionInput, JwtPayload } from "@/features/auth/types/auth.service.types";
import { Admin } from "@prisma/client";
import {
  AdminLoginFailedException,
  AdminNotFoundException,
  InvalidPasswordException,
  LogOutFailedException,
  TokenRefreshFailedException,
  TooManyFailedLoginAttemptsException,
  WrongOrExpiredRefreshTokenException
} from "@/features/auth/exceptions/auth.exception";
import { ResendService } from "@/features/resend/resend.service";
import { randomUUID } from "node:crypto";

const DEFAULT_ACCESS_TOKEN_EXPIRATION = "1d";
const DEFAULT_REFRESH_TOKEN_EXPIRATION = "30d";

@Injectable()
export class AuthService {
  constructor(
    private readonly dbService: DbService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly resendService: ResendService
  ) {}

  /**
   *
   * @throws {WrongOrExpiredRefreshTokenException, InternalException}
   */
  async refreshTokens(refreshToken: string) {
    try {
      const payload: JwtPayload = await this.jwtService.verifyAsync(refreshToken, {
        secret: this.configService.get<string>("JWT_REFRESH_TOKEN_SECRET") as string
      });

      const { sessionId } = payload;

      const session = await this.dbService.userSession.findFirst({
        where: { id: sessionId }
      });

      if (!session || !(await bcryptjs.compare(refreshToken, session.tokenHash))) {
        throw new WrongOrExpiredRefreshTokenException();
      }

      const saltRounds = parseInt(this.configService.get<string>("BCRYPT_SALT_ROUNDS") || "10");
      const temporaryTokenHash = await bcryptjs.hash("temporary_invalid_token", saltRounds);

      await this.dbService.userSession.update({
        where: { id: session.id },
        data: {
          tokenHash: temporaryTokenHash
        }
      });

      const tokens = await this.generateAccessAndRefreshTokens(payload.id, payload.email, session.id);
      const newExpiresAt = this.calculateSessionExpiration(this.getRefreshTokenExpiration());
      const newTokenHash = await bcryptjs.hash(tokens.refreshToken, saltRounds);

      await this.dbService.userSession.update({
        where: { id: session.id },
        data: {
          expiresAt: newExpiresAt,
          tokenHash: newTokenHash
        }
      });

      return tokens;
    } catch (ex: unknown) {
      if (ex && typeof ex === "object" && "name" in ex) {
        const exName = ex instanceof Error ? ex.name : "UnknownError";
        if (exName === "TokenExpiredError" || exName === "JsonWebTokenError" || exName === "NotBeforeError") {
          throw new WrongOrExpiredRefreshTokenException();
        }
      }

      if (ex instanceof WrongOrExpiredRefreshTokenException) {
        throw ex;
      }

      throw new TokenRefreshFailedException();
    }
  }

  async generateSession({ id, userId, refreshToken, deviceId, tx }: GenerateSessionInput) {
    const refreshTokenExpiration = this.getRefreshTokenExpiration();
    const sessionExpiresAt = this.calculateSessionExpiration(refreshTokenExpiration);
    const saltRounds = parseInt(this.configService.get<string>("BCRYPT_SALT_ROUNDS") || "10");

    const tokenHash = await bcryptjs.hash(refreshToken, saltRounds);

    const db = tx ?? this.dbService;
    await db.userSession.upsert({
      where: { userId_deviceId: { userId, deviceId } },
      create: {
        id,
        userId,
        deviceId,
        tokenHash,
        expiresAt: sessionExpiresAt
      },
      update: {
        id,
        tokenHash,
        expiresAt: sessionExpiresAt
      }
    });
  }

  async generateAccessAndRefreshTokens(id: string, email: string, sessionId: string) {
    const accessToken = await this.jwtService.signAsync(
      { id, email, sessionId },
      {
        secret: this.configService.get<string>("JWT_ACCESS_TOKEN_SECRET"),
        expiresIn: this.getAccessTokenExpiration()
      }
    );

    const refreshToken = await this.jwtService.signAsync(
      { id, email, sessionId },
      {
        secret: this.configService.get<string>("JWT_REFRESH_TOKEN_SECRET"),
        expiresIn: this.getRefreshTokenExpiration()
      }
    );

    return { accessToken, refreshToken };
  }

  /**
   * @throws {AdminNotFoundException, InvalidPasswordException}
   */
  async adminLogin({ email, password, deviceId }: AdminLoginInput) {
    try {
      const LOCKOUT_THRESHOLD = parseInt(this.configService.get<string>("LOCKOUT_THRESHOLD")!);
      const LOCKOUT_DURATION = this.configService.get<string>("LOCKOUT_DURATION")!;

      const admin = await this.dbService.admin.findFirst({
        where: { asUser: { email } }
      });

      if (!admin) {
        throw new AdminNotFoundException();
      }

      this.assert_checkAdminLockoutStatus(admin);

      const isValidPassword = await bcryptjs.compare(password, admin.passwordHash);
      if (!isValidPassword) {
        await this.processFailedLogin(admin, LOCKOUT_THRESHOLD, LOCKOUT_DURATION);
        throw new InvalidPasswordException();
      }

      if (admin.failedLoginAttempts > 0 || admin.isLocked) {
        await this.dbService.admin.update({
          where: { id: admin.id },
          data: { failedLoginAttempts: 0, isLocked: false, lockoutUntil: null }
        });
      }

      const sessionId = randomUUID();
      const tokens = await this.generateAccessAndRefreshTokens(admin.id, email, sessionId);

      await this.generateSession({
        id: sessionId,
        userId: admin.id,
        refreshToken: tokens.refreshToken,
        deviceId
      });

      return tokens;
    } catch (ex: unknown) {
      if (
        ex instanceof AdminNotFoundException ||
        ex instanceof InvalidPasswordException ||
        ex instanceof TooManyFailedLoginAttemptsException
      ) {
        throw ex;
      }

      throw new AdminLoginFailedException();
    }
  }

  /**
   * @throws {LogOutFailedException}
   */

  async logOut(sessionId: string) {
    try {
      await this.dbService.userSession.deleteMany({
        where: { id: sessionId }
      });
    } catch {
      throw new LogOutFailedException();
    }
  }

  private calculateSessionExpiration(expiration: string): Date {
    const expirationInMilliseconds = ms(expiration as ms.StringValue);
    return new Date(Date.now() + expirationInMilliseconds);
  }

  private getAccessTokenExpiration() {
    return this.configService.get<string>("JWT_ACCESS_TOKEN_EXPIRATION") ?? DEFAULT_ACCESS_TOKEN_EXPIRATION;
  }

  private getRefreshTokenExpiration() {
    return this.configService.get<string>("JWT_REFRESH_TOKEN_EXPIRATION") ?? DEFAULT_REFRESH_TOKEN_EXPIRATION;
  }

  private async processFailedLogin(admin: Admin, threshold: number, duration: string) {
    const newFailedLoginAttempts = admin.failedLoginAttempts + 1;
    const lockoutDurationMs: number = ms(duration as ms.StringValue);

    if (newFailedLoginAttempts < threshold) {
      await this.dbService.admin.update({
        where: { id: admin.id },
        data: { failedLoginAttempts: newFailedLoginAttempts }
      });
    } else {
      await this.dbService.admin.update({
        where: { id: admin.id },
        data: {
          failedLoginAttempts: newFailedLoginAttempts,
          isLocked: true,
          lockoutUntil: new Date(Date.now() + lockoutDurationMs)
        }
      });
    }
  }

  /**
   * @throws {TooManyFailedAttemptsException}
   */
  private assert_checkAdminLockoutStatus(admin: Admin): void {
    if (admin.isLocked && admin.lockoutUntil && admin.lockoutUntil > new Date()) {
      throw new TooManyFailedLoginAttemptsException();
    }
  }
}
