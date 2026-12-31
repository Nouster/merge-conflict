// Jeu hors ligne (#117) et mises à jour (#118).
// - Enregistre le service worker (build seulement) et demande au navigateur de garder les données.
// - Quand une nouvelle version est prête, un bandeau propose « git pull » ; jamais pendant une partie (caché par le CSS),
//   et jamais de rechargement sans que le joueur le demande.
import { h } from "./dom";
import { button } from "./button";
import { IS_DEVELOP } from "./env";

let waiting: ServiceWorker | null = null;
let pulling = false;
let bar: HTMLElement | null = null;

function paint() {
  bar?.remove();
  const branch = IS_DEVELOP ? "origin/develop" : "origin/main";
  const btn = button({ model: "primary", compact: true, text: "git pull" }).el as HTMLButtonElement;
  const msg = h("span", {}, "Your branch is behind ", h("b", {}, `'${branch}'`), " by 1 commit.");
  btn.addEventListener("click", () => {
    if (!waiting) return;
    pulling = true;
    btn.disabled = true;
    msg.replaceChildren("Updating… Fast-forward");
    // #427 Déjà activée depuis un autre onglet : plus rien à attendre, aucun « controllerchange » ne viendra
    if (waiting.state !== "installed") location.reload();
    else waiting.postMessage("skip-waiting");
  });
  bar = h("div", { class: "update-bar", role: "status" }, msg, btn);
  document.body.append(bar);
}

function ready(sw: ServiceWorker) {
  waiting = sw;
  paint();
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
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (pulling) location.reload();
  });
  if (IS_DEVELOP) {
    window.addEventListener("load", () => void checkSession());
    document.addEventListener("visibilitychange", () => !document.hidden && void checkSession());
  }
  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("./sw.js");
      // Une version déjà téléchargée qui attend (onglet rouvert, par exemple)
      if (reg.waiting && navigator.serviceWorker.controller) ready(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const sw = reg.installing;
        sw?.addEventListener("statechange", () => {
          // « installed » avec un contrôleur en place : c'est une mise à jour, pas la première visite
          if (sw.state === "installed" && navigator.serviceWorker.controller) ready(sw);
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
