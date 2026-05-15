import { escapeHtml } from "@/utils/html";

export function getCompleteSystemPlanEmailHtml(name: string): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>Welcome to Handstand With Brothers</title>
      </head>
      <body style="margin:0;padding:0;background:#F7F8F9;font-family:Inter, 'Segoe UI', Roboto, Arial, sans-serif;color:#101C17;">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="padding:28px 12px;">
          <tr>
            <td align="center">
              <table width="100%" style="max-width:600px;background:#FFFFFF;border-radius:8px;padding:28px;box-shadow:0 2px 8px rgba(16,28,23,0.06);">

                <!-- Header -->
                <tr>
                  <td align="center" style="padding-bottom:20px;">
                    <h1 style="margin:0;font-size:22px;color:#222;font-weight:700;">Welcome to Handstand With Brothers</h1>
                  </td>
                </tr>

                <!-- Body -->
                <tr>
                  <td style="padding:18px 0;">

                    <p style="margin:0;font-size:14px;color:#444746;">Dear ${escapeHtml(name)},</p>

                    <p style="margin:16px 0 0 0;font-size:14px;color:#444746;line-height:1.6;">
                      Congratulations on unlocking <em>The Complete System</em> — the full handstand framework designed to guide you through every stage of your handstand development.
                    </p>

                    <p style="margin:16px 0 0 0;font-size:14px;color:#444746;line-height:1.6;">
                      This program includes two additional weeks focused on the <strong>swing-up to handstand</strong> technique and will help you confidently transition your handstand into open space.
                    </p>

                    <p style="margin:16px 0 0 0;font-size:14px;color:#444746;line-height:1.6;">
                      To complete this program safely and effectively, certain equipment is required. Please make sure you have everything before you begin, as several exercises cannot be performed without it and you may get stuck midway through the progression.
                    </p>

                    <p style="margin:16px 0 6px 0;font-size:14px;color:#222;font-weight:600;">Required equipment:</p>

                    <ol style="margin:0;padding-left:20px;font-size:14px;color:#444746;line-height:1.8;">
                      <li><strong>Elastic band (medium resistance)</strong><br />
                      - This cannot be replaced. Please make sure to purchase one before starting.</li>

                      <li style="margin-top:10px;"><strong>Two boxes</strong><br />
                      - One at approximately hip height, and another at about half of that height. Can be replaced with a stable chair, armchair, or solid table.<br />
                      - If you do not have a comfortable replacement, we recommend purchasing boxes.</li>

                      <li style="margin-top:10px;"><strong>Four yoga blocks</strong><br />
                      - These are essential and very difficult to replace. Please purchase them in advance.</li>

                      <li style="margin-top:10px;"><strong>Slider</strong><br />
                      - This can be replaced easily by wearing socks on a slippery floor or carpet.</li>
                    </ol>

                    <p style="margin:20px 0 0 0;font-size:14px;color:#444746;line-height:1.6;">
                      To access your program materials, please use the link below:
                    </p>
                  </td>
                </tr>

                <!-- CTA Button -->
                <tr>
                  <td align="center" style="padding:16px 0;">
                    <a href="https://gymnasticswithbrothers.com/overview" style="background:#FF5733;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:600;">👉 Access Program</a>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="padding-top:16px;font-size:14px;color:#444746;line-height:1.6;">
                    <p style="margin:0;">
                      If you have any technical issues or questions, please reach us at 
                      <a href="mailto:gymnasticswithbrothers@gmail.com" style="color:#FF5733;text-decoration:none;">gymnasticswithbrothers@gmail.com</a>.
                    </p>

                    <p style="margin:16px 0 0 0;">
                      Wishing you productive training and steady progress,<br />
                      <em>Gymnastics With Brothers</em>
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
