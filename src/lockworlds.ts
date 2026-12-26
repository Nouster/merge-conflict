// Mot verrouillé : l'objet posé sur le mot dans chaque univers du Setup (docs/mot-verrouille-univers.md), selon la puce Cascade.
// Du dessin seulement. Tout se trace dans un repère centré sur le mot et couché le long de lui : x va du début à la fin
// du mot, qu'il soit horizontal ou vertical. Le rythme commun est dans lockfx.ts.
import type { Uni } from "./setupcore";

type Ctx = CanvasRenderingContext2D;
type Point = [number, number];

/** Où en est le conflit. */
export interface LockState {
  /** Mots clés trouvés, avec des décimales pendant une avancée. */
  level: number;
  /** Nombre de mots clés. */
  total: number;
  /** Dernier mot clé : la montée avant la rupture, de 0 à 1. */
  rise: number;
}
export interface LockWorld {
  /** Durée de la rupture (ms). */
  freeMs: number;
  /** L'avancée dépasse un peu sa valeur, puis revient. */
  overshoot?: boolean;
  /** Hauteur ajoutée au-dessus du mot, en cases. */
  head?: number;
  /** Couleur des numéros de case. */
  num?: string;
  draw(p: Pen, s: LockState): void;
  /** La rupture : `t` en ms. L'explosion des cases et le vert du mot sont communs. */
  free(p: Pen, t: number, s: LockState): void;
  /** Mots brefs sous le mot : quand on y touche, puis à chaque mot clé. */
  notes?: { refuse: string; steps: string[] };
}

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const easeOut = (x: number) => 1 - (1 - clamp(x)) ** 3;
const easeBoth = (k: number) => (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Hasard fixe, entre 0 et 1 : la même animation à chaque fois. */
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
export const MONO = 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace';
const TAHOMA = "Tahoma, Verdana, sans-serif";

export interface PenBox {
  /** Côté d'une case, longueur et épaisseur du mot. */
  unit: number;
  length: number;
  thick: number;
  across: boolean;
  /** Cases du mot : début et fin sur l'axe, et si elle attend encore sa lettre. */
  cells: { from: number; to: number; free: boolean; gold: boolean }[];
  /** Centre du mot dans la fenêtre : la rupture se joue en plein écran. */
  at?: Point;
}

/** Un pinceau dans le repère du mot. */
export class Pen {
  readonly u: number;
  readonly L: number;
  readonly T: number;
  /** Le bas de l'écran, dans le repère du mot. */
  readonly down: Point;

  constructor(readonly g: Ctx, readonly b: PenBox) {
    this.u = b.unit;
    this.L = b.length;
    this.T = b.thick;
    this.down = b.across ? [0, 1] : [1, 0];
  }

  save(f: () => void) {
    this.g.save();
    f();
    this.g.restore();
  }

  box(x: number, y: number, w: number, h: number, r: number, fill?: string | CanvasGradient, stroke?: string, lw = 2) {
    const { g } = this;
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (!stroke) return;
    g.strokeStyle = stroke;
    g.lineWidth = lw;
    g.stroke();
  }

  /** Une plaque de la taille du mot. */
  plate(r: number, fill?: string | CanvasGradient, stroke?: string, lw = 2) {
    this.box(-this.L / 2, -this.T / 2, this.L, this.T, r, fill, stroke, lw);
  }

  line(pts: Point[], color: string, lw: number, alpha = 1) {
    this.save(() => {
      const { g } = this;
      g.globalAlpha *= alpha;
      g.strokeStyle = color;
      g.lineWidth = lw;
      g.lineJoin = g.lineCap = "round";
      g.beginPath();
      pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
    });
  }

  dot(x: number, y: number, r: number, color: string, alpha = 1) {
    this.save(() => {
      this.g.globalAlpha *= alpha;
      this.g.fillStyle = color;
      this.g.beginPath();
      this.g.arc(x, y, Math.max(0, r), 0, 7);
      this.g.fill();
    });
  }

  text(s: string, x: number, y: number, px: number, color: string, font = MONO, weight = 700) {
    this.g.font = `${weight} ${px}px ${font}`;
    this.g.fillStyle = color;
    this.g.fillText(s, x, y);
  }

  /** Dessine droit, dans le sens de l'écran, autour d'un point du mot. */
  upright(x: number, y: number, f: () => void) {
    this.save(() => {
      this.g.translate(x, y);
      if (!this.b.across) this.g.rotate(-Math.PI / 2);
      f();
    });
  }

  /** La case libre la plus proche du milieu (une case dorée seulement à défaut). */
  middle(): number | undefined {
    let best: number | undefined, near = Infinity;
    for (const c of this.b.cells) {
      if (!c.free) continue;
      const at = (c.from + c.to) / 2, far = Math.abs(at) + (c.gold ? this.u * 0.6 : 0);
      if (far < near) [best, near] = [at, far];
    }
    return best;
  }

  /** Le plus long morceau de mot sans lettre : milieu et longueur. */
  room(): { at: number; len: number } {
    let best = { at: 0, len: 0 }, from: number | undefined;
    for (const c of this.b.cells) {
      from = c.free ? (from ?? c.from) : undefined;
      if (from !== undefined && c.to - from > best.len) best = { at: (from + c.to) / 2, len: c.to - from };
    }
    return best;
  }

  /** Une étiquette dans la place libre : la première version qui tient, ou la dernière réduite. */
  label(versions: string[], y: number, px: number, color: string, o: { font?: string; weight?: number; fill?: string; stroke?: string } = {}) {
    const { at, len } = this.room(), pad = this.u * (o.fill ? 0.4 : 0.15), { g } = this;
    if (len <= 0) return;
    const measure = (s: string) => {
      g.font = `${o.weight ?? 700} ${px}px ${o.font ?? MONO}`;
      return g.measureText(s).width + pad;
    };
    const s = versions.find((v) => measure(v) <= len) ?? versions[versions.length - 1];
    const size = px * Math.min(1, len / measure(s)), w = measure(s) * (size / px);
    if (o.fill) this.box(at - w / 2, y - size * 0.9, w, size * 1.8, 4, o.fill, o.stroke, 1.5);
    this.text(s, at, y + 1, size, color, o.font, o.weight);
  }

  /** Éclats projetés depuis le mot, qui retombent. */
  shards(colors: string[], count: number, k: number, spread: number, fall: number) {
    if (k <= 0 || k >= 1) return;
    const { g, u, L, down } = this;
    for (let i = 0; i < count; i++) {
      const drop = fall * u * 3 * k * k, s = u * (0.1 + 0.22 * rnd(i + 5)) * (1 - k * 0.5);
      const x = (rnd(i) - 0.5) * L + (rnd(i + 7) - 0.5) * spread * u * 2 * easeOut(k) + down[0] * drop;
      const y = (rnd(i + 3) - 0.5 - 0.15 * down[1]) * spread * u * 2 * easeOut(k) + down[1] * drop;
      this.save(() => {
        g.globalAlpha = 1 - k * k;
        g.translate(x, y);
        g.rotate(k * 9 * (rnd(i + 2) - 0.5));
        g.fillStyle = colors[i % colors.length];
        g.beginPath();
        g.moveTo(-s, -s * 0.6);
        g.lineTo(s, -s * 0.3);
        g.lineTo(-s * 0.2, s);
        g.fill();
      });
    }
  }

  /** Un cadre de lumière qui s'élargit. */
  flash(color: string, k: number) {
    if (k <= 0 || k >= 1) return;
    const grow = 14 * easeOut(k);
    this.save(() => {
      this.g.globalAlpha = (1 - k) * 0.9;
      this.box(-this.L / 2 - grow, -this.T / 2 - grow, this.L + 2 * grow, this.T + 2 * grow, 8, undefined, color, 4 * (1 - k) + 1);
    });
  }

  /** Fissures qui traversent le mot, dessinées jusqu'à `k`. */
  cracks(count: number, k: number, color: string, lw: number, seed = 0) {
    const { L, T, u } = this;
    for (let j = 0; j < count; j++) {
      const x = L * ((j + 0.5) / count - 0.5) + (rnd(j + seed) - 0.5) * u;
      const pts: Point[] = [[x, -T / 2]];
      for (let i = 1; i <= 4; i++) pts.push([x + (rnd((j + seed) * 9 + i) - 0.5) * u * 0.9, T * (i / 4 - 0.5)]);
      this.line(pts.slice(0, 1 + Math.ceil(4 * k)), color, lw);
    }
  }
}

/** Avancement affiché : « 1/3 ». Le dernier mot clé libère, il ne s'affiche pas. */
const count = (s: LockState) => `${Math.min(s.total - 1, Math.floor(s.level + 0.5))}/${s.total}`;
const first = (s: LockState) => clamp(s.level);
/** Deuxième étape avant la rupture : seulement avec trois mots clés. */
const second = (s: LockState) => (s.total > 2 ? clamp(s.level - 1) : 0);

// ───────────────────────────── Git : barre de chargement

function loading(p: Pen, fill: number) {
  const { u, L, T, g } = p, pad = u * 0.09;
  p.save(() => {
    g.shadowColor = "#0009";
    g.shadowBlur = 16;
    g.shadowOffsetY = 6;
    p.plate(6, "#161b22");
  });
  for (const c of p.b.cells.slice(1)) p.line([[c.from - 1, -T / 2 + u * 0.15], [c.from - 1, T / 2 - u * 0.15]], "#ffffff14", 1);
  if (fill > 0) {
    const len = Math.max(0, (L - 2 * pad) * fill);
    p.save(() => {
      g.beginPath();
      g.roundRect(-L / 2 + pad, -T / 2 + pad, len, T - 2 * pad, 4);
      g.clip();
      g.fillStyle = "#2ea043";
      g.fillRect(-L / 2, -T / 2, L, T);
      g.fillStyle = "#46c25a";
      for (let x = -L / 2 - T; x < L / 2; x += u * 0.62) {
        g.beginPath();
        g.moveTo(x, -T / 2);
        g.lineTo(x + u * 0.31, -T / 2);
        g.lineTo(x + u * 0.31 + T, T / 2);
        g.lineTo(x + T, T / 2);
        g.fill();
      }
      g.fillStyle = "#ffffff40";
      g.fillRect(-L / 2, -T / 2 + pad, L, T * 0.2);
    });
    g.fillStyle = "#b6f5c0";
    if (fill < 1) g.fillRect(-L / 2 + pad + len - 2.5, -T / 2 + pad, 2.5, T - 2 * pad);
  }
  const at = p.middle();
  if (at === undefined) return;
  p.upright(at, 0, () => {
    const text = `${Math.floor(fill * 100 + 0.01)}%`;
    g.font = `800 ${u * 0.34}px ${MONO}`;
    g.lineJoin = "round";
    g.lineWidth = u * 0.14;
    g.strokeStyle = "#0d1117cc";
    g.strokeText(text, 0, 1);
    g.fillStyle = "#fff";
    g.fillText(text, 0, 1);
  });
}

const git: LockWorld = {
  freeMs: 700,
  overshoot: true,
  draw: (p, s) => loading(p, (s.level + s.rise ** 2.2) / s.total),
  free(p, t) {
    const { g, u, L, T } = p, k = clamp(t / 260);
    if (k < 1)
      p.save(() => {
        g.scale(1 + k * 0.12, 1.12 * (1 - k ** 2));
        loading(p, 1);
        g.fillStyle = `rgba(255, 255, 255, ${k * 0.9})`;
        g.fillRect(-L / 2, -T / 2, L, T);
      });
    // Un trait de lumière file le long du mot
    const q = part(t, 180, 660);
    if (q <= 0 || q >= 1) return;
    const len = L * (1.1 + 2 * easeOut(q)), thick = u * 0.12 * (1 - q);
    g.globalAlpha = 1 - q;
    g.fillStyle = "#fff";
    g.fillRect(-len / 2, -thick / 2, len, thick);
  },
};

// ───────────────────────────── Prod : conteneur maritime aux portes barrées

/** Une porte, à gauche (-1) ou à droite (1). */
function door(p: Pen, side: number) {
  const { L, T, u } = p, x = side < 0 ? -L / 2 : 0;
  p.box(x, -T / 2, L / 2, T, 2, "#1f6f8f", "#0b3244");
  for (let a = x + u * 0.25; a < x + L / 2 - 3; a += u * 0.36) p.line([[a, -T / 2 + 4], [a, T / 2 - 4]], "#2f8fb5", u * 0.13);
  if (side > 0) p.line([[3, -T / 2 + 3], [3, T / 2 - 3]], "#0b3244", 3);
}
function barAt(p: Pen, i: number, total: number, off: number) {
  if (off >= 1) return;
  const { g, u, L, T, down } = p, side = i ? 1 : -1, hop = -Math.sin(off * 2.6) * u * 2;
  p.save(() => {
    g.globalAlpha = 1 - off;
    g.translate(L * (total > 2 ? 0.34 * (i - 1) : 0.44 * (i - 0.5)) + off * u * 2 * side + down[0] * hop, down[1] * hop);
    g.rotate(off * 5 * side);
    p.box(-u * 0.09, -T * 0.72, u * 0.18, T * 1.44, 3, "#cbd5e1", "#475569", 1.5);
    p.box(-u * 0.26, -u * 0.14, u * 0.52, u * 0.28, 4, "#fbbf24", "#78350f", 1.5);
  });
}
const prod: LockWorld = {
  freeMs: 1100,
  draw(p, s) {
    const { u, T } = p, dent = (first(s) + second(s)) / (s.total - 1);
    door(p, -1);
    door(p, 1);
    if (dent > 0) p.line([[0, -T / 2 + 2], [-u * 0.16 * dent, 0], [u * 0.1 * dent, T / 2 - 2]], "#05202e", 3 * dent);
    for (let i = 0; i < s.total; i++) barAt(p, i, s.total, clamp(s.level - i));
    p.label([`CONTENEUR · ${count(s)}`, count(s)], 0, u * 0.34, "#e0f2fe", { fill: "#0b3244d9" });
  },
  free(p, t, s) {
    const { g, L } = p, k = easeOut(part(t, 0, 900));
    if (k < 1)
      for (const side of [-1, 1])
        p.save(() => {
          g.globalAlpha = 1 - part(t, 550, 900);
          g.translate((side * L) / 2, 0);
          g.scale(Math.cos(k * 1.35), 1 + k * 0.5);
          g.translate((-side * L) / 2, 0);
          door(p, side);
        });
    barAt(p, s.total - 1, s.total, part(t, 0, 600));
    p.flash("#38bdf8", part(t, 0, 600));
  },
};

// ───────────────────────────── Bureau 98 : fenêtre plantée

const TITLE = 0.34;
/** Fenêtre droite, dans le sens de l'écran : rectangle du mot, plus la barre de titre au-dessus. */
function windowBox(p: Pen) {
  const [w, h] = p.b.across ? [p.L, p.T] : [p.T, p.L], bar = p.u * TITLE;
  return { x: -w / 2, y: -h / 2 - bar, w, h: h + bar, bar };
}
const os98: LockWorld = {
  freeMs: 1100,
  head: TITLE,
  num: "#404040",
  draw(p, s) {
    const { g, u } = p, dead = first(s) > 0.5, b = windowBox(p);
    p.upright(0, 0, () => {
      p.box(b.x, b.y, b.w, b.h, 0, "#c0c0c0", "#000", 1);
      p.line([[b.x + 1, b.y + b.h - 1], [b.x + 1, b.y + 1], [b.x + b.w - 1, b.y + 1]], "#fff", 2);
      g.fillStyle = dead ? "#808080" : "#000080";
      g.fillRect(b.x + 3, b.y + 3, b.w - 6, b.bar);
      g.font = `700 ${u * 0.26}px ${TAHOMA}`;
      const title = (dead ? ["mot.exe (Ne répond pas)", "Ne répond pas"] : ["mot.exe"]).find((x) => g.measureText(x).width < b.w - u * 0.7);
      if (title) {
        g.textAlign = "left";
        p.text(title, b.x + 7, b.y + 3 + b.bar / 2, u * 0.26, "#fff", TAHOMA);
        g.textAlign = "center";
      }
      p.box(b.x + b.w - u * 0.42, b.y + 5, u * 0.34, u * 0.28, 0, "#c0c0c0", "#000", 1);
      p.text("×", b.x + b.w - u * 0.25, b.y + 5 + u * 0.15, u * 0.3, "#000", TAHOMA);
    });
    const asks = second(s) > 0.5 || s.rise > 0;
    if (!asks) p.label(["Erreur 0x1F : ce mot est verrouillé", "Erreur : mot verrouillé", "Erreur 0x1F", "⊗"], 0, u * 0.34, dead ? "#606060" : "#000", { font: TAHOMA, weight: 400 });
    if (dead)
      p.upright(0, 0, () => {
        g.fillStyle = `rgba(255, 255, 255, ${0.45 * first(s)})`;
        g.fillRect(b.x + 3, b.y + b.bar + 4, b.w - 6, b.h - b.bar - 7);
      });
    if (asks) p.label(["Fin de tâche", "Fin"], 0, u * 0.32, "#000", { font: TAHOMA, fill: s.rise > 0.6 ? "#a0a0a0" : "#dfdfdf", stroke: "#000" });
  },
  free(p, t) {
    const { b, u } = p, k = easeBoth(part(t, 0, 700)), at = b.at ?? [0, 0], box = windowBox(p);
    if (k >= 1) return p.flash("#000080", part(t, 700, 1100));
    // La fenêtre se réduit vers la barre des tâches, en bas à gauche
    const tx = (innerWidth <= 700 ? 60 : 120) - at[0], ty = innerHeight - 20 - at[1];
    const frame = (q: number): [number, number, number, number] => [mix(box.x, tx, q), mix(box.y, ty, q), mix(box.w, u * 2, q), mix(box.h, u * 0.5, q)];
    p.upright(0, 0, () => {
      for (let j = 1; j < 4; j++) if (k > j * 0.09) p.box(...frame(k - j * 0.09), 0, undefined, "#000", 1.5);
      p.box(...frame(k), 0, undefined, "#000080", 3);
    });
  },
};

// ───────────────────────────── Zero-day : cadenas de rançongiciel

function padlock(p: Pen, bend: number, lift: number, text: string) {
  const { g, u } = p, r = u * 0.3;
  p.save(() => {
    g.translate(0, -u * 0.1 - lift);
    g.rotate(bend);
    g.strokeStyle = "#e5e7eb";
    g.lineWidth = u * 0.13;
    g.beginPath();
    g.arc(0, 0, r, Math.PI, 0);
    g.lineTo(r, u * 0.2);
    g.moveTo(-r, 0);
    g.lineTo(-r, u * 0.2);
    g.stroke();
  });
  p.box(-u * 0.5, -u * 0.08, u, u * 0.58, 4, "#ff4fa0", "#4a0826");
  p.text(text, 0, u * 0.22, u * 0.34, "#0b0b0b");
}
const zero: LockWorld = {
  freeMs: 1100,
  draw(p, s) {
    const { u, T } = p;
    p.plate(0, "#0b0b0b", "#c6ff3d", 1.5);
    for (const c of p.b.cells) {
      const x = (c.from + c.to) / 2;
      p.box(c.from + 2, -T / 2 + 5, c.to - c.from - 4, T - 10, 2, undefined, "#3d5212", 1);
      for (const d of [-0.1, 0.15, 0.4]) p.line([[x - u * 0.36, u * d], [x + u * 0.36, u * (d - 0.4)]], "#24320c", 2);
    }
    const at = p.middle();
    if (at !== undefined) p.upright(at, 0, () => padlock(p, first(s) * 0.42 + second(s) * 0.45, 0, count(s)));
  },
  free(p, t, s) {
    const { g, u } = p, off = part(t, 0, 700);
    if (off < 1)
      p.upright(p.middle() ?? 0, 0, () => {
        g.globalAlpha = 1 - off * off;
        g.translate(0, off * off * u * 3);
        g.rotate(off * 1.2);
        padlock(p, s.total > 2 ? 0.87 : 0.42, off * u * 1.4, `${s.total}/${s.total}`);
      });
    p.shards(["#ff4fa0", "#c6ff3d", "#e5e7eb"], 30, part(t, 0, 800), 2.4, 1.6);
    p.flash("#c6ff3d", part(t, 0, 600));
  },
};

// ───────────────────────────── Kernel : fichier sans droits

function rights(p: Pen, perm: string, border: string) {
  const { u } = p;
  p.plate(3, "#010804", border);
  const { at, len } = p.room(), k = Math.min(1, len / (u * 2.1));
  if (len <= 0) return;
  [...perm].forEach((ch, i) =>
    p.upright(at + (i - 1.5) * u * 0.5 * k, 0, () => {
      const on = ch !== "-", w = (p.b.across ? 0.46 : 0.6) * u * k, h = (p.b.across ? 0.64 : 0.46) * u * k;
      p.box(-w / 2, -h / 2, w, h, 3, on ? "#00ff7b" : "#06150e", "#00ff7b", 1);
      p.text(ch, 0, 1, u * 0.42 * k, on ? "#010804" : "#00ff7b");
    }),
  );
}
const kernel: LockWorld = {
  freeMs: 1300,
  notes: { refuse: "$ Permission denied", steps: ["$ chmod +r mot", "$ chmod +w mot"] },
  draw: (p, s) => rights(p, second(s) > 0.5 ? "-rw-" : first(s) > 0.5 ? "-r--" : "----", "#1f7a4a"),
  free(p, t) {
    const { g, L, T } = p, open = easeBoth(part(t, 300, 900));
    if (open >= 1) return p.flash("#00ff7b", part(t, 900, 1300));
    p.save(() => {
      const half = (L / 2 + 4) * (1 - open);
      g.beginPath();
      g.rect(-L / 2 - 4, -T / 2 - 4, half, T + 8);
      g.rect(L / 2 + 4 - half, -T / 2 - 4, half, T + 8);
      g.clip();
      rights(p, "-rwx", "#00ff7b");
    });
  },
};

// ───────────────────────────── Silicium : fusible en verre

function caps(p: Pen, off: number) {
  const { g, u, L, T } = p;
  for (const side of [-1, 1])
    p.save(() => {
      g.globalAlpha = 1 - off;
      g.translate(side * (L / 2 - u * 0.1 + easeOut(off) * u * 3), 0);
      g.rotate(side * off * 3);
      p.box(-u * 0.15, -T / 2 - 2, u * 0.3, T + 4, 4, "#c9a44a", "#6b5316");
      p.line([[-u * 0.04, -T / 2], [-u * 0.04, T / 2]], "#f6e3a0", 2);
    });
}
const silicium: LockWorld = {
  freeMs: 1100,
  draw(p, s) {
    const { g, u, L, T } = p, heat = first(s), white = second(s), glow = Math.max(white, s.rise);
    p.plate(T / 2, "#10302c", "#5dffd0");
    const pts = Array.from({ length: 41 }, (_, i): Point => {
      const q = i / 40, sag = 0.26 + Math.sin(q * Math.PI) * heat * 0.14;
      return [(q - 0.5) * (L - u * 0.8), u * mix(sag, 0.32 * Math.sin(q * Math.PI * 5), white)];
    });
    p.save(() => {
      g.shadowColor = "#ff8a3d";
      g.shadowBlur = 14 * heat + 16 * glow;
      p.line(pts, glow > 0.5 ? "#fff" : heat > 0.5 ? "#ff8a3d" : "#c9a44a", 3 + heat);
    });
    p.line([[-L / 2 + T / 2, -T / 2 + 5], [L / 2 - T / 2, -T / 2 + 5]], "#fff", 2, 0.4);
    caps(p, 0);
  },
  free(p, t) {
    const blow = part(t, 0, 700), off = part(t, 0, 800);
    if (off < 1) caps(p, off);
    p.shards(["#d6fff2", "#5dffd0", "#ffffff"], 46, blow, 2.6, 1.8);
    if (blow < 0.35) p.dot(0, 0, p.u * 6 * blow, "#fff", 1 - blow / 0.35);
    p.flash("#5dffd0", blow);
  },
};

// ───────────────────────────── Réseau : pare-feu en briques

/** `fall` : le mur s'écroule, de 0 à 1. */
function wall(p: Pen, s: LockState, fall: number) {
  const { g, u, L, T, down } = p, n = Math.max(3, Math.round(L / (u * 1.43))), bw = L / n, rows = 3, rh = T / rows;
  const ports = [[Math.floor(n * 0.3), first(s)], [Math.floor(n * 0.75), second(s)]];
  for (let r = 0; r < rows; r++)
    for (let i = -1; i < n; i++) {
      const from = Math.max(-L / 2, -L / 2 + i * bw + (r % 2 ? bw / 2 : 0)), to = Math.min(L / 2, -L / 2 + (i + 1) * bw + (r % 2 ? bw / 2 : 0));
      if (to - from < 4) continue;
      const gone = r === 1 ? (ports.find(([at]) => at === i)?.[1] ?? 0) : 0;
      const d = clamp(fall * 1.7 - rnd(r * 9 + i) * 0.4 - (rows - 1 - r) * 0.12);
      if (d >= 1 || gone >= 1) continue;
      const drop = d * d * u * 3 + gone * u * 1.6;
      p.save(() => {
        g.globalAlpha = (1 - d) * (1 - gone);
        g.translate((from + to) / 2 + (rnd(i + r) - 0.5) * d * u + down[0] * drop, -T / 2 + (r + 0.5) * rh + down[1] * drop);
        g.rotate((rnd(i * 3 + r) - 0.5) * (d * 3 + gone * 2));
        p.box(-(to - from) / 2 + 1, -rh / 2 + 1, to - from - 2, rh - 2, 2, "#b4532a", "#ffb084", 1);
      });
    }
}
const reseau: LockWorld = {
  freeMs: 1100,
  draw(p, s) {
    p.plate(0, "#041022");
    wall(p, s, 0);
    const open = second(s) > 0.5 ? "2 ports ouverts" : first(s) > 0.5 ? "1 port ouvert" : "DROP";
    p.label([`PARE-FEU · ${open}`, open, open.split(" ouvert")[0]], 0, p.u * 0.28, "#e3f6ff", { fill: "#041022", stroke: "#4fd8ff" });
  },
  free(p, t, s) {
    if (t < 1000) wall(p, { ...s, level: s.total - 1 }, part(t, 0, 1000));
  },
};

// ───────────────────────────── IA : poids gelés

const ia: LockWorld = {
  freeMs: 1100,
  num: "#24406b",
  draw(p, s) {
    const { g, u, L, T, b } = p, ice = g.createLinearGradient(0, -T / 2, 0, T / 2);
    ice.addColorStop(0, "#d9efff");
    ice.addColorStop(0.5, "#8cc4f0");
    ice.addColorStop(1, "#5b8fd1");
    p.plate(7, ice, "#eaf7ff");
    for (let i = 0; i < 9; i++) {
      const x = (rnd(i) - 0.5) * (L - u * 0.5) + u * 0.25;
      p.line([[x, -T / 2 + 3], [x - u * 0.5, T / 2 - 3]], "#fff", 1 + rnd(i + 2) * 3, 0.25);
    }
    // Des glaçons pendent sous le mot (vertical : sous sa dernière case)
    p.upright(b.across ? 0 : L / 2 - T / 2, 0, () => {
      const w = b.across ? L : T, n = Math.max(2, Math.round((w / u) * 1.2));
      g.fillStyle = "#bfe2ff";
      for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5);
        g.beginPath();
        g.moveTo(x - u * 0.1, T / 2);
        g.lineTo(x + u * 0.1, T / 2);
        g.lineTo(x, T / 2 + u * (0.14 + 0.2 * rnd(i + 4)));
        g.fill();
      }
    });
    if (first(s) > 0) p.cracks(s.total > 2 ? 1 : 3, first(s), "#10294f", 2.5);
    if (second(s) > 0) p.cracks(Math.round(L / u), second(s), "#10294f", 2, 20);
    p.label(["requires_grad = False", "grad = False", "False"], 0, u * 0.26, "#c58bff", { fill: "#100a1f" });
  },
  free(p, t) {
    p.shards(["#eaf7ff", "#8cc4f0", "#c58bff"], 40, part(t, 0, 900), 2.8, 1.7);
    p.flash("#c58bff", part(t, 0, 700));
  },
};

