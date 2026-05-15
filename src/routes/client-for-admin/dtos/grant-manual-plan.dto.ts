import { MinAgeValidator } from "@/common/validators/min-age.validator";
import { PhoneNumberValidator } from "@/common/validators/phone-number.validator";
import { IsDateString, IsInt, IsNotEmpty, IsString, Min, Validate } from "class-validator";

export class GrantManualPlan_APIInputDTO {
  @IsString()
  @IsNotEmpty()
  planId: string;

  @IsInt()
  @IsNotEmpty()
  @Min(0)
  amount: number;

  @IsString()
  @IsNotEmpty()
  purchaserName: string;

  @IsDateString()
  @IsNotEmpty()
  @Validate(MinAgeValidator, [13], { message: "purchaser must be at least 13 years old" })
  purchaserDOB: string;

  @IsString()
  @IsNotEmpty()
  @Validate(PhoneNumberValidator, { message: "invalid phone number" })
  purchaserPhone: string;
}
