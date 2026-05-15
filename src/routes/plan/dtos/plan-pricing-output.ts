import { Type } from "class-transformer";
import { IsNotEmpty, IsInt, IsOptional, ValidateNested, IsNumber } from "class-validator";
import { DiscountCode_APIOutputDTO } from "@/routes/discount-code/dtos/discount-code-output.dto";

export class PlanPricing_APIOutputDTO {
  @IsInt()
  @IsNotEmpty()
  currentPrice: number;

  @IsInt()
  @IsNotEmpty()
  discountedPrice: number;

  @IsNumber()
  @IsOptional()
  salesFunnelDiscountPercentage?: number;

  @ValidateNested()
  @Type(() => DiscountCode_APIOutputDTO)
  @IsOptional()
  discountCode: DiscountCode_APIOutputDTO | null;
}
