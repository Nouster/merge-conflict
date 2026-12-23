/**
 * Ouverture animée du git graph, rythme « anneaux Apple Watch ».
 * Tout part vite puis ralentit (ease-out), les nœuds et HEAD se posent avec un ressort,
 * les anneaux se remplissent d'un seul trait puis « se ferment » avec une petite impulsion.
 * Une fois par visite ; le premier écran est déjà là, la suite s'anime au défilement (#470).
 * Un clic ou une touche termine tout de suite, « réduire les animations » affiche tout d'un coup.
 */
import { animate } from "motion";

type Ctl = { complete(): void; finished: Promise<unknown> };

export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const POP = { type: "spring", bounce: 0.45, visualDuration: 0.38 } as const;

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

const GLYPHS = "abcdef0123456789<>/{}#*=+_";
const rnd = (set: string) => set[Math.floor(Math.random() * set.length)];
type Go = (
  el: Element,
  kf: Record<string, unknown>,
  o: Record<string, unknown>,
) => void;

/** Un texte se déchiffre de gauche à droite : les lettres pas encore posées défilent en caractères de code. */
function scramble(node: Text, delay: number, dur: number, hex = false) {
  const final = node.data;
  const chars = [...final];
  const set = hex ? "0123456789abcdef" : GLYPHS;
  const blank = chars.map((c) => (c === " " ? " " : "\u00a0")).join("");
  node.data = blank;
  // Motion anime une valeur : on recompose le texte à chaque image
  const ctl = animate(0, 1, {
    duration: dur,
    delay,
    ease: [0.25, 1, 0.5, 1],
    onUpdate: (p: number) => {
      const n = Math.floor(p * chars.length);
      node.data = chars
        .map((c, i) =>
          i < n || c === " " ? c : i < n + 4 ? rnd(set) : "\u00a0",
        )
        .join("");
    },
    onComplete: () => {
      node.data = final;
    },
  });
  extra.push(ctl as unknown as Ctl);
}

/** Un compteur « 3/5 » ou « 12/157 » défile de 0 jusqu'à sa valeur. */
function countUp(node: Text, delay: number, dur: number) {
  const final = node.data;
  const nums = [...final.matchAll(/\d+/g)];
  if (!nums.length) return;
  const first = Number(nums[0][0]);
  if (!first || nums.length < 2) return; // seul le premier nombre (le fait) défile, le total reste
  const render = (v: number) => final.replace(/\d+/, String(v));
  node.data = render(0);
  const ctl = animate(0, first, {
    duration: dur,
    delay,
    ease: [0.16, 1, 0.3, 1],
    onUpdate: (v: number) => {
      node.data = render(Math.round(v));
    },
    onComplete: () => {
      node.data = final;
    },
  });
  extra.push(ctl as unknown as Ctl);
}

let extra: Ctl[] = [];

/** Les textes d'une ligne : hash déchiffré, message tapé en se déchiffrant, pastilles qui éclosent et comptent. */
export function animateTexts(txt: HTMLElement, t: number, go: Go) {
  const texts = (el: Element) => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const out: Text[] = [];
    while (w.nextNode())
      if ((w.currentNode as Text).data.trim()) out.push(w.currentNode as Text);
    return out;
  };
  txt
    .querySelectorAll(".gg-hash")
    .forEach((h) => texts(h).forEach((n) => scramble(n, t, 0.45, true)));
  let k = 0;
  txt.querySelectorAll(".gg-msg").forEach((m) =>
    texts(m).forEach((n) => {
      const len = n.data.length;
      scramble(n, t + 0.05 + k * 0.03, Math.min(0.25 + len * 0.022, 0.75));
      k++;
    }),
  );
  txt.querySelectorAll<HTMLElement>(".gg-pill").forEach((p, i) => {
    const d = t + 0.3 + i * 0.08;
    go(
      p,
      { opacity: [0, 1], scale: [0.4, 1] },
      { type: "spring", bounce: 0.55, visualDuration: 0.35, delay: d },
    );
    texts(p).forEach((n) => countUp(n, d, 0.7));
  });
}

