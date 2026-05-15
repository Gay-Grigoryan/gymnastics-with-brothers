import { InternalException, DAY_EXCEPTION_CODE_PREFIX } from "@/utils/exceptions";

export class FailedToGetDaysException extends InternalException {
  constructor() {
    super("Failed to get days", DAY_EXCEPTION_CODE_PREFIX + 1);
  }
}
