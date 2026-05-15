import { EXERCISE_EXCEPTION_CODE_PREFIX, InternalException } from "@/utils/exceptions";

export class FailedToGetExercisesException extends InternalException {
  constructor() {
    super("Failed to get exercises", EXERCISE_EXCEPTION_CODE_PREFIX + 1);
  }
}
