import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { getMailerConfig } from "@/lib/email";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  const supa = getSupabaseConfig();
  const mail = getMailerConfig();

  const statusPayload = {
    supabaseAuthConfigured: supa.isSupabaseAuthEnabled,
    supabaseAdminConfigured: supa.isSupabaseAdminEnabled,
    supabaseDatabaseConfigured: supa.isSupabaseDb,
    simpleMailSmtpConfigured: mail.isSmtpEnabled,
    resendConfigured: mail.isResendEnabled,
    otpMode:
      mail.isSmtpEnabled
        ? "Simple Mail (SMTP)"
        : mail.isResendEnabled
        ? "Resend Mail"
        : "PostgreSQL Simple Mail Log (Demo Preview)",
  };

  if (!session || session.role !== "admin") {
    return NextResponse.json({
      supabaseAuthConfigured: statusPayload.supabaseAuthConfigured,
      otpMode: statusPayload.otpMode,
      simpleMailSmtpConfigured: statusPayload.simpleMailSmtpConfigured,
    });
  }

  return NextResponse.json(statusPayload);
}
