"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";

/**
 * Landing point of the password-reset email. Turns the link into a cookie
 * session, then moves on to /admin/reset.
 *
 * - New links (implicit flow) carry #access_token=…&refresh_token=… in the hash,
 *   which never reaches the server, so this has to run in the browser. Works on
 *   any device or browser.
 * - Older links (PKCE) carry ?code=…; that only works in the browser that
 *   requested the reset, where the code-verifier cookie lives.
 */
export default function AuthCallbackPage() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const supabase = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const query = new URLSearchParams(window.location.search);

    async function run() {
      if (hash.get("error") || query.get("error")) return false;

      const access_token = hash.get("access_token");
      const refresh_token = hash.get("refresh_token");
      if (access_token && refresh_token) {
        const { error } = await supabase.auth.setSession({ access_token, refresh_token });
        return !error;
      }

      const code = query.get("code");
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        return !error;
      }
      return false;
    }

    run()
      .catch(() => false)
      .then((ok) => {
        if (ok) window.location.replace("/admin/reset");
        else {
          setFailed(true);
          window.location.replace("/admin/login?reset=expired");
        }
      });
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center px-4" style={{ background: "linear-gradient(160deg, #162d24, #101d18)" }}>
      <p className="text-sm" style={{ color: "rgba(245,240,232,0.7)" }}>
        {failed ? "That link didn’t work. Taking you back…" : "Checking your reset link…"}
      </p>
    </main>
  );
}
