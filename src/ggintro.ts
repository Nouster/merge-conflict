/**
 * PROTOTYPE · ouverture animée du git graph, rythme « anneaux Apple Watch ».
 * Tout part vite puis ralentit (ease-out), les nœuds et HEAD se posent avec un ressort,
 * les anneaux se remplissent d'un seul trait puis « se ferment » avec une petite impulsion.
 * Une fois par visite, un tap ou une touche termine tout de suite, « réduire les animations » donne un fondu.
 */
import { animate } from "motion";

type Ctl = { complete(): void; finished: Promise<unknown> };

/** Le tronc avance en ease-out quart : la ligne à la hauteur f est atteinte au temps T · (1 − (1 − f)^¼). */
const TRUNK = 1.5;
const reach = (f: number) => TRUNK * (1 - Math.pow(1 - Math.min(Math.max(f, 0), 1), 0.25));
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const POP = { type: "spring", bounce: 0.45, visualDuration: 0.38 } as const;

const waitIntro = () =>
  new Promise<void>((res) => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-on")) return res();
    const mo = new MutationObserver(() => {
      if (!html.classList.contains("intro-on")) {
        mo.disconnect();
        res();
      }
    });
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
  });

/** Joue l'ouverture sur un graph construit avec la classe `gg-motion` ; résout quand tout est posé (ou passé). */
export async function playGraphIntro(graph: HTMLElement, reduced: boolean): Promise<void> {
  await waitIntro();
  await new Promise(requestAnimationFrame); // le graph est dans la page : on peut mesurer
  const ctl: Ctl[] = [];
  const done = () => graph.classList.remove("gg-motion");
  if (reduced) {
    done();
    const a = animate(graph, { opacity: [0, 1] }, { duration: 0.35, ease: "easeOut" });
    await a.finished;
    return;
  }
  const H = Math.max(graph.offsetHeight, 1);
  const top = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return (r.top - graph.getBoundingClientRect().top) / H;
  };
  const go = (el: Element, kf: Record<string, unknown>, o: Record<string, unknown>) => ctl.push(animate(el as HTMLElement, kf as never, o as never) as unknown as Ctl);

  // 1. le tronc main : il file, puis ralentit en bas
  const trunk = graph.querySelector(".gg-trunk");
  if (trunk) go(trunk, { clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"] }, { duration: TRUNK, ease: [0.25, 1, 0.5, 1] });

  // 2. les traits des branches partent quand le tronc arrive à leur hauteur
  graph.querySelectorAll<HTMLElement>(".gg-seg:not(.gg-trunk)").forEach((s) => {
    const fork = s.classList.contains("gg-fork");
    const dash = s.classList.contains("gg-dash");
    const t = reach(top(s));
    if (dash) go(s, { opacity: [0, 1] }, { duration: 0.5, delay: t, ease: "easeOut" });
    else go(s, { clipPath: [fork ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)", "inset(0 0% 0% 0)"] }, { duration: fork ? 0.35 : 0.55, delay: t, ease: EASE_OUT });
  });

  // 3. chaque commit : le nœud éclot avec un ressort, le texte glisse et se pose
  let last = 0;
  graph.querySelectorAll<HTMLElement>(".gg-row").forEach((row) => {
    const t = reach(top(row) + 0.02);
    last = Math.max(last, t);
    const node = row.querySelector<HTMLElement>(":scope > .gg-node");
    const txt = row.querySelector<HTMLElement>(":scope > .gg-txt");
    if (node) go(node, { x: "-50%", y: "-50%", scale: [0, 1] }, { ...POP, delay: t + 0.05 });
    if (txt) go(txt, { opacity: [0, 1], x: [-10, 0] }, { duration: 0.5, delay: t + 0.1, ease: EASE_OUT });

    // 4. l'anneau se remplit d'un seul trait (vite puis lentement), puis se ferme avec une impulsion
    const arcs = [...row.querySelectorAll<SVGPathElement>(".gg-ring .arc.on")];
    if (arcs.length && node) {
      const total = row.querySelectorAll(".gg-ring .arc").length;
      const fill = 0.35 + 0.12 * arcs.length; // plus l'anneau est plein, plus il prend son temps
      const t0 = t + 0.25;
      arcs.forEach((a, j) => {
        // le trait continu est découpé en arches : chaque arche reçoit sa part de la courbe globale
        const from = j / arcs.length;
        const to = (j + 1) / arcs.length;
        const inv = (p: number) => 1 - Math.cbrt(1 - p);
        const d0 = fill * inv(from);
        const d1 = fill * inv(to);
        go(a, { strokeDashoffset: [1, 0] }, { duration: Math.max(d1 - d0, 0.05), delay: t0 + d0, ease: "linear" });
      });
      const closed = arcs.length === total;
      const ring = node.querySelector(".gg-ring");
      const centre = node.querySelector(".gg-ring .c");
      if (ring) go(ring, { scale: [1, closed ? 1.22 : 1.08, 1] }, { duration: closed ? 0.55 : 0.4, delay: t0 + fill, ease: [0.34, 1.56, 0.64, 1] });
      if (closed && centre) go(centre, { opacity: [0, 1] }, { duration: 0.25, delay: t0 + fill });
      last = Math.max(last, t0 + fill + 0.3);
    }
  });

  // 5. HEAD se pose en dernier, avec un rebond
  const head = graph.querySelector<HTMLElement>(".gg-headbtn");
  if (head) go(head, { opacity: [0, 1], y: [-14, 0], scale: [0.6, 1] }, { type: "spring", bounce: 0.5, visualDuration: 0.45, delay: Math.max(last, TRUNK) + 0.1 });

  // un tap ou une touche : tout se pose tout de suite
  const skip = () => ctl.forEach((c) => c.complete());
  window.addEventListener("pointerdown", skip, { once: true, capture: true });
  window.addEventListener("keydown", skip, { once: true, capture: true });
  await Promise.all(ctl.map((c) => c.finished.catch(() => undefined)));
  window.removeEventListener("pointerdown", skip, { capture: true });
  window.removeEventListener("keydown", skip, { capture: true });
  done();
  graph.querySelectorAll<SVGPathElement>(".gg-ring .arc").forEach((a) => {
    a.style.strokeDashoffset = "";
  });
}

/** PROTOTYPE seulement : rejouer l'ouverture, et charger une progression de démo pour voir les anneaux se remplir. */
export function protoBar(): HTMLElement {
  const bar = document.createElement("div");
  bar.className = "proto-bar";
  const btn = (label: string, fn: () => void) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      fn();
    });
    bar.append(b);
  };
  const replay = () => {
    try {
      sessionStorage.removeItem("merge-conflict:graph-drawn");
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
    } catch {
      /* rien */
    }
    location.hash = "#/";
    location.reload();
  };
  btn("↻ Rejouer", replay);
  btn("Démo", () => {
    const pr: Record<string, { best: number; stars: number; plays: number }> = {};
    for (const id of ["poo-1", "poo-1-2", "poo-1-3", "poo-1-4", "poo-1-5", "poo-2", "poo-2-2", "poo-2-3", "git-1", "git-1-2", "git-1-3", "git-1-4", "git-1-5", "git-2", "sql-1", "sql-1-2"]) pr[id] = { best: 60, stars: 3, plays: 1 };
    try {
      for (const pre of ["merge-conflict:", "merge-conflict:develop:"]) {
        localStorage.setItem(pre + "progress:v1", JSON.stringify(pr));
        localStorage.setItem(pre + "onboarding:v1", JSON.stringify({ init: "done", tips: [], met: [], read: [] }));
      }
    } catch {
      /* rien */
    }
    replay();
  });
  return bar;
}
