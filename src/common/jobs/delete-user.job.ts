import { Injectable } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { ClientService } from "@/features/client/client.service";

@Injectable()
export class ClientDeletionJob {
  constructor(private readonly clientService: ClientService) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async permanentlyDeleteExpiredClients() {
    await this.clientService.permanentlyDeleteExpiredClients();
  }
}
