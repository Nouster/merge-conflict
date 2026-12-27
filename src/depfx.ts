// #585 Cherry-pick : la toile plein écran, les mesures prises dans la page et les sons.
// Le dessin de chaque univers est dans depdraw.js (maquette validée).
import { sound } from "./audio";
import { makeFx, type DrawBox, type DrawScene } from "./depdraw.js";
import { SOUNDS, VOL, type Cue } from "./depsounds.js";

/** Instant où la lettre se pose puis fin de l'animation (ms). */
export const LAND_MS = 1600;
export const END_MS = 2300;
const SQUARE = ["os98", "zero"];
const ROUND: Record<string, number> = { reseau: 0.5, ia: 0.5, quantique: 0.24, git: 0.09, silicium: 0.06 };

export interface DepShot {
  world: string;
  /** Case de départ et case d'arrivée. */
  src: HTMLElement;
  dst: HTMLElement;
  /** Bouton merge final : sa place donne la disposition (au-dessus ou sous la case). */
  target: HTMLElement;
  wrap: HTMLElement;
  letter: string;
  ref: string;
  letters: HTMLElement[];
  hi: number;
  /** 1 : la vitesse de la maquette d'origine ; plus grand : plus vite. */
  speed: number;
  /** Hauteur ajoutée à la signature d'arrivée (demi-tons). */
  pitch: number;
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

function play(cues: Cue[], vol: number, arrivalOnly: boolean, speed: number, pitch: number) {
  const up = 2 ** (pitch / 12), landed = Math.min(...cues.filter((x) => x.end).map((x) => x.at));
  // La signature d'arrivée garde ses durées : seul le trajet est plus court
  const list = cues.map((x) => (x.end ? { ...x, f: x.f * up, at: landed / speed + x.at - landed } : { ...x, at: x.at / speed, dur: x.dur / speed }));
  if (!arrivalOnly) return sound.cues(list, vol);
  const end = list.filter((x) => x.end), from = Math.min(...end.map((x) => x.at));
  return sound.cues(end.map((x) => ({ ...x, at: x.at - from })), vol);
}

/** Joue un effet ; renvoie de quoi le couper. Animations réduites (`still`) : seul le son d'arrivée. */
export function depShot(shot: DepShot, still: boolean): () => void {
  const { world } = shot;
  sound.sfx("cherry");
  const hush = play(SOUNDS[world].cherry, VOL[world].cherry, still, shot.speed, shot.pitch);
  if (still) return hush;
  const cv = document.createElement("canvas");
  cv.className = "dep-fx";
  cv.setAttribute("aria-hidden", "true");
  cv.dataset.fx = "cherry";
  cv.dataset.world = world;
  document.body.append(cv);
  const c = cv.getContext("2d")!;
  const pics = new Map<HTMLElement, HTMLCanvasElement>([[shot.src, sprite(shot.src, shot.letter)]]);
  let raf = 0, start = 0;
  const box = (el: Element): DrawBox => {
    const r = el.getBoundingClientRect();
    return { x: r.left, y: r.top, width: r.width, height: r.height };
  };
  const frame = (now: number) => {
    start ||= now;
    const t = (now - start) * shot.speed;
    if (t > END_MS || !shot.src.isConnected) return cv.remove();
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
    if (keys && getComputedStyle(keys).position === "fixed") {
      c.beginPath();
      c.rect(0, 0, W, keys.getBoundingClientRect().top);
      c.clip();
    }
    const src = box(shot.src);
    const scene: DrawScene = {
      src,
      dst: box(shot.dst),
      wrap: box(shot.wrap),
      top: Math.max(0, document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0),
      // La cible sous la case (téléphone) ou au-dessus (ordinateur)
      phone: box(shot.target).y > src.y,
      sq: SQUARE.includes(world),
      rr: ROUND[world] ?? 0,
      letter: shot.letter,
      ref: shot.ref,
      letters: shot.letters.map((el) => {
        const b = box(el);
        return [b.x + b.width / 2, b.y + b.height / 2];
      }),
      hi: shot.hi,
    };
    makeFx(c, scene, () => pics.get(shot.src)!).cherry[world](t);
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
