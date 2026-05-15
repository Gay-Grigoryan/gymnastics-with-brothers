import { UtilsService } from "@/utils/utils.service";
import { Controller, Get, InternalServerErrorException, Query } from "@nestjs/common";
import { CustomerReviewService } from "@/features/customer-review/customer-review.service";
import { CustomerReviewsGetFailedExceptions } from "@/features/customer-review/exceptions/customer-review.exception";
import { CustomerReview_APIOutputDTO, CustomerReview_APIQueryInputDTO } from "@/routes/customer-review/dtos/customer-review.dto";

@Controller("customer-reviews")
export class CustomerReviewController {
  constructor(
    private readonly CustomerReviewService: CustomerReviewService,
    private readonly utilsService: UtilsService
  ) {}

  @Get()
  async API_getCustomerReviews(@Query() { type, rows_per_page: rowsPerPage }: CustomerReview_APIQueryInputDTO) {
    try {
      const reviews = await this.CustomerReviewService.getCustomerReviews({ type, rowsPerPage });

      const result = await Promise.all(
        reviews.map(review =>
          this.utilsService.parseAndValidate<CustomerReview_APIOutputDTO>(review, CustomerReview_APIOutputDTO)
        )
      );

      return { items: result };
    } catch (ex: unknown) {
      const failureException = new CustomerReviewsGetFailedExceptions();

      throw new InternalServerErrorException({
        code: failureException.code,
        message: failureException.message
      });
    }
  }
}
