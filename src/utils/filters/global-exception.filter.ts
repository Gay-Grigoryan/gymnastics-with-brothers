import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UnauthorizedException } from "@nestjs/common";
import { WrongOrExpiredTokenException } from "@/features/auth/exceptions/auth.exception";

@Catch(HttpException)
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const status = exception.getStatus();
    let exceptionResponse = exception.getResponse() as Record<string, unknown>;

    if (exception instanceof UnauthorizedException) {
      if (exceptionResponse.statusCode === 401 && exceptionResponse.message === "Unauthorized") {
        const { code, message } = new WrongOrExpiredTokenException();
        exceptionResponse = { message, code };
      }
    }

    response.status(status).json({
      meta: {
        error: exceptionResponse,
        status
      },
      data: null
    });
  }
}
