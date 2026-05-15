import { User } from "@/common/decorators/user.decorator";
import { AuthUser } from "@/common/types/auth.types";
import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";
import { ClientNotFoundException } from "@/features/client-for-admin/exceptions";
import { ClientService } from "@/features/client/client.service";
import {
  ClientDeletionFailedException,
  ClientGetFailedException,
  ClientPlanUpgradeFailedException
} from "@/features/client/exceptions/client.exception";
import { ClientGuard } from "@/features/client/guards/client.guard";
import { PaidClientGuard } from "@/features/client/guards/paid-client.guard";
import { PaymentService } from "@/features/payment/services/payment.service";
import { TargetPlanNotAllowedForUpgradeException, PlanNotFoundException } from "@/features/plan/exceptions/plan.exception";
import { PlanService } from "@/features/plan/plan.service";
import { Client_APIOutputDto } from "@/routes/client/dtos/client-output.dto";
import { UpgradePlan_APIInputDTO } from "@/routes/client/dtos/upgrade-plan.dto";
import { UtilsService } from "@/utils/utils.service";
import {
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  NotAcceptableException,
  NotFoundException,
  Post,
  UseGuards
} from "@nestjs/common";

@Controller("clients")
export class ClientController {
  constructor(
    private readonly clientService: ClientService,
    private readonly utilsService: UtilsService,
    private readonly planService: PlanService,
    private readonly paymentService: PaymentService
  ) {}

  @UseGuards(JwtAuthGuard, ClientGuard)
  @Get("me")
  async API_getClientInfo(@User() user: AuthUser) {
    try {
      const clientFullInfo = await this.clientService.getClientFullInfo(user.id);

      if (!clientFullInfo) {
        throw new ClientNotFoundException();
      }

      return await this.utilsService.parseAndValidate<Client_APIOutputDto>(
        ClientService.transformForAPI(clientFullInfo),
        Client_APIOutputDto
      );
    } catch (ex: unknown) {
      const failedException = new ClientGetFailedException();

      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }

  @UseGuards(JwtAuthGuard, ClientGuard, PaidClientGuard)
  @Post("me/plan/upgrade")
  async API_upgradeClientPlan(@User() user: AuthUser, @Body() { targetPlanId }: UpgradePlan_APIInputDTO) {
    try {
      await this.paymentService.invalidatePendingPaymentForUser(user.id);

      const targetPlan = await this.planService.getById(targetPlanId);
      if (!targetPlan) {
        throw new PlanNotFoundException();
      }

      const clientPlan = await this.clientService.getClientPlan(user.id);
      this.planService.assert_checkTargetPlanIsHigherThanCurrent(clientPlan!.plan.level, targetPlan.level);

      const upgradeRules = await this.planService.getUpgradeRulesByPlans(clientPlan!.plan.id, targetPlan.id);

      const amountToPay = targetPlan.currentPrice - (upgradeRules?.discountAmount || 0);
      if (amountToPay < 0) {
        throw new ClientPlanUpgradeFailedException();
      }

      const paymentForOldPlan = clientPlan!.payment;

      const stripeCheckoutSessionURL = await this.clientService.upgradePlan({
        clientId: user.id,
        targetPlan,
        purchaserName: paymentForOldPlan.purchaserName,
        purchaserDOB: paymentForOldPlan.purchaserDOB.toDateString(),
        purchaserPhone: paymentForOldPlan.purchaserPhone,
        amountToPay
      });

      return { stripeCheckoutSessionURL };
    } catch (ex: unknown) {
      if (ex instanceof TargetPlanNotAllowedForUpgradeException) {
        throw new NotAcceptableException({
          code: ex.code,
          message: ex.message
        });
      }

      if (ex instanceof PlanNotFoundException) {
        throw new NotFoundException({
          code: ex.code,
          message: ex.message
        });
      }

      const failedException = new ClientPlanUpgradeFailedException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }

  @Post("me/deletion")
  @UseGuards(JwtAuthGuard, ClientGuard)
  async API_scheduleAccountDeletion(@User() user: AuthUser) {
    try {
      await this.clientService.scheduleClientDeletion(user.id);
    } catch {
      const failedException = new ClientDeletionFailedException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }
}
