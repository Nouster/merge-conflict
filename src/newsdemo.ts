// #788 « Voir » : la nouveauté se joue une fois dans une petite scène faite d'éléments du jeu. ↻ la rejoue.
// Les scènes d'anciennes versions peuvent partir (et leur nom de scripts/lib/nouveautes.mjs).
import { sound } from "./audio";
import { button } from "./button";
import { h } from "./dom";
import { reducedMotion } from "./fx";
import type { News } from "./newscore";

/** En mouvement réduit, rien n'attend : la scène montre directement son état final. */
const wait = (ms: number) => (reducedMotion() ? Promise.resolve() : new Promise<void>((r) => window.setTimeout(r, ms)));
export const animate = (el: Element, frames: Keyframe[], o: KeyframeAnimationOptions) => (reducedMotion() ? null : el.animate(frames, o));

type Scene = { el: HTMLElement; play: (live: () => boolean) => Promise<void> };
const SCENES: Record<string, () => Scene> = {
  daily: () => {
    const days = ["lun", "mar", "mer", "jeu", "ven"].map((d) => h("div", { class: "nv-day" }, h("span", { class: "dl-c next" }), h("small", {}, d)));
    return {
      el: h("div", { class: "nv-week" }, ...days),
      play: async (live) => {
        for (const [i, day] of days.entries()) {
          await wait(i ? 380 : 350);
          if (!live()) return;
          const cell = day.firstElementChild!;
          cell.className = `dl-c g${[0, 1, 0, 2, 0][i]}`;
          animate(cell, [{ transform: "scale(.8)" }, { transform: "scale(1.25)", boxShadow: "0 0 26px #56d364", offset: 0.5 }, { transform: "none" }], { duration: 340, easing: "ease-out" });
          sound.sfx("day", 0, i);
        }
      },
    };
  },
  trou: () => {
    const word = [..."COMMIT"];
    const hole = h("span", { class: "trou" }, ...word.map(() => h("i", {}, "\u00a0")));
    return {
      el: h("p", { class: "nv-clue" }, "Enregistrer son travail : ", h("code", {}, "git ", hole)),
      play: async (live) => {
        await wait(500);
        for (const [i, letter] of word.entries()) {
          await wait(230);
          if (!live()) return;
          hole.children[i].textContent = letter;
          sound.sfx("type");
        }
        await wait(380);
        if (!live()) return;
        hole.classList.add("ok");
        sound.sfx("ok");
      },
    };
  },
};

/** La fenêtre d'une démo : feuille en bas sur téléphone, dialogue centré sur ordinateur. */
export function openDemo(o: { tag: string; title: string; news: News; href: string; from: HTMLElement }) {
  const { news } = o;
  let seq = 0;
  const stage = h("div", { class: "nv-stage" });
  // hors-modele: icône seule ↻ (rejouer la scène)
  const again = h("button", { type: "button", class: "nv-x nv-again", "aria-label": "Rejouer la démo" }, "↻");
  // hors-modele: icône seule ✕ (fermer)
  const close = h("button", { type: "button", class: "nv-x", "aria-label": "Fermer" }, "✕");
  const dlg = h(
    "dialog",
    { class: "nv-dlg", "aria-label": news.title },
    h("div", { class: "nv-top" }, h("span", { class: "nv-tag" }, o.tag), h("strong", {}, o.title), close),
    stage,
    h("div", { class: "nv-say" }, h("h2", {}, news.title), h("p", {}, news.text)),
    button({ model: "primary", text: "essayer", guard: false, onPress: () => { dlg.close(); location.hash = o.href; } }).el,
  ) as HTMLDialogElement;
  const run = () => {
    const mine = ++seq;
    const scene = SCENES[news.demo!]();
    scene.el.setAttribute("aria-hidden", "true");
    stage.replaceChildren(scene.el, again);
    animate(scene.el, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 200 });
    void scene.play(() => mine === seq && dlg.isConnected);
  };
  const leave = () => dlg.close();
  again.addEventListener("click", run);
  close.addEventListener("click", leave);
  // Un appui hors de la fenêtre (le fond) la ferme ; ses marges, non
  dlg.addEventListener("click", (e) => {
    const r = dlg.getBoundingClientRect();
    if (e.target === dlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) leave();
  });
  window.addEventListener("hashchange", leave);
  dlg.addEventListener("close", () => {
    seq++;
    window.removeEventListener("hashchange", leave);
    dlg.remove();
    if (o.from.isConnected) o.from.focus({ preventScroll: true });
  });
  document.body.append(dlg);
  dlg.showModal();
  run();
}
