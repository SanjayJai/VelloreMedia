import nodemailer from 'nodemailer';

export interface CouponEmailPayload {
  name: string;
  email: string;
  phone: string;
  location: string;
  interestedServices: string[];
  couponCode: string;
  sourceType: 'contact' | 'quote' | 'popup-coupon';
}

export interface EmailSendResult {
  sent: boolean;
  reason?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildCouponEmailHtml(payload: CouponEmailPayload): string {
  const servicesList =
    payload.interestedServices.length > 0
      ? payload.interestedServices.map((s) => `<li style="margin:4px 0;">${escapeHtml(s)}</li>`).join('')
      : '<li>Digital Solutions Consultation</li>';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your VelloreMedia Coupon Code</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f5f8;font-family:Arial,Helvetica,sans-serif;color:#111827;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">
          <tr>
            <td style="background:#864ffe;padding:28px 32px;text-align:left;color:#ffffff;">
              <p style="margin:0;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;opacity:0.9;">Vellore Media Digital Solutions</p>
              <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;">Your Offer Coupon Code Is Ready!</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">
                Hi <strong>${escapeHtml(payload.name || 'there')}</strong>,
              </p>
              <p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#374151;">
                Thank you for registering with <strong>VelloreMedia</strong>. Our team has received your enquiry and
                <strong>our team will contact you within 30 minutes</strong> on <strong>${escapeHtml(payload.phone)}</strong>.
              </p>

              <div style="margin:22px 0;padding:20px;border-radius:12px;background:#f5f3ff;border:2px dashed #864ffe;text-align:center;">
                <p style="margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#6d28d9;font-weight:bold;">
                  Your Exclusive Coupon Code
                </p>
                <p style="margin:0;font-size:28px;letter-spacing:2px;font-weight:bold;color:#111827;">
                  ${escapeHtml(payload.couponCode)}
                </p>
                <p style="margin:8px 0 0;font-size:13px;color:#4b5563;">
                  Share this code with our coordinator when we call you within 30 minutes.
                </p>
              </div>

              <div style="margin:20px 0;padding:16px 20px;background:#f9fafb;border-radius:10px;border:1px solid #e5e7eb;">
                <p style="margin:0 0 8px;font-size:13px;font-weight:bold;color:#111827;">Enquiry Summary:</p>
                <p style="margin:0 0 6px;font-size:13px;color:#4b5563;"><strong>Location:</strong> ${escapeHtml(payload.location || 'Vellore, Tamil Nadu')}</p>
                <p style="margin:0 0 6px;font-size:13px;color:#4b5563;"><strong>Interested Services:</strong></p>
                <ul style="margin:4px 0 0;padding-left:18px;font-size:13px;color:#374151;">
                  ${servicesList}
                </ul>
              </div>

              <p style="margin:20px 0 0;font-size:13px;line-height:1.6;color:#6b7280;">
                Need immediate assistance? Reply to this email or call/WhatsApp us anytime.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;background:#f9fafb;border-top:1px solid #e5e7eb;font-size:12px;color:#6b7280;text-align:center;">
              Vellore Media Digital Solutions · Vellore &amp; Top 10 Tamil Nadu Districts
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendCouponConfirmationEmail(payload: CouponEmailPayload): Promise<EmailSendResult> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || '587');
  const from = process.env.SMTP_FROM?.trim() || 'VelloreMedia Digital Solutions <hello@velloremedia.in>';

  if (!host || !user || !pass) {
    return { sent: false, reason: 'SMTP credentials not configured in .env.local' };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to: payload.email,
      subject: `Your VelloreMedia Coupon Code (${payload.couponCode}) — We Will Contact You in 30 Minutes`,
      html: buildCouponEmailHtml(payload),
    });

    const adminNotify = process.env.ADMIN_NOTIFY_EMAIL?.trim();
    if (adminNotify) {
      await transporter.sendMail({
        from,
        to: adminNotify,
        subject: `[New ${payload.sourceType} Lead] ${payload.name} (${payload.phone}) — ${payload.couponCode}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
               <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
               <p><strong>Phone:</strong> ${escapeHtml(payload.phone)}</p>
               <p><strong>Location:</strong> ${escapeHtml(payload.location)}</p>
               <p><strong>Coupon:</strong> ${escapeHtml(payload.couponCode)}</p>
               <p><strong>Services:</strong> ${escapeHtml(payload.interestedServices.join(', '))}</p>`,
      });
    }

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : 'Unknown SMTP error',
    };
  }
}
