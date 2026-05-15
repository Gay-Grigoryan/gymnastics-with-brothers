import { Module } from "@nestjs/common";
import { CustomerReview as Feature_CustomerReview } from "@/features/customer-review/customer-review.module";
import { CustomerReviewController } from "@/routes/customer-review/customer-review.controller";

@Module({
  imports: [Feature_CustomerReview],
  controllers: [CustomerReviewController]
})
export class CustomerReview {}
