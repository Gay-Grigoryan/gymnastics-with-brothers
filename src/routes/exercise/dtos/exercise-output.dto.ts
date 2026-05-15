import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from "class-validator";

export class Exercise_APIOutputDto {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  instructions: string | null;

  @IsString()
  @IsNotEmpty()
  scheme: string;

  @IsString()
  @IsOptional()
  videoS3Key: string | null;

  @IsInt()
  @Min(1)
  numericOrder: number;
}
