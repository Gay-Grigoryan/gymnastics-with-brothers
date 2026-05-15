import { DiscountType } from "@prisma/client";
import { IsBoolean, IsDateString, IsEnum, IsInt, IsNumber, IsOptional, IsString, Max, Min } from "class-validator";

export class UpdateDiscountCode_APIInputDTO {
  @IsString()
  @IsOptional()
  code?: string;

  @IsInt()
  @IsOptional()
  @Min(0.01)
  discountAmount: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(90)
  @IsOptional()
  discountPercentage: number;

  @IsEnum(DiscountType)
  @IsOptional()
  discountType?: DiscountType;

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

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
