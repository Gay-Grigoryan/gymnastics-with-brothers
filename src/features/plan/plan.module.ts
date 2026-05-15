import { PlanService } from "@/features/plan/plan.service";
import { Module } from "@nestjs/common";

@Module({
  providers: [PlanService],
  exports: [PlanService]
})
export class PlanModule {}
