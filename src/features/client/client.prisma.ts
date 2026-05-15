import { Prisma } from "@prisma/client";

export const clientInclude = {
  asUser: true,
  purchasedPlan: {
    select: {
      createdAt: true,
      plan: true,
      payment: true
    }
  }
} satisfies Prisma.ClientInclude;

export type ClientExpanded = Prisma.ClientGetPayload<{
  include: typeof clientInclude;
}>;
