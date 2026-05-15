import { PlanUpgradeRule_APIOutputDTO } from "@/routes/plan/dtos/plan-upgrade-rules-output.dto";
import { Type } from "class-transformer";
import { IsBoolean, IsNotEmpty, IsInt, IsOptional, IsString, ValidateNested } from "class-validator";

export class PlanOverview_APIOutputDTO {
  // TODO: Remove original and current price fields, after research
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsInt()
  @IsNotEmpty()
  level: number;

  @IsInt()
  @IsNotEmpty()
  currentPrice: number;

  @IsString()
  @IsNotEmpty()
  title: string;
}
export class Plan_APIOutputDTO extends PlanOverview_APIOutputDTO {
  @IsBoolean()
  @IsNotEmpty()
  isMostPopular: boolean;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => PlanUpgradeRule_APIOutputDTO)
  rulesForUpgradingToThis: PlanUpgradeRule_APIOutputDTO[] | null;
}
