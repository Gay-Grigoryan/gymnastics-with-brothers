import { DiscountCode, DiscountType } from "@prisma/client";

export function resolveDiscountInfo(
  code: Pick<DiscountCode, "code" | "discountType" | "discountAmount" | "discountPercentage">
): string {
  if (code.discountType === DiscountType.fixedAmount && code.discountAmount) {
    const amountInDollars = (code.discountAmount / 100).toFixed(2);

    return `${code.code}, -$${amountInDollars}`;
  }

  if (code.discountType === DiscountType.percentage && code.discountPercentage) {
    return `${code.code}, -${code.discountPercentage}%`;
  }

  return code.code;
}
