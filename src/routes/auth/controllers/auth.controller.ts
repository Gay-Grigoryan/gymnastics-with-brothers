import { AuthService } from "@/features/auth/services/auth.service";
import {
  Body,
  Controller,
  ForbiddenException,
  HttpCode,
  HttpStatus,
  InternalServerErrorException,
  NotFoundException,
  Post,
  UnauthorizedException,
  UseGuards
} from "@nestjs/common";
import {
  AdminLoginFailedException,
  AdminNotFoundException,
  InvalidPasswordException,
  LogOutFailedException,
  TokenRefreshFailedException,
  TooManyFailedLoginAttemptsException,
  WrongOrExpiredRefreshTokenException
} from "@/features/auth/exceptions/auth.exception";
import { RefreshTokenDTO } from "@/routes/auth/dtos/refresh-token.dto";
import { User } from "@/common/decorators/user.decorator";
import type { AuthUser } from "@/common/types/auth.types";
import { AdminLogin_APIInputDTO } from "@/routes/auth/dtos/admin-login.dto";
import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post("refresh")
  async API_refreshTokens(@Body() refreshTokenDto: RefreshTokenDTO) {
    const { refreshToken } = refreshTokenDto;

    try {
      return await this.authService.refreshTokens(refreshToken);
    } catch (ex) {
      if (ex instanceof WrongOrExpiredRefreshTokenException) {
        throw new UnauthorizedException({
          message: ex.message,
          code: ex.code
        });
      }

      const failedException = new TokenRefreshFailedException();
      throw new InternalServerErrorException({
        message: failedException.message,
        code: failedException.code
      });
    }
  }

  @Post("admin")
  async API_adminLogin(@Body() { email, password, deviceId }: AdminLogin_APIInputDTO) {
    try {
      return await this.authService.adminLogin({ email, password, deviceId });
    } catch (ex: unknown) {
      if (ex instanceof AdminNotFoundException) {
        throw new NotFoundException({
          message: ex.message,
          code: ex.code
        });
      }

      if (ex instanceof InvalidPasswordException) {
        throw new UnauthorizedException({
          message: ex.message,
          code: ex.code
        });
      }

      if (ex instanceof TooManyFailedLoginAttemptsException) {
        throw new ForbiddenException({
          message: ex.message,
          code: ex.code
        });
      }

      const failedException = new AdminLoginFailedException();
      throw new InternalServerErrorException({
        message: failedException.message,
        code: failedException.code
      });
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post("logout")
  async API_logOut(@User() user: AuthUser) {
    try {
      await this.authService.logOut(user.sessionId);

      return {
        message: "User has logged out successfully"
      };
    } catch {
      const failedException = new LogOutFailedException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }
}
