import { ClientService } from "@/features/client/client.service";
import { UnauthorizedPaidAccessException } from "@/features/client/exceptions/client.exception";
import { CanActivate, ExecutionContext, Injectable, InternalServerErrorException } from "@nestjs/common";
import { ForbiddenException } from "@nestjs/common";

@Injectable()
export class PaidClientGuard implements CanActivate {
  constructor(private readonly clientService: ClientService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const clientId = request.user?.id;

    try {
      if (!clientId) {
        throw new UnauthorizedPaidAccessException();
      }

      const clientPlan = await this.clientService.getClientPlan(clientId);

      if (!clientPlan) {
        throw new UnauthorizedPaidAccessException();
      }

      return true;
    } catch (ex: unknown) {
      // rethrow internal exceptions as proper HttpExceptions
      if (ex instanceof UnauthorizedPaidAccessException) {
        throw new ForbiddenException({
          code: ex.code,
          message: ex.message
        });
      }

      throw new InternalServerErrorException();
    }
  }
}
