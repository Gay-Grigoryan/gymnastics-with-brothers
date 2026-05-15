import { GROUP_EXCEPTION_CODE_PREFIX, InternalException } from "@/utils/exceptions";

export class FailedToGetGroupsException extends InternalException {
  constructor() {
    super("Failed to get groups", GROUP_EXCEPTION_CODE_PREFIX + 1);
  }
}

export class FailedToToggleGroupCompletionException extends InternalException {
  constructor() {
    super("Failed to toggle group completion", GROUP_EXCEPTION_CODE_PREFIX + 2);
  }
}

export class ExerciseGroupNotFoundException extends InternalException {
  constructor() {
    super("Exercise group not found", GROUP_EXCEPTION_CODE_PREFIX + 3);
  }
}
