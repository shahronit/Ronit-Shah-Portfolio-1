import { test, expect } from "@playwright/test";

test("home loads and navigates to work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/Traceable quality/);
  await page.getByRole("link", { name: /View my work/i }).first().click();
  await expect(page).toHaveURL(/\/work/);
});

test("case study page renders", async ({ page }) => {
  await page.goto("/work/astound-salesforce-multicloud");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/Multicloud/);
});

test("resume download link is present", async ({ page }) => {
  await page.goto("/experience");
  const download = page.getByRole("link", { name: /Download PDF/i });
  await expect(download).toHaveAttribute("href", /Ronit-Shah-Resume\.pdf/);
});

test("contact form validation", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /Send message/i }).click();
  const name = page.locator("#name");
  await expect(name).toHaveJSProperty("validationMessage", "Please fill out this field.");
});

test("contact API unconfigured response", async ({ request }) => {
  const res = await request.post("/api/contact", {
    data: {
      name: "Test User",
      email: "test@example.com",
      inquiryType: "General Inquiry",
      message: "Hello from Playwright automated test.",
      website: "",
    },
  });
  expect([200, 503, 429]).toContain(res.status());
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