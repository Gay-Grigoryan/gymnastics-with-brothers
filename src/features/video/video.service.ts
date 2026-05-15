import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { getSignedUrl } from "@aws-sdk/cloudfront-signer";
import axios, { AxiosError } from "axios";
import { CUSTOMER_VIDEO_PREFIX } from "@/common/constants/video.constants";

const VIDEO_SIGN_TTL_MS = 5 * 60 * 1000; // 5 minutes

function normalizePrivateKey(raw?: string): string {
  if (!raw) throw new Error("CLOUDFRONT_PRIVATE_KEY missing");

  let v = raw.trim();

  // Decode base64 if needed
  const isBase64ish = /^[A-Za-z0-9+/=\s]+$/.test(v) && !v.includes("BEGIN RSA");
  if (isBase64ish) {
    try {
      const decoded = Buffer.from(v.replace(/\s+/g, ""), "base64").toString("utf8").trim();
      if (decoded.includes("BEGIN") && decoded.includes("PRIVATE KEY")) return decoded;
    } catch {
      /* ignore */
    }
  }

  // Handle escaped newlines
  v = v.replace(/\\n/g, "\n");

  if (!v.includes("BEGIN") || !v.includes("PRIVATE KEY")) {
    throw new Error("CLOUDFRONT_PRIVATE_KEY is not a valid PEM");
  }
  return v;
}

@Injectable()
export class VideoService {
  private readonly logger = new Logger(VideoService.name);
  private readonly trainingDomain: string;
  private readonly customerReviewsDomain: string;
  private readonly keyPairId: string;
  private readonly privateKey: string;

  constructor(private readonly config: ConfigService) {
    this.trainingDomain = this.config.get<string>("TRAINING_CF_DOMAIN")!;
    this.customerReviewsDomain = this.config.get<string>("CUSTOMER_REVIEWS_CF_DOMAIN")!;
    this.keyPairId = this.config.getOrThrow<string>("CLOUDFRONT_KEY_PAIR_ID");
    this.privateKey = normalizePrivateKey(this.config.get<string>("CLOUDFRONT_PRIVATE_KEY"));
  }

  private pickDomain(videoKey: string) {
    // Example: if your keys have different prefixes, adjust logic
    return videoKey.toLowerCase().startsWith(CUSTOMER_VIDEO_PREFIX) ? this.customerReviewsDomain : this.trainingDomain;
  }

  private guessContentType(filePath: string) {
    const lower = filePath.toLowerCase();
    if (lower.endsWith(".m3u8")) return "application/vnd.apple.mpegurl";
    if (lower.endsWith(".ts")) return "video/MP2T";
    if (lower.endsWith(".mp4")) return "video/mp4";
    if (lower.endsWith(".webp")) return "image/webp";
    return "application/octet-stream";
  }

  async getSignedStream(videoKey: string, filePath: string) {
    const domain = this.pickDomain(videoKey);

    const encodedVideoKey = encodeURIComponent(videoKey);
    const encodedFilePath = filePath
      .split("/")
      .map(part => encodeURIComponent(part))
      .join("/");

    const s3Path = `${encodedVideoKey}/${encodedVideoKey}_STREAM/${encodedFilePath.replace(/^\/+/, "")}`;

    const url = `https://${domain}/${s3Path}`;

    this.logger.debug(`[VideoService] Unsigned stream path: ${url}`);

    const signedUrl = getSignedUrl({
      url,
      keyPairId: this.keyPairId,
      privateKey: this.privateKey,
      dateLessThan: new Date(Date.now() + VIDEO_SIGN_TTL_MS).toISOString()
    });

    const contentType = this.guessContentType(filePath);
    return { signedUrl, contentType };
  }

  async getSignedPreviewUrl(videoKey: string) {
    const domain = this.pickDomain(videoKey);
    const encodedVideoKey = encodeURIComponent(videoKey);
    const url = `https://${domain}/${encodedVideoKey}/preview.webp`;

    this.logger.debug(`[VideoService] Unsigned preview path: ${url}`);

    return getSignedUrl({
      url,
      keyPairId: this.keyPairId,
      privateKey: this.privateKey,
      dateLessThan: new Date(Date.now() + VIDEO_SIGN_TTL_MS).toISOString()
    });
  }

  async getPreviewImageStream(videoKey: string) {
    try {
      const signedUrl = await this.getSignedPreviewUrl(videoKey);
      const response = await axios.get(signedUrl, { responseType: "stream", validateStatus: () => true });

      if (response.status >= 400) {
        this.logger.error(`Preview fetch failed: ${response.status} ${response.statusText}`);
        throw new Error("PreviewFetchFailed");
      }

      const contentType = response.headers["content-type"] || "image/webp";
      return { stream: response.data, contentType };
    } catch (e) {
      const err = e as AxiosError;
      this.logger.error("Failed to fetch preview image stream", err);
      throw new Error("PreviewFetchFailed");
    }
  }

  async streamFromUrl(url: string) {
    try {
      const response = await axios.get(url, { responseType: "stream", validateStatus: () => true });
      if (response.status >= 400) {
        this.logger.error(`Upstream error ${response.status} ${response.statusText} for URL: ${url}`);
        throw new Error("StreamFetchFailed");
      }
      return response;
    } catch (e) {
      const err = e as AxiosError;
      this.logger.error(`Network/Upstream error while streaming from ${url}`, err);
      throw new Error("StreamFetchFailed");
    }
  }
}
