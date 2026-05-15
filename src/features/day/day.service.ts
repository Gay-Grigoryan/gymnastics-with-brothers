import { DbService } from "@/db/db.service";
import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";

const dayInclude = {
  clientProgress: true
} satisfies Prisma.DayInclude;

type DayExpanded = Prisma.DayGetPayload<{ include: typeof dayInclude }>;

@Injectable()
export class DayService {
  constructor(private readonly dbService: DbService) {}

  async getDaysByWeekId(weekId: string, clientId: string) {
    const days = await this.dbService.day.findMany({
      where: { weekId },
      include: {
        clientProgress: { where: { clientId } }
      },
      orderBy: { numericOrder: "asc" }
    });

    return days.map(DayService.transformForAPI);
  }

  static transformForAPI({ clientProgress, ...day }: DayExpanded) {
    return {
      ...day,
      clientCompleted: clientProgress[0]?.completed ?? false
    };
  }
}
