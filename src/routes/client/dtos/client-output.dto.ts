import { ClientPlan_APIOutputDTO } from "@/routes/client/dtos/client-plan-output.dto";
import { ClientStatus } from "@prisma/client";
import { Type } from "class-transformer";
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, ValidateNested } from "class-validator";

export class Client_APIOutputDto {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  phone: string | null;

  @IsString()
  @IsEnum(ClientStatus)
  status: ClientStatus;

  @ValidateNested()
  @Type(() => ClientPlan_APIOutputDTO)
  @IsOptional()
  plan: ClientPlan_APIOutputDTO | null;
}
