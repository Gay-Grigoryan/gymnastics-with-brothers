import { CustomerReviewType } from "@prisma/client";
import { Type } from "class-transformer";
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from "class-validator";

export class CustomerReview_APIOutputDTO {
  @IsInt()
  @IsNotEmpty()
  id: number;

  @IsString()
  @IsNotEmpty()
  reviewerFullname: string;

  @IsEnum(CustomerReviewType)
  @IsNotEmpty()
  type: CustomerReviewType;

  @IsString()
  @IsOptional()
  body?: string;

  @IsInt()
  @IsOptional()
  @Max(5)
  @Min(0)
  rating?: number;

  @IsOptional()
  @IsString()
  videoS3Key?: string;

  @IsOptional()
  @IsString()
  avatarFilename?: string;
}

export class CustomerReview_APIQueryInputDTO {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  rows_per_page?: number;

  @IsEnum(CustomerReviewType)
  @IsOptional()
  type?: CustomerReviewType;
}
