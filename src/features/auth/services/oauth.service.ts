import { DbService } from "@/db/db.service";
import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { ClientStatus, Prisma, User } from "@prisma/client";
import type { ExchangeOAuthTokenInput, OAuthLoginInput } from "@/features/auth/types/oauth.service.types";
import { ClientInactiveException } from "@/features/client/exceptions/client.exception";
import { ResendService } from "@/features/resend/resend.service";
import { getAccountRestoredEmailHtml } from "@/common/email-templates/account-restored-email.template";
import { randomUUID } from "crypto";
import { AuthService } from "@/features/auth/services/auth.service";
import * as bcryptjs from "bcryptjs";
import * as ms from "ms";
import {
  OAuthTokenExchangeFailedException,
  WrongOrExpiredExchangeTokenException
} from "@/features/auth/exceptions/auth.exception";
import { CookieOptions } from "express";

const DEFAULT_EXCHANGE_TOKEN_EXPIRATION = "3m";

@Injectable()
export class OAuthService {
  private readonly logger = new Logger(OAuthService.name);
  constructor(
    private readonly dbService: DbService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly resendService: ResendService,
    private readonly authService: AuthService
  ) {}

  /**
   *
   * @throws {ClientInactiveException}
   */
  public async oauthLogin({ provider, profile }: OAuthLoginInput): Promise<User> {
    const client = await this.dbService.client.findFirst({
      where: { asUser: { email: profile.email } },
      include: { asUser: true }
    });

    if (client) {
      if (client.status === ClientStatus.inactive) throw new ClientInactiveException();

      if (client.data_deletion_scheduled_for) {
        await this.restoreClient(client.id, client.asUser.name, client.asUser.email);
      }

      await this.dbService.account.upsert({
        where: { provider_providerAccountId: { provider, providerAccountId: profile.providerAccountId } },
        update: {},
        create: { provider, providerAccountId: profile.providerAccountId, clientId: client.id }
      });

      return client.asUser;
    }

    const newlyCreatedClient = await this.dbService.client.create({
      data: {
        accounts: {
          create: { provider, providerAccountId: profile.providerAccountId }
        },
        asUser: {
          create: { email: profile.email, name: profile.name }
        }
      },
      include: { asUser: true }
    });

    return newlyCreatedClient.asUser;
  }

  public async generateExchangeToken(id: string, email: string) {
    const exchangeTokenExpiration = this.getExchangeTokenExpiration();

    const token = await this.jwtService.signAsync(
      { id, email },
      {
        secret: this.configService.get<string>("JWT_OAUTH_EXCHANGE_SECRET"),
        expiresIn: exchangeTokenExpiration
      }
    );

    const saltRounds = parseInt(this.configService.get<string>("BCRYPT_SALT_ROUNDS") || "10");
    const tokenHash = await bcryptjs.hash(token, saltRounds);

    await this.dbService.client.update({
      where: { id },
      data: { oauthExchangeTokenHash: tokenHash }
    });

    return token;
  }

  public getExchangeTokenExpiration() {
    return this.configService.get<string>("JWT_EXCHANGE_TOKEN_EXPIRATION") ?? DEFAULT_EXCHANGE_TOKEN_EXPIRATION;
  }

  public getExchangeCookieOptions(): CookieOptions {
    return {
      domain: ".gymnasticswithbrothers.com",
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/auth/oauth/exchange",
      maxAge: ms(this.getExchangeTokenExpiration() as ms.StringValue)
    };
  }

  public async exchangeOAuthToken({ exchangeToken, deviceId }: ExchangeOAuthTokenInput) {
    try {
      const payload = await this.jwtService.verifyAsync<{ id: string; email: string }>(exchangeToken, {
        secret: this.configService.get<string>("JWT_OAUTH_EXCHANGE_SECRET")
      });

      const client = await this.dbService.client.findUnique({
        where: { id: payload.id },
        include: { asUser: true }
      });

      if (!client || !client.oauthExchangeTokenHash) {
        throw new WrongOrExpiredExchangeTokenException();
      }

      const isValid = await bcryptjs.compare(exchangeToken, client.oauthExchangeTokenHash);
      if (!isValid) {
        throw new WrongOrExpiredExchangeTokenException();
      }

      const tokens = await this.dbService.$transaction(async tx => {
        await tx.client.update({
          where: { id: client.id },
          data: { oauthExchangeTokenHash: null }
        });

        const sessionId = randomUUID();
        const tokens = await this.authService.generateAccessAndRefreshTokens(payload.id, payload.email, sessionId);
        await this.authService.generateSession({
          id: sessionId,
          userId: payload.id,
          refreshToken: tokens.refreshToken,
          deviceId,
          tx
        });

        if (client.data_deletion_scheduled_for) {
          await this.restoreClient(client.id, client.asUser.name, client.asUser.email, tx);
        }

        return tokens;
      });

      return tokens;
    } catch (ex: unknown) {
      if (ex && typeof ex === "object" && "name" in ex) {
        const exName = ex instanceof Error ? ex.name : "UnknownError";
        if (exName === "TokenExpiredError" || exName === "JsonWebTokenError" || exName === "NotBeforeError") {
          throw new WrongOrExpiredExchangeTokenException();
        }
      }

      if (ex instanceof WrongOrExpiredExchangeTokenException) {
        throw ex;
      }

      throw new OAuthTokenExchangeFailedException();
    }
  }

  public async restoreClient(clientId: string, userName: string, userEmail: string, tx?: Prisma.TransactionClient) {
    const db = tx ?? this.dbService;
    await db.client.update({
      where: { id: clientId },
      data: { data_deletion_scheduled_for: null }
    });

    const content = getAccountRestoredEmailHtml(userName, userEmail);

    this.resendService
      .sendEmail({
        subject: "Account Restored",
        content,
        receiver: userEmail
      })
      .catch(err => {
        this.logger.error("Failed to send account restored email:", err);
      });
  }
}
