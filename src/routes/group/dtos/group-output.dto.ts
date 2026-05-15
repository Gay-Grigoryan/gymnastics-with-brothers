import { Course_APIOverviewDTO } from "@/routes/course/dtos/course-output.dto";
import { Day_APIOverviewDTO } from "@/routes/day/dtos/day-output.dto";
import { Week_APIOverviewDTO } from "@/routes/week/dtos/week-output.dto";
import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsInt, IsNotEmpty, IsString, Min, ValidateNested } from "class-validator";

export class Group_APIOverviewDto {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsInt()
  @Min(1)
  @IsNotEmpty()
  numericOrder: number;

  @IsBoolean()
  @IsNotEmpty()
  clientCompleted: boolean;
}

export class GroupsWithHierarchy_APIOutputDTO {
  @ValidateNested({ each: true })
  @Type(() => Group_APIOverviewDto)
  @IsNotEmpty()
  @IsArray()
  items: Group_APIOverviewDto;

  @ValidateNested({ each: true })
  @Type(() => Week_APIOverviewDTO)
  @IsNotEmpty()
  week: Week_APIOverviewDTO;

  @ValidateNested({ each: true })
  @Type(() => Course_APIOverviewDTO)
  @IsNotEmpty()
  course: Course_APIOverviewDTO;

  @ValidateNested({ each: true })
  @Type(() => Day_APIOverviewDTO)
  @IsNotEmpty()
  day: Day_APIOverviewDTO;
}
