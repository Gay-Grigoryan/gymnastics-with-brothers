import { Module } from "@nestjs/common";
import { StripeService } from "@/features/payment/services/stripe.service";
import { DBModule } from "@/db/db.module";
import { PaymentService } from "@/features/payment/services/payment.service";
import { ResendService } from "@/features/resend/resend.service";

@Module({
  imports: [DBModule],
  providers: [StripeService, PaymentService, ResendService],
  exports: [StripeService, PaymentService]
})
export class PaymentModule {}
