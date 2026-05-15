import { DiscountType } from "@prisma/client";

export interface DiscountCodeCreateInput {
  code: string;
  discountType: DiscountType;
  discountPercentage?: number;
  discountAmount?: number;
  startsAt?: string;
  expiresAt?: string;
  usageLimit?: number;
  isActive: boolean;
}

export interface DiscountCodeUpdateInput {
  id: string;
  code?: string;
  discountType?: DiscountType;
  discountAmount?: number;
  discountPercentage?: number;
  startsAt?: string;
  expiresAt?: string;
  usageLimit?: number;
  isActive?: boolean;
}

export interface GetDiscountCodesInput {
  search?: string;
  isActive?: boolean;
  page?: number;
  rowsPerPage?: number;
}

export interface CalculateDiscountedAmountInput {
  discountType: DiscountType;
  amountToApplyDiscountOn: number;
  discountPercentage: number | null;
  discountAmount: number | null;
}
