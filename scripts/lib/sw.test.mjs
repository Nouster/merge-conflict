import { test } from "node:test";
import assert from "node:assert/strict";
import { serviceWorker } from "./sw.mjs";

// #117 Service worker généré au build
test("le service worker liste la page d'accueil et les fichiers du jeu, sous un cache versionné", () => {
  const src = serviceWorker({ files: ["index.html", "assets/a.js"], version: "abc123", cacheName: "mc-prod" });
  assert.doesNotThrow(() => new Function("self", "caches", src)); // code valide
  assert.match(src, /const FILES = \["\.\/","index\.html","assets\/a\.js"\]/);
  assert.match(src, /const CACHE = "mc-prod" \+ "-" \+ VERSION/);
  assert.match(src, /if \(!URLS\.has\(key\)\) return;/); // rien d'autre n'est intercepté (ex. le site develop)
});

test("#392 une page d'une autre version (cache HTTP) ne s'installe pas ; la bonne vient toujours du serveur", async () => {
  const src = serviceWorker({ files: ["assets/new.js", "index.html"], version: "v2", cacheName: "mc-prod" });
  const run = async (html, type = "text/javascript") => {
    const on = {}, asked = [], stored = [];
    class Req { constructor(url, o) { Object.assign(this, { url: String(url), cache: o?.cache }); } }
    const cache = { put: async (u) => stored.push(String(u)) };
    const answer = (r) => new Response(r.url === "https://x.dev/" ? html : "x", { headers: { "Content-Type": /\.js$/.test(r.url) ? type : "text/html" } });
    const self = { registration: { scope: "https://x.dev/" }, addEventListener: (k, f) => (on[k] = f) };
    new Function("self", "caches", "fetch", "Request", src)(self, { open: async () => cache, keys: async () => [] }, async (r) => (asked.push(r), answer(r)), Req);
    let done;
    on.install({ waitUntil: (p) => (done = p) });
    await done;
    return { asked, stored };
  };
  await assert.rejects(run('<script src="./assets/old.js"></script>'));
  const { asked, stored } = await run('<script src="./assets/new.js"></script>');
  assert.deepEqual(asked.map((r) => r.url), ["https://x.dev/", "https://x.dev/assets/new.js", "https://x.dev/index.html"]);
  assert.ok(asked.every((r) => r.cache === "reload"));
  assert.deepEqual(stored.sort(), ["https://x.dev/", "https://x.dev/assets/new.js", "https://x.dev/index.html"]);
  // Publication en cours : l'hébergeur renvoie la page (200) à la place du script, rien ne s'installe
  await assert.rejects(run('<script src="./assets/new.js"></script>', "text/html; charset=utf-8"), /fichier absent/);
});

test("#473 une page redirigée par l'hébergeur est gardée sans la redirection, sinon le navigateur refuse de l'ouvrir", async () => {
  const src = serviceWorker({ files: ["assets/a.js", "confidentialite.html"], version: "v", cacheName: "mc-develop" });
  const on = {}, stored = {};
  class Req { constructor(url) { this.url = String(url); } }
  const answer = ({ url }) => {
    const res = new Response(url === "https://x.dev/" ? '<script src="./assets/a.js"></script>' : "x", { headers: { "Content-Type": url.endsWith(".js") ? "text/javascript" : "text/html" } });
    return url.endsWith("confidentialite.html") ? Object.defineProperty(res, "redirected", { value: true }) : res;
  };
  const self = { registration: { scope: "https://x.dev/" }, addEventListener: (k, f) => (on[k] = f) };
  const cache = { put: async (u, res) => (stored[String(u)] = res) };
  new Function("self", "caches", "fetch", "Request", src)(self, { open: async () => cache, keys: async () => [] }, async (r) => answer(r), Req);
  let done;
  on.install({ waitUntil: (p) => (done = p) });
  await done;
  const page = stored["https://x.dev/confidentialite.html"];
  assert.equal(page.redirected, false);
  assert.match(page.headers.get("content-type"), /^text\/html/);
  assert.equal(await page.text(), "x");
});

test("production et develop ne partagent pas de préfixe de cache", () => {
  const prefix = (name) => serviceWorker({ files: [], version: "v", cacheName: name }).match(/const PREFIX = (".*?") \+ "-"/)[1];
  assert.ok(!JSON.parse(prefix('mc-develop')).startsWith(JSON.parse(prefix('mc-prod')) + "-"));
});

test("#784 le service worker donne à la page les lignes de patch note de sa version", () => {
  const notes = [{ kind: "feat", text: "A \"quoted\" line" }];
  const on = {}, sent = [];
  new Function("self", "caches", serviceWorker({ files: [], version: "v", cacheName: "mc-prod", notes }))({ registration: { scope: "https://x.dev/" }, addEventListener: (k, f) => (on[k] = f) }, {});
  on.message({ data: "notes", ports: [{ postMessage: (m) => sent.push(m) }] });
  assert.deepEqual(sent, [notes]);
});
