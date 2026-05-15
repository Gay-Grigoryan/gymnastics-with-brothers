import { IsArray, IsInt, IsNotEmpty, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import { Client_APIOutputDto } from "@/routes/client/dtos/client-output.dto";

export class ClientForAdminCountsPerStatus_APIOutputDTO {
  @IsInt()
  @IsNotEmpty()
  all: number;

  @IsInt()
  @IsNotEmpty()
  active: number;

  @IsInt()
  @IsNotEmpty()
  inactive: number;

  @IsInt()
  @IsNotEmpty()
  manual: number;
}

export class ClientsForAdmin_APIOutputDTO {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => Client_APIOutputDto)
  items: Client_APIOutputDto[];

  @IsNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => ClientForAdminCountsPerStatus_APIOutputDTO)
  counts: ClientForAdminCountsPerStatus_APIOutputDTO;
}
