"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import { createServerSupabase } from "@/lib/os/supabase-server";

export interface ForgotState {
  error?: string;
  sent?: boolean;
}

const schema = z.object({ email: z.string().email("Enter a valid email") });

/**
 * Sends a Supabase password-reset email. Always reports success for a valid
 * address so the form cannot be used to discover which emails have accounts.
 *
 * Uses the implicit flow on purpose: the default PKCE flow ties the link to a
 * code-verifier cookie in the browser that asked for it, so opening the email
 * on a phone or in Outlook's in-app browser failed silently. The implicit link
 * carries the session in the URL hash, which /admin/auth/callback reads.
 */
export async function requestReset(_prev: ForgotState, formData: FormData): Promise<ForgotState> {
  const parsed = schema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const h = headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? (host?.startsWith("localhost") ? "http" : "https");
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? `${proto}://${host}`;

  const mailer = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { flowType: "implicit", persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { error } = await mailer.auth.resetPasswordForEmail(parsed.data.email.toLowerCase(), {
    redirectTo: `${origin}/admin/auth/callback`,
  });
  if (error) {
    console.error("[forgot] resetPasswordForEmail failed:", error.message);
    // Rate limits say nothing about which emails exist, so they are safe to show.
    if (error.status === 429) return { error: "Too many reset emails just now. Wait a few minutes and try again." };
  }

  const supabase = createServerSupabase();
  await supabase.rpc("log_auth_event", {
    p_email: parsed.data.email,
    p_action: "password_reset_requested",
    p_summary: `Password reset requested for ${parsed.data.email}`,
  });
  return { sent: true };
}
