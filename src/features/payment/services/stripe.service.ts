import { CheckoutSessionCreateInput } from "@/features/payment/types/stripe.service.types";
import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import Stripe from "stripe";
import { CheckoutSessionInvalidationFailedException } from "@/features/payment/exceptions/stripe.exception";

@Injectable()
export class StripeService {
  private stripe: Stripe;
  private readonly DEFAULT_CURRENCY = "usd";
  private readonly SYSTEM_HOST: string;
  private readonly WEBHOOK_SECRET: string;
  private readonly CHECKOUT_EXPIRY_MINUTES: number;

  private readonly logger = new Logger(StripeService.name);

  constructor(private configService: ConfigService) {
    this.stripe = new Stripe(this.configService.get<string>("STRIPE_SECRET_KEY")!);
    this.WEBHOOK_SECRET = this.configService.get<string>("STRIPE_WEBHOOK_SECRET")!;
    this.SYSTEM_HOST = this.configService.get<string>("HOST")!;
    this.CHECKOUT_EXPIRY_MINUTES = Number(this.configService.get<number>("STRIPE_CHECKOUT_EXPIRY_MINUTES")) || 30;
  }

  public async createCheckoutSession({ items }: CheckoutSessionCreateInput) {
    const nowInSeconds = Math.floor(Date.now() / 1000);
    const expiresAt = nowInSeconds + this.CHECKOUT_EXPIRY_MINUTES * 60;

    const checkoutSession = await this.stripe.checkout.sessions.create({
      line_items: items.map(item => ({
        price_data: {
          currency: this.DEFAULT_CURRENCY,
          product_data: {
            name: item.name
          },
          unit_amount: item.amountInCents
        },
        quantity: item.quantity
      })),
      expires_at: expiresAt,
      payment_method_types: ["card"],
      mode: "payment",
      success_url: `${this.SYSTEM_HOST}/payments/stripe/checkout-sessions/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${this.SYSTEM_HOST}/payments/stripe/checkout-sessions/cancel?session_id={CHECKOUT_SESSION_ID}`
    });

    return checkoutSession;
  }

  public constructWebhookSecret(payload: Buffer, signature: string): Stripe.Event {
    return this.stripe.webhooks.constructEvent(payload, signature, this.WEBHOOK_SECRET);
  }

  public async invalidateCheckoutSession(sessionId: string): Promise<void> {
    try {
      await this.stripe.checkout.sessions.expire(sessionId);
      this.logger.log(`Expired Stripe checkout session ${sessionId}`);
    } catch (error) {
      this.logger.error(
        `Failed to expire Stripe checkout session ${sessionId}`,
        error instanceof Error ? error.stack : undefined
      );
      throw new CheckoutSessionInvalidationFailedException();
    }
  }
}
