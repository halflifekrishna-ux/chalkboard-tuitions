import { defineConfig, devices } from "@playwright/test";

/**
 * Browser checks for the website and the OS sign-in guard.
 *
 *   npm run test:e2e         a local production build with made-up settings.
 *                            It cannot reach the live database or send email.
 *   npm run test:live        only the read-only @live checks, on the real site.
 *
 * These files are left out of tsconfig.json, so a test can never break a deploy.
 * Nothing here signs in, and every form post is intercepted in the browser.
 */
const live = process.env.LIVE_URL;
const PORT = 3123;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 4,
  timeout: 30_000,
  reporter: process.env.CI ? [["list"], ["github"], ["html", { open: "never" }]] : "list",
  grep: live ? /@live/ : undefined,
  use: {
    baseURL: live ?? `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    contextOptions: { reducedMotion: "reduce" },
  },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"], viewport: { width: 375, height: 800 } } },
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
  ],
  webServer: live
    ? undefined
    : {
        command: `npm run build && npx next start -p ${PORT}`,
        url: `http://localhost:${PORT}/contact`,
        timeout: 180_000,
        reuseExistingServer: !!process.env.E2E_REUSE,
        // Set here, these win over any .env.local, so a test can never use the real keys.
        env: {
          NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:9",
          NEXT_PUBLIC_SUPABASE_ANON_KEY: "test",
          SUPABASE_SERVICE_ROLE_KEY: "test",
          RESEND_API_KEY: "test",
          RESEND_TO_EMAIL: "nobody@example.com",
          ADMIN_EMAIL: "nobody@example.com",
          WHATSAPP_ACCESS_TOKEN: "test",
          WHATSAPP_PHONE_NUMBER_ID: "test",
          NEXT_PUBLIC_GA_ID: "",
          NEXT_PUBLIC_SITE_URL: "https://www.chalkboardlearning.in",
        },
      },
});
