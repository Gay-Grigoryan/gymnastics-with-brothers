import { Module } from "@nestjs/common";
import { ExerciseGroupService } from "@/features/group/exercise-group.service";

@Module({
  providers: [ExerciseGroupService],
  exports: [ExerciseGroupService]
})
export class ExerciseGroupModule {}
