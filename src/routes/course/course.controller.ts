import { User } from "@/common/decorators/user.decorator";
import { AuthUser } from "@/common/types/auth.types";
import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";
import { ClientGuard } from "@/features/client/guards/client.guard";
import { PaidClientGuard } from "@/features/client/guards/paid-client.guard";
import { CourseService } from "@/features/course/course.service";
import { FailedToGetCoursesException } from "@/features/course/exceptions/course.exception";
import { Course_APIOutputDto } from "@/routes/course/dtos/course-output.dto";
import { UtilsService } from "@/utils/utils.service";
import { Controller, Get, InternalServerErrorException, Param, UseGuards } from "@nestjs/common";

@Controller("programs")
export class CourseController {
  constructor(
    private readonly courseService: CourseService,
    private readonly utilsService: UtilsService
  ) {}

  @UseGuards(JwtAuthGuard, ClientGuard, PaidClientGuard)
  @Get("/:programId/courses")
  async API_getCoursesByProgramId(@Param("programId") programId: string, @User() user: AuthUser) {
    try {
      const coursesFromDB = await this.courseService.getCoursesByProgramId(programId, user.id);

      const validated = await Promise.all(
        coursesFromDB.map(course => {
          const transformed = CourseService.transformForAPI(course);

          return this.utilsService.parseAndValidate<Course_APIOutputDto>(transformed, Course_APIOutputDto);
        })
      );

      return { items: validated };
    } catch {
      const failedException = new FailedToGetCoursesException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }
}
