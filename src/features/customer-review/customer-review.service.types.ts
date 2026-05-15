import { CustomerReviewType } from "@prisma/client";

export interface CustomerReviewsGetInput {
  type?: CustomerReviewType;
  rowsPerPage?: number;
}
