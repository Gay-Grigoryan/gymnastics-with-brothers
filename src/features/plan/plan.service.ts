import { DbService } from "@/db/db.service";
import { TargetPlanNotAllowedForUpgradeException } from "@/features/plan/exceptions/plan.exception";
import { Injectable } from "@nestjs/common";

@Injectable()
export class PlanService {
  constructor(private readonly dbService: DbService) {}

  public async getById(planId: string) {
    return await this.dbService.plan.findUnique({
      where: { id: planId }
    });
  }

  public async getPlans() {
    return await this.dbService.plan.findMany({
      include: { rulesForUpgradingToThis: true }
    });
  }

  public async getUpgradeRulesByPlans(sourcePlanId: string, targetPlanId: string) {
    return await this.dbService.planUpgradeRule.findUnique({
      where: {
        sourcePlanId_targetPlanId: {
          sourcePlanId,
          targetPlanId
        }
      }
    });
  }

  /**
   * @throws {TargetPlanNotAllowedForUpgradeException}
   */
  public assert_checkTargetPlanIsHigherThanCurrent(currentPlanLevel: number, targetPlanLevel: number) {
    if (currentPlanLevel >= targetPlanLevel) {
      throw new TargetPlanNotAllowedForUpgradeException();
    }
  }
}
