// #203 Bouton 🔊 / 🔇 dans la barre du haut (accueil, grille, hotfix, profil), et l'indice « son activé » la première fois.
import { sound } from "./audio";
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { shouldHint } from "./soundcore";

const ON =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke-width="1.5"/><path class="w1" d="M16.5 8.5a5 5 0 0 1 0 7"/><path class="w2" d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const OFF =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke-width="1.5"/><path class="x" d="M17 9l5 6M22 9l-5 6"/></svg>';

const HINT_MS = 5000;

function paint(btn: HTMLButtonElement) {
  const m = sound.settings.muted;
  // #304 Au changement : ondes une à une (son remis) ou croix en fondu (coupé), contour de la capsule en or 0,5 s
  const changed = btn.dataset.m !== undefined && btn.dataset.m !== String(m);
  btn.dataset.m = String(m);
  if (!changed && btn.innerHTML) return;
  btn.classList.toggle("off", m);
  btn.setAttribute("aria-pressed", String(m));
  btn.setAttribute("aria-label", m ? "Remettre le son" : "Couper le son");
  btn.title = m ? "Remettre le son" : "Couper le son";
  btn.innerHTML = m ? OFF : ON;
  if (changed && !reducedMotion()) flash(btn);
}

function flash(btn: HTMLButtonElement) {
  const cap = btn.closest<HTMLElement>(".ab-cap");
  for (const el of [btn, cap]) {
    if (!el) continue;
    el.classList.remove("tap");
    void el.offsetWidth;
    el.classList.add("tap");
  }
  window.clearTimeout(Number(btn.dataset.t));
  btn.dataset.t = String(window.setTimeout(() => (btn.classList.remove("tap"), cap?.classList.remove("tap")), 600));
}

export function muteButton(): HTMLButtonElement {
  const btn = h("button", { class: "mutebtn", type: "button", onclick: () => (hideHint(), sound.toggleMute()) }) as HTMLButtonElement;
  paint(btn);
  const off = sound.onChange(() => {
    if (!btn.isConnected && btn.dataset.mounted) return void off();
    paint(btn);
  });
  requestAnimationFrame(() => (btn.dataset.mounted = "1"));
  return btn;
}

// ── Indice « son activé », une seule fois

let hint: HTMLElement | null = null;
let hintTimer = 0;
let watch = 0;

function hideHint() {
  window.clearTimeout(hintTimer);
  hint?.remove();
  hint = null;
}

/** Bouton visible et rien par-dessus (intro, git init, fenêtre ouverte). */
function visibleButton(): HTMLElement | null {
  if (document.documentElement.classList.contains("intro-on")) return null;
  if (document.querySelector(".gh-overlay, .fiche-overlay, dialog[open], .hf-overlay, [aria-modal='true']")) return null;
  for (const b of document.querySelectorAll<HTMLElement>(".mutebtn")) {
    const r = b.getBoundingClientRect();
    if (r.width && r.height && r.bottom > 0 && r.top < innerHeight) return b;
  }
  return null;
}

function showHint(btn: HTMLElement) {
  sound.set({ hinted: true });
  const r = btn.getBoundingClientRect();
  const right = Math.max(8, innerWidth - r.right);
  hint = h(
    "div",
    { class: "snd-hint", role: "status", style: `top: ${Math.round(r.bottom + 10)}px; right: ${Math.round(right)}px; --ax: ${Math.round(r.width / 2 - 6)}px` },
    h("span", { class: "h" }, "hint: "),
    "son activé. Touche 🔊 pour tout couper.",
  );
  document.body.append(hint);
  hintTimer = window.setTimeout(hideHint, HINT_MS);
}

/** À appeler une fois au démarrage : au premier geste, le son démarre et l'indice attend un bouton visible. */
export function initSound() {
  const unlock = () => {
    sound.unlock();
    if (!watch && shouldHint(sound.settings)) {
      watch = window.setInterval(() => {
        if (!shouldHint(sound.settings)) return void (window.clearInterval(watch), (watch = -1));
        const b = visibleButton();
        if (!b) return;
        window.clearInterval(watch);
        watch = -1;
        showHint(b);
      }, 300);
    }
  };
  // Sur window, comme l'intro : son arrêt des touches (stopPropagation) ne doit pas empêcher le son de partir.
  // Au doigt, pointerdown n'autorise pas encore le son (Safari iOS, Chrome Android) : seuls la fin du toucher
  // et le clic le font. On réessaie donc à chacun de ces gestes, tant que le son n'est pas vraiment parti.
  for (const ev of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) window.addEventListener(ev, unlock, true);
  window.addEventListener("hashchange", hideHint);
}
