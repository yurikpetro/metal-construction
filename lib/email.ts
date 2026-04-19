import { Resend } from "resend";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

const from = () => process.env.EMAIL_FROM || "Metal <onboarding@resend.dev>";

export async function sendLeadNotificationEmail(params: {
  subject: string;
  html: string;
}) {
  const resend = getResend();
  const to = process.env.EMAIL_TO || process.env.ADMIN_EMAIL;
  if (!resend || !to) {
    if (process.env.NODE_ENV === "development") {
      console.info("[email skipped] RESEND_API_KEY or EMAIL_TO not configured");
    }
    return { sent: false as const };
  }

  const { error } = await resend.emails.send({
    from: from(),
    to: [to],
    subject: params.subject,
    html: params.html,
  });

  if (error) {
    console.error("[resend]", error);
    return { sent: false as const, error: String(error) };
  }
  return { sent: true as const };
}
