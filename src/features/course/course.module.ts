import { CourseService } from "@/features/course/course.service";
import { Module } from "@nestjs/common";

@Module({
  providers: [CourseService],
  exports: [CourseService]
})
export class CourseModule {}
