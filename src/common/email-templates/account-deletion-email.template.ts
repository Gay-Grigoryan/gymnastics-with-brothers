import { escapeHtml } from "@/utils/html";

/**
 * Returns an HTML string for the "account permanently deleted" email.
 */
export function getAccountDeletionEmailHtml(userName: string, deletionDelayMs: number): string {
  const deletionDate = new Date(Date.now() + deletionDelayMs);
  const formattedDeletionDate = deletionDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>Account Deletion Scheduled</title>
      </head>
      <body style="margin:0;padding:0;background:#F7F8F9;font-family:Inter, 'Segoe UI', Roboto, Arial, sans-serif;color:#101C17;">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="padding:28px 12px;">
          <tr>
            <td align="center">
              <table width="100%" style="max-width:600px;background:#FFFFFF;border-radius:8px;padding:28px;box-shadow:0 2px 8px rgba(16,28,23,0.06);">

                <!-- Header -->
                <tr>
                  <td align="center" style="padding-bottom:20px;">
                    <h1 style="margin:0;font-size:20px;color:#222;font-weight:700;">Your Account Is Scheduled for Deletion</h1>
                    <p style="margin:8px 0 0 0;font-size:13px;color:#6B6F6E;">
                      We’ve received your request to delete your account.
                    </p>
                  </td>
                </tr>

                <!-- Body -->
                <tr>
                  <td style="padding:18px 0;">
                    <p style="margin:0;font-size:14px;color:#444746;">Hi ${escapeHtml(userName)},</p>
                    <p style="margin:8px 0 0 0;font-size:14px;color:#444746;line-height:1.5;">
                      Your account and all associated data are scheduled for permanent deletion on <strong>${formattedDeletionDate}</strong>.
                    </p>
                    <p style="margin:8px 0 0 0;font-size:14px;color:#444746;line-height:1.5;">
                      If you change your mind before this date, simply log in again — this will automatically cancel your deletion request and restore your account.
                    </p>
                  </td>
                </tr>

                <!-- Support Section -->
                <tr>
                  <td align="center" style="padding:24px 0;">
                    <div style="background:#FF5733;color:#fff;padding:16px 20px;border-radius:6px;text-decoration:none;font-weight:600;">
                      <p style="margin:0 0 8px 0;font-size:15px;font-weight:600;">Need Assistance?</p>
                      <p style="margin:0;font-size:13px;opacity:0.95;">
                        Our support team can help you with account recovery or additional questions.
                      </p>
                      <p style="margin:8px 0 0 0;font-size:13px;">
                        <a href="mailto:gymnasticswithbrothers@gmail.com" style="color:#FFFFFF;text-decoration:none;">gymnasticswithbrothers@gmail.com</a>.
                      </p>
                    </div>
                  </td>
                </tr>

                <!-- Footer -->
                 <tr>
                  <td style="padding-top:16px;font-size:14px;color:#444746;line-height:1.6;text-align:center;">
                    <p style="margin:16px 0 0 0;">
                      — <em>Gymnastics With Brothers</em>
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}
