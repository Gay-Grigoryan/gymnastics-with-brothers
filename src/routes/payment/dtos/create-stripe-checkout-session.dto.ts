import { MinAgeValidator } from "@/common/validators/min-age.validator";
import { PhoneNumberValidator } from "@/common/validators/phone-number.validator";
import { IsBoolean, IsDateString, IsNotEmpty, IsOptional, IsString, Validate } from "class-validator";

export class CheckoutSession_APIInputDTO {
  @IsString()
  @IsNotEmpty()
  purchaserName: string;

  @IsString()
  @IsOptional()
  discountCode?: string;

  @IsDateString()
  @IsNotEmpty()
  @Validate(MinAgeValidator, [13], { message: "purchaser must be at least 13 years old" })
  purchaserDOB: string;

  @IsString()
  @IsNotEmpty()
  @Validate(PhoneNumberValidator, { message: "invalid phone number" })
  purchaserPhone: string;

  @IsString()
  @IsNotEmpty()
  planId: string;

  @IsBoolean()
  @IsOptional()
  isFromSalesFunnel?: boolean;
}
