import { Module } from "@nestjs/common";
import { ExerciseModule as Feature_ExerciseModule } from "@/features/exercise/exercise.module";
import { ExerciseController } from "@/routes/exercise/exercise.controller";
import { ClientModule as Feature_ClientModule } from "@/features/client/client.module";

@Module({
  imports: [Feature_ExerciseModule, Feature_ClientModule],
  controllers: [ExerciseController]
})
export class ExerciseModule {}
