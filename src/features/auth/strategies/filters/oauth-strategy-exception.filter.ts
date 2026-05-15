import { ArgumentsHost, Catch, ExceptionFilter } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Response } from "express";

@Catch()
export class OAuthStrategyExceptionFilter implements ExceptionFilter {
  constructor(private readonly configService: ConfigService) {}

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    return response.redirect(`${this.configService.get<string>("CLIENT_HOST")}/auth-failure`);
  }
}
