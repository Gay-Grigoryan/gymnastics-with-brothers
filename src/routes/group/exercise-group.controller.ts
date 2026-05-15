import { User } from "@/common/decorators/user.decorator";
import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";
import { ClientGuard } from "@/features/client/guards/client.guard";
import { ExerciseGroupService } from "@/features/group/exercise-group.service";
import {
  ExerciseGroupNotFoundException,
  FailedToGetGroupsException,
  FailedToToggleGroupCompletionException
} from "@/features/group/exceptions/group.exception";
import { UnlockedCourseGuard } from "@/features/course/guards/unlocked-course.guard";
import { GroupsWithHierarchy_APIOutputDTO } from "@/routes/group/dtos/group-output.dto";
import { UtilsService } from "@/utils/utils.service";
import { Controller, Get, InternalServerErrorException, NotFoundException, Param, Patch, UseGuards } from "@nestjs/common";
import { PaidClientGuard } from "@/features/client/guards/paid-client.guard";
import { AuthUser } from "@/common/types/auth.types";

@Controller("days")
export class ExerciseGroupController {
  constructor(
    private readonly groupService: ExerciseGroupService,
    private readonly utilsService: UtilsService
  ) {}

  @UseGuards(JwtAuthGuard, ClientGuard, PaidClientGuard, UnlockedCourseGuard)
  @Get("/:dayId/exercise-groups")
  async API_getGroupsByDayId(@Param("dayId") dayId: string, @User() user: AuthUser) {
    try {
      const groupsFromDB = await this.groupService.getExerciseGroupsByDayId(dayId, user.id);

      const transformed = ExerciseGroupService.transformForAPI(groupsFromDB);

      const validated = await this.utilsService.parseAndValidate<GroupsWithHierarchy_APIOutputDTO>(
        transformed,
        GroupsWithHierarchy_APIOutputDTO
      );

      return validated;
    } catch {
      const failedException = new FailedToGetGroupsException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }

  @UseGuards(JwtAuthGuard, ClientGuard, PaidClientGuard, UnlockedCourseGuard)
  @Patch("/:dayId/exercise-groups/:groupId/complete")
  async API_toggleGroupCompletion(@Param("groupId") groupId: string, @Param("dayId") dayId: string, @User() user: AuthUser) {
    try {
      const result = await this.groupService.toggleCompletion(groupId, dayId, user.id);
      return { success: true, ...result };
    } catch (ex: unknown) {
      if (ex instanceof ExerciseGroupNotFoundException) {
        throw new NotFoundException({
          code: ex.code,
          message: ex.message
        });
      }

      const failed = new FailedToToggleGroupCompletionException();
      throw new InternalServerErrorException({
        code: failed.code,
        message: failed.message
      });
    }
  }
}
