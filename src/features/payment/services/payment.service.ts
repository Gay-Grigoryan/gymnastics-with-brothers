import { DbService } from "@/db/db.service";
import { PaymentCreateInput } from "@/features/payment/types/payment.service.types";
import { Injectable, Logger } from "@nestjs/common";
import { PaymentStatus } from "@prisma/client";
import { StripeService } from "@/features/payment/services/stripe.service";
import { resolveDiscountInfo } from "@/utils/discount";
import { getCompleteSystemPlanEmailHtml } from "@/common/email-templates/complete-system-plan-email.template";
import { getMentorshipPlanEmailHtml } from "@/common/email-templates/mentorship-plan-email.template";
import { getFoundationPlanEmailHtml } from "@/common/email-templates/foundation-plan-email.template";
import { ResendService } from "@/features/resend/resend.service";

const planEmailTemplateMap = {
  "d290f1ee-6c54-4b01-90e6-d701748f0851": getMentorshipPlanEmailHtml,
  "b10a9c4c-3ff1-4b56-8bc9-83fbb9c73210": getFoundationPlanEmailHtml,
  "c88f74a0-5f85-4e2a-83c1-83629bdf3c83": getCompleteSystemPlanEmailHtml
};

@Injectable()
export class PaymentService {
  private readonly logger = new Logger(PaymentService.name);

  constructor(
    private readonly dbService: DbService,
    private readonly stripeService: StripeService,
    private readonly resendService: ResendService
  ) {}

  public async getPaymentBySessionId(stripeSessionId: string) {
    return await this.dbService.payment.findUnique({
      where: { stripeSessionId },
      include: { client: { include: { asUser: true } }, paymentForPlan: true }
    });
  }

  public async createPayment({
    planId,
    purchaserDOB,
    discountCode,
    salesFunnelDiscountPercentage,
    stripeSessionId,
    ...input
  }: PaymentCreateInput) {
    return await this.dbService.$transaction(async prisma => {
      return await prisma.payment.create({
        data: {
          ...input,
          ...(stripeSessionId && { stripeSessionId }),
          ...(salesFunnelDiscountPercentage && {
            salesFunnelDiscountInfo: salesFunnelDiscountPercentage + "%"
          }),
          ...(discountCode && {
            discountInfo: resolveDiscountInfo(discountCode),
            discountCodeId: discountCode.id
          }),
          paymentForPlan: {
            create: {
              planId
            }
          },
          purchaserDOB: new Date(purchaserDOB)
        }
      });
    });
  }

  public async invalidatePendingPaymentForUser(clientId: string): Promise<void> {
    const pendingPayments = await this.dbService.payment.findMany({
      where: {
        clientId,
        status: PaymentStatus.pending
      },
      select: {
        id: true,
        stripeSessionId: true
      }
    });

    if (pendingPayments.length === 0) {
      return;
    }

    this.logger.log(`Found ${pendingPayments.length} pending payment(s) for client ${clientId}. Invalidating them.`);

    for (const payment of pendingPayments) {
      const { id, stripeSessionId } = payment;

      if (stripeSessionId) {
        this.logger.log(`Expiring Stripe checkout session ${stripeSessionId} for client ${clientId}`);
        await this.stripeService.invalidateCheckoutSession(stripeSessionId);
      } else {
        this.logger.warn(`Pending payment ${id} for client ${clientId} has no Stripe session id`);
      }

      await this.dbService.payment.update({
        where: { id },
        data: { status: PaymentStatus.cancelled }
      });

      this.logger.log(`Marked payment ${id} as cancelled for client ${clientId}`);
    }
  }

  public async updatePaymentStatus(stripeSessionId: string, status: PaymentStatus) {
    return await this.dbService.payment.update({
      where: { stripeSessionId },
      data: { status }
    });
  }

  sendPlanPurchaseEmail(name: string, email: string, planId: string) {
    const emailTemplateFn = planEmailTemplateMap[planId];

    const htmlContent = emailTemplateFn(name);

    this.resendService
      .sendEmail({
        subject: "Your Plan Purchase Confirmation",
        content: htmlContent,
        receiver: email
      })
      .catch(err => {
        this.logger.error("Failed to send plan purchase email:", err);
      });
  }
}
