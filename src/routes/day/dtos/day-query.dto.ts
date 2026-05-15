import { IsNotEmpty, IsString } from "class-validator";

export class Day_APIQueryInputDTO {
  @IsNotEmpty()
  @IsString()
  weekId: string;
}
