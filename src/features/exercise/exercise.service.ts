import { DbService } from "@/db/db.service";
import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";

const exerciseRelationInclude = {
  exercise: {
    select: {
      title: true,
      instructions: true,
      video: { select: { s3Key: true } }
    }
  }
} satisfies Prisma.ExerciseGroupExerciseRelationInclude;

type ExerciseRelationExpanded = Prisma.ExerciseGroupExerciseRelationGetPayload<{
  include: typeof exerciseRelationInclude;
}>;

@Injectable()
export class ExerciseService {
  constructor(private readonly dbService: DbService) {}

  async getExercisesByGroupId(dayId: string, groupId: string) {
    return this.dbService.exerciseGroupExerciseRelation.findMany({
      where: { group: { id: groupId, dayId } },
      include: exerciseRelationInclude,
      orderBy: {
        numericOrder: "asc"
      }
    });
  }

  static transformForAPI({ id, scheme, numericOrder, exercise }: ExerciseRelationExpanded) {
    return {
      id,
      title: exercise.title,
      instructions: exercise.instructions,
      videoS3Key: exercise.video?.s3Key || null,
      scheme,
      numericOrder
    };
  }
}
