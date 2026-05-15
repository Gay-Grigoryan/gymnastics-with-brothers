import { Plan } from "@prisma/client";

export interface AssignPlanToClientInput {
  clientId: string;
  planId: string;
  paymentId: string;
}

export interface UpgradePlanInput {
  clientId: string;
  targetPlan: Plan;
  purchaserName: string;
  purchaserDOB: string;
  purchaserPhone: string;
  amountToPay: number;
}
