import { InternalException, PLAN_EXCEPTION_CODE_PREFIX } from "@/utils/exceptions";

export class PlanNotFoundException extends InternalException {
  constructor() {
    super("Plan not found", PLAN_EXCEPTION_CODE_PREFIX + 1);
  }
}

export class PlansGetFailedException extends InternalException {
  constructor() {
    super("Failed to get plans", PLAN_EXCEPTION_CODE_PREFIX + 2);
  }
}

export class PlanAlreadyPurchasedException extends InternalException {
  constructor() {
    super("You already own a plan. Try upgrading.", PLAN_EXCEPTION_CODE_PREFIX + 3);
  }
}

export class TargetPlanNotAllowedForUpgradeException extends InternalException {
  constructor() {
    super("Target plan is not allowed for upgrade", PLAN_EXCEPTION_CODE_PREFIX + 4);
  }
}

export class PlanPricingGetFailedException extends InternalException {
  constructor() {
    super("Failed to get program price", PLAN_EXCEPTION_CODE_PREFIX + 5);
  }
}
