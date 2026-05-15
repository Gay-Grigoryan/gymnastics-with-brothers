import { IsBoolean, IsNotEmpty, IsInt, IsString, Min } from "class-validator";

export class Day_APIOverviewDTO {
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
}

export class Day_APIOutputDto extends Day_APIOverviewDTO {
  @IsString()
  @IsNotEmpty()
  thumbnailFilename: string;

  @IsBoolean()
  @IsNotEmpty()
  clientCompleted: boolean;
}
