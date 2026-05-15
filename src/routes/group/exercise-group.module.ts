import { Module } from "@nestjs/common";
import { ExerciseGroupModule as Feature_ExerciseGroupModule } from "@/features/group/exercise-group.module";
import { ExerciseGroupController } from "@/routes/group/exercise-group.controller";
import { ClientModule as Feature_ClientModule } from "@/features/client/client.module";

@Module({
  imports: [Feature_ExerciseGroupModule, Feature_ClientModule],
  controllers: [ExerciseGroupController]
})
export class ExerciseGroupModule {}
