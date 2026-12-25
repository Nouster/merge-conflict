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
/** Cloudflare Pages sans 404.html : un fichier absent renvoie la page du jeu, en 200. */
let spaFallback = false;
/** Cloudflare Access, session expirée : tout est redirigé vers la page de connexion (autre origine). */
let login = "";

test.beforeEach(async () => {
  pageCache = "no-cache";
  spaFallback = false;
  login = "";
  dir = mkdtempSync(join(tmpdir(), "mc-site-"));
  cpSync(join(process.cwd(), "dist"), dir, { recursive: true });
  server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url!, "http://x").pathname);
    if (login) return void res.writeHead(302, { Location: login }).end();
    try {
      const body = readFileSync(join(dir, path.endsWith("/") ? path + "index.html" : path));
      res.writeHead(200, { "Content-Type": TYPES[extname(path)] ?? "text/html", "Cache-Control": path.endsWith("/") ? pageCache : "no-cache" }).end(body);
    } catch {
      if (spaFallback) res.writeHead(200, { "Content-Type": "text/html" }).end(readFileSync(join(dir, "index.html")));
      else res.writeHead(404).end();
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

  // #414 Jamais pendant une partie, quelle que soit la grille : le bandeau couvrirait le clavier
  for (const game of ["#/poo/1", "#/poo/1/2", "#/init"]) {
    await page.goto(base + game);
    await expect(page.locator("#app .game")).toBeVisible();
    await expect(bar).toBeHidden();
    await page.goto(base + "#/");
    await expect(bar).toBeVisible();
  }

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

test("git pull déjà fait dans un autre onglet : celui resté ouvert recharge au lieu de rester sur « Updating »", async ({ page, context }) => {
  await seedHome(page);
  await page.goto(base);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  const other = await context.newPage();
  await seedHome(other);
  await other.goto(base);
  await expect.poll(() => other.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);

  appendFileSync(join(dir, "sw.js"), "\n// v2\n");
  await page.evaluate(async () => (await navigator.serviceWorker.getRegistration())!.update());
  await expect(page.locator(".update-bar")).toBeVisible();
  await expect(other.locator(".update-bar")).toBeVisible();

  await other.locator(".update-bar").getByRole("button", { name: "git pull" }).click();
  await other.waitForEvent("load");
  // La nouvelle version est déjà en place : le premier onglet n'attend plus rien, mais ne recharge pas tout seul
  await expect.poll(() => page.evaluate(async () => Boolean((await navigator.serviceWorker.getRegistration())!.waiting))).toBe(false);
  await expect(page.locator(".update-bar")).toBeVisible();

  const reloaded = page.waitForEvent("load", { timeout: 10_000 });
  await page.locator(".update-bar").getByRole("button", { name: "git pull" }).click();
  await reloaded;
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator(".update-bar")).toHaveCount(0);
});

/** « Déploie » une version dont le script principal n'est pas encore là : l'hébergeur renvoie la page du jeu à sa place (200). */
function deployHalf() {
  const old = readFileSync(join(dir, "index.html"), "utf8").match(/assets\/(index-[^"]+\.js)/)![1];
  const next = "index-NOUVEAU1.js";
  renameSync(join(dir, "assets", old), join(dir, "script-en-route.js"));
  for (const f of ["index.html", "sw.js"]) writeFileSync(join(dir, f), readFileSync(join(dir, f), "utf8").replaceAll(old, next).replace(/const VERSION = "\w+"/, 'const VERSION = "v2"'));
  return () => renameSync(join(dir, "script-en-route.js"), join(dir, "assets", next));
}
const seedHome = (page: import("@playwright/test").Page) =>
  page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:onboarding:v1", JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] }));
  });

test("#412 publication en cours, un script absent remplacé par la page : la version en place continue, puis la mise à jour passe", async ({ page }) => {
  spaFallback = true;
  await seedHome(page);
  await page.goto(base);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  const finish = deployHalf();
  const update = () => page.evaluate(async () => {
    const reg = (await navigator.serviceWorker.getRegistration())!;
    await reg.update().catch(() => {});
    const sw = reg.installing;
    if (sw) await new Promise<void>((ok) => sw.addEventListener("statechange", () => ok()));
    return Boolean(reg.waiting);
  });
  expect(await update()).toBe(false);
  await page.reload();
  await expect(page.locator(".gitgraph")).toBeVisible();
  finish();
  expect(await update()).toBe(true);
  await page.locator(".update-bar").getByRole("button", { name: "git pull" }).click();
  await page.waitForEvent("load");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator('script[src*="index-NOUVEAU1.js"]')).toHaveCount(1);
});

test("#412 jeu déjà bloqué sur un écran vide : la version suivante le répare toute seule", async ({ page }) => {
  await seedHome(page);
  await page.goto(base);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  // L'état laissé par l'ancien service worker : la page du jeu gardée à la place du script
  await page.evaluate(async () => {
    const cache = await caches.open((await caches.keys())[0]);
    for (const req of await cache.keys()) if (/\/index-[^/]+\.js$/.test(req.url)) await cache.put(req, new Response("<!doctype html>", { headers: { "Content-Type": "text/html" } }));
  });
  deployHalf()();
  await page.evaluate(async () => void (await navigator.serviceWorker.getRegistration())!.update());
  await page.waitForEvent("load");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator('script[src*="index-NOUVEAU1.js"]')).toHaveCount(1);
});

test("#521 site de test, session expirée : rouvrir le jeu montre la connexion au lieu de la version en cache", async ({ page }) => {
  // La build des tests est celle de la prod : on active ce que seul le site de test a
  writeFileSync(join(dir, "sw.js"), readFileSync(join(dir, "sw.js"), "utf8").replace("const GATED = false", "const GATED = true"));
  await seedHome(page);
  await page.goto(base);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  await page.reload();
  await expect(page.locator(".gitgraph")).toBeVisible(); // session valide : le jeu, comme avant

  const access = createServer((_, res) => res.writeHead(200, { "Content-Type": "text/html" }).end("<h1>Connexion</h1>"));
  await new Promise<void>((ok) => access.listen(0, ok));
  login = `http://127.0.0.1:${(access.address() as { port: number }).port}/`;
  await page.reload();
  await expect(page.getByRole("heading", { name: "Connexion" })).toBeVisible();
  access.close();
});
