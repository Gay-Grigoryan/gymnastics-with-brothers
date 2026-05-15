import { InternalException, STRIPE_EXCEPTION_CODE_PREFIX } from "@/utils/exceptions";

export class CheckoutSessionCreateFailedException extends InternalException {
  constructor() {
    super("Failed to create Stripe checkout session", STRIPE_EXCEPTION_CODE_PREFIX + 1);
  }
}

export class CheckoutSessionStatusUpdateFailedException extends InternalException {
  constructor() {
    super("Failed to update checkout session status", STRIPE_EXCEPTION_CODE_PREFIX + 2);
  }
}

export class CheckoutSessionInvalidationFailedException extends InternalException {
  constructor() {
    super("Failed to invalidate Stripe checkout session", STRIPE_EXCEPTION_CODE_PREFIX + 3);
  }
}
