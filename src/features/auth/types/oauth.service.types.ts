import { OAuthProfile } from "@/common/types/auth.types";
import { AccountProvider } from "@prisma/client";

export interface OAuthLoginInput {
  profile: OAuthProfile;
  provider: AccountProvider;
}

export interface ExchangeOAuthTokenInput {
  exchangeToken: string;
  deviceId: string;
}
