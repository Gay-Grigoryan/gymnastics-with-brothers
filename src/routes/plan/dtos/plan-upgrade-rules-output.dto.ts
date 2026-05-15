import { IsInt, IsNotEmpty, IsString } from "class-validator";

export class PlanUpgradeRule_APIOutputDTO {
  @IsString()
  @IsNotEmpty()
  sourcePlanId: string;

  @IsNotEmpty()
  @IsInt()
  discountAmount: number;
}
