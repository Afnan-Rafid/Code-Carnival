import nodemailer from "nodemailer";
import { db } from "@/db";
import { emailLogs } from "@/db/schema";

interface SendEmailInput {
  teamId?: string | null;
  to: string;
  subject: string;
  body: string;
  html?: string;
}

export function getMailerConfig() {
  const smtpHost = process.env.SMTP_HOST || "";
  const smtpPort = Number(process.env.SMTP_PORT || "587");
  const smtpUser = process.env.SMTP_USER || "";
  const smtpPass = process.env.SMTP_PASS || "";
  const smtpFrom =
    process.env.SMTP_FROM ||
    (smtpUser
      ? `CodeCarnival 2027 <${smtpUser}>`
      : "CodeCarnival 2027 <noreply@codecarnival.org>");

  const isSmtpEnabled = Boolean(smtpHost && smtpUser && smtpPass);
  const isResendEnabled = Boolean(process.env.RESEND_API_KEY);

  return {
    smtpHost,
    smtpPort,
    smtpUser,
    smtpPass,
    smtpFrom,
    isSmtpEnabled,
    isResendEnabled,
  };
}

export async function sendAndLogEmail({
  teamId = null,
  to,
  subject,
  body,
  html,
}: SendEmailInput) {
  let deliveryStatus = "logged";
  const cfg = getMailerConfig();

  if (cfg.isSmtpEnabled) {
    try {
      const transporter = nodemailer.createTransport({
        host: cfg.smtpHost,
        port: cfg.smtpPort,
        secure: cfg.smtpPort === 465,
        auth: {
          user: cfg.smtpUser,
          pass: cfg.smtpPass,
        },
      });

      await transporter.sendMail({
        from: cfg.smtpFrom,
        to,
        subject,
        text: body,
        ...(html ? { html } : {}),
      });
      deliveryStatus = "sent (smtp)";
    } catch (err) {
      console.error("SMTP send error:", err);
      deliveryStatus = "failed (smtp)";
    }
  } else if (cfg.isResendEnabled) {
    try {
      const fromAddress =
        process.env.RESEND_FROM_EMAIL ||
        "CodeCarnival 2027 <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [to],
          subject,
          text: body,
          ...(html ? { html } : {}),
        }),
      });
      deliveryStatus = res.ok ? "sent (resend)" : "failed (resend)";
    } catch {
      deliveryStatus = "failed (resend)";
    }
  } else {
    deliveryStatus = "sent (local-log)";
  }

  const [log] = await db
    .insert(emailLogs)
    .values({
      teamId,
      recipientEmail: to,
      subject,
      body,
      status: deliveryStatus,
    })
    .returning();

  return { log, deliveryStatus };
}