// ───────────────────────────── Quantique : boîte de Schrödinger

const quantique: LockWorld = {
  freeMs: 1100,
  draw(p, s) {
    const { g, u, L, T } = p, lid = u * (0.3 * first(s) + 0.3 * second(s)), top = -T / 2;
    if (lid > 0)
      p.save(() => {
        const light = g.createLinearGradient(0, top - lid - u * 0.2, 0, top + 6);
        light.addColorStop(0, "rgba(63, 240, 208, 0)");
        light.addColorStop(1, "#3ff0d0");
        g.globalAlpha = 0.6 * first(s) + 0.4 * second(s);
        g.fillStyle = light;
        g.fillRect(-L / 2 + 8, top - lid - u * 0.2, L - 16, lid + u * 0.2 + 6);
      });
    p.plate(4, "#1a1530", "#3ff0d0");
    for (const c of p.b.cells.slice(1)) p.line([[c.from - 1, top + 5], [c.from - 1, T / 2 - 5]], "#3ff0d0", 1, 0.2);
    p.save(() => {
      g.translate(-L / 2, top - lid * 0.5);
      g.rotate((-0.1 * first(s) - 0.12 * second(s)) * (u / L) * 2);
      p.box(-3, -u * 0.1, L + 6, u * 0.24, 3, "#2b2350", "#ff5fa2");
    });
    p.label(first(s) > 0.5 ? ["vivant ?  |  mort ?", "vivant ?", "?"] : ["| ψ ⟩ = ?", "ψ"], u * 0.12, u * 0.36, "#e9fffb");
  },
  free(p, t) {
    const { g, u, L, T, down } = p, k = easeBoth(part(t, 0, 900));
    if (k < 1) {
      // Les quatre faces se déplient à plat
      const side = u * 1.1 * k, wide = u * 1.3 * k;
      p.save(() => {
        g.globalAlpha = 1 - part(t, 650, 1000);
        p.box(-L / 2, -T / 2 - side, L, side + 1, 3, "#1a1530", "#3ff0d0");
        p.box(-L / 2, T / 2 - 1, L, side + 1, 3, "#1a1530", "#3ff0d0");
        p.box(-L / 2 - wide, -T / 2, wide + 1, T, 3, "#1a1530", "#3ff0d0");
        p.box(L / 2 - 1, -T / 2, wide + 1, T, 3, "#1a1530", "#3ff0d0");
      });
      for (let i = 0; i < 40; i++) {
        const q = clamp(k * 1.3 - rnd(i) * 0.3), up = -q * u * 3 * rnd(i + 2);
        if (q > 0 && q < 1) p.dot((rnd(i + 1) - 0.5) * L + down[0] * up, down[1] * up + Math.sin(q * 9 + i) * 6, 2.5 * (1 - q), i % 2 ? "#3ff0d0" : "#ff5fa2", 1 - q);
      }
    }
    p.flash("#ff5fa2", part(t, 0, 700));
  },
};

export const LOCK_WORLDS: Record<Uni, LockWorld> = { git, prod, os98, zero, kernel, silicium, reseau, ia, quantique };
