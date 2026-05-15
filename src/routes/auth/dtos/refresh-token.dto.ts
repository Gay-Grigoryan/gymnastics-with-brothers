import { IsNotEmpty, IsString } from "class-validator";

export class RefreshTokenDTO {
  @IsString()
  @IsNotEmpty({ message: "Refresh token must not be empty" })
  refreshToken: string;
}
