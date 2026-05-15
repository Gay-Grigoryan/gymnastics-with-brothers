// src/features/course/guards/unlocked-course.guard.ts
import { DbService } from "@/db/db.service";
import { ClientService } from "@/features/client/client.service";
import { LockedCourseAccessException } from "@/features/course/exceptions/course.exception";
import { CanActivate, ExecutionContext, ForbiddenException, HttpException, Injectable } from "@nestjs/common";

@Injectable()
export class UnlockedCourseGuard implements CanActivate {
  constructor(
    private readonly dbService: DbService,
    private readonly clientService: ClientService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const clientId = request.user?.id;
    const courseId = request.params?.courseId;
    const dayId = request.params?.dayId;

    try {
      if (!clientId || (!courseId && !dayId)) {
        throw new LockedCourseAccessException();
      }

      // Fetch course with blocking relation
      const course = await this.dbService.course.findFirst({
        where: {
          OR: [
            { id: courseId },
            {
              weeks: {
                some: {
                  days: {
                    some: { id: dayId }
                  }
                }
              }
            }
          ]
        },
        include: {
          requiredPlan: true,
          blockedBy: {
            include: {
              clientProgress: {
                where: { clientId },
                select: { completed: true }
              }
            }
          }
        }
      });

      if (!course) {
        throw new LockedCourseAccessException();
      }

      const clientPlan = await this.clientService.getClientPlan(clientId);

      // Check if client has purchased required or higher plan
      const hasPurchasedRequiredOrHigherPlan = clientPlan && clientPlan.plan.level >= course.requiredPlan.level;
      // If course has a blocker, and the blocker isn't completed by client
      const hasCompletedBlocker = course.blockedBy ? course.blockedBy.clientProgress[0]?.completed : true;

      if (!hasPurchasedRequiredOrHigherPlan || !hasCompletedBlocker) {
        throw new LockedCourseAccessException();
      }

      return true;
    } catch (ex: unknown) {
      if (ex instanceof LockedCourseAccessException) {
        throw new ForbiddenException({
          code: ex.code,
          message: ex.message
        });
      }

      throw new HttpException("Internal Server Error", 500);
    }
  }
}
