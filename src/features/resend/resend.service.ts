/* eslint-disable @typescript-eslint/no-unused-vars */
import { SendEmailFailedException } from "@/features/resend/exceptions";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Resend } from "resend";
import { SendEmailInput } from "@/features/resend/resend.service.types";

@Injectable()
export class ResendService {
  constructor(private configService: ConfigService) {}

  private resend: Resend = new Resend(this.configService.get<string>("RESEND_API_KEY"));

  async sendEmail({ subject, content, receiver }: SendEmailInput): Promise<void> {
    const email = this.configService.get("EMAIL_USER");
    const to = Array.isArray(receiver) ? receiver.join(",") : receiver;
    try {
      await this.resend.emails.send({
        from: `GWB <${email}>`,
        subject,
        to,
        html: content
      });
    } catch {
      throw new SendEmailFailedException();
    }
  }
}
