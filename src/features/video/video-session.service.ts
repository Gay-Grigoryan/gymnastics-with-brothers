import { getSignedCookies } from "@aws-sdk/cloudfront-signer";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { addSeconds } from "date-fns";

@Injectable()
export class VideoSessionService {
  private readonly cfDomain: string;
  private readonly keyPairId: string;
  private readonly privateKey: string;

  constructor(private readonly configService: ConfigService) {
    this.cfDomain = this.configService.getOrThrow<string>("CLOUDFRONT_DOMAIN")!;
    this.keyPairId = this.configService.getOrThrow<string>("CLOUDFRONT_KEY_PAIR_ID")!;
    this.privateKey = this.configService.getOrThrow<string>("CLOUDFRONT_PRIVATE_KEY")!;
  }

  public generateSignedCookies(expirationInSeconds: number) {
    const resource = `https://${this.cfDomain}/*`;
    const expireDate = addSeconds(new Date(), expirationInSeconds);

    const cookies = getSignedCookies({
      keyPairId: this.keyPairId,
      privateKey: this.privateKey,
      policy: JSON.stringify({
        Statement: [
          {
            Resource: resource,
            Condition: {
              DateLessThan: { "AWS:EpochTime": Math.floor(expireDate.getTime() / 1000) }
            }
          }
        ]
      })
    });

    return cookies;
  }
}
