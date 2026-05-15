import { escapeHtml } from "@/utils/html";

/**
 * Returns an HTML string for the "account restored" email.
 */
export function getAccountRestoredEmailHtml(userName: string, userEmail: string): string {
  const nowFormatted = new Date().toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>Account Restored</title>
      </head>
      <body style="margin:0;padding:0;background:#F7F8F9;font-family:Inter, 'Segoe UI', Roboto, Arial, sans-serif;color:#101C17;">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="padding:28px 12px;">
          <tr>
            <td align="center">
              <table width="100%" style="max-width:600px;background:#FFFFFF;border-radius:8px;padding:28px;box-shadow:0 2px 8px rgba(16,28,23,0.06);">

                <!-- Header -->
                <tr>
                  <td align="center" style="padding-bottom:20px;">
                    <h1 style="margin:0;font-size:20px;color:#222;font-weight:700;">Your Account Has Been Restored</h1>
                    <p style="margin:8px 0 0 0;font-size:13px;color:#6B6F6E;">
                      This email confirms that your account is now active again.
                    </p>
                  </td>
                </tr>

                <!-- Account Info -->
                <tr>
                  <td style="padding:18px 0;">
                    <div style="background:#FAFAFA;padding:16px;border-radius:6px;border:1px solid #E3E5E4;">
                      <p style="margin:0;font-size:14px;color:#444746;">
                        <strong>User:</strong> ${escapeHtml(userName)} &nbsp;•&nbsp;
                        <strong>Email:</strong> ${escapeHtml(userEmail)}
                      </p>
                      <p style="margin:8px 0 0 0;font-size:13px;color:#444746;">
                        <strong>Restored on:</strong> ${escapeHtml(nowFormatted)}
                      </p>
                    </div>
                  </td>
                </tr>

                <!-- Description -->
                <tr>
                  <td style="padding:18px 0;">
                    <p style="margin:0;font-size:14px;color:#444746;line-height:1.5;">
                      You successfully logged back into your account, and your deletion request has been canceled. All your data, preferences, and purchases have been preserved.
                    </p>
                    <p style="margin:8px 0 0 0;font-size:14px;color:#444746;line-height:1.5;">
                      If this was unexpected or unauthorized, please contact our support team immediately.
                    </p>
                  </td>
                </tr>

                <!-- Support Section -->
                <tr>
                  <td align="center" style="padding:24px 0;">
                    <div style="background:#FF5733;color:#fff;padding:16px 20px;border-radius:6px;text-align:center;">
                      <p style="margin:0 0 8px 0;font-size:15px;font-weight:600;">We’re here to help</p>
                      <p style="margin:0;font-size:13px;opacity:0.95;">
                        If you have any questions or need assistance with your account, our support team is here to help.
                      </p>
                      <p style="margin:8px 0 0 0;font-size:13px;">
                        <a href="mailto:gymnasticswithbrothers@gmail.com" style="color:#FFFFFF;text-decoration:none;">gymnasticswithbrothers@gmail.com</a>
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
