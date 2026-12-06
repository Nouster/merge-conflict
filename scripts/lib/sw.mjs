// Service worker du jeu (#117), écrit au build avec la liste des fichiers à mettre en cache.
// - Hors ligne : chaque fichier du jeu est servi depuis le cache ; la page d'accueil aussi.
// - Mise à jour : la nouvelle version s'installe puis attend que le joueur fasse « git pull » (#118).
// - Le site develop vit sous /develop/, dans la portée du site principal : on ne sert que nos propres fichiers.

/** Source du service worker. `files` : chemins relatifs à sa portée ; `version` : identifiant de la build. */
export function serviceWorker({ files, version, cacheName }) {
  return `// Généré au build : ne pas modifier.
const VERSION = ${JSON.stringify(version)};
const CACHE = ${JSON.stringify(cacheName)} + "-" + VERSION;
const PREFIX = ${JSON.stringify(cacheName)} + "-";
const FILES = ${JSON.stringify(["./", ...files])};
const scope = new URL(self.registration.scope);
const URLS = new Set(FILES.map((f) => new URL(f, scope).href));

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "skip-waiting") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  url.hash = "";
  url.search = "";
  // Page d'accueil (« / » ou « /index.html ») : celle du cache
  const key = url.href === new URL("index.html", scope).href ? new URL("./", scope).href : url.href;
  if (!URLS.has(key)) return; // pas un fichier de cette version du jeu (ex. le site develop) : réseau
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(key).then((hit) => hit ?? fetch(req))));
});
`;
}
