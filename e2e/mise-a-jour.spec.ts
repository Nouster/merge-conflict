import { expect, test } from "@playwright/test";
import { appendFileSync, cpSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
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
/** GitHub Pages laisse le navigateur garder la page 10 minutes. */
let pageCache = "no-cache";

test.beforeEach(async () => {
  pageCache = "no-cache";
  dir = mkdtempSync(join(tmpdir(), "mc-site-"));
  cpSync(join(process.cwd(), "dist"), dir, { recursive: true });
  server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url!, "http://x").pathname);
    try {
      const body = readFileSync(join(dir, path.endsWith("/") ? path + "index.html" : path));
      res.writeHead(200, { "Content-Type": TYPES[extname(path)] ?? "text/html", "Cache-Control": path.endsWith("/") ? pageCache : "no-cache" }).end(body);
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

test("#392 page de la version d'avant encore dans le cache HTTP : git pull ouvre la nouvelle version, pas une page vide", async ({ page }) => {
  pageCache = "max-age=600";
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:onboarding:v1", JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] }));
  });
  await page.goto(base);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);

  // Nouvelle version : le script change de nom, l'ancien disparaît du serveur
  const html = readFileSync(join(dir, "index.html"), "utf8");
  const old = html.match(/assets\/(index-[^"]+\.js)/)![1];
  const next = "index-NOUVEAU1.js";
  renameSync(join(dir, "assets", old), join(dir, "assets", next));
  for (const f of ["index.html", "sw.js"]) writeFileSync(join(dir, f), readFileSync(join(dir, f), "utf8").replaceAll(old, next).replace(/const VERSION = "\w+"/, 'const VERSION = "v2"'));

  await page.evaluate(async () => (await navigator.serviceWorker.getRegistration())!.update());
  await page.locator(".update-bar").getByRole("button", { name: "git pull" }).click();
  await page.waitForEvent("load");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator(`script[src*="${next}"]`)).toHaveCount(1);
});
