import { IsString, IsNotEmpty } from "class-validator";

export class AdminLogin_APIInputDTO {
  @IsString()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsNotEmpty()
  deviceId: string;
}
