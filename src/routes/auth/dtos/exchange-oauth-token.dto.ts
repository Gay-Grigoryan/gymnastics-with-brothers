import { IsNotEmpty, IsString } from "class-validator";

export class ExchangeOAuthToken_APIInputDTO {
  @IsString()
  @IsNotEmpty()
  deviceId: string;
}
