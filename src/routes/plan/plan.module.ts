import { PlanController } from "@/routes/plan/plan.controller";
import { Module } from "@nestjs/common";
import { PlanModule as Feature_PlanModule } from "@/features/plan/plan.module";
import { DiscountCodeModule as Feature_DiscountCodeModule } from "@/features/discount-code/discount-code.module";

@Module({
  imports: [Feature_PlanModule, Feature_DiscountCodeModule],
  controllers: [PlanController]
})
export class PlanModule {}
