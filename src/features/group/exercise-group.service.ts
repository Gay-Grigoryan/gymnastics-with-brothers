import { DbService } from "@/db/db.service";
import { ExerciseGroupNotFoundException } from "@/features/group/exceptions/group.exception";
import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";

const exerciseGroupInclude = {
  clientProgress: true,
  day: { include: { week: { include: { course: true } } } }
} satisfies Prisma.ExerciseGroupInclude;

type ExerciseGroupExpanded = Prisma.ExerciseGroupGetPayload<{ include: typeof exerciseGroupInclude }>;

@Injectable()
export class ExerciseGroupService {
  constructor(private readonly dbService: DbService) {}

  async getExerciseGroupsByDayId(dayId: string, clientId: string) {
    return this.dbService.exerciseGroup.findMany({
      where: { dayId },
      include: {
        ...exerciseGroupInclude,
        clientProgress: { where: { clientId } }
      },
      orderBy: { numericOrder: "asc" }
    });
  }

  async toggleCompletion(groupId: string, dayId: string, clientId: string) {
    return this.dbService.$transaction(async tx => {
      const group = await tx.exerciseGroup.findFirst({
        where: { id: groupId, dayId },
        select: {
          id: true,
          day: {
            select: {
              weekId: true,
              week: {
                select: {
                  courseId: true
                }
              }
            }
          }
        }
      });

      if (!group) throw new ExerciseGroupNotFoundException();

      const { day } = group;
      const weekId = day.weekId;
      const courseId = day.week.courseId;

      const current = await tx.clientExerciseGroupProgress.findUnique({
        where: { clientId_groupId: { clientId, groupId } },
        select: { completed: true }
      });

      const newCompleted = !(current?.completed ?? false);

      await tx.clientExerciseGroupProgress.upsert({
        where: { clientId_groupId: { clientId, groupId } },
        update: { completed: newCompleted },
        create: { clientId, groupId, completed: newCompleted }
      });

      const totalGroups = await tx.exerciseGroup.count({ where: { dayId } });
      const completedGroups = await tx.clientExerciseGroupProgress.count({
        where: { clientId, group: { dayId }, completed: true }
      });
      const dayCompleted = totalGroups > 0 && totalGroups === completedGroups;

      await tx.clientDayProgress.upsert({
        where: { clientId_dayId: { clientId, dayId } },
        update: { completed: dayCompleted },
        create: { clientId, dayId, completed: dayCompleted }
      });

      const totalDays = await tx.day.count({ where: { weekId } });
      const completedDays = await tx.clientDayProgress.count({
        where: { clientId, day: { weekId }, completed: true }
      });
      const weekCompleted = totalDays > 0 && totalDays === completedDays;

      await tx.clientWeekProgress.upsert({
        where: { clientId_weekId: { clientId, weekId } },
        update: { completed: weekCompleted },
        create: { clientId, weekId, completed: weekCompleted }
      });

      const totalWeeks = await tx.week.count({ where: { courseId } });
      const completedWeeks = await tx.clientWeekProgress.count({
        where: { clientId, week: { courseId }, completed: true }
      });
      const courseCompleted = totalWeeks > 0 && totalWeeks === completedWeeks;

      await tx.clientCourseProgress.upsert({
        where: { clientId_courseId: { clientId, courseId } },
        update: { completed: courseCompleted },
        create: { clientId, courseId, completed: courseCompleted }
      });

      return {
        groupCompleted: newCompleted,
        dayCompleted
      };
    });
  }

  static transformForAPI(groups: ExerciseGroupExpanded[]) {
    if (!groups.length) return { items: [], day: null, week: null, course: null };

    const items = groups.map(({ clientProgress, day, ...group }) => ({
      id: group.id,
      title: group.title,
      numericOrder: group.numericOrder,
      clientCompleted: clientProgress[0]?.completed ?? false
    }));

    const first = groups[0];

    return {
      items,
      day: first.day,
      week: first.day.week,
      course: first.day.week.course
    };
  }
}
