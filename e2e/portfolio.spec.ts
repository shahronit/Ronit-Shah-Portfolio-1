import { test, expect } from "@playwright/test";

test("home loads and navigates to work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/Traceable quality/);
  await page.getByRole("link", { name: /View my work/i }).first().click();
  await expect(page).toHaveURL(/\/work/);
});

test("case study page renders", async ({ page }) => {
  await page.goto("/work/salesforce-qa-studio");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/QA Studio/);
});

test("resume download link is present", async ({ page }) => {
  await page.goto("/experience");
  const download = page.getByRole("link", { name: /Download PDF/i });
  await expect(download).toHaveAttribute("href", /Ronit-Shah-Resume\.pdf/);
});

test("contact inquiry tabs", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("tablist", { name: /Inquiry type/i })).toBeVisible();
  await page.getByRole("tab", { name: "Automation" }).click();
  await expect(page.getByRole("tabpanel")).toContainText(/Playwright/i);
  await expect(page.getByRole("link", { name: /Email Ronit/i })).toBeVisible();
});

test("case study shows GitHub panel", async ({ page }) => {
  await page.goto("/work/salesforce-qa-studio");
  await expect(page.getByRole("heading", { name: /GitHub & repositories/i })).toBeVisible();
});

test("mobile navigation opens", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: /Open menu/i }).click();
  const mobileNav = page.getByRole("navigation", { name: "Mobile" });
  await expect(mobileNav.getByRole("link", { name: "About" })).toBeVisible();
});