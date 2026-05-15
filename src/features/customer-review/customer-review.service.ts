import { DbService } from "@/db/db.service";
import { Injectable } from "@nestjs/common";
import { CustomerReviewsGetInput } from "@/features/customer-review/customer-review.service.types";
import { Prisma } from "@prisma/client";

@Injectable()
export class CustomerReviewService {
  constructor(private readonly dbService: DbService) {}

  async getCustomerReviews({ type, rowsPerPage }: CustomerReviewsGetInput) {
    const whereInput: Prisma.CustomerReviewWhereInput = {
      ...(type && { type })
    };

    return this.dbService.customerReview.findMany({
      where: whereInput,
      ...(rowsPerPage ? { take: Number(rowsPerPage) } : {}),
      orderBy: { displayOrder: "asc" }
    });
  }
}
