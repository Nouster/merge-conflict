import { readFileSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";
import { signatureOf, type Entry } from "./src/newscore";

const done = JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] });
// #374 Les tests partent avec toutes les branches dépliées (branches.spec teste le pliage)
const folds = JSON.stringify(
  Object.fromEntries((JSON.parse(readFileSync("src/branches.json", "utf8")) as { id: string }[]).map((b) => [b.id, false])),
);
// #788 … et dont le bandeau des nouveautés a été vu : tant qu'il est là, l'accueil reste en haut (patch-notes.spec le teste)
const newsKey = (() => {
  const version = readFileSync("CHANGELOG.md", "utf8").match(/^## (.+?) · .+\n+- /m)?.[1];
  const entry = (JSON.parse(readFileSync("content/nouveautes.json", "utf8")) as Entry[]).find((e) => e.version === version);
  return entry ? signatureOf(entry) : "";
})();
const onboarded = {
  cookies: [],
  origins: [
    { origin: "http://localhost:4173", localStorage: [{ name: "merge-conflict:onboarding:v1", value: done }, { name: "merge-conflict:xp-screen:v1", value: "off" }, { name: "merge-conflict:folds:v1", value: folds }, { name: "merge-conflict:points-scale:v1", value: "5" }, { name: "merge-conflict:patchnotes-seen:v1", value: newsKey }] },
    { origin: "http://localhost:4174", localStorage: [{ name: "merge-conflict:develop:onboarding:v1", value: done }, { name: "merge-conflict:develop:xp-screen:v1", value: "off" }, { name: "merge-conflict:develop:folds:v1", value: folds }, { name: "merge-conflict:develop:points-scale:v1", value: "5" }, { name: "merge-conflict:develop:patchnotes-seen:v1", value: newsKey }] },
  ],
};

/** Téléphone tactile (Chromium) à la taille donnée. */
const phone = (width: number, height: number) => ({ ...devices["Pixel 7"], viewport: { width, height }, deviceScaleFactor: 3 });
const sweep = (name: string, use: object) => [{ name: `balayage-${name}`, use, testDir: "e2e/balayage", testMatch: /\.sweep\.ts$/ }];

// Tests de bout en bout : on joue vraiment les grilles sur le site construit (vite preview).
export default defineConfig({
  testDir: "e2e",
  timeout: 120_000, // #615 les grilles font 32 mots : une partie entière dépasse 60 s sur une machine de CI chargée
  expect: { timeout: 15_000 }, // les animations (pipeline, pull request, ◆ gardés en fin de grille #671) durent quelques secondes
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
  // #633 … et déjà au barème v5 (bareme-passage.spec teste le passage)
  projects: [
    { name: "ordinateur", use: { ...devices["Desktop Chrome"] }, testIgnore: /(mobile|develop)\.spec/ },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /mobile\.spec/ },
    { name: "develop", use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:4174/" }, testMatch: /develop\.spec/ },
    // #200 Balayage QA (npm run test:sweep, job à part dans la CI) : toutes les grilles et les parcours, par taille d'écran
    ...sweep("ordinateur", { ...devices["Desktop Chrome"] }),
    ...sweep("360", phone(360, 740)),
    ...sweep("iphone-se", phone(375, 667)),
    ...sweep("iphone17", phone(402, 760)), // Safari : barres d'adresse et d'outils visibles
    ...sweep("iphone17-app", phone(402, 874)), // signet sur l'écran d'accueil : plein écran, zones de sécurité émulées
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
