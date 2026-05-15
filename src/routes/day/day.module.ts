import { Module } from "@nestjs/common";
import { DayModule as Feature_DayModule } from "@/features/day/day.module";
import { DayController } from "@/routes/day/day.controller";
import { ClientModule as Feature_ClientModule } from "@/features/client/client.module";

@Module({
  imports: [Feature_DayModule, Feature_ClientModule],
  controllers: [DayController]
})
export class DayModule {}
