import { expect, test } from "@playwright/test";

test("home explains the product and opens quick start", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Configuration you can explain",
  );
  await expect(page.getByText("Go production ready")).toBeVisible();
  await page.getByRole("link", { name: "Get started" }).click();
  await expect(page).toHaveURL(/\/docs\/getting-started\/quick-start\//);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Five-minute quick start",
  );
});

test("copy control reports success", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: /Copy install command/ }).click();
  await expect(page.getByRole("status")).toHaveText("Copied to clipboard");
});

test("theme selection persists", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: /Toggle navigation bar/ }).click();
  }
  await page
    .getByRole("button", { name: /Switch between dark and light mode/ })
    .click();
  const theme = await page.locator("html").getAttribute("data-theme");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    theme ?? "light",
  );
});

test("feature page links into documentation", async ({ page }) => {
  await page.goto("/features/dynamic-reload/");
  await page.getByRole("link", { name: "Documentation" }).click();
  await expect(page).toHaveURL(/\/docs\//);
});

test("search is available without an external service", async ({ page }) => {
  await page.goto("/search/");
  const input = page.getByLabel("Search confii.dev");
  await expect(input).toBeVisible();
  await input.fill("rollback");
  await expect(
    page.getByRole("link", { name: /rollback/i }).first(),
  ).toBeVisible();
});

test("custom 404 provides recovery links", async ({ page }) => {
  const response = await page.goto("/does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This value has no origin.",
  );
});

test("mobile navigation exposes primary routes", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.goto("/");
  await page.getByRole("button", { name: /Toggle navigation bar/ }).click();
  const mobileNavigation = page.getByLabel("Main", { exact: true });
  await expect(
    mobileNavigation.getByRole("link", { name: "Docs" }),
  ).toBeVisible();
  await expect(
    mobileNavigation.getByRole("link", { name: "Features" }),
  ).toBeVisible();
});
