import { COURSE_EXCEPTION_CODE_PREFIX, InternalException } from "@/utils/exceptions";

export class FailedToGetCoursesException extends InternalException {
  constructor() {
    super("Failed to get courses", COURSE_EXCEPTION_CODE_PREFIX + 1);
  }
}

export class LockedCourseAccessException extends InternalException {
  constructor() {
    super("Course locked", COURSE_EXCEPTION_CODE_PREFIX + 2);
  }
}
