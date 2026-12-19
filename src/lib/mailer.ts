import nodemailer from "nodemailer";

interface EnquiryEmailPayload {
  fullName: string;
  mobile: string;
  email: string;
  city?: string;
  businessType?: string;
  projectBudget?: string;
  message?: string;
  source?: string;
}

export function isMailerConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASSWORD
  );
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function sendEnquiryNotification(
  payload: EnquiryEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  if (!isMailerConfigured()) {
    return {
      sent: false,
      reason: "SMTP environment variables not configured",
    };
  }

  const receiver =
    process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER || "";

  if (!receiver) {
    return { sent: false, reason: "No CONTACT_RECEIVER_EMAIL configured" };
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #EAEAEA; border-radius: 12px; overflow: hidden;">
      <div style="background: #FFC928; padding: 24px 28px; color: #171717;">
        <h2 style="margin: 0; font-size: 20px;">New Hospitality Consulting Enquiry</h2>
        <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.85;">Submitted via ${escapeHtml(payload.source || "Website")}</p>
      </div>
      <div style="padding: 24px 28px; background: #FFFFFF; color: #171717;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #666;">Full Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(payload.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Mobile</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(payload.mobile)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(payload.email)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">City / Location</td><td style="padding: 8px 0;">${escapeHtml(payload.city || "Not specified")}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Business Type</td><td style="padding: 8px 0;">${escapeHtml(payload.businessType || "Not specified")}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Project Budget</td><td style="padding: 8px 0;">${escapeHtml(payload.projectBudget || "Not specified")}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 14px; background: #FAFAF7; border-radius: 8px; border: 1px solid #EAEAEA;">
          <p style="margin: 0 0 6px; font-size: 12px; color: #666; text-transform: uppercase; letter-spacing: 0.05em;">Business Concept & Goals</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6;">${escapeHtml(payload.message || "No additional details provided.")}</p>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Solis Hospitality Alerts" <${process.env.SMTP_USER}>`,
    to: receiver,
    replyTo: payload.email,
    subject: `New Enquiry from ${payload.fullName} (${payload.city || "F&B Lead"})`,
    html,
  });

  return { sent: true };
}
