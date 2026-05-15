import { InternalException, PAYMENT_EXCEPTION_CODE_PREFIX } from "@/utils/exceptions";

export class PaymentNotFoundException extends InternalException {
  constructor() {
    super("Payment not found", PAYMENT_EXCEPTION_CODE_PREFIX + 2);
  }
}
