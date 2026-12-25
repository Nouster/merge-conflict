// #585 Cherry-pick et courant doré : la toile plein écran, les mesures prises dans la page et les sons.
// Le dessin de chaque univers est dans depdraw.js (maquette validée).
import { sound } from "./audio";
import { makeFx, type DrawBox, type DrawScene } from "./depdraw.js";
import { SOUNDS, VOL, type Cue } from "./depsounds.js";

export type DepKind = "cherry" | "gold";
/** Instant où la lettre se pose (ou l'or arrive) puis fin de l'animation (ms). */
export const LAND_MS: Record<DepKind, number> = { cherry: 1600, gold: 1600 };
export const END_MS: Record<DepKind, number> = { cherry: 2300, gold: 2400 };
const SQUARE = ["os98", "zero"];
const ROUND: Record<string, number> = { reseau: 0.5, ia: 0.5, quantique: 0.24, git: 0.09, silicium: 0.06 };

export interface DepShot {
  kind: DepKind;
  world: string;
  /** Case de départ, case d'arrivée et case dorée (les inutiles peuvent répéter le départ). */
  src: HTMLElement;
  dst: HTMLElement;
  gold: HTMLElement;
  target: HTMLElement;
  wrap: HTMLElement;
  letter: string;
  goldLetter: string;
  ref: string;
  letters: HTMLElement[];
  hi: number;
}

/** La tuile d'une case avec une lettre, aux couleurs de la grille. */
function sprite(cell: HTMLElement, letter: string): HTMLCanvasElement {
  const size = cell.getBoundingClientRect().width || 40, k = 2;
  const cv = document.createElement("canvas");
  cv.width = cv.height = Math.round(size * k);
  const c = cv.getContext("2d")!;
  const css = getComputedStyle(cell), text = getComputedStyle(cell.querySelector(".letter") ?? cell);
  c.scale(k, k);
  c.fillStyle = css.backgroundColor === "rgba(0, 0, 0, 0)" ? "#fff" : css.backgroundColor;
  c.fillRect(0, 0, size, size);
  c.fillStyle = text.color;
  c.font = `${text.fontWeight} ${text.fontSize} ${text.fontFamily}`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(letter, size / 2, size / 2 + 1);
  return cv;
}

function play(list: Cue[], vol: number, arrivalOnly: boolean) {
  if (!arrivalOnly) return sound.cues(list, vol);
  const end = list.filter((x) => x.end), from = Math.min(...end.map((x) => x.at));
  return sound.cues(end.map((x) => ({ ...x, at: x.at - from })), vol);
}

/** Joue un effet ; renvoie de quoi le couper. Animations réduites (`still`) : seul le son d'arrivée. */
export function depShot(shot: DepShot, still: boolean): () => void {
  const { kind, world } = shot;
  sound.sfx(kind);
  const hush = play(SOUNDS[world][kind], VOL[world][kind], still);
  if (still) return hush;
  const cv = document.createElement("canvas");
  cv.className = "dep-fx";
  cv.setAttribute("aria-hidden", "true");
  cv.dataset.fx = kind;
  cv.dataset.world = world;
  document.body.append(cv);
  const c = cv.getContext("2d")!;
  const pics = new Map<HTMLElement, HTMLCanvasElement>([[shot.src, sprite(shot.src, kind === "cherry" ? shot.letter : (shot.src.textContent ?? "").slice(-1))]]);
  pics.set(shot.gold, sprite(shot.gold, shot.goldLetter));
  let raf = 0, start = 0;
  const box = (el: Element): DrawBox => {
    const r = el.getBoundingClientRect();
    return { x: r.left, y: r.top, width: r.width, height: r.height };
  };
  const frame = (now: number) => {
    start ||= now;
    const t = now - start;
    if (t > END_MS[kind] || !shot.src.isConnected) return cv.remove();
    const W = window.innerWidth, H = window.innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    // Une cible hors de l'écran : la lettre disparaît sous le clavier fixe, elle ne vole pas par-dessus
    const keys = document.querySelector<HTMLElement>(".typing");
    c.save();
    if (kind === "cherry" && keys && getComputedStyle(keys).position === "fixed") {
      c.beginPath();
      c.rect(0, 0, W, keys.getBoundingClientRect().top);
      c.clip();
    }
    const src = box(shot.src), gold = box(shot.gold), mc = box(shot.target);
    const scene: DrawScene = {
      src,
      dst: box(shot.dst),
      gold,
      mc,
      wrap: box(shot.wrap),
      top: Math.max(0, document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0),
      // La cible sous la case : l'or longe le bord droit (téléphone), sinon il passe par le haut
      phone: mc.y > gold.y,
      sq: SQUARE.includes(world),
      rr: ROUND[world] ?? 0,
      letter: shot.letter,
      goldLetter: shot.goldLetter,
      ref: shot.ref,
      letters: shot.letters.map((el) => {
        const b = box(el);
        return [b.x + b.width / 2, b.y + b.height / 2];
      }),
      hi: shot.hi,
    };
    makeFx(c, scene, (b) => pics.get(b === gold ? shot.gold : shot.src)!)[kind][world](t);
    c.restore();
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf);
    cv.remove();
    hush();
  };
}
