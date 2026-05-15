import type { Prisma } from "@prisma/client";

export interface JwtPayload {
  id: string;
  email: string;
  sessionId: string;
}

export interface AdminLoginInput {
  email: string;
  password: string;
  deviceId: string;
}

export interface GenerateSessionInput {
  id: string;
  userId: string;
  refreshToken: string;
  deviceId: string;
  tx?: Prisma.TransactionClient;
}
