import { Module } from "@nestjs/common";
import { ExerciseService } from "@/features/exercise/exercise.service";

@Module({
  providers: [ExerciseService],
  exports: [ExerciseService]
})
export class ExerciseModule {}
