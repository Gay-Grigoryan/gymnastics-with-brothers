import { DbService } from "@/db/db.service";
import { Injectable } from "@nestjs/common";
import { ClientStatus, PaymentMethod, PaymentStatus, Prisma } from "@prisma/client";
import {
  ClientStatusUpdateFailedException,
  ClientNotFoundException,
  ClientsForAdminGetFailedException,
  ManualPlanGrantFailedException
} from "@/features/client-for-admin/exceptions/index";
import {
  GetClientsInput,
  GrantManualPlanInput,
  UpdateStatusInput
} from "@/features/client-for-admin/client-for-admin.service.types";
import { clientInclude } from "@/features/client/client.prisma";
import { ClientService } from "@/features/client/client.service";
import { PlanNotFoundException } from "@/features/plan/exceptions/plan.exception";

@Injectable()
export class ClientForAdminService {
  constructor(private readonly dbService: DbService) {}

  async getClients({ search, status, paymentMethod }: GetClientsInput) {
    try {
      const searchCondition: Prisma.ClientWhereInput = search
        ? {
            asUser: {
              OR: [{ name: { contains: search } }, { email: { contains: search } }]
            }
          }
        : {};

      const conditions: Prisma.ClientWhereInput = {
        ...searchCondition,
        purchasedPlan: { isNot: null }
      };

      const manualConditions: Prisma.ClientWhereInput = {
        ...searchCondition,
        purchasedPlan: { payment: { method: PaymentMethod.manual } }
      };

      const filterCondition: Prisma.ClientWhereInput = paymentMethod
        ? { purchasedPlan: { payment: { method: paymentMethod } } }
        : status
          ? { status }
          : {};

      const [clients, allCount, activeCount, inactiveCount, manualCount] = await Promise.all([
        this.dbService.client.findMany({
          where: { ...conditions, ...filterCondition },
          orderBy: { purchasedPlan: { createdAt: "desc" } },
          include: clientInclude
        }),
        this.dbService.client.count({ where: conditions }),
        this.dbService.client.count({ where: { ...conditions, status: ClientStatus.active } }),
        this.dbService.client.count({ where: { ...conditions, status: ClientStatus.inactive } }),
        this.dbService.client.count({ where: manualConditions })
      ]);

      return {
        clients: clients.map(c => ClientService.transformForAPI(c)),
        activeCount,
        inactiveCount,
        allCount,
        manualCount
      };
    } catch {
      throw new ClientsForAdminGetFailedException();
    }
  }

  async searchClients(search: string) {
    try {
      const clients = await this.dbService.client.findMany({
        where: search
          ? {
              asUser: {
                OR: [{ name: { contains: search } }, { email: { contains: search } }]
              }
            }
          : {},
        take: 20,
        include: { asUser: true }
      });
      return clients.map(c => ({ id: c.id, name: c.asUser.name, email: c.asUser.email }));
    } catch {
      throw new ClientsForAdminGetFailedException();
    }
  }

  /**
   * @throws {ClientNotFoundException, PlanNotFoundException, ManualPlanGrantFailedException}
   */
  async grantManualPlan({ clientId, planId, amount, purchaserName, purchaserPhone, purchaserDOB }: GrantManualPlanInput) {
    const client = await this.dbService.client.findUnique({ where: { id: clientId } });
    if (!client) throw new ClientNotFoundException();

    const plan = await this.dbService.plan.findUnique({ where: { id: planId } });
    if (!plan) throw new PlanNotFoundException();

    try {
      await this.dbService.$transaction(async prisma => {
        const payment = await prisma.payment.create({
          data: {
            method: PaymentMethod.manual,
            status: PaymentStatus.completed,
            amount,
            purchaserName,
            purchaserPhone,
            purchaserDOB: new Date(purchaserDOB),
            clientId,
            paymentForPlan: {
              create: { planId }
            }
          }
        });

        await prisma.clientPlan.upsert({
          where: { clientId },
          update: { planId, paymentId: payment.id },
          create: { clientId, planId, paymentId: payment.id }
        });
      });
    } catch {
      throw new ManualPlanGrantFailedException();
    }
  }

  /**
   * @throws {ClientNotFoundException, ClientUpdateFailedException}
   */
  async updateClientStatus({ id, status }: UpdateStatusInput) {
    try {
      const client = await this.dbService.client.findUnique({ where: { id } });

      if (!client) {
        throw new ClientNotFoundException();
      }

      await this.dbService.client.update({
        where: { id: client.id },
        data: { status }
      });
    } catch (ex: unknown) {
      if (ex instanceof ClientNotFoundException) {
        throw ex;
      }
      throw new ClientStatusUpdateFailedException();
    }
  }
}
