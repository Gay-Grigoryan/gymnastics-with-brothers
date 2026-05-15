import { DbService } from "@/db/db.service";
import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";

const courseInclude = {
  weeks: {
    orderBy: {
      numericOrder: "asc"
    },
    include: {
      clientProgress: {}
    }
  },
  requiredPlan: true,
  blockedBy: {
    include: {
      clientProgress: {}
    }
  }
} satisfies Prisma.CourseInclude;

type CourseExpanded = Prisma.CourseGetPayload<{
  include: typeof courseInclude;
}>;

@Injectable()
export class CourseService {
  constructor(private readonly dbService: DbService) {}

  async getCoursesByProgramId(programId: string, clientId: string) {
    return this.dbService.course.findMany({
      where: { programId },
      include: {
        ...courseInclude,
        weeks: {
          ...courseInclude.weeks,
          include: {
            clientProgress: {
              where: { clientId }
            }
          }
        },
        blockedBy: {
          include: {
            clientProgress: {
              where: { clientId }
            }
          }
        }
      },
      orderBy: {
        numericOrder: "asc"
      }
    });
  }

  static transformForAPI({ blockedBy, weeks, ...course }: CourseExpanded) {
    return {
      ...course,
      weeks: weeks.map(week => ({
        ...week,
        clientCompleted: week.clientProgress[0]?.completed ?? false
      })),
      blockerCourse: blockedBy
        ? {
            id: blockedBy.id,
            title: blockedBy.title,
            clientCompleted: blockedBy.clientProgress[0]?.completed ?? false
          }
        : null
    };
  }
}
