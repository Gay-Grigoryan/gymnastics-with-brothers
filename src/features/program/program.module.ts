import { DBModule } from "@/db/db.module";
import { ProgramService } from "@/features/program/program.service";
import { Module } from "@nestjs/common";

@Module({
  imports: [DBModule],
  providers: [ProgramService],
  exports: [ProgramService]
})
export class ProgramModule {}
