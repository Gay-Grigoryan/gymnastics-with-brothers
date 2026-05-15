import { DiscountType } from "@prisma/client";
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateIf
} from "class-validator";

export class DiscountCode_APIInputDTO {
  @IsString()
  @IsNotEmpty()
  code: string;

  @ValidateIf(o => o.discountType === DiscountType.fixedAmount)
  @IsInt()
  @IsNotEmpty()
  @Min(0.01)
  discountAmount: number;

  @ValidateIf(o => o.discountType === DiscountType.percentage)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(90)
  @IsNotEmpty()
  discountPercentage: number;

  @IsEnum(DiscountType)
  @IsNotEmpty()
  discountType: DiscountType;

  @IsDateString()
  @IsOptional()
  startsAt?: string;

  @IsDateString()
  @IsOptional()
  expiresAt?: string;

  @IsInt()
  @IsOptional()
  @Min(1)
  usageLimit?: number;

  @IsBoolean()
  @IsNotEmpty()
  isActive: boolean;
}
