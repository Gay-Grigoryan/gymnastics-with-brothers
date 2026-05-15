import { IsBoolean, IsNotEmpty, IsInt, IsString, Min } from "class-validator";

export class Week_APIOverviewDTO {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsInt()
  @IsNotEmpty()
  @Min(1)
  numericOrder: number;
}

export class Week_APIOutputDto extends Week_APIOverviewDTO {
  @IsBoolean()
  @IsNotEmpty()
  clientCompleted: boolean;
}
