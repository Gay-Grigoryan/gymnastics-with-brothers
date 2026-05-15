import { CUSTOMER_REVIEW_EXCEPTION_CODE_PREFIX, InternalException } from "@/utils/exceptions";

export class CustomerReviewsGetFailedExceptions extends InternalException {
  constructor() {
    super("Failed to get client reviews", CUSTOMER_REVIEW_EXCEPTION_CODE_PREFIX + 1);
  }
}
