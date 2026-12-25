// #257 Animation du titre d'une fiche selon son niveau. Le vrai titre reste dans le DOM dès le départ
// (texte du h2 intact, aria-label), l'animation est un calque aria-hidden posé dessus : pas de saut de mise en page.
import { sound } from "./audio";
import { reducedMotion } from "./fx";
import { IS_DEVELOP } from "./env";
import { cursorOn, decodeText, headingDelay, headingDuration, parseSeen, takeOpening, titleDuration, titleKind, typedCount } from "./titlecore";
import { h } from "./dom";
import { notionId } from "./fiches";

const KEY = IS_DEVELOP ? "merge-conflict:develop:titles-seen:v1" : "merge-conflict:titles-seen:v1";

function loadSeen(): string[] {
  try {
    return parseSeen(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
  } catch {
    return [];
  }
}
export function resetTitles() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* rien */
  }
}

let stop: (() => void) | null = null;
/** Termine l'animation en cours (fiche refermée ou autre fiche ouverte). */
export const endTitleAnim = () => stop?.();

/**
 * Joue l'animation du titre de la fiche affichée dans `body` (le h2 est déjà rendu).
 * `panel` : un clic ou un tap dessus, ou un défilement, montre tout de suite l'état final.
 */
export function animateTitle(body: HTMLElement, panel: HTMLElement, o: { theme: string; mot: string; niveau: number }) {
  endTitleAnim();
  const key = `${o.theme}/${notionId(o.theme, o.mot)}`;
  const opening = takeOpening(loadSeen(), key);
  try {
    localStorage.setItem(KEY, JSON.stringify(opening.seen));
  } catch {
    /* stockage plein ou interdit : la version longue sera rejouée */
  }
  if (reducedMotion()) return;
  const h2 = body.querySelector<HTMLElement>("h2");
  if (!h2) return;
  const title = h2.textContent ?? "";
  const kind = titleKind(o.niveau);
  const long = opening.long;
  const kicker = body.querySelector<HTMLElement>(".fiche-kicker .lv");
  const heads = long ? [...body.querySelectorAll<HTMLElement>(".fiche-sec > h3")].filter((x) => !x.closest(".ngraph")) : [];
  const blocks = long ? [...body.querySelectorAll<HTMLElement>(".fiche-sec > :not(h3)")].filter((x) => !x.closest(".ngraph")) : [];

  // « niveau N » s'allume en or avec le titre
  if (kicker) kicker.classList.add("tt-pulse");
  // calque du titre, posé exactement sur le h2 (le h2 devient transparent le temps de l'animation)
  const fx = h("div", { class: `tt-fx tt-${kind}${long ? " long" : ""}`, "aria-hidden": "true" });
  fx.style.cssText = `top:${h2.offsetTop}px;left:${h2.offsetLeft}px;width:${h2.offsetWidth}px;`;
  h2.before(fx);
  body.classList.add("tt-run");
  // version longue : rubriques et paragraphes arrivent après le titre
  heads.forEach((el, i) => {
    el.classList.add("tt-h", `tt-h-${kind}`);
    el.style.setProperty("--tt-n", String([...(el.textContent ?? "")].length));
    el.style.setProperty("--tt-delay", `${headingDelay(kind, i)}ms`);
    el.style.setProperty("--tt-dur", `${kind === "diff" ? 350 : kind === "decode" ? headingDuration(el.textContent!.length) + 120 : headingDuration(el.textContent!.length)}ms`);
  });
  blocks.forEach((el, i) => {
    el.classList.add("tt-p");
    el.style.setProperty("--tt-delay", `${(kind === "diff" ? 700 : 450) + i * 90}ms`);
  });

  const len = [...title].length;
  const total = Math.max(titleDuration(kind, len, long), long ? 1500 : 0);
  const t0 = performance.now();
  let raf = 0;
  let done = false;
  const paint = (t: number) => {
    if (kind === "typewriter") {
      fx.replaceChildren([...title].slice(0, typedCount(len, t, long)).join(""), ...(cursorOn(t) ? [h("span", { class: "tt-cur" })] : []));
    } else if (kind === "decode") {
      fx.textContent = decodeText(title, t, long);
    } else if (!fx.firstChild) {
      fx.replaceChildren(h("span", { class: "tt-pl" }, "+"), h("span", { class: "tt-tx" }, title));
    }
  };
  const finish = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    panel.removeEventListener("pointerdown", finish, true);
    body.removeEventListener("scroll", finish);
    panel.closest(".fiche-overlay")?.removeEventListener("scroll", finish);
    fx.remove();
    body.classList.remove("tt-run");
    kicker?.classList.remove("tt-pulse");
    for (const el of [...heads, ...blocks]) {
      el.classList.remove("tt-h", `tt-h-${kind}`, "tt-p");
      el.style.removeProperty("--tt-n");
      el.style.removeProperty("--tt-delay");
      el.style.removeProperty("--tt-dur");
    }
    if (stop === finish) stop = null;
  };
  stop = finish;
  panel.addEventListener("pointerdown", finish, { capture: true });
  // un défilement termine l'animation, sauf celui qui remet la fiche en haut à l'ouverture
  window.setTimeout(() => {
    if (done) return;
    body.addEventListener("scroll", finish, { passive: true });
    panel.closest(".fiche-overlay")?.addEventListener("scroll", finish, { passive: true });
  }, 150);
  const tick = () => {
    if (done) return;
    const t = performance.now() - t0;
    paint(t);
    if (t >= total) return finish();
    raf = requestAnimationFrame(tick);
  };
  paint(0);
  sound.sfx(kind === "typewriter" ? "title1" : kind === "diff" ? "title2" : "title3", 0, len);
  raf = requestAnimationFrame(tick);
}
