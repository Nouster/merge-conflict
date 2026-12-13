/**
 * PROTOTYPE · ouverture animée du git graph, rythme « anneaux Apple Watch ».
 * Tout part vite puis ralentit (ease-out), les nœuds et HEAD se posent avec un ressort,
 * les anneaux se remplissent d'un seul trait puis « se ferment » avec une petite impulsion.
 * Une fois par visite, un tap ou une touche termine tout de suite, « réduire les animations » donne un fondu.
 */
import { animate } from "motion";

type Ctl = { complete(): void; finished: Promise<unknown> };

/** Le tronc avance en ease-out quart : la ligne à la hauteur f est atteinte au temps T · (1 − (1 − f)^¼). */
const TRUNK = 2.1;
const reach = (f: number) =>
  TRUNK * (1 - Math.sqrt(1 - Math.min(Math.max(f, 0), 1)));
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
function animateTexts(txt: HTMLElement, t: number, go: Go) {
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

/** Joue l'ouverture sur un graph construit avec la classe `gg-motion` ; résout quand tout est posé (ou passé). */
export async function playGraphIntro(
  graph: HTMLElement,
  reduced: boolean,
): Promise<void> {
  try {
    // PROTOTYPE : « Rejouer » amène directement au graph
    if (sessionStorage.getItem("proto-scroll")) {
      sessionStorage.removeItem("proto-scroll");
      // après le chargement : le navigateur remet la page à sa position d'avant le rechargement
      if (document.readyState !== "complete")
        await new Promise((r) =>
          window.addEventListener("load", r, { once: true }),
        );
      await new Promise((r) => setTimeout(r, 80));
      const t = graph.closest(".themes");
      const to = () =>
        t &&
        window.scrollTo({
          top: t.getBoundingClientRect().top + window.scrollY - 56,
          behavior: "instant",
        });
      await document.fonts?.ready;
      to();
      await new Promise((r) => setTimeout(r, 250)); // la page au-dessus peut encore bouger (polices, accroche)
      to();
    }
  } catch {
    /* rien */
  }
  await waitIntro();
  await new Promise(requestAnimationFrame); // le graph est dans la page : on peut mesurer
  // l'ouverture part quand le graph arrive à l'écran, pas pendant qu'il est plus bas
  await new Promise<void>((res) => {
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          res();
        }
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    io.observe(graph);
  });
  const ctl: Ctl[] = [];
  extra = ctl;
  const done = () => graph.classList.remove("gg-motion");
  if (reduced) {
    done();
    const a = animate(
      graph,
      { opacity: [0, 1] },
      { duration: 0.35, ease: "easeOut" },
    );
    await a.finished;
    return;
  }
  // le premier écran : le rythme se cale sur la partie du graph visible ; le reste se dévoile au fil du défilement
  const gTop = () => graph.getBoundingClientRect().top;
  const full = Math.max(graph.offsetHeight, 1);
  // ligne de dévoilement, en px depuis le haut du graph ; en bas de page, tout ce qui reste
  const line = () =>
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 8
      ? Infinity
      : window.innerHeight * 0.9 - gTop();
  const H0 = Math.max(Math.min(full, window.innerHeight * 0.9 - gTop()), 120);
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
  const trunkTo = (px: number, dur: number, first = false) => {
    px = Math.min(px, full);
    if (!trunk || px <= shown) return;
    go(
      trunk,
      { clipPath: [clip(shown), clip(px)] },
      { duration: dur, ease: first ? [0.33, 1, 0.68, 1] : EASE_OUT },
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
  const runRow = (row: HTMLElement, t: number, headAt?: number) => {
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
          delay: headAt ?? t + 0.7,
        },
      );
    return end;
  };

  type Item = { y: number; run: (t: number, headAt?: number) => number };
  let pending: Item[] = [
    ...[...graph.querySelectorAll<HTMLElement>(".gg-seg:not(.gg-trunk)")].map(
      (s) => ({ y: yOf(s), run: (t: number) => runSeg(s, t) }),
    ),
    ...[...graph.querySelectorAll<HTMLElement>(".gg-row")].map((r) => ({
      y: yOf(r) + 4,
      run: (t: number, h?: number) => runRow(r, t, h),
    })),
  ].sort((a, b) => a.y - b.y);

  // premier écran : tout ce qui est visible, au rythme du tronc
  const firstBatch = pending.filter((i) => i.y < H0);
  pending = pending.filter((i) => i.y >= H0);
  trunkTo(H0, TRUNK, true);
  let last = 0;
  for (const i of firstBatch) last = Math.max(last, reach(i.y / H0));
  const headAt = Math.min(Math.max(last, TRUNK), TRUNK + 0.4) + 0.1;
  for (const i of firstBatch) i.run(reach(i.y / H0), headAt);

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
  };
  window.addEventListener("click", skip, { once: true, capture: true }); // un clic, pas un appui : faire défiler ne passe pas l'animation
  window.addEventListener("keydown", skip, { once: true, capture: true });
  // la suite (au défilement) continue en arrière-plan : on rend la main quand le premier écran est posé (l'étincelle de HEAD part alors)
  const firstDone = Promise.all(
    ctl.map((c) => c.finished.catch(() => undefined)),
  );
  void (async () => {
    await revealed;
    window.removeEventListener("scroll", onScroll);
    for (let n = -1; n !== ctl.length; ) {
      n = ctl.length;
      await Promise.all(ctl.map((c) => c.finished.catch(() => undefined)));
    }
    window.removeEventListener("click", skip, { capture: true });
    window.removeEventListener("keydown", skip, { capture: true });
    done();
    graph.querySelectorAll<SVGPathElement>(".gg-ring .arc").forEach((a) => {
      a.style.strokeDashoffset = "";
    });
  })();
  await firstDone;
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
      sessionStorage.setItem("proto-scroll", "1");
    } catch {
      /* rien */
    }
    try {
      history.scrollRestoration = "manual";
    } catch {
      /* rien */
    }
    location.reload();
  };
  btn("↻ Rejouer", replay);
  btn("Démo", () => {
    const pr: Record<string, { best: number; stars: number; plays: number }> =
      {};
    for (const id of [
      "poo-1",
      "poo-1-2",
      "poo-1-3",
      "poo-1-4",
      "poo-1-5",
      "poo-2",
      "poo-2-2",
      "poo-2-3",
      "git-1",
      "git-1-2",
      "git-1-3",
      "git-1-4",
      "git-1-5",
      "git-2",
      "sql-1",
      "sql-1-2",
    ])
      pr[id] = { best: 60, stars: 3, plays: 1 };
    try {
      for (const pre of ["merge-conflict:", "merge-conflict:develop:"]) {
        localStorage.setItem(pre + "progress:v1", JSON.stringify(pr));
        localStorage.setItem(
          pre + "onboarding:v1",
          JSON.stringify({ init: "done", tips: [], met: [], read: [] }),
        );
      }
    } catch {
      /* rien */
    }
    replay();
  });
  return bar;
}
