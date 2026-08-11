import { expect, test } from "@playwright/test";

test("landing page explains the product and has a clear signup path", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Make room for the in-between/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Start planning/i })).toHaveAttribute("href", "/signup");
  await expect(page.locator("body")).not.toHaveCSS("overflow-x", "visible");
});

test("demo user can enter the protected workspace", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email address").fill("mina@routequilt.app");
  await page.getByRole("textbox", { name: "Password" }).fill("routequilt");
  await page.getByRole("button", { name: /Enter workspace/i }).click();
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole("heading", { name: /Kyoto & the Seto Coast/i })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Timeline" })).toBeVisible();
});

test("new trip dialog works on a narrow viewport", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email address").fill("mina@routequilt.app");
  await page.getByRole("textbox", { name: "Password" }).fill("routequilt");
  await page.getByRole("button", { name: /Enter workspace/i }).click();
  await page.getByRole("button", { name: "New trip", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByLabel("Trip name")).toBeVisible();
  await page.getByRole("button", { name: "Close dialog" }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("timeline selection keeps the route globe in sync", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email address").fill("mina@routequilt.app");
  await page.getByRole("textbox", { name: "Password" }).fill("routequilt");
  await page.getByRole("button", { name: /Enter workspace/i }).click();
  await page.getByRole("tab", { name: "Timeline" }).click();
  await page.getByRole("button", { name: /Art island loop/i }).click();
  await page.getByRole("tab", { name: "Overview" }).click();
  await expect(page.getByText("Pinned to your plan")).toBeVisible();
});

test("read-only share route is available without signing in", async ({ page }) => {
  await page.goto("/share/trip-mexico-public");
  await expect(page.getByText("Read-only route")).toBeVisible();
  await expect(page.getByRole("heading", { name: /Mexico City field notes/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Stops along the way/i })).toBeVisible();
});
