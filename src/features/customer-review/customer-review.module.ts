import { Module } from "@nestjs/common";
import { DBModule } from "@/db/db.module";
import { CustomerReviewService } from "@/features/customer-review/customer-review.service";

@Module({
  imports: [DBModule],
  providers: [CustomerReviewService],
  exports: [CustomerReviewService]
})
export class CustomerReview {}
