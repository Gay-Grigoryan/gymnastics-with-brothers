import { DiscountCode_APIOutputDTO } from "@/routes/discount-code/dtos/discount-code-output.dto";
import { DATE_FORMAT } from "@/utils/date";
import { Transform } from "class-transformer";
import { IsNotEmpty, IsInt, IsOptional, IsString } from "class-validator";
import { format } from "date-fns";

export class DiscountCodeForAdmin_APIOutputDTO extends DiscountCode_APIOutputDTO {
  @IsString()
  @IsOptional()
  @Transform(({ value }) =>
    value ? (value instanceof Date ? format(value, DATE_FORMAT) : format(new Date(value), DATE_FORMAT)) : null
  )
  startsAt: string | null;

  @IsNotEmpty()
  isActive: boolean;

  @IsString()
  @IsOptional()
  @Transform(({ value }) =>
    value ? (value instanceof Date ? format(value, DATE_FORMAT) : format(new Date(value), DATE_FORMAT)) : null
  )
  expiresAt: string | null;

  @IsInt()
  @IsOptional()
  usageLimit: number | null;

  @IsInt()
  @IsNotEmpty()
  usageCount: number;
}
