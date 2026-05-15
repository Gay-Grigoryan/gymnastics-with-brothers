import { Module } from "@nestjs/common";
import { PaymentController } from "@/routes/payment/payment.controller";
import { StripeService } from "@/features/payment/services/stripe.service";
import { PaymentService } from "@/features/payment/services/payment.service";
import { DiscountCodeModule as Feature_DiscountCodeModule } from "@/features/discount-code/discount-code.module";
import { ClientModule as Feature_ClientModule } from "@/features/client/client.module";
import { PlanModule as Feature_PlanModule } from "@/features/plan/plan.module";

@Module({
  imports: [Feature_DiscountCodeModule, Feature_PlanModule, Feature_ClientModule],
  controllers: [PaymentController],
  providers: [StripeService, PaymentService]
})
export class PaymentModule {}
