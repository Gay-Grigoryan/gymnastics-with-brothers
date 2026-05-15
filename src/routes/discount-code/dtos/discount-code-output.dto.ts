import { DiscountType } from "@prisma/client";
import { IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class DiscountCode_APIOutputDTO {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsNotEmpty()
  @IsString()
  code: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsOptional()
  discountPercentage: number | null;

  @IsInt()
  @IsOptional()
  discountAmount: number | null;

  @IsEnum(DiscountType)
  @IsNotEmpty()
  discountType: DiscountType;
}
