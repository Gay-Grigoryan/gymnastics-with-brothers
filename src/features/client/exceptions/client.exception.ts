import { CLIENT_EXCEPTION_CODE_PREFIX, InternalException } from "@/utils/exceptions";

export class ClientInactiveException extends InternalException {
  constructor() {
    super("The client account is inactive", CLIENT_EXCEPTION_CODE_PREFIX + 1);
  }
}

export class ClientGetFailedException extends InternalException {
  constructor() {
    super("Failed to get client", CLIENT_EXCEPTION_CODE_PREFIX + 2);
  }
}

export class ClientDeletionFailedException extends InternalException {
  constructor() {
    super("Failed to delete client", CLIENT_EXCEPTION_CODE_PREFIX + 3);
  }
}

export class UnauthorizedPaidAccessException extends InternalException {
  constructor() {
    super("Access denied. Payment required.", CLIENT_EXCEPTION_CODE_PREFIX + 4);
  }
}

export class ClientPlanUpgradeFailedException extends InternalException {
  constructor() {
    super("Failed to upgrade client plan", CLIENT_EXCEPTION_CODE_PREFIX + 5);
  }
}
