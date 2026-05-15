import { DayService } from "@/features/day/day.service";
import { Module } from "@nestjs/common";

@Module({
  providers: [DayService],
  exports: [DayService]
})
export class DayModule {}
