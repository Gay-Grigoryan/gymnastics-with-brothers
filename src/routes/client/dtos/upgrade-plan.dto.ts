import { IsNotEmpty, IsString } from "class-validator";

export class UpgradePlan_APIInputDTO {
  @IsString()
  @IsNotEmpty()
  targetPlanId: string;
}
