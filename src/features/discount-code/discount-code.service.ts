import { DbService } from "@/db/db.service";
import { Injectable } from "@nestjs/common";
import { DiscountCode, DiscountType, PaymentStatus } from "@prisma/client";
import { InvalidDiscountCodeException } from "@/features/discount-code/exceptions/discount-code.exception";
import { applyFixedDiscount, applyPercentageDiscount } from "@/utils/currency";
import { CalculateDiscountedAmountInput } from "@/features/discount-code-for-admin/discount-code-for-admin.types";
import { getTodayUTCDate } from "@/utils/date";

@Injectable()
export class DiscountCodeService {
  constructor(private readonly dbService: DbService) {}

  public async getByCode(code: string) {
    const discountCode = await this.dbService.discountCode.findUnique({
      where: { code }
    });

    return discountCode;
  }

  public async getById(id: string) {
    const discountCode = await this.dbService.discountCode.findUnique({
      where: { id }
    });

    return discountCode;
  }

  public async getReservationCount(id: string) {
    return await this.dbService.payment.count({
      where: {
        discountCodeId: id,
        status: PaymentStatus.pending
      }
    });
  }

  public async assert_validateDiscountCode(discountCode: DiscountCode, amountApplyingOn: number): Promise<void> {
    const today = getTodayUTCDate();

    const reservationCount = await this.getReservationCount(discountCode.id);
    const isUsageExceeded = discountCode.usageLimit && discountCode.usageCount + reservationCount >= discountCode.usageLimit;

    const isInactiveByDate =
      (discountCode.startsAt && discountCode.startsAt > today) || (discountCode.expiresAt && discountCode.expiresAt < today);

    const inactiveStatus = !discountCode.isActive;

    const isInvalidAmountCondition =
      discountCode.discountType === DiscountType.fixedAmount &&
      discountCode.discountAmount &&
      amountApplyingOn < discountCode.discountAmount;

    if (inactiveStatus || isUsageExceeded || isInactiveByDate || isInvalidAmountCondition) {
      throw new InvalidDiscountCodeException();
    }
  }

  public calculateDiscountedAmount({
    discountType,
    amountToApplyDiscountOn,
    discountPercentage,
    discountAmount
  }: CalculateDiscountedAmountInput): number {
    if (discountType === DiscountType.percentage && discountPercentage && discountPercentage > 0) {
      return applyPercentageDiscount(amountToApplyDiscountOn, discountPercentage);
    }

    if (discountType === DiscountType.fixedAmount && discountAmount && discountAmount > 0) {
      return applyFixedDiscount(amountToApplyDiscountOn, discountAmount);
    }

    return amountToApplyDiscountOn;
  }

  public async useDiscountCode(id: string): Promise<void> {
    await this.dbService.discountCode.update({
      where: { id },
      data: {
        usageCount: { increment: 1 }
      }
    });
  }
}
