import { DbService } from "@/db/db.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class ProgramService {
  constructor(private readonly dbService: DbService) {}

  public async getProgramById(programId: string) {
    return this.dbService.program.findUnique({
      where: { id: programId }
    });
  }

  public async getDefaultProgramSitemap() {
    const raw = await this.dbService.course.findMany({
      orderBy: { numericOrder: "asc" },
      select: {
        id: true,
        title: true,
        numericOrder: true,
        weeks: {
          orderBy: { numericOrder: "asc" },
          select: {
            id: true,
            numericOrder: true,
            days: {
              orderBy: { numericOrder: "asc" },
              select: {
                id: true,
                numericOrder: true,
                title: true,
                exerciseGroups: {
                  orderBy: { numericOrder: "asc" },
                  select: {
                    id: true,
                    title: true,
                    numericOrder: true,
                    exerciseRelations: {
                      orderBy: { numericOrder: "asc" },
                      select: {
                        numericOrder: true,
                        scheme: true,
                        exercise: { select: { id: true, title: true } }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    // Hand-map relations -> exercises array (no DTOs)
    return raw.map(course => ({
      id: course.id,
      title: course.title,
      numericOrder: course.numericOrder,
      weeks: course.weeks.map(week => ({
        id: week.id,
        numericOrder: week.numericOrder,
        days: week.days.map(day => ({
          id: day.id,
          title: day.title,
          numericOrder: day.numericOrder,
          exerciseGroups: day.exerciseGroups.map(group => ({
            id: group.id,
            title: group.title,
            numericOrder: group.numericOrder,
            exercises: group.exerciseRelations.map(rel => ({
              id: rel.exercise.id,
              title: rel.exercise.title,
              scheme: rel.scheme,
              numericOrder: rel.numericOrder
            }))
          }))
        }))
      }))
    }));
  }
}
