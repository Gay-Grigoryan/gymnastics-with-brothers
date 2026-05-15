import { InternalException, PROGRAM_EXCEPTION_CODE_PREFIX } from "@/utils/exceptions";

export class ProgramNotFoundException extends InternalException {
  constructor() {
    super("Program not found", PROGRAM_EXCEPTION_CODE_PREFIX + 1);
  }
}
