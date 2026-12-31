// Jeu hors ligne (#117) et mises à jour (#118).
// - Enregistre le service worker (build seulement) et demande au navigateur de garder les données.
// - Quand une nouvelle version est prête, un bandeau annonce « Mise à jour du jeu » et propose « git pull » ; jamais
//   pendant une partie (caché par le CSS), et jamais de rechargement sans que le joueur le demande.
// - #784 Après le rechargement : « Jeu à jour », avec un lien vers les patch notes.
import releases from "virtual:changelog";
import { h } from "./dom";
import { button } from "./button";
import { sound } from "./audio";
import { unfoldNews } from "./patchnotes";
import { reducedMotion } from "./fx";
import { IS_DEVELOP } from "./env";
import { updateCount, type Note } from "./updatecore";

let waiting: ServiceWorker | null = null;
let pulling = false;
let pulled: string | null = null;
let bar: HTMLElement | null = null;

const UPDATED = `merge-conflict:${IS_DEVELOP ? "develop:" : ""}updated`;
/** 5 carrés quel que soit le nombre, comme le diffstat de GitHub. */
const SQUARES = 5;
const SQUARE_MS = 150;
const FILL_MS = 800;
const DONE_MS = 6000;
let asked = 0;

/** La page en cours ne connaît pas les notes de la nouvelle version : son service worker les donne. */
function notesOf(sw: ServiceWorker) {
  return new Promise<Note[] | null>((done) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => done(null), 500);
    channel.port1.onmessage = (e) => {
      clearTimeout(timer);
      done(e.data);
    };
    sw.postMessage("notes", [channel.port2]);
  });
}

function show(el: HTMLElement) {
  bar?.remove();
  bar = el;
  document.body.append(el);
}

function reload(count: string | null) {
  try {
    sessionStorage.setItem(UPDATED, JSON.stringify(count));
  } catch {
    /* stockage refusé : pas de message après, la mise à jour passe quand même */
  }
  location.reload();
}

const plus = (count: string | null) => (count ? h("span", { class: "upd-plus" }, count) : "");

function paint(count: string | null) {
  const squares = Array.from({ length: SQUARES }, () => h("i", {}));
  const el = h("div", { class: "update-bar upd", role: "status" });
  const pull = () => {
    if (!waiting || pulling) return;
    pulling = true;
    pulled = count;
    btn.setDisabled(true);
    const calm = reducedMotion();
    if (!calm) el.classList.add("run");
    squares.forEach((square, i) => {
      const light = () => {
        square.className = "on";
        sound.sfx("type");
      };
      if (calm) square.className = "on";
      else setTimeout(light, i * SQUARE_MS);
    });
    // Le rechargement ne dépend pas de l'animation : une seule minuterie, ou « controllerchange » s'il arrive avant
    setTimeout(() => {
      if (!waiting) return;
      // #427 Déjà activée depuis un autre onglet : plus rien à attendre, aucun « controllerchange » ne viendra
      if (waiting.state !== "installed") reload(count);
      else waiting.postMessage("skip-waiting");
    }, calm ? 0 : FILL_MS);
  };
  const btn = button({ model: "primary", compact: true, text: "git pull", onPress: pull });
  el.append(h("span", {}, h("strong", {}, "Mise à jour du jeu"), plus(count), h("span", { class: "upd-bits", "aria-hidden": "true" }, ...squares)), btn.el);
  show(el);
}

/** Message d'après la mise à jour, une seule fois : il part seul au bout de 6 s, ou dès qu'on ouvre les patch notes. */
function paintDone() {
  let count: string | null;
  try {
    const kept = sessionStorage.getItem(UPDATED);
    if (kept === null) return;
    sessionStorage.removeItem(UPDATED);
    count = JSON.parse(kept);
  } catch {
    return;
  }
  const el = h("div", { class: "update-bar upd", role: "status" });
  const leave = () => {
    if (reducedMotion()) return el.remove();
    el.classList.add("out");
    setTimeout(() => el.remove(), 300);
  };
  el.append(h("span", {}, h("strong", {}, h("span", { class: "upd-ok" }, "✓ "), "Jeu à jour"), plus(count)));
  if (count) el.append(h("a", { class: "upd-see", href: "#/patch-notes", onclick: (e: Event) => { if (unfoldNews()) e.preventDefault(); leave(); } }, "Voir →"));
  show(el);
  setTimeout(leave, DONE_MS);
}

async function ready(sw: ServiceWorker) {
  const turn = ++asked;
  const notes = await notesOf(sw);
  if (turn !== asked || pulling) return;
  waiting = sw;
  paint(notes && updateCount(releases.flatMap((r) => r.items), notes));
}

/** Site de test : la connexion Cloudflare Access a expiré. Le jeu s'ouvre depuis le cache, mais plus aucune mise à jour
 *  n'arrive : la demande de sw.js est redirigée vers la page de connexion. */
async function checkSession() {
  const res = await fetch("./sw.js", { redirect: "manual", cache: "no-store" }).catch(() => null); // hors ligne : rien
  if (res?.type !== "opaqueredirect") return;
  const btn = h("button", { class: "btn primary", type: "button" }, "Se reconnecter");
  btn.addEventListener("click", () => location.assign("./?reconnect"));
  bar?.remove();
  bar = h("div", { class: "update-bar", role: "status" }, h("span", {}, "Session expirée : les mises à jour sont bloquées."), btn);
  document.body.append(bar);
}

export function startOffline() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  paintDone();
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (pulling) reload(pulled);
  });
  if (IS_DEVELOP) {
    window.addEventListener("load", () => void checkSession());
    document.addEventListener("visibilitychange", () => !document.hidden && void checkSession());
  }
  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("./sw.js");
      // Une version déjà téléchargée qui attend (onglet rouvert, par exemple)
      if (reg.waiting && navigator.serviceWorker.controller) void ready(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const sw = reg.installing;
        sw?.addEventListener("statechange", () => {
          // « installed » avec un contrôleur en place : c'est une mise à jour, pas la première visite
          if (sw.state === "installed" && navigator.serviceWorker.controller) void ready(sw);
        });
      });
      // Chercher une nouvelle version au retour sur le jeu, et toutes les 30 minutes
      document.addEventListener("visibilitychange", () => !document.hidden && reg.update().catch(() => undefined));
      setInterval(() => reg.update().catch(() => undefined), 30 * 60 * 1000);
    } catch {
      /* navigation privée, ou service worker refusé : le jeu marche en ligne comme avant */
    }
  });
  // Progression, notions, profil : moins de risque que le navigateur les efface pour faire de la place
  navigator.storage?.persist?.().catch(() => undefined);
}
