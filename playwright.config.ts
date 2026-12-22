import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";

const localChrome = process.env.PLAYWRIGHT_EXECUTABLE_PATH
  ?? (existsSync("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe")
    ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
    : undefined);

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL,
    trace: "retain-on-failure",
    launchOptions: localChrome ? { executablePath: localChrome } : undefined,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], browserName: "chromium", viewport: { width: 1440, height: 1000 } } },
    { name: "desktop-large", use: { ...devices["Desktop Chrome"], browserName: "chromium", viewport: { width: 1920, height: 1080 } } },
    { name: "small-desktop", use: { ...devices["Desktop Chrome"], browserName: "chromium", viewport: { width: 1024, height: 768 } } },
    { name: "tablet", use: { ...devices["Desktop Chrome"], browserName: "chromium", viewport: { width: 768, height: 1024 } } },
    { name: "mobile", use: { ...devices["Desktop Chrome"], browserName: "chromium", viewport: { width: 390, height: 844 } } },
    { name: "mobile-min", use: { ...devices["Desktop Chrome"], browserName: "chromium", viewport: { width: 320, height: 568 } } },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "npm.cmd run dev",
        url: "http://127.0.0.1:3000",
        reuseExistingServer: true,
        timeout: 120_000,
      },
});
