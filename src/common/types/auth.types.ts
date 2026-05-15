import { Admin, Client, User as PrismaUser } from "@prisma/client";

export interface OAuthProfile {
  providerAccountId: string;
  email: string;
  name: string;
}

export type AuthUser = PrismaUser & { sessionId: string; asClient?: Client; asAdmin?: Admin };
