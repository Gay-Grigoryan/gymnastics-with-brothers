import { Module } from "@nestjs/common";
import { ResendService } from "@/features/resend/resend.service";
import { DBModule } from "@/db/db.module";

@Module({
  providers: [ResendService],
  exports: [ResendService],
  imports: [DBModule]
})
export class ResendModule {}
