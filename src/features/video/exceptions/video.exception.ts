import { InternalException, VIDEO_EXCEPTION_CODE_PREFIX } from "@/utils/exceptions";

export class FailedToIssueSignedCookiesException extends InternalException {
  constructor() {
    super("Failed to generate video access session.", VIDEO_EXCEPTION_CODE_PREFIX + 1);
  }
}
