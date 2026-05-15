import { PaymentMethod } from "@prisma/client";
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class PaymentOverview_APIOutputDTO {
  @IsOptional()
  @IsString()
  discountInfo: string | null;

  @IsNotEmpty()
  @IsInt()
  amount: number;

  @IsNotEmpty()
  @IsEnum(PaymentMethod)
  method: PaymentMethod;
}
