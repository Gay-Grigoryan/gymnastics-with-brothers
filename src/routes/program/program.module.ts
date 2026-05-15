import { Module } from "@nestjs/common";
import { ProgramController } from "@/routes/program/program.controller";
import { ProgramModule as Feature_ProgramModule } from "@/features/program/program.module";

@Module({
  imports: [Feature_ProgramModule],
  controllers: [ProgramController]
})
export class ProgramModule {}
