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

test("production et develop ne partagent pas de préfixe de cache", () => {
  const prefix = (name) => serviceWorker({ files: [], version: "v", cacheName: name }).match(/const PREFIX = (".*?") \+ "-"/)[1];
  assert.ok(!JSON.parse(prefix('mc-develop')).startsWith(JSON.parse(prefix('mc-prod')) + "-"));
});
