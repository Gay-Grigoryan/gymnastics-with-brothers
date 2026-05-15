import { PaymentModule as Feature_PaymentModule } from "@/features/payment/payment.module";
import { ClientController } from "@/routes/client/client.controller";
import { ClientModule as Feature_ClientModule } from "@/features/client/client.module";
import { PlanModule as Feature_PlanModule } from "@/features/plan/plan.module";
import { Module } from "@nestjs/common";

@Module({
  imports: [Feature_ClientModule, Feature_PlanModule, Feature_PaymentModule],
  controllers: [ClientController]
})
export class ClientModule {}
