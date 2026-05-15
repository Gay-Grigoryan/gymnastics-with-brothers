import { User } from "@/common/decorators/user.decorator";
import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";
import { ClientService } from "@/features/client/client.service";
import { DiscountCodeService } from "@/features/discount-code/discount-code.service";
import { InvalidDiscountCodeException } from "@/features/discount-code/exceptions/discount-code.exception";
import { PaymentNotFoundException } from "@/features/payment/exceptions/payment.exception";
import {
  CheckoutSessionCreateFailedException,
  CheckoutSessionStatusUpdateFailedException
} from "@/features/payment/exceptions/stripe.exception";
import { PaymentService } from "@/features/payment/services/payment.service";
import { StripeService } from "@/features/payment/services/stripe.service";
import { PlanAlreadyPurchasedException, PlanNotFoundException } from "@/features/plan/exceptions/plan.exception";
import { PlanService } from "@/features/plan/plan.service";
import { CheckoutSession_APIInputDTO } from "@/routes/payment/dtos/create-stripe-checkout-session.dto";
import {
  Body,
  ConflictException,
  Controller,
  Get,
  Headers,
  HttpStatus,
  InternalServerErrorException,
  NotAcceptableException,
  NotFoundException,
  Post,
  Query,
  Req,
  Res,
  UseGuards
} from "@nestjs/common";
import { PaymentStatus } from "@prisma/client";
import { Request, Response } from "express";
import { Logger } from "@nestjs/common";
import Stripe from "stripe";
import { AuthUser } from "@/common/types/auth.types";
import { ConfigService } from "@nestjs/config";
import { applyPercentageDiscount } from "@/utils/currency";
import { SALES_FUNNEL_DISCOUNT_RATE } from "@/common/constants/discount.constants";

@Controller("payments")
export class PaymentController {
  private readonly logger = new Logger(PaymentController.name);
  private readonly CLIENT_HOST: string;

  constructor(
    private readonly stripeService: StripeService,
    private readonly paymentService: PaymentService,
    private readonly clientService: ClientService,
    private readonly configService: ConfigService,
    private readonly planService: PlanService,
    private readonly discountCodeService: DiscountCodeService
  ) {
    this.CLIENT_HOST = this.configService.get<string>("CLIENT_HOST")!;
  }

