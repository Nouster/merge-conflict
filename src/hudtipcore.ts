import { GOAL, TOKEN_CAP } from "./tokencore.ts";

// #310 Infobulles de la barre du haut : textes et états, sans DOM (testé par node --test).

export const COMBO_LADDER = [1, 1.5, 2, 2.5, 3];
export const MAX_ERRORS_FOR_CHECK = 2;

const fmt = (m: number) => String(m).replace(".", ",");
const plural = (n: number, s: string) => `${n} ${s}${n > 1 ? "s" : ""}`;

export type HudTip = { title: string; text: string; rows?: { text: string; dim: boolean }[]; ladder?: { v: string; state: "now" | "past" | "next" }[]; pips?: boolean[]; label: string };

export function comboLevel(mult: number): number {
  const i = COMBO_LADDER.indexOf(mult);
  return i < 0 ? 0 : i;
}

export function scoreTip(score: number): HudTip {
  return { title: "Score", text: "Tes points.", label: `Score : ${score} points` };
}

export function comboTip(mult: number): HudTip {
  const cur = comboLevel(mult);
  return {
    title: `Combo ×${fmt(mult)}`,
    text: "Mots justes à la suite = points multipliés. Une erreur remet à ×1.",
    ladder: COMBO_LADDER.map((m, i) => ({ v: `×${fmt(m)}`, state: i === cur ? "now" : i < cur ? "past" : "next" })),
    label: `Combo ×${fmt(mult)}`,
  };
}

/** #671 Comment gagner des debugs. `earned` : le ◆ de la grille est déjà tombé. */
export function tokensTip(tokens: number, streak: number, earned: boolean): HudTip {
  const n = Math.min(streak, GOAL);
  const stock = plural(tokens, "debug");
  return {
    title: `${stock} ◆ sur ${TOKEN_CAP}`,
    text: "Pour en gagner :",
    rows: [
      { text: earned ? `${GOAL} mots d'affilée ✓` : `+1 ◆ : ${GOAL} mots d'affilée (${n}/${GOAL})`, dim: earned || tokens >= TOKEN_CAP },
      { text: "+1 ◆ : 5 fiches réussies dans Notions", dim: false },
    ],
    label: `${stock} sur ${TOKEN_CAP}, ${earned ? "celui de la grille est gagné" : `${n} mot${n > 1 ? "s" : ""} d'affilée sur ${GOAL} pour le prochain`}`,
  };
}

export function errorsTip(errors: number): HudTip {
  const text = errors >= 3 ? "Check max-2-erreurs perdu." : errors === MAX_ERRORS_FOR_CHECK ? "Une de plus et tu perds le check." : "Maximum 2 pour garder le check.";
  return {
    title: plural(errors, "erreur"),
    text: `${Math.min(errors, MAX_ERRORS_FOR_CHECK)} sur ${MAX_ERRORS_FOR_CHECK}. ${text}`,
    pips: [errors >= 1, errors >= 2],
    label: plural(errors, "erreur"),
  };
}
