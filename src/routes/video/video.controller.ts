import { Controller, InternalServerErrorException, Post, Res, UseGuards } from "@nestjs/common";
import { Response } from "express";
import { VideoSessionService } from "@/features/video/video-session.service";
import { JwtAuthGuard } from "@/features/auth/guards/jwt-auth.guard";
import { ClientGuard } from "@/features/client/guards/client.guard";
import { PaidClientGuard } from "@/features/client/guards/paid-client.guard";
import { FailedToIssueSignedCookiesException } from "@/features/video/exceptions/video.exception";

@Controller("videos")
export class VideoController {
  constructor(private readonly videoSessionService: VideoSessionService) {}

  @UseGuards(JwtAuthGuard, ClientGuard, PaidClientGuard)
  @Post("session")
  async API_issueSignedCookies(@Res() res: Response) {
    try {
      const EXPIRATION_MS = 15 * 60 * 1000; // 15 minutes
      const EXPIRATION_SEC = EXPIRATION_MS / 1000;

      const cookies = this.videoSessionService.generateSignedCookies(EXPIRATION_SEC);

      const cookieOptions = {
        domain: ".gymnasticswithbrothers.com",
        httpOnly: true,
        secure: true,
        sameSite: "none" as const,
        maxAge: EXPIRATION_MS
      };

      // Always clear existing cookies before setting new ones (prevents stale policy/signature)
      res.clearCookie("CloudFront-Policy", cookieOptions);
      res.clearCookie("CloudFront-Signature", cookieOptions);
      res.clearCookie("CloudFront-Key-Pair-Id", cookieOptions);

      // Disable caching to avoid reuse of expired signatures
      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
      res.setHeader("Pragma", "no-cache");
      res.setHeader("Expires", "0");

      // Set the new signed cookies
      res.cookie("CloudFront-Policy", cookies["CloudFront-Policy"], cookieOptions);
      res.cookie("CloudFront-Signature", cookies["CloudFront-Signature"], cookieOptions);
      res.cookie("CloudFront-Key-Pair-Id", cookies["CloudFront-Key-Pair-Id"], cookieOptions);

      return res.status(200).json({
        success: true,
        expiresIn: EXPIRATION_SEC
      });
    } catch {
      const failedException = new FailedToIssueSignedCookiesException();
      throw new InternalServerErrorException({
        message: failedException.message,
        code: failedException.code
      });
    }
  }
}
