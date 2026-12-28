import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Page, APIRequestContext } from "@playwright/test";

/** Every public page, from the site's own sitemap, so a new page is checked without editing a test. */
export async function publicPages(request: APIRequestContext) {
  const xml = await (await request.get("/sitemap.xml")).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

/** Every OS page behind the sign-in, read from the folders. [id] becomes an id that matches nobody. */
export function osPages() {
  const root = path.join(__dirname, "../src/app/admin/(portal)");
  return readdirSync(root, { recursive: true })
    .map(String)
    .filter((f) => path.basename(f) === "page.tsx")
    .map((f) => ("/admin/" + path.dirname(f)).replace(/\/\.$/, "").replace(/\[\w+\]/g, "00000000-0000-0000-0000-000000000000"))
    .sort();
}

/** Every address the phone app reads from, taken from the app API's own GET table. */
export function appRoutes() {
  const src = readFileSync(path.join(__dirname, "../src/app/api/mobile/v1/[...path]/route.ts"), "utf8");
  const table = src.slice(src.indexOf("const GET:"));
  return [...table.slice(0, table.indexOf("\n};")).matchAll(/^  "?([\w/-]+)"?: /gm)].map((m) => m[1]);
}

/** Stop anything that leaves the site or counts a visit: analytics, outreach-visit events, outside embeds. */
export async function quiet(page: Page, baseURL: string) {
  const own = new URL(baseURL).host;
  await page.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (["data:", "blob:"].includes(u.protocol)) return route.continue();
    if (u.host !== own) return route.abort();
    if (u.pathname === "/api/lesson-event") return route.fulfill({ status: 204 });
    if (route.request().method() !== "GET") return route.abort(); // no test may post for real
    return route.continue();
  });
}
