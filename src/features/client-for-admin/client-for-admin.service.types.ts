import { ClientStatus, PaymentMethod } from "@prisma/client";

export interface GetClientsInput {
  search?: string;
  status?: ClientStatus;
  paymentMethod?: PaymentMethod;
}

export interface UpdateStatusInput {
  id: string;
  status: ClientStatus;
}

export interface GrantManualPlanInput {
  clientId: string;
  planId: string;
  amount: number;
  purchaserName: string;
  purchaserPhone: string;
  purchaserDOB: string;
}
