import { DbService } from "@/db/db.service";
import { Injectable } from "@nestjs/common";
import {
  DiscountCodeCreateInput,
  DiscountCodeUpdateInput,
  GetDiscountCodesInput
} from "@/features/discount-code-for-admin/discount-code-for-admin.types";
import {
  InvalidDatesException,
  DiscountCodeAlreadyExistsException,
  DiscountCodeDeleteFailedException,
  DiscountCodeForAdminAddFailedException,
  DiscountCodeForAdminGetFailedException,
  DiscountCodeNotFoundException,
  InvalidUsageLimitException,
  DiscountCodeUpdateFailedException,
  InvalidDiscountConfigurationException
} from "@/features/discount-code-for-admin/exceptions/discount-code-for-admin.exception";
import { DiscountCode, DiscountType, Prisma } from "@prisma/client";
import { DiscountCodeService } from "@/features/discount-code/discount-code.service";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { UNIQUE_CONSTRAINT_VIOLATION } from "@/common/prisma-error-codes";
import { getTodayUTCDate } from "@/utils/date";

@Injectable()
export class DiscountCodeForAdminService {
  constructor(
    private readonly dbService: DbService,
    private readonly discountCodeService: DiscountCodeService
  ) {}

  async createDiscountCode(input: DiscountCodeCreateInput) {
    try {
      const startsAt = input.startsAt ? new Date(input.startsAt) : null;
      const expiresAt = input.expiresAt ? new Date(input.expiresAt) : null;

      const today = getTodayUTCDate();
      if ((startsAt && startsAt < today) || (expiresAt && expiresAt <= today)) {
        throw new InvalidDatesException();
      }

      this.assert_validateDateRange(startsAt, expiresAt);

      const createdDiscountCode = await this.dbService.discountCode.create({
        data: {
          ...input,

          startsAt,
          expiresAt
        }
      });

      return createdDiscountCode;
    } catch (ex: unknown) {
      if (ex instanceof PrismaClientKnownRequestError) {
        if (ex.code === UNIQUE_CONSTRAINT_VIOLATION) {
          throw new DiscountCodeAlreadyExistsException();
        }
      }

      if (ex instanceof InvalidDatesException) {
        throw ex;
      }

      throw new DiscountCodeForAdminAddFailedException();
    }
  }

  async getAllDiscountCodes({ search, isActive, page = 1, rowsPerPage = 10 }: GetDiscountCodesInput) {
    try {
      const conditions: Prisma.DiscountCodeWhereInput = {
        ...(search && { code: { contains: search } })
      };

      const skip = (page - 1) * rowsPerPage;

      const [discountCodes, allCount, activeCount, inactiveCount] = await Promise.all([
        this.dbService.discountCode.findMany({
          where: {
            ...conditions,
            isActive
          },
          orderBy: { createdAt: "desc" },
          skip,
          take: rowsPerPage
        }),
        this.dbService.discountCode.count({ where: conditions }),
        this.dbService.discountCode.count({ where: { ...conditions, isActive: true } }),
        this.dbService.discountCode.count({ where: { ...conditions, isActive: false } })
      ]);

      const totalPages = Math.ceil(allCount / rowsPerPage);

      return {
        discountCodes,
        allCount,
        activeCount,
        inactiveCount,
        totalPages,
        page
      };
    } catch {
      throw new DiscountCodeForAdminGetFailedException();
    }
  }

  async updateDiscountCode(input: DiscountCodeUpdateInput) {
    try {
      const existingCode = await this.discountCodeService.getById(input.id);
      if (!existingCode) throw new DiscountCodeNotFoundException();

      const { discountAmount, discountPercentage } = this.resolveDiscountValues(input, existingCode);

      const inputStartsAt = input.startsAt ? new Date(input.startsAt) : null;
      const inputExpiresAt = input.expiresAt ? new Date(input.expiresAt) : null;

      const today = getTodayUTCDate();
      if (
        (inputStartsAt && inputStartsAt < today && inputStartsAt.getTime() !== existingCode.startsAt?.getTime()) ||
        (inputExpiresAt && inputExpiresAt <= today && inputExpiresAt.getTime() !== existingCode.expiresAt?.getTime())
      ) {
        throw new InvalidDatesException();
      }

      const effectiveStartsAt = inputStartsAt ?? existingCode.startsAt;
      const effectiveExpiresAt = inputExpiresAt ?? existingCode.expiresAt;
      this.assert_validateDateRange(effectiveStartsAt, effectiveExpiresAt);

      if (input.usageLimit && input.usageLimit < existingCode.usageCount) {
        throw new InvalidUsageLimitException();
      }

      const updatePayload: Prisma.DiscountCodeUpdateInput = {
        ...input,
        discountAmount,
        discountPercentage,
        startsAt: effectiveStartsAt,
        expiresAt: effectiveExpiresAt
      };

      const updatedCode = await this.dbService.discountCode.update({
        where: { id: input.id },
        data: updatePayload
      });

      return updatedCode;
    } catch (ex: unknown) {
      if (ex instanceof PrismaClientKnownRequestError && ex.code === UNIQUE_CONSTRAINT_VIOLATION) {
        throw new DiscountCodeAlreadyExistsException();
      }

      if (
        ex instanceof DiscountCodeNotFoundException ||
        ex instanceof InvalidUsageLimitException ||
        ex instanceof InvalidDatesException ||
        ex instanceof InvalidDiscountConfigurationException
      ) {
        throw ex;
      }

      throw new DiscountCodeUpdateFailedException();
    }
  }

  async deleteDiscountCode(id: string) {
    try {
      const existingCode = await this.discountCodeService.getById(id);

      if (!existingCode) {
        throw new DiscountCodeNotFoundException();
      }

      await this.dbService.discountCode.delete({
        where: { id: existingCode.id }
      });
    } catch (ex: unknown) {
      if (ex instanceof DiscountCodeNotFoundException) {
        throw ex;
      }
      throw new DiscountCodeDeleteFailedException();
    }
  }

  private assert_validateDateRange(startsAt: Date | null, expiresAt: Date | null) {
    if (startsAt && expiresAt && startsAt >= expiresAt) {
      throw new InvalidDatesException();
    }
  }

  private resolveDiscountValues(
    input: DiscountCodeUpdateInput,
    existingCode: DiscountCode
  ): {
    discountAmount: number | null;
    discountPercentage: number | null;
  } {
    const effectiveType = input.discountType ?? existingCode.discountType;

    let discountAmount: number | null = existingCode.discountAmount ?? null;
    let discountPercentage: number | null = existingCode.discountPercentage ?? null;

    if (effectiveType === DiscountType.fixedAmount) {
      if (input.discountAmount != null) {
        discountAmount = input.discountAmount;
      } else if (input.discountType && input.discountType !== existingCode.discountType) {
        throw new InvalidDiscountConfigurationException("Discount amount is required for fixed amount type");
      }
      discountPercentage = null;
    }

    if (effectiveType === DiscountType.percentage) {
      if (input.discountPercentage != null) {
        discountPercentage = input.discountPercentage;
      } else if (input.discountType && input.discountType !== existingCode.discountType) {
        throw new InvalidDiscountConfigurationException("Discount percentage is required for percentage type");
      }
      discountAmount = null;
    }

    return { discountAmount, discountPercentage };
  }
}
