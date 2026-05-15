import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { DbService } from "@/db/db.service";

@Injectable()
export class ExpiredSessionCleanupJob {
  private readonly logger = new Logger(ExpiredSessionCleanupJob.name);

  constructor(private readonly dbService: DbService) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async removeExpiredSessions() {
    const result = await this.dbService.userSession.deleteMany({
      where: { expiresAt: { lt: new Date() } }
    });

    this.logger.log(`Expired session cleanup removed ${result.count} session(s).`);
  }
}
