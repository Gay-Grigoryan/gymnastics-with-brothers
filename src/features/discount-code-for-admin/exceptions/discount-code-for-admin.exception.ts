import { DISCOUNT_CODE_FOR_ADMIN_EXCEPTION_CODE_PREFIX, InternalException } from "@/utils/exceptions";

export class DiscountCodeAlreadyExistsException extends InternalException {
  constructor() {
    super("Discount code with this code already exists", DISCOUNT_CODE_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 1);
  }
}

export class DiscountCodeForAdminAddFailedException extends InternalException {
  constructor() {
    super("Failed to add discount code", DISCOUNT_CODE_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 2);
  }
}

export class DiscountCodeForAdminGetFailedException extends InternalException {
  constructor() {
    super("Failed to get discount codes", DISCOUNT_CODE_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 3);
  }
}

export class DiscountCodeNotFoundException extends InternalException {
  constructor() {
    super("Discount code not found", DISCOUNT_CODE_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 4);
  }
}

export class DiscountCodeUpdateFailedException extends InternalException {
  constructor() {
    super("Failed to update discount code", DISCOUNT_CODE_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 5);
  }
}

export class InvalidUsageLimitException extends InternalException {
  constructor() {
    super("Invalid usage limit", DISCOUNT_CODE_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 6);
  }
}

export class DiscountCodeDeleteFailedException extends InternalException {
  constructor() {
    super("Failed to delete discount code", DISCOUNT_CODE_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 7);
  }
}

export class InvalidDatesException extends InternalException {
  constructor() {
    super("Invalid dates", DISCOUNT_CODE_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 8);
  }
}

export class InvalidDiscountConfigurationException extends InternalException {
  constructor(message?: string) {
    super(message || "Invalid discount configuration", DISCOUNT_CODE_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 11);
  }
}
