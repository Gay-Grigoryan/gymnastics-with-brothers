import { ClientStatus } from "@prisma/client";
import { IsEnum, IsNotEmpty } from "class-validator";

export class UpdateClientStatus_APIInputDTO {
  @IsEnum(ClientStatus)
  @IsNotEmpty()
  status: ClientStatus;
}
