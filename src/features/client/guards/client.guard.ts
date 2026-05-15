// src/common/guards/client.guard.ts
import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { ClientStatus } from "@prisma/client";

@Injectable()
export class ClientGuard implements CanActivate {
  canActivate(ctx: ExecutionContext) {
    const request = ctx.switchToHttp().getRequest();

    if (!(request.user && request.user.asClient && request.user.asClient.status === ClientStatus.active)) return false;

    return true;
  }
}
