import { expect, test } from "@playwright/test";
import { appendFileSync, cpSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer, type Server } from "node:http";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";

// #118 Bandeau « Your branch is behind 'origin/main' » quand une nouvelle version est déployée.
// Le site est servi depuis une copie de dist/ qu'on modifie pendant le test, pour « déployer » une version.
test.use({ serviceWorkers: "allow" });

const TYPES: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json" };
let dir = "";
let server: Server;
let base = "";

test.beforeEach(async () => {
  dir = mkdtempSync(join(tmpdir(), "mc-site-"));
  cpSync(join(process.cwd(), "dist"), dir, { recursive: true });
  server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url!, "http://x").pathname);
    try {
      const body = readFileSync(join(dir, path.endsWith("/") ? path + "index.html" : path));
      res.writeHead(200, { "Content-Type": TYPES[extname(path)] ?? "text/html", "Cache-Control": "no-cache" }).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise<void>((ok) => server.listen(0, ok));
  base = `http://localhost:${(server.address() as { port: number }).port}/`;
});

test.afterEach(() => {
  server.close();
  rmSync(dir, { recursive: true, force: true });
});

test("nouvelle version : bandeau hors partie, git pull recharge sur la nouvelle version", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    // Serveur sur un port à part : le tutoriel git init (#174) est marqué comme fait ici
    localStorage.setItem("merge-conflict:onboarding:v1", JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] }));
  });
  await page.goto(base);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  await expect(page.locator(".update-bar")).toHaveCount(0); // première visite : pas de bandeau

  // On « déploie » une nouvelle version
  appendFileSync(join(dir, "sw.js"), "\n// v2\n");
  await page.evaluate(async () => (await navigator.serviceWorker.getRegistration())!.update());
  const bar = page.locator(".update-bar");
  await expect(bar).toContainText("Your branch is behind 'origin/main' by 1 commit.");

  // Jamais pendant une partie
  await page.goto(base + "#/poo/1");
  await expect(page.locator(".grid")).toBeVisible();
  await expect(bar).toHaveCount(0);
  await page.goto(base + "#/");
  await expect(bar).toBeVisible();

  await bar.getByRole("button", { name: "git pull" }).click();
  await page.waitForEvent("load");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator(".update-bar")).toHaveCount(0);
  const waiting = await page.evaluate(async () => Boolean((await navigator.serviceWorker.getRegistration())!.waiting));
  expect(waiting).toBe(false);
});
