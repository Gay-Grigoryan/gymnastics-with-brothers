export interface StripePaymentItem {
  name: string;
  amountInCents: number;
  quantity: number;
  currency?: string;
}

export interface CheckoutSessionCreateInput {
  items: StripePaymentItem[];
}
