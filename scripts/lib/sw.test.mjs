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
  const run = async (html) => {
    const on = {}, asked = [], stored = [];
    class Req { constructor(url, o) { Object.assign(this, { url: String(url), cache: o?.cache }); } }
    const cache = { addAll: async (l) => stored.push(...l), put: async (u) => stored.push(u) };
    const self = { registration: { scope: "https://x.dev/" }, addEventListener: (k, f) => (on[k] = f) };
    new Function("self", "caches", "fetch", "Request", src)(self, { open: async () => cache }, async (r) => (asked.push(r), new Response(html)), Req);
    let done;
    on.install({ waitUntil: (p) => (done = p) });
    await done;
    return { asked, stored };
  };
  await assert.rejects(run('<script src="./assets/old.js"></script>'));
  const { asked, stored } = await run('<script src="./assets/new.js"></script>');
  assert.deepEqual(asked.map((r) => [r.url, r.cache]), [["https://x.dev/", "reload"]]);
  assert.deepEqual(stored.map((r) => r.url ?? String(r)), ["https://x.dev/assets/new.js", "https://x.dev/index.html", "https://x.dev/"]);
  assert.ok(stored.slice(0, 2).every((r) => r.cache === "reload"));
});

test("production et develop ne partagent pas de préfixe de cache", () => {
  const prefix = (name) => serviceWorker({ files: [], version: "v", cacheName: name }).match(/const PREFIX = (".*?") \+ "-"/)[1];
  assert.ok(!JSON.parse(prefix('mc-develop')).startsWith(JSON.parse(prefix('mc-prod')) + "-"));
});
