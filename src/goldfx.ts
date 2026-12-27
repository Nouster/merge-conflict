// #638 Case dorée trouvée, « Touche » : la case s'enfonce puis rebondit sur place, et « merge final » répond.
import { sound } from "./audio";
import { goldCues } from "./goldsound";

export interface GoldHit {
  el: HTMLElement;
  /** La puce « ◆ merge final », ou la carte du merge final quand la puce est masquée. */
  target: HTMLElement;
  world: string;
  /** Instant du geste (ms), quand le mot passe au vert. */
  delay: number;
  rank: number;
  last: boolean;
}

const UP = "0 2px 0 rgba(0,0,0,.55)";
const PRESS: Keyframe[] = [
  { transform: "none", boxShadow: UP },
  { transform: "translateY(4px) scale(.94)", boxShadow: "inset 0 4px 6px rgba(0,0,0,.45)", offset: 0.22 },
  { transform: "translateY(-5px) scale(1.08)", boxShadow: "0 9px 0 -2px rgba(0,0,0,.5)", offset: 0.55 },
  { transform: "translateY(1px)", boxShadow: UP, offset: 0.8 },
  { transform: "none" },
];
const FLASH: Keyframe[] = [{ filter: "brightness(1)" }, { filter: "brightness(1.35)" }, { filter: "brightness(1)" }];

/** Joue le geste ; renvoie de quoi l'annuler. Animations réduites (`still`) : un éclat sur la case seule. */
export function goldHit({ el, target, world, delay, rank, last }: GoldHit, still: boolean): () => void {
  sound.sfx("gold");
  const hush = sound.cues(goldCues(world, rank, last, delay / 1000), 1);
  const timers = [
    window.setTimeout(() => {
      if (still) return void el.animate(FLASH, { duration: 600, id: "gold-flash" });
      el.style.zIndex = "7";
      el.animate(PRESS, { duration: 520, easing: "ease-out", id: "gold-cell" }).onfinish = () => (el.style.zIndex = "");
    }, delay),
  ];
  if (!still)
    timers.push(
      window.setTimeout(() => {
        const k = target.getBoundingClientRect().width > 220 ? 0.25 : 1; // la carte large bouge moins que la puce
        const s = (v: number) => 1 + (v - 1) * k;
        target.animate(
          [{ transform: "none" }, { transform: `translateY(3px) scale(${s(0.94)})` }, { transform: `translateY(-3px) scale(${s(1.14)})` }, { transform: "none" }],
          { duration: 480, easing: "ease-out", id: "gold-target" },
        );
      }, delay),
    );
  return () => {
    timers.forEach((t) => window.clearTimeout(t));
    hush();
  };
}
