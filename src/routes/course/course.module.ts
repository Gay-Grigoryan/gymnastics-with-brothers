import { Module } from "@nestjs/common";
import { CourseModule as Feature_CourseModule } from "@/features/course/course.module";
import { CourseController } from "@/routes/course/course.controller";
import { ClientModule as Feature_ClientModule } from "@/features/client/client.module";

@Module({
  imports: [Feature_CourseModule, Feature_ClientModule],
  controllers: [CourseController]
})
export class CourseModule {}
