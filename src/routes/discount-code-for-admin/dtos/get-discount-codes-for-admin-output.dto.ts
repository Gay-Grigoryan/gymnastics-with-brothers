import { IsArray, IsInt, IsNotEmpty, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import { DiscountCodeForAdmin_APIOutputDTO } from "@/routes/discount-code-for-admin/dtos/discount-code-for-admin-output.dto";

export class DiscountCodeForAdminCountsPerStatus_APIOutputDTO {
  @IsInt()
  @IsNotEmpty()
  all: number;

  @IsInt()
  @IsNotEmpty()
  active: number;

  @IsInt()
  @IsNotEmpty()
  inactive: number;
}

export class DiscountCodesForAdmin_APIOutputDTO {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DiscountCodeForAdmin_APIOutputDTO)
  items: DiscountCodeForAdmin_APIOutputDTO[];

  @IsNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => DiscountCodeForAdminCountsPerStatus_APIOutputDTO)
  counts: DiscountCodeForAdminCountsPerStatus_APIOutputDTO;
}