  @UseGuards(JwtAuthGuard)
  @Post("stripe/checkout-sessions")
  async API_createCheckoutSession(
    @Body() { discountCode: payloadDiscountCodeString, isFromSalesFunnel, ...payload }: CheckoutSession_APIInputDTO,
    @User() user: AuthUser
  ) {
    try {
      await this.paymentService.invalidatePendingPaymentForUser(user.id);

      const clientPlan = await this.clientService.getClientPlan(user.id);
      if (clientPlan) {
        throw new PlanAlreadyPurchasedException();
      }

      const targetPlan = await this.planService.getById(payload.planId);
      if (!targetPlan) {
        throw new PlanNotFoundException();
      }

      let amount = targetPlan.currentPrice;

      if (isFromSalesFunnel) {
        amount = applyPercentageDiscount(amount, SALES_FUNNEL_DISCOUNT_RATE);
      }

      const discountCode = payloadDiscountCodeString ? await this.discountCodeService.getByCode(payloadDiscountCodeString) : null;

      if (payloadDiscountCodeString) {
        if (!discountCode) {
          throw new InvalidDiscountCodeException();
        }

        await this.discountCodeService.assert_validateDiscountCode(discountCode, amount);

        amount = this.discountCodeService.calculateDiscountedAmount({
          discountType: discountCode.discountType,
          discountAmount: discountCode.discountAmount,
          discountPercentage: discountCode.discountPercentage,
          amountToApplyDiscountOn: amount
        });
      }

      const session = await this.stripeService.createCheckoutSession({
        items: [
          {
            name: targetPlan.title,
            amountInCents: amount,
            quantity: 1
          }
        ]
      });

      await this.paymentService.createPayment({
        ...payload,
        amount,
        stripeSessionId: session.id,
        discountCode,
        salesFunnelDiscountPercentage: isFromSalesFunnel ? SALES_FUNNEL_DISCOUNT_RATE : null,
        clientId: user.id
      });

      return { sessionURL: session.url };
    } catch (ex: unknown) {
      // eslint-disable-next-line no-console
      console.error(ex);

      if (ex instanceof InvalidDiscountCodeException) {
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

      if (ex instanceof PlanAlreadyPurchasedException) {
        throw new ConflictException({
          code: ex.code,
          message: ex.message
        });
      }

      const failedException = new CheckoutSessionCreateFailedException();
      throw new InternalServerErrorException({
        code: failedException.code,
        message: failedException.message
      });
    }
  }

  @Post("stripe/checkout-sessions/webhook")
  async API_handleCheckoutSessionWebhook(
    @Req() req: Request,
    @Res() res: Response,
    @Headers("stripe-signature") signature: string
  ) {
    try {
      const event = this.stripeService.constructWebhookSecret(req.body, signature);
      this.logger.log(`✅ Received Stripe event: ${event.type}`);

      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object as Stripe.Checkout.Session;
          const stripeSessionId = session.id;

          const payment = await this.paymentService.getPaymentBySessionId(stripeSessionId);
          if (!payment || payment.status !== PaymentStatus.pending) {
            this.logger.warn(`Payment not found or already handled for session ${stripeSessionId}`);
            break;
          }

          await this.paymentService.updatePaymentStatus(stripeSessionId, PaymentStatus.completed);

          if (payment.paymentForPlan && payment.client) {
            await this.clientService.assignPlanToClient({
              clientId: payment.client.id,
              planId: payment.paymentForPlan.planId,
              paymentId: payment.id
            });

            this.paymentService.sendPlanPurchaseEmail(
              payment.client.asUser.name,
              payment.client.asUser.email,
              payment.paymentForPlan.planId
            );
          }

          if (payment.discountCodeId) {
            await this.discountCodeService.useDiscountCode(payment.discountCodeId);
          }

          break;
        }

        case "checkout.session.expired": {
          const session = event.data.object as Stripe.Checkout.Session;
          const stripeSessionId = session.id;
          await this.paymentService.updatePaymentStatus(stripeSessionId, PaymentStatus.expired);
          break;
        }

        default:
          this.logger.log(`Unhandled Stripe event type: ${event.type}`);
      }

      res.status(HttpStatus.OK).send("ok");
    } catch (err: any) {
      this.logger.error(`❌ Webhook verification failed: ${err.message}`);
      res.status(HttpStatus.BAD_REQUEST).send(`Webhook Error: ${err.message}`);
    }
  }

  @Get("stripe/checkout-sessions/success")
  async API_checkoutSessionSuccess(@Res() response: Response, @Query("session_id") sessionId: string) {
    try {
      const payment = await this.paymentService.getPaymentBySessionId(sessionId);

      if (!payment) {
        throw new PaymentNotFoundException();
      }

      response.redirect(`${this.CLIENT_HOST}/stripe/checkout-session/success`);
    } catch (ex: unknown) {
      if (ex instanceof PaymentNotFoundException) {
        throw new NotFoundException({
          code: ex.code,
          message: ex.message
        });
      }

      // eslint-disable-next-line no-console
      console.error(ex);

      const exception = new CheckoutSessionStatusUpdateFailedException();
      throw new InternalServerErrorException({
        code: exception.code,
        message: exception.message
      });
    }
  }

  @Get("stripe/checkout-sessions/cancel")
  async API_checkoutSessionCancel(@Res() response: Response, @Query("session_id") sessionId: string) {
    try {
      const payment = await this.paymentService.getPaymentBySessionId(sessionId);

      if (!payment || payment.status !== PaymentStatus.pending) {
        throw new PaymentNotFoundException();
      }

      await this.paymentService.updatePaymentStatus(sessionId, PaymentStatus.cancelled);
      response.redirect(`${this.CLIENT_HOST}/stripe/checkout-session/cancel`);
    } catch (ex: unknown) {
      if (ex instanceof PaymentNotFoundException) {
        throw new NotFoundException({
          code: ex.code,
          message: ex.message
        });
      }

      // eslint-disable-next-line no-console
      console.error(ex);

      const exception = new CheckoutSessionStatusUpdateFailedException();
      throw new InternalServerErrorException({
        code: exception.code,
        message: exception.message
      });
    }
  }
}
