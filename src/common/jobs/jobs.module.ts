import { Module } from "@nestjs/common";
import { ScheduleModule } from "@nestjs/schedule";
import { ClientModule as Feature_ClientModule } from "@/features/client/client.module";
import { PaymentModule as Feature_PaymentModule } from "@/features/payment/payment.module";
import { ClientDeletionJob } from "@/common/jobs/delete-user.job";
import { ExpiredSessionCleanupJob } from "@/common/jobs/expired-session-cleanup.job";

@Module({
  imports: [ScheduleModule.forRoot(), Feature_ClientModule, Feature_PaymentModule],
  providers: [ClientDeletionJob, ExpiredSessionCleanupJob]
})
export class JobsModule {}
