import { DISCOUNT_CODE_EXCEPTION_CODE_PREFIX, InternalException } from "@/utils/exceptions";

export class DiscountCodeGetFailedException extends InternalException {
  constructor() {
    super("Failed to get discount code.", DISCOUNT_CODE_EXCEPTION_CODE_PREFIX + 1);
  }
}

export class InvalidDiscountCodeException extends InternalException {
  constructor() {
    super("The provided discount code is invalid", DISCOUNT_CODE_EXCEPTION_CODE_PREFIX + 3);
  }
}
