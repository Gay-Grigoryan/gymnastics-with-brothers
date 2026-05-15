import { DbService } from "@/db/db.service";
import { Injectable, Logger } from "@nestjs/common";
import { ClientDeletionFailedException, ClientPlanUpgradeFailedException } from "@/features/client/exceptions/client.exception";
import { ResendService } from "@/features/resend/resend.service";
import { getAccountPermanentlyDeletedEmailHtml } from "@/common/email-templates/account-permanent-deletion-email.template";
import { getAccountDeletionEmailHtml } from "@/common/email-templates/account-deletion-email.template";
import { ClientExpanded, clientInclude } from "@/features/client/client.prisma";
import { AssignPlanToClientInput, UpgradePlanInput } from "@/features/client/client.service.types";
import { StripeService } from "@/features/payment/services/stripe.service";
import { PaymentService } from "@/features/payment/services/payment.service";

@Injectable()
export class ClientService {
  private readonly deletionDelayMs: number;
  private readonly logger = new Logger(ClientService.name);

  constructor(
    private readonly dbService: DbService,
    private readonly stripeService: StripeService,
    private readonly paymentService: PaymentService,
    private readonly resendService: ResendService
  ) {
    this.deletionDelayMs = Number(process.env.CLIENT_DELETION_DELAY_MS) || 30 * 24 * 60 * 1000;
  }

  public async getClientFullInfo(clientId: string) {
    return await this.dbService.client.findUnique({
      where: { id: clientId },
      include: clientInclude
    });
  }

  public async getClientPlan(clientId: string) {
    const clientPlan = await this.dbService.clientPlan.findUnique({
      where: { clientId },
      include: {
        plan: {
          select: {
            id: true,
            level: true
          }
        },
        payment: {
          select: {
            purchaserName: true,
            purchaserPhone: true,
            purchaserDOB: true
          }
        }
      }
    });

    return clientPlan;
  }

  public async upgradePlan({ targetPlan, amountToPay: amountInCents, ...input }: UpgradePlanInput) {
    try {
      const stripeSession = await this.stripeService.createCheckoutSession({
        items: [
          {
            name: `Upgrade to ${targetPlan.title} Plan`,
            amountInCents,
            quantity: 1
          }
        ]
      });

      await this.paymentService.createPayment({
        ...input,
        discountCode: null,
        salesFunnelDiscountPercentage: null,
        stripeSessionId: stripeSession.id,
        amount: amountInCents,
        planId: targetPlan.id
      });

      return stripeSession.url;
    } catch {
      throw new ClientPlanUpgradeFailedException();
    }
  }

  public async scheduleClientDeletion(clientId: string) {
    try {
      const client = await this.dbService.$transaction(async prisma => {
        await this.dbService.userSession.deleteMany({
          where: { userId: clientId }
        });

        const deletionDate = new Date(Date.now() + this.deletionDelayMs);
        return await prisma.client.update({
          where: { id: clientId },
          data: { data_deletion_scheduled_for: deletionDate.toISOString() },
          include: { asUser: true }
        });
      });

      const html = getAccountDeletionEmailHtml(client.asUser.name, this.deletionDelayMs);

      this.resendService
        .sendEmail({
          receiver: client.asUser.email,
          subject: "Account Deletion Scheduled",
          content: html
        })
        .catch(err => {
          this.logger.error("Failed to send account deletion email:", err);
        });
    } catch {
      throw new ClientDeletionFailedException();
    }
  }

  public async permanentlyDeleteExpiredClients() {
    try {
      const now = new Date();

      const clientsToDelete = await this.dbService.client.findMany({
        where: { data_deletion_scheduled_for: { lte: now.toISOString() } },
        select: {
          id: true,
          asUser: true
        }
      });

      if (clientsToDelete.length === 0) return;

      const clientIds = clientsToDelete.map(client => client.id);

      await this.dbService.user.deleteMany({
        where: { id: { in: clientIds } }
      });

      clientsToDelete.map(async client => {
        const html = getAccountPermanentlyDeletedEmailHtml(client.asUser.name, client.asUser.email);

        this.resendService
          .sendEmail({
            subject: "Your account has been permanently deleted",
            content: html,
            receiver: client.asUser.email
          })
          .catch(err => {
            this.logger.error("Failed to send account deletion email:", err);
          });
      });
    } catch {
      throw new ClientDeletionFailedException();
    }
  }

  public async assignPlanToClient({ clientId, planId, paymentId }: AssignPlanToClientInput) {
    await this.dbService.clientPlan.upsert({
      where: { clientId },
      update: { planId, paymentId },
      create: {
        clientId,
        planId,
        paymentId
      }
    });
  }

  static transformForAPI({ purchasedPlan, ...client }: ClientExpanded) {
    return {
      id: client.id,
      name: client.asUser.name,
      phone: purchasedPlan?.payment?.purchaserPhone,
      email: client.asUser.email,
      status: client.status,
      plan: purchasedPlan && {
        ...purchasedPlan.plan,
        payment: purchasedPlan.payment,
        purchaseDate: purchasedPlan.createdAt
      }
    };
  }
}
