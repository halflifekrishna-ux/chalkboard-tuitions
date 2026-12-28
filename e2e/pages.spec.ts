import { test, expect } from "@playwright/test";
import { publicPages, quiet } from "./helpers";

test("every public page opens, has a heading, and fits the screen @live", async ({ page, request, baseURL }) => {
  test.setTimeout(150_000);
  const pages = await publicPages(request);
  expect(pages.length, "pages in the sitemap").toBeGreaterThan(10);
  await quiet(page, baseURL!);

  let crashes: string[] = [];
  page.on("pageerror", (e) => crashes.push(`script error: ${e.message}`));
  page.on("response", (r) => {
    if (r.status() >= 400 && new URL(r.url()).host === new URL(baseURL!).host) crashes.push(`${r.status()} ${r.url()}`);
  });

  for (const path of pages) {
    crashes = [];
    const res = await page.goto(path, { waitUntil: "load" });
    expect.soft(res?.status(), `${path} status`).toBe(200);
    await expect.soft(page.locator("h1").first(), `${path} heading`).toBeVisible();
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect.soft(extra, `${path} scrolls sideways by this many pixels`).toBeLessThanOrEqual(1);
    expect.soft(crashes, `${path} errors`).toEqual([]);
  }
});

test("no link inside the site is broken @live", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop", "same links on both screens");
  test.setTimeout(120_000);
  const html = new Map<string, string>();
  for (const p of await publicPages(request)) html.set(p, await (await request.get(p)).text());

  const links = new Map<string, string>(); // link -> the page it is on
  for (const [from, body] of html) {
    for (const m of body.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
      const href = m[1].replace(/&amp;/g, "&");
      if (href.startsWith("/") && !href.startsWith("//")) links.set(href, from);
      else if (href.startsWith("#") && href.length > 1) links.set(from + href, from);
    }
  }
  expect(links.size).toBeGreaterThan(10);

  for (const [href, from] of links) {
    const [path, anchor] = href.split("#");
    if (!html.has(path)) {
      const res = await request.get(path);
      expect.soft(res.status(), `${href} (linked from ${from})`).toBeLessThan(400);
      html.set(path, await res.text());
    }
    // The sample lessons are one page that moves between screens by its #address, with no matching section.
    if (anchor && !path.endsWith("/work/lessons")) expect.soft(html.get(path)!.includes(`id="${anchor}"`), `${href} (linked from ${from}): no such section`).toBe(true);
  }
});
