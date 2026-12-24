// #435 #450 Bouton Notions de l'accueil : paquet de cartes, anneau, et carte « +N » au retour avec de nouvelles notions.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { HOME_KEY } from "./notions";
import { gained, parseSeen, ringFill, ringSteps, type Goal, type Seen } from "./notionsbuttoncore";

const DECK =
  '<rect x="4.5" y="1" width="9" height="11" rx="1.5" fill="none" stroke="#8b949e" stroke-width="1.3" transform="rotate(9 9 6.5)"/>' +
  '<rect x="2.5" y="3" width="9" height="12" rx="1.5" fill="#21262d" stroke="#e6edf3" stroke-width="1.3"/>' +
  '<path d="M5 7h4M5 9.5h2.5" stroke="#3fb950" stroke-width="1.3" stroke-linecap="round"/>';

const offset = (fill: number) => String(100 - fill * 100);

function seen(): Seen | null {
  try {
    return parseSeen(localStorage.getItem(HOME_KEY));
  } catch {
    return null;
  }
}

function remember(count: number, goal: Goal | null) {
  try {
    localStorage.setItem(HOME_KEY, JSON.stringify({ n: count, g: goal?.index, d: goal?.done }));
  } catch {
    /* navigation privée */
  }
}

/** « 29/60 → Junior » ; au dernier grade, le total des notions. */
const text = (goal: Goal | null, count: number, total: number) => (goal ? `${goal.done}/${goal.total}` : `${count} / ${total}`);
/** #493 Sur téléphone, « → <grade> » se cache (CSS) : Notions et Setup tiennent sur une ligne. */
const fillCount = (el: Element, goal: Goal | null, count: number, total: number) =>
  el.replaceChildren(text(goal, count, total), ...(goal ? [h("span", { class: "nbtn-goal" }, ` → ${goal.name}`)] : []));

/** Le lien « Notions » de l'accueil. `toTest` : #475 des notions sont à tester, le point doré le dit. */
export function notionsButton(count: number, total: number, goal: Goal | null, toTest = false): HTMLElement {
  const before = seen();
  const won = gained(before?.n ?? null, count);
  const animate = won > 0 && !reducedMotion();
  // Avant l'arrivée de la carte : l'état de la dernière visite (anneau vide après une promotion).
  const fill = animate ? ringSteps(before!, goal)[0] : ringFill(goal);
  const old = animate && goal && before!.g === goal.index ? { ...goal, done: before!.d ?? 0 } : goal;
  const label = h("small", { class: "muted nbtn-count" });
  fillCount(label, old, animate ? before!.n : count, total);
  const icon = h("span", {
    class: "nbtn-icon",
    "aria-hidden": "true",
    html:
      `<svg class="nbtn-ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16"/><circle class="nbtn-arc" cx="18" cy="18" r="16" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${offset(fill)}" transform="rotate(-90 18 18)"${goal ? ` style="stroke:${goal.color}"` : ""}/></svg>` +
      `<svg class="nbtn-deck" viewBox="0 0 16 16">${DECK}</svg>`,
  });
  const link = h("a", { class: "btn nbtn", href: "#/notions" }, icon, "Notions ", label, toTest ? h("span", { class: "sr-only" }, ", à tester") : null, toTest ? h("span", { class: "ab-dot", "aria-hidden": "true" }) : null);
  if (!animate) {
    remember(count, goal);
    return link;
  }
  // La carte part quand le bouton est à l'écran : l'accueil peut avoir défilé jusqu'à la grille gagnée.
  void introClosed().then(() => {
    if (!link.isConnected) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        remember(count, goal);
        // Le temps que l'accueil se pose.
        window.setTimeout(() => link.isConnected && void fly(link, won).then(() => land(link, before!, goal, count, total, won)), 400);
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
function land(link: HTMLElement, before: Seen, goal: Goal | null, count: number, total: number, won: number) {
  if (!link.isConnected) return;
  fillCount(link.querySelector(".nbtn-count")!, goal, count, total);
  link.querySelector(".nbtn-deck")!.animate([{ transform: "scale(1)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" }], 500);
  const arc = link.querySelector<SVGCircleElement>(".nbtn-arc")!;
  const steps = ringSteps(before, goal);
  arc.setAttribute("stroke-dashoffset", offset(steps[steps.length - 1]));
  arc.animate(
    steps.map((f) => ({ strokeDashoffset: offset(f), strokeWidth: f === 1 ? 5 : 2.5 })),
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
