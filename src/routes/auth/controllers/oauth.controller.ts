import {
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseFilters,
  UseGuards
} from "@nestjs/common";
import { OAuthStrategyExceptionFilter } from "@/features/auth/strategies/filters/oauth-strategy-exception.filter";
import { AuthGuard } from "@nestjs/passport";
import { ConfigService } from "@nestjs/config";
import type { Request, Response } from "express";
import { User } from "@/common/decorators/user.decorator";
import { OAuthProfile } from "@/common/types/auth.types";
import { AccountProvider } from "@prisma/client";
import { ClientInactiveException } from "@/features/client/exceptions/client.exception";
import { ExchangeOAuthToken_APIInputDTO } from "@/routes/auth/dtos/exchange-oauth-token.dto";
import { OAuthService } from "@/features/auth/services/oauth.service";
import {
  OAuthTokenExchangeFailedException,
  WrongOrExpiredExchangeTokenException
} from "@/features/auth/exceptions/auth.exception";

type RequestWithCookies = Request & { cookies?: Record<string, string | undefined> };

const OAUTH_EXCHANGE_COOKIE_NAME = "oauth_exchange_token";

@Controller("auth")
export class OAuthController {
  constructor(
    private readonly oauthService: OAuthService,
    private readonly configService: ConfigService
  ) {}

  @Get("google")
  @UseFilters(OAuthStrategyExceptionFilter)
  @UseGuards(AuthGuard("google"))
  async API_googleAuth() {
    // Passport redirects to Google’s OAuth consent screen
  }

  @Get("google/callback")
  @UseFilters(OAuthStrategyExceptionFilter)
  @UseGuards(AuthGuard("google"))
  async API_googleAuthRedirect(@User() oauthUser: OAuthProfile, @Res() response: Response) {
    try {
      const { id, email } = await this.oauthService.oauthLogin({
        profile: oauthUser,
        provider: AccountProvider.google
      });

      const shortLivedToken = await this.oauthService.generateExchangeToken(id, email);

      response.cookie(OAUTH_EXCHANGE_COOKIE_NAME, shortLivedToken, this.oauthService.getExchangeCookieOptions());

      const clientHost = this.configService.get<string>("CLIENT_HOST");
      return response.redirect(`${clientHost}/auth-success`);
    } catch (ex: unknown) {
      const failureRedirectUrl = `${this.configService.get<string>("CLIENT_HOST")}/auth-failure`;

      if (ex instanceof ClientInactiveException) {
        return response.redirect(`${failureRedirectUrl}?errorCode=${ex.code}`);
      }

      return response.redirect(failureRedirectUrl);
    }
  }

  @Get("facebook")
  @UseFilters(OAuthStrategyExceptionFilter)
  @UseGuards(AuthGuard("facebook"))
  async API_facebookAuth() {
    // Passport redirects to Facebook’s OAuth flow
  }

  @Get("facebook/callback")
  @UseFilters(OAuthStrategyExceptionFilter)
  @UseGuards(AuthGuard("facebook"))
  async API_facebookAuthRedirect(@User() oauthUser: OAuthProfile, @Res() response: Response) {
    try {
      const { id, email } = await this.oauthService.oauthLogin({
        profile: oauthUser,
        provider: AccountProvider.facebook
      });

      const shortLivedToken = await this.oauthService.generateExchangeToken(id, email);

      response.cookie(OAUTH_EXCHANGE_COOKIE_NAME, shortLivedToken, this.oauthService.getExchangeCookieOptions());

      const clientHost = this.configService.get<string>("CLIENT_HOST");
      return response.redirect(`${clientHost}/auth-success`);
    } catch (ex: unknown) {
      const failureRedirectUrl = `${this.configService.get<string>("CLIENT_HOST")}/auth-failure`;

      if (ex instanceof ClientInactiveException) {
        return response.redirect(`${failureRedirectUrl}?errorCode=${ex.code}`);
      }

      return response.redirect(failureRedirectUrl);
    }
  }

  @Post("oauth/exchange")
  async API_exchangeOAuthToken(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
    @Body() { deviceId }: ExchangeOAuthToken_APIInputDTO
  ) {
    try {
      const exchangeToken = (request as RequestWithCookies).cookies?.[OAUTH_EXCHANGE_COOKIE_NAME];

      if (!exchangeToken) {
        throw new WrongOrExpiredExchangeTokenException();
      }

      response.clearCookie(OAUTH_EXCHANGE_COOKIE_NAME, this.oauthService.getExchangeCookieOptions());

      return await this.oauthService.exchangeOAuthToken({ exchangeToken, deviceId });
    } catch (ex) {
      if (ex instanceof WrongOrExpiredExchangeTokenException) {
        throw new UnauthorizedException({ message: ex.message, code: ex.code });
      }

      const failedException = new OAuthTokenExchangeFailedException();
      throw new InternalServerErrorException({ message: failedException.message, code: failedException.code });
    }
  }
}
