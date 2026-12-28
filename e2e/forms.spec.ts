import { test, expect, type Page } from "@playwright/test";
import { quiet } from "./helpers";

/** Answer the form's post inside the browser and hand back what the form sent. */
async function intercept(page: Page, path: string, status: number, json: object) {
  const sent: Record<string, string>[] = [];
  await page.route(`**${path}`, (route) => {
    sent.push(route.request().postDataJSON());
    return route.fulfill({ status, json });
  });
  return sent;
}

for (const url of ["/tuitions", "/contact?for=tuitions"]) {
  test.describe(`demo class form on ${url}`, () => {
    test.beforeEach(async ({ page, baseURL }) => {
      await quiet(page, baseURL!);
    });

    async function fill(page: Page) {
      await page.locator('input[name="name"]').fill("Test Parent");
      await page.locator('input[name="phone"]').fill("+91 90000 00000");
      await page.locator('input[name="email"]').fill("parent@example.com");
      await page.locator('select[name="child_grade"]').selectOption("Grade 7");
      await page.locator('select[name="board"]').selectOption("CBSE");
    }
    const send = (page: Page) => page.getByRole("button", { name: "Book Free Demo Class" }).click();

    test("sends every detail and says it was received", async ({ page }) => {
      const sent = await intercept(page, "/api/contact", 200, { success: true });
      await page.goto(url);
      await fill(page);
      await send(page);
      await expect(page.getByText("Request received!")).toBeVisible();
      expect(sent).toEqual([
        { name: "Test Parent", phone: "+91 90000 00000", email: "parent@example.com", child_grade: "Grade 7", board: "CBSE", message: "" },
      ]);
    });

    test("does not send while a detail is missing", async ({ page }) => {
      const sent = await intercept(page, "/api/contact", 200, { success: true });
      await page.goto(url);
      await fill(page);
      await page.locator('input[name="phone"]').fill("");
      await send(page);
      await expect(page.getByText("Request received!")).toHaveCount(0);
      expect(sent).toEqual([]);
    });

    test("a failure is shown, and what the parent typed is kept", async ({ page }) => {
      await intercept(page, "/api/contact", 500, { error: "Something went wrong. Please try again." });
      await page.goto(url);
      await fill(page);
      await send(page);
      await expect(page.getByText("Something went wrong. Please try again.")).toBeVisible();
      await expect(page.locator('input[name="name"]')).toHaveValue("Test Parent");
    });
  });
}

test("the Learning Studio form sends every detail, then shows a failure clearly", async ({ page, baseURL }) => {
  await quiet(page, baseURL!);
  const sent = await intercept(page, "/api/studio-enquiry", 200, { success: true });
  await page.goto("/learning-studio#enquire");
  const fill = async () => {
    await page.getByLabel("Your name *").fill("Test Buyer");
    await page.getByLabel("Work email *").fill("buyer@example.com");
    await page.getByLabel("Organisation or institution *").fill("Example Ltd");
    await page.getByText("Corporate team", { exact: true }).click();
    await page.getByLabel(/learning problem/).fill("A test message.");
    await page.getByRole("button", { name: "Send enquiry" }).click();
  };
  await fill();
  await expect(page.getByText("Thanks. We have your enquiry.")).toBeVisible();
  expect(sent[0]).toMatchObject({
    name: "Test Buyer", email: "buyer@example.com", organisation: "Example Ltd", audience: "Corporate team", message: "A test message.", website: "",
  });

  await page.unroute("**/api/studio-enquiry");
  await intercept(page, "/api/studio-enquiry", 502, { error: "We couldn't send your enquiry." });
  await page.getByRole("button", { name: "Send another enquiry" }).click();
  await fill();
  await expect(page.getByRole("alert").filter({ hasText: "couldn't send" })).toBeVisible();
});

test("the server refuses incomplete enquiries", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop", "no screen involved");
  for (const [path, data] of [
    ["/api/contact", { name: "Test Parent" }],
    ["/api/contact", { name: "a", email: "not-an-email", phone: "1", child_grade: "Grade 7", board: "CBSE" }],
    ["/api/studio-enquiry", { name: "Test Buyer" }],
    ["/api/studio-enquiry", { name: "a", email: "a@example.com", organisation: "b", audience: "someone else", message: "c" }],
  ] as const) {
    expect((await request.post(path, { data })).status(), `${path} ${JSON.stringify(data)}`).toBe(400);
  }
});
