import { DiscountCode } from "@prisma/client";
import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";
import { ClientGuard } from "@/features/client/guards/client.guard";
import { Controller, Get, InternalServerErrorException, NotFoundException, Param, Query, UseGuards } from "@nestjs/common";
import { PlanService } from "@/features/plan/plan.service";
import {
  PlanNotFoundException,
  PlanPricingGetFailedException,
  PlansGetFailedException
} from "@/features/plan/exceptions/plan.exception";
import { DiscountCodeService } from "@/features/discount-code/discount-code.service";
import { UtilsService } from "@/utils/utils.service";
import { Plan_APIOutputDTO } from "@/routes/plan/dtos/plan-output.dto";
import { PlanPricing_APIOutputDTO } from "@/routes/plan/dtos/plan-pricing-output";
import { applyPercentageDiscount } from "@/utils/currency";
import { SALES_FUNNEL_DISCOUNT_RATE } from "@/common/constants/discount.constants";

@Controller("plans")
export class PlanController {
  constructor(
    private readonly planService: PlanService,
    private readonly discountCodeService: DiscountCodeService,
    private readonly utilsService: UtilsService
  ) {}

  @Get()
  async API_getPlans() {
    try {
      const plansFromDB = await this.planService.getPlans();

      return {
        items: await Promise.all(
          plansFromDB.map(plan => this.utilsService.parseAndValidate<Plan_APIOutputDTO>(plan, Plan_APIOutputDTO))
        )
      };
    } catch {
      const failedException = new PlansGetFailedException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }

  // @UseGuards(JwtAuthGuard, ClientGuard)
  @Get("/:id/pricing")
  async API_getPlanPricing(
    @Param("id") id: string,
    @Query("discountCode") queryDiscountCodeString?: string,
    @Query("isFromSalesFunnel") isFromSalesFunnel?: string
  ) {
    try {
      const shouldApplySalesFunnelDiscount = isFromSalesFunnel === "true";

      const targetPlan = await this.planService.getById(id);
      if (!targetPlan) throw new PlanNotFoundException();

      const targetPlanPrice = targetPlan.currentPrice;
      let discountedPrice = targetPlanPrice;

      if (shouldApplySalesFunnelDiscount) {
        discountedPrice = applyPercentageDiscount(discountedPrice, SALES_FUNNEL_DISCOUNT_RATE);
      }

      let discountCode: DiscountCode | null = queryDiscountCodeString
        ? await this.discountCodeService.getByCode(queryDiscountCodeString)
        : null;

      if (queryDiscountCodeString) {
        if (discountCode) {
          try {
            await this.discountCodeService.assert_validateDiscountCode(discountCode, discountedPrice);

            discountedPrice = this.discountCodeService.calculateDiscountedAmount({
              amountToApplyDiscountOn: discountedPrice,
              discountAmount: discountCode.discountAmount,
              discountPercentage: discountCode.discountPercentage,
              discountType: discountCode.discountType
            });
          } catch {
            discountCode = null;
            // Ignore invalid discount code errors
          }
        }
      }

      return await this.utilsService.parseAndValidate<PlanPricing_APIOutputDTO>(
        {
          currentPrice: targetPlanPrice,
          salesFunnelDiscountPercentage: shouldApplySalesFunnelDiscount ? SALES_FUNNEL_DISCOUNT_RATE : null,
          discountedPrice,
          discountCode
        },
        PlanPricing_APIOutputDTO
      );
    } catch (ex: unknown) {
      if (ex instanceof PlanNotFoundException) {
        throw new NotFoundException({
          code: ex.code,
          message: ex.message
        });
      }

      const failedException = new PlanPricingGetFailedException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }
}
