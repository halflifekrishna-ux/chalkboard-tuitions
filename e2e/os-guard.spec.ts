import { test, expect } from "@playwright/test";
import { appRoutes, osPages } from "./helpers";

/** Student, parent and fee records sit behind these pages. Signed out, nobody may see any of them. */
test("every OS page sends a signed-out visitor to the sign-in page @live", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop", "same guard on both screens");
  const pages = osPages();
  expect(pages.length).toBeGreaterThan(15);
  for (const p of pages) {
    const res = await request.get(p);
    const body = await res.text();
    // Next streams a redirect either as a real one or as a refresh tag in a loading page.
    const sentAway = new URL(res.url()).pathname === "/admin/login" || /url=\/admin\/login|NEXT_REDIRECT;[^"]*\/admin\/login/.test(body);
    expect.soft(sentAway, `${p} did not send a signed-out visitor away`).toBe(true);
  }
});

test("a signed-out browser lands on the sign-in form @live", async ({ page }) => {
  await page.goto("/admin/students");
  await expect(page).toHaveURL(/\/admin\/login/);
  await expect(page.getByLabel("Email")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
});

test("the phone app's data needs a sign-in @live", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop", "no screen involved");
  const routes = appRoutes();
  expect(routes).toContain("me");
  for (const p of routes) {
    const res = await request.get(`/api/mobile/v1/${p}`);
    expect.soft(res.status(), `${p} without a sign-in`).toBe(401);
    expect.soft(await res.json(), `${p} without a sign-in`).toMatchObject({ code: "no_token" });
  }
});
