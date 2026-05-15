import { Module } from "@nestjs/common";
import { ClientService } from "@/features/client/client.service";
import { ResendService } from "@/features/resend/resend.service";
import { PaymentModule as Feature_PaymentModule } from "@/features/payment/payment.module";

@Module({
  imports: [Feature_PaymentModule],
  providers: [ClientService, ResendService],
  exports: [ClientService, ResendService]
})
export class ClientModule {}
