import { CLIENT_FOR_ADMIN_EXCEPTION_CODE_PREFIX, InternalException } from "@/utils/exceptions";

export class ClientsForAdminGetFailedException extends InternalException {
  constructor() {
    super("Failed to get clients", CLIENT_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 1);
  }
}

export class ClientNotFoundException extends InternalException {
  constructor() {
    super("Client not found", CLIENT_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 2);
  }
}

export class ClientStatusUpdateFailedException extends InternalException {
  constructor() {
    super("Failed to update client status", CLIENT_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 3);
  }
}

export class ManualPlanGrantFailedException extends InternalException {
  constructor() {
    super("Failed to grant manual plan access", CLIENT_FOR_ADMIN_EXCEPTION_CODE_PREFIX + 4);
  }
}
