// Bouton « Installer l'app » (#119) : seulement sur Android, quand le navigateur propose l'installation.
// iPhone et ordinateur : pas de bouton (Partager → Sur l'écran d'accueil, ou l'icône ⊕ de la barre d'adresse).
import { h } from "./dom";

interface InstallPrompt extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferred: InstallPrompt | null = null;

const isAndroid = () => /Android/i.test(navigator.userAgent);
const isApp = () => typeof matchMedia === "function" && matchMedia("(display-mode: standalone)").matches;

function paint() {
  document.querySelectorAll<HTMLElement>(".install-btn").forEach((b) => (b.hidden = !deferred));
}

export function startInstall() {
  window.addEventListener("beforeinstallprompt", (e) => {
    if (!isAndroid() || isApp()) return; // ailleurs, le navigateur garde son propre menu
    e.preventDefault(); // pas de bandeau du navigateur : notre bouton le remplace
    deferred = e as InstallPrompt;
    paint();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    paint();
  });
}

export function installButton(): HTMLElement {
  const btn = h("button", { type: "button", class: "btn install-btn" }, "📲 Installer l'app");
  btn.hidden = !deferred;
  btn.addEventListener("click", async () => {
    const p = deferred;
    if (!p) return;
    // Une proposition ne sert qu'une fois : si le joueur refuse, le navigateur en refera une plus tard
    deferred = null;
    paint();
    await p.prompt();
    await p.userChoice;
  });
  return btn;
}
