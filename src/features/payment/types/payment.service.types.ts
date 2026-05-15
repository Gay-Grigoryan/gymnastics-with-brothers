import { DiscountCode } from "@prisma/client";

export interface PaymentCreateInput {
  stripeSessionId?: string;
  clientId: string;
  planId: string;
  purchaserName: string;
  purchaserPhone: string;
  purchaserDOB: string;
  amount: number;
  discountCode: DiscountCode | null;
  salesFunnelDiscountPercentage: number | null;
}
