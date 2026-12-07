import { defineConfig, devices } from "@playwright/test";

const done = JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] });
const onboarded = {
  cookies: [],
  origins: [
    { origin: "http://localhost:4173", localStorage: [{ name: "merge-conflict:onboarding:v1", value: done }] },
    { origin: "http://localhost:4174", localStorage: [{ name: "merge-conflict:develop:onboarding:v1", value: done }] },
  ],
};

// Tests de bout en bout : on joue vraiment les grilles sur le site construit (vite preview).
export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  expect: { timeout: 10_000 }, // les animations (pipeline, pull request) durent quelques secondes
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://localhost:4173/",
    trace: "retain-on-failure",
    storageState: onboarded,
    screenshot: "only-on-failure",
  },
  // #174 Les tests partent d'un joueur qui a déjà passé git init, sans bulles « hint: » (onboarding.spec les teste)
  projects: [
    { name: "ordinateur", use: { ...devices["Desktop Chrome"] }, testIgnore: /(mobile|develop)\.spec/ },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /mobile\.spec/ },
    { name: "develop", use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:4174/" }, testMatch: /develop\.spec/ },
  ],
  webServer: [
    {
      command: "npx vite preview --port 4173 --strictPort",
      url: "http://localhost:4173/",
      reuseExistingServer: !process.env.CI,
    },
    {
      // Build du site de test (develop), servi à part
      command: "VITE_APP_ENV=develop VITE_COMMIT=e2e0000 npx vite build --outDir dist-develop --emptyOutDir && npx vite preview --outDir dist-develop --port 4174 --strictPort",
      url: "http://localhost:4174/",
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
});
