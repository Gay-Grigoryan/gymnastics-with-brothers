import { IsBoolean, IsNotEmpty, IsString } from "class-validator";

export class BlockerCourse_APIOutputDTO {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsBoolean()
  @IsNotEmpty()
  clientCompleted: boolean;
}
