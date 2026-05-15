import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";
import { ClientGuard } from "@/features/client/guards/client.guard";
import { UnlockedCourseGuard } from "@/features/course/guards/unlocked-course.guard";
import { ExerciseService } from "@/features/exercise/exercise.service";
import { FailedToGetExercisesException } from "@/features/exercise/exceptions/exercise.exception";
import { Exercise_APIOutputDto } from "@/routes/exercise/dtos/exercise-output.dto";
import { UtilsService } from "@/utils/utils.service";
import { Controller, Get, InternalServerErrorException, Param, UseGuards } from "@nestjs/common";
import { PaidClientGuard } from "@/features/client/guards/paid-client.guard";

@Controller("days")
export class ExerciseController {
  constructor(
    private readonly exerciseService: ExerciseService,
    private readonly utilsService: UtilsService
  ) {}

  @UseGuards(JwtAuthGuard, ClientGuard, PaidClientGuard, UnlockedCourseGuard)
  @Get("/:dayId/exercise-groups/:groupId/exercises")
  async API_getExercisesByGroupId(@Param("groupId") groupId: string, @Param("dayId") dayId: string) {
    try {
      const exercisesFromDB = await this.exerciseService.getExercisesByGroupId(dayId, groupId);

      const validated = await Promise.all(
        exercisesFromDB.map(relation => {
          const transformed = ExerciseService.transformForAPI(relation);

          return this.utilsService.parseAndValidate<Exercise_APIOutputDto>(transformed, Exercise_APIOutputDto);
        })
      );

      return { items: validated };
    } catch {
      const failedException = new FailedToGetExercisesException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }
}
