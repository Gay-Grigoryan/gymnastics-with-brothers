import { BlockerCourse_APIOutputDTO } from "@/routes/course/dtos/blocker-course-outpout.dto";
import { PlanOverview_APIOutputDTO } from "@/routes/plan/dtos/plan-output.dto";
import { Week_APIOutputDto } from "@/routes/week/dtos/week-output.dto";
import { Type } from "class-transformer";
import { IsArray, IsNotEmpty, IsInt, IsOptional, IsString, Min, ValidateNested } from "class-validator";

export class Course_APIOverviewDTO {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsInt()
  @IsNotEmpty()
  @Min(1)
  numericOrder: number;
}
export class Course_APIOutputDto extends Course_APIOverviewDTO {
  @IsOptional()
  @ValidateNested()
  @Type(() => BlockerCourse_APIOutputDTO)
  blockerCourse: BlockerCourse_APIOutputDTO | null;

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => PlanOverview_APIOutputDTO)
  requiredPlan: PlanOverview_APIOutputDTO;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => Week_APIOutputDto)
  @IsNotEmpty()
  weeks: Week_APIOutputDto[];
}
