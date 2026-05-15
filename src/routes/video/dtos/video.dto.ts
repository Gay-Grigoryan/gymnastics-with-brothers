import { IsString, IsNotEmpty } from "class-validator";

export class Preview_APIInputDTO {
  @IsString()
  @IsNotEmpty()
  videoKey: string;
}

export class Stream_APIInputDTO {
  @IsString()
  @IsNotEmpty()
  videoKey: string;
  @IsString()
  @IsNotEmpty()
  filePath: string;
}

export class Preview_APIOutputDTO {
  @IsString()
  @IsNotEmpty()
  contentType: string;
  @IsString()
  @IsNotEmpty()
  signedUrl: string;
}

export class Stream_APIOutputDTO {
  @IsString()
  @IsNotEmpty()
  contentType: string;
  @IsString()
  @IsNotEmpty()
  signedUrl: string;
}
