// #435 Bouton Notions de l'accueil : paquet de cartes, anneau, et carte « +N » au retour avec de nouvelles notions.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { HOME_KEY } from "./notions";
import { gained, ringFill, ringSteps } from "./notionsbuttoncore";

const DECK =
  '<rect x="4.5" y="1" width="9" height="11" rx="1.5" fill="none" stroke="#8b949e" stroke-width="1.3" transform="rotate(9 9 6.5)"/>' +
  '<rect x="2.5" y="3" width="9" height="12" rx="1.5" fill="#21262d" stroke="#e6edf3" stroke-width="1.3"/>' +
  '<path d="M5 7h4M5 9.5h2.5" stroke="#3fb950" stroke-width="1.3" stroke-linecap="round"/>';

const offset = (fill: number) => String(100 - fill * 100);

function seen(): number | null {
  try {
    const v = localStorage.getItem(HOME_KEY);
    return v === null || !Number.isFinite(Number(v)) ? null : Number(v);
  } catch {
    return null;
  }
}

function remember(count: number) {
  try {
    localStorage.setItem(HOME_KEY, String(count));
  } catch {
    /* navigation privée */
  }
}

/** Le lien « Notions » de l'accueil. */
export function notionsButton(count: number, total: number): HTMLElement {
  const before = seen();
  const won = gained(before, count);
  const animate = won > 0 && !reducedMotion();
  const shown = animate ? before! : count;
  const label = h("small", { class: "muted nbtn-count" }, `${shown} / ${total}`);
  const icon = h("span", {
    class: "nbtn-icon",
    "aria-hidden": "true",
    html:
      `<svg class="nbtn-ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16"/><circle class="nbtn-arc" cx="18" cy="18" r="16" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${offset(ringFill(shown))}" transform="rotate(-90 18 18)"/></svg>` +
      `<svg class="nbtn-deck" viewBox="0 0 16 16">${DECK}</svg>`,
  });
  const link = h("a", { class: "btn nbtn", href: "#/notions" }, icon, "Notions ", label);
  if (!animate) {
    remember(count);
    return link;
  }
  // La carte part quand le bouton est à l'écran : l'accueil peut avoir défilé jusqu'à la grille gagnée.
  void introClosed().then(() => {
    if (!link.isConnected) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        remember(count);
        // Le temps que l'accueil se pose.
        window.setTimeout(() => link.isConnected && void fly(link, won).then(() => land(link, before!, count, total, won)), 400);
      },
      { threshold: 1 },
    );
    io.observe(link);
  });
  return link;
}

/** Attend la fin de l'intro plein écran (classe `intro-on`), qui cacherait la carte. */
function introClosed(): Promise<void> {
  const html = document.documentElement;
  if (!html.classList.contains("intro-on")) return Promise.resolve();
  return new Promise((done) => {
    const mo = new MutationObserver(() => {
      if (html.classList.contains("intro-on")) return;
      mo.disconnect();
      done();
    });
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
  });
}

/** La carte « +N » surgit au centre, brille, puis file dans le bouton avec sa traînée. */
function fly(link: HTMLElement, won: number): Promise<unknown> {
  const to = link.querySelector(".nbtn-icon")!.getBoundingClientRect();
  const x = window.innerWidth / 2;
  const y = window.innerHeight * 0.45;
  const dx = to.left + to.width / 2 - x;
  const dy = to.top + to.height / 2 - y;
  const at = (px: number, py: number, s: number) => `translate(${px}px, ${py}px) scale(${s})`;
  const cards = [0, 1, 2].map((i) =>
    h(
      "div",
      { class: i ? "nbtn-card ghost" : "nbtn-card", "aria-hidden": "true", style: `left:${x - 38}px;top:${y - 52}px` },
      ...(i ? [] : [h("span", { class: "nbtn-shine" }), h("b", {}, `+${won}`), h("span", {}, won > 1 ? "NOTIONS" : "NOTION"), h("i")]),
    ),
  );
  document.body.append(...cards.reverse());
  const done = cards.map((card) => {
    const ghost = card.classList.contains("ghost");
    const frames: Keyframe[] = ghost
      ? [
          { opacity: 0, transform: at(0, 0, 1) },
          { opacity: 0.35, transform: at(dx * 0.1, dy * 0.05, 1), offset: 0.7 },
          { opacity: 0, transform: at(dx, dy, 0.2) },
        ]
      : [
          { opacity: 0, transform: at(0, 0, 0) },
          { opacity: 1, transform: at(0, 0, 1.45), offset: 0.18 },
          { opacity: 1, transform: at(0, 0, 1.3), offset: 0.28 },
          { opacity: 1, transform: at(0, 0, 1.3), offset: 0.7, easing: "cubic-bezier(.6,0,.8,.6)" },
          { opacity: 1, transform: at(dx, dy, 0.2) },
        ];
    const delay = ghost ? 90 * (cards.indexOf(card) + 1) : 0;
    const a = card.animate(frames, { duration: 1700, delay, fill: "both" });
    return a.finished.catch(() => undefined).then(() => card.remove());
  });
  // Changement d'écran en plein vol : rien ne reste par-dessus.
  const stop = () => cards.forEach((c) => c.remove());
  window.addEventListener("hashchange", stop, { once: true });
  return Promise.all(done).finally(() => window.removeEventListener("hashchange", stop));
}

/** À l'arrivée : le compteur monte, le paquet rebondit, l'anneau avance et « +N » s'envole. */
function land(link: HTMLElement, before: number, count: number, total: number, won: number) {
  if (!link.isConnected) return;
  link.querySelector(".nbtn-count")!.textContent = `${count} / ${total}`;
  link.querySelector(".nbtn-deck")!.animate([{ transform: "scale(1)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" }], 500);
  const arc = link.querySelector<SVGCircleElement>(".nbtn-arc")!;
  const steps = ringSteps(before, count);
  arc.setAttribute("stroke-dashoffset", offset(steps[steps.length - 1]));
  arc.animate(
    steps.map((f, i) => ({ strokeDashoffset: offset(f), strokeWidth: i === 1 ? 5 : 2.5 })),
    { duration: 350 * (steps.length - 1), easing: "ease-out" },
  );
  const plus = h("span", { class: "nbtn-plus", "aria-hidden": "true" }, `+${won}`);
  link.append(plus);
  void plus
    .animate(
      [
        { opacity: 0, transform: "translateY(12px) scale(.5)" },
        { opacity: 1, transform: "translateY(-4px) scale(1.25)", offset: 0.3 },
        { opacity: 0, transform: "translateY(-24px)" },
      ],
      1100,
    )
    .finished.catch(() => undefined)
    .then(() => plus.remove());
}