/** Joue l'ouverture sur un graph construit avec la classe `gg-motion` ; résout quand le premier écran est là (intro passée). */
export async function playGraphIntro(
  graph: HTMLElement,
  reduced: boolean,
): Promise<void> {
  await new Promise(requestAnimationFrame); // le graph est dans la page : on peut mesurer
  const done = () => graph.classList.remove("gg-motion");
  if (reduced) {
    done();
    return waitIntro();
  }
  const ctl: Ctl[] = [];
  extra = ctl;
  // #470 le premier écran est déjà dessiné à l'arrivée, sans animation ; le reste se dévoile au fil du défilement
  const gTop = () => graph.getBoundingClientRect().top;
  const full = Math.max(graph.offsetHeight, 1);
  // ligne de dévoilement, en px depuis le haut du graph ; en bas de page, tout ce qui reste
  const line = () =>
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 8
      ? Infinity
      : window.innerHeight * 0.9 - gTop();
  const H0 = Math.max(window.innerHeight - gTop(), 180); // au moins les premières lignes
  const yOf = (el: Element) => el.getBoundingClientRect().top - gTop();
  const go = (
    el: Element,
    kf: Record<string, unknown>,
    o: Record<string, unknown>,
  ) =>
    ctl.push(
      animate(el as HTMLElement, kf as never, o as never) as unknown as Ctl,
    );
  const head = graph.querySelector<HTMLElement>(".gg-headbtn");

  // 1. le tronc main : il file jusqu'au bas de l'écran puis ralentit ; ensuite il suit le défilement
  const trunk = graph.querySelector(".gg-trunk");
  let shown = 0; // px du tronc déjà tracés
  const clip = (px: number) =>
    `inset(0 0 ${(100 * (1 - Math.min(px, full) / full)).toFixed(2)}% 0)`;
  const trunkTo = (px: number, dur: number) => {
    px = Math.min(px, full);
    if (!trunk || px <= shown) return;
    go(
      trunk,
      { clipPath: [clip(shown), clip(px)] },
      { duration: dur, ease: EASE_OUT },
    );
    shown = px;
  };

  // 2. un trait de branche
  const runSeg = (s: HTMLElement, t: number) => {
    const fork = s.classList.contains("gg-fork");
    if (s.classList.contains("gg-dash"))
      go(s, { opacity: [0, 1] }, { duration: 0.5, delay: t, ease: "easeOut" });
    else
      go(
        s,
        {
          clipPath: [
            fork ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)",
            "inset(0 0% 0% 0)",
          ],
        },
        { duration: fork ? 0.35 : 0.55, delay: t, ease: EASE_OUT },
      );
    return t + 0.5;
  };

  // 3. un commit : le nœud éclot, les textes se déchiffrent, l'anneau se remplit puis se ferme, HEAD se pose
  const runRow = (row: HTMLElement, t: number) => {
    let end = t + 0.6;
    const node = row.querySelector<HTMLElement>(":scope > .gg-node");
    const txt = row.querySelector<HTMLElement>(":scope > .gg-txt");
    if (node)
      go(
        node,
        { x: "-50%", y: "-50%", scale: [0, 1] },
        { ...POP, delay: t + 0.05 },
      );
    if (txt) {
      go(
        txt,
        { opacity: [0, 1], x: [-10, 0] },
        { duration: 0.5, delay: t + 0.1, ease: EASE_OUT },
      );
      animateTexts(txt, t + 0.1, go);
    }
    const arcs = [...row.querySelectorAll<SVGPathElement>(".gg-ring .arc.on")];
    if (arcs.length && node) {
      const total = row.querySelectorAll(".gg-ring .arc").length;
      const fill = 0.35 + 0.12 * arcs.length; // plus l'anneau est plein, plus il prend son temps
      const t0 = t + 0.25;
      const inv = (p: number) => 1 - Math.cbrt(1 - p); // un seul trait continu, découpé en arches
      arcs.forEach((a, j) => {
        const d0 = fill * inv(j / arcs.length);
        const d1 = fill * inv((j + 1) / arcs.length);
        go(
          a,
          { strokeDashoffset: [1, 0] },
          { duration: Math.max(d1 - d0, 0.05), delay: t0 + d0, ease: "linear" },
        );
      });
      const closed = arcs.length === total;
      const ring = node.querySelector(".gg-ring");
      const centre = node.querySelector(".gg-ring .c");
      if (ring)
        go(
          ring,
          { scale: [1, closed ? 1.22 : 1.08, 1] },
          {
            duration: closed ? 0.55 : 0.4,
            delay: t0 + fill,
            ease: [0.34, 1.56, 0.64, 1],
          },
        );
      if (closed && centre)
        go(centre, { opacity: [0, 1] }, { duration: 0.25, delay: t0 + fill });
      end = Math.max(end, t0 + fill + 0.3);
    }
    if (head && row.contains(head))
      go(
        head,
        { opacity: [0, 1], y: [-14, 0], scale: [0.6, 1] },
        {
          type: "spring",
          bounce: 0.5,
          visualDuration: 0.45,
          delay: t + 0.7,
        },
      );
    return end;
  };

  type Item = { el: Element; y: number; run: (t: number) => void };
  let pending: Item[] = [
    ...[...graph.querySelectorAll<HTMLElement>(".gg-seg:not(.gg-trunk)")].map(
      (s) => ({ el: s, y: yOf(s), run: (t: number) => runSeg(s, t) }),
    ),
    ...[...graph.querySelectorAll<HTMLElement>(".gg-row")].map((r) => ({
      el: r,
      y: yOf(r) + 4,
      run: (t: number) => runRow(r, t),
    })),
  ].sort((a, b) => a.y - b.y);

  // premier écran : posé tel quel (`gg-in` lève l'état de départ), le tronc jusqu'au bas de l'écran
  for (const i of pending) if (i.y < H0) i.el.classList.add("gg-in");
  pending = pending.filter((i) => i.y >= H0);
  shown = Math.min(H0, full);
  if (trunk) (trunk as HTMLElement).style.clipPath = clip(shown);

  // ensuite : chaque ligne qui entre à l'écran se joue à son tour, en cascade
  let allIn: () => void = () => undefined;
  const revealed = new Promise<void>((r) => (allIn = r));
  if (!pending.length) allIn();
  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const L = line();
      const batch = pending.filter((i) => i.y < L);
      if (!batch.length) return;
      pending = pending.filter((i) => i.y >= L);
      trunkTo(Math.max(L, batch[batch.length - 1].y + 30), 0.6);
      const step = Math.min(0.09, 1.2 / batch.length); // une cascade, jamais plus de 1,2 s
      batch.forEach((i, k) => i.run(k * step));
      if (!pending.length) allIn();
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // un clic ou une touche : tout se pose tout de suite, même ce qui est plus bas
  const skip = () => {
    pending.forEach((i) => i.run(0));
    pending = [];
    trunkTo(full, 0.01);
    allIn();
    ctl.forEach((c) => c.complete());
    window.setTimeout(finalize, 200); // sécurité : on ne dépend pas d'une promesse d'animation
    settled();
  };
  let settled: () => void = () => undefined;
  const skippedP = new Promise<void>((r) => (settled = r));
  const finalize = () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("click", skip, { capture: true });
    window.removeEventListener("keydown", skip, { capture: true });
    done();
    if (trunk) (trunk as HTMLElement).style.clipPath = "";
    graph.querySelectorAll<SVGPathElement>(".gg-ring .arc").forEach((a) => {
      a.style.strokeDashoffset = "";
    });
  };
  onScroll(); // page rouverte plus bas : ce qui est déjà dépassé se pose
  await waitIntro(); // après l'intro du logo : son clic n'est pas un « passer l'animation » (#333)
  window.addEventListener("click", skip, { once: true, capture: true }); // un clic, pas un appui : faire défiler ne passe pas l'animation
  window.addEventListener("keydown", skip, { once: true, capture: true });
  // la suite (au défilement) continue en arrière-plan : on rend la main quand le premier écran est posé (l'étincelle de HEAD part alors)
  const firstDone = Promise.all(
    ctl.map((c) => c.finished.catch(() => undefined)),
  );
  void (async () => {
    await revealed;
    for (let n = -1; n !== ctl.length; ) {
      n = ctl.length;
      await Promise.all(ctl.map((c) => c.finished.catch(() => undefined)));
    }
    finalize();
  })();
  await Promise.race([firstDone, skippedP]);
}
