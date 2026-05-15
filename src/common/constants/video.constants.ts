export const VIDEO_SIGN_TTL_MS = 5 * 60 * 1000;

export const VIDEO_MIME_TYPES = {
  M3U8: "application/vnd.apple.mpegurl",
  TS: "video/MP2T",
  MP4: "video/mp4",
  WEBP: "image/webp",
  VTT: "text/vtt; charset=utf-8",
  DEFAULT: "application/octet-stream"
} as const;

export const CUSTOMER_VIDEO_PREFIX = "crcr_";
