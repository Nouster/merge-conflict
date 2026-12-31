// Service worker du jeu (#117), écrit au build avec la liste des fichiers à mettre en cache.
// - Hors ligne : chaque fichier du jeu est servi depuis le cache ; la page d'accueil aussi.
// - Mise à jour : la nouvelle version s'installe puis attend que le joueur fasse « git pull » (#118).
// - Le site develop vit sous /develop/, dans la portée du site principal : on ne sert que nos propres fichiers.

/** Source du service worker. `files` : chemins relatifs à sa portée ; `version` : identifiant de la build ;
 * `gated` : le site est derrière une connexion (site de test, Cloudflare Access) ; `notes` : les lignes de patch note
 * de cette version, demandées par la page pour annoncer ce qu'apporte la mise à jour (#784). */
export function serviceWorker({ files, version, cacheName, gated = false, notes = [] }) {
  return `// Généré au build : ne pas modifier.
const VERSION = ${JSON.stringify(version)};
const CACHE = ${JSON.stringify(cacheName)} + "-" + VERSION;
const PREFIX = ${JSON.stringify(cacheName)} + "-";
const FILES = ${JSON.stringify(["./", ...files])};
const scope = new URL(self.registration.scope);
const URLS = new Set(FILES.map((f) => new URL(f, scope).href));
const HOME = new URL("./", scope).href;
const GATED = ${JSON.stringify(gated)};
const NOTES = ${JSON.stringify(notes)};

self.addEventListener("install", (event) => {
  event.waitUntil(install());
});

// Toujours depuis le serveur : le cache HTTP du navigateur peut encore garder la page de la version d'avant (10 min sur
// GitHub Pages), qui demande un script disparu (page vide). Page et fichiers ne vont pas ensemble : on n'installe pas,
// la version en place continue et le navigateur réessaiera.
// Un fichier absent peut revenir en 200 avec la page d'accueil à la place (Cloudflare Pages, pendant une publication) :
// gardé comme script, il donnerait un écran vide à chaque lancement.
const wrong = (f, res) => !/(\\/|\\.html)$/.test(f) && /^text\\/html/i.test(res.headers.get("content-type") ?? "");

/** Une version d'avant a gardé une page à la place d'un script : elle ne démarre plus. */
async function broken() {
  for (const k of await caches.keys()) {
    if (!k.startsWith(PREFIX)) continue;
    const cache = await caches.open(k);
    for (const req of await cache.keys()) if (req.url.endsWith(".js") && wrong(req.url, await cache.match(req))) return true;
  }
  return false;
}

// Cloudflare Pages redirige « page.html » vers « page » : le navigateur refuse une réponse redirigée pour ouvrir
// une page (le lien ne mène nulle part). On n'en garde que le contenu.
const direct = async (res) => (res.redirected ? new Response(await res.blob(), { status: res.status, headers: res.headers }) : res);

async function install() {
  const fresh = (f) => new Request(new URL(f, scope), { cache: "reload" });
  const page = await fetch(fresh("./"));
  const html = await page.clone().text();
  const assets = [...html.matchAll(/(?:src|href)="(?:\\.\\/)?(assets\\/[^"]+)"/g)].map((m) => m[1]);
  if (!page.ok || !assets.length || !assets.every((f) => FILES.includes(f))) throw new Error("page d'une autre version");
  const got = await Promise.all(
    FILES.filter((f) => f !== "./").map(async (f) => {
      const res = await fetch(fresh(f));
      if (!res.ok || wrong(f, res)) throw new Error("fichier absent : " + f);
      return [f, res];
    }),
  );
  const repair = await broken();
  const cache = await caches.open(CACHE);
  await Promise.all([...got, ["./", page]].map(async ([f, res]) => cache.put(new URL(f, scope), await direct(res))));
  if (repair) self.skipWaiting(); // écran vide : aucun bandeau « git pull » pour le demander
}

self.addEventListener("activate", (event) => {
  event.waitUntil(activate());
});

async function activate() {
  const repair = await broken();
  await Promise.all((await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)));
  await self.clients.claim();
  if (repair) for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url).catch(() => {});
}

self.addEventListener("message", (event) => {
  if (event.data === "skip-waiting") self.skipWaiting();
  if (event.data === "notes") event.ports[0].postMessage(NOTES);
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // « ?reconnect » : toujours le serveur, pour repasser par la connexion du site de test (Cloudflare Access)
  if (url.searchParams.has("reconnect")) return;
  url.hash = "";
  url.search = "";
  // Page d'accueil (« / » ou « /index.html ») : celle du cache
  const key = url.href === new URL("index.html", scope).href ? HOME : url.href;
  if (!URLS.has(key)) return; // pas un fichier de cette version du jeu (ex. le site develop) : réseau
  const cached = () => caches.open(CACHE).then((cache) => cache.match(key).then((hit) => (hit && !wrong(key, hit) ? hit : fetch(req))));
  event.respondWith(GATED && req.mode === "navigate" && key === HOME ? signIn(req).then((res) => res ?? cached()) : cached());
});

// Session expirée : la page servie depuis le cache ne montrerait jamais la connexion, et la recherche de mise à jour
// (sw.js redirigé) échoue sans bruit. On demande donc au serveur à l'ouverture : redirigé, on suit ; sinon (réponse
// normale, hors ligne ou réseau lent), la page en cache comme d'habitude, et « git pull » reste le seul passage.
async function signIn(req) {
  try {
    const res = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(no, 3000))]);
    return res.type === "opaqueredirect" ? res : null;
  } catch {
    return null;
  }
}
`;
}
