import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: "http://127.0.0.1:3847",
    trace: "on-first-retry",
  },
  projects: [
  {
  name: "mobile",
  use: { ...devices["Pixel 5"], browserName: "chromium" },
},
{
  name: "tablet",
  use: { viewport: { width: 768, height: 1024 }, browserName: "chromium" },
},
{
  name: "desktop",
  use: { ...devices["Desktop Chrome"] },
},
  ],
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:3847",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});