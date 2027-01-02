import { GOAL, TOKEN_CAP } from "./tokencore.ts";

// #310 Infobulles de la barre du haut : textes et états, sans DOM (testé par node --test).

export const COMBO_LADDER = [1, 1.5, 2, 2.5, 3];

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

/** #813 La règle de l'examen : son nom et la consigne déjà lue avant de commencer. */
export function ruleTip(name: string, say: string): HudTip {
  return { title: name, text: say, label: `Règle de l'examen : ${name}` };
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
      { text: "+1 ◆ : 5 bonnes réponses dans Notions", dim: false },
    ],
    label: `${stock} sur ${TOKEN_CAP}, ${earned ? "celui de la grille est gagné" : `${n} mot${n > 1 ? "s" : ""} d'affilée sur ${GOAL} pour le prochain`}`,
  };
}

export type ErrorRule = { kind: "grid"; max: number } | { kind: "exam"; limit: number } | { kind: "daily" };

/** Les ronds vont jusqu'à la limite du contexte : 2 ou 3 sur une grille, celle de l'examen, 3 verts au Daily. */
export function errorsTip(errors: number, rule: ErrorRule): HudTip {
  const max = rule.kind === "grid" ? rule.max : rule.kind === "exam" ? rule.limit : 3;
  const shown = `${Math.min(errors, max)} sur ${max}. `;
  let text: string;
  if (rule.kind === "daily") {
    text = errors === 0 ? "Sans erreur, la case du jour sera du vert le plus vif." : errors < max ? "Chaque erreur fonce le vert de la case du jour." : "La case du jour sera du vert le plus foncé.";
  } else if (rule.kind === "exam") {
    text = shown + (errors >= max ? "Examen refusé." : errors === max - 1 ? "La prochaine refuse l'examen." : `Refusé à la ${max}e erreur.`);
  } else {
    text = shown + (errors > max ? `Check max-${max}-erreurs perdu.` : errors === max ? "Une de plus et tu perds le check." : `Maximum ${max} pour garder le check.`);
  }
  return {
    title: plural(errors, "erreur"),
    text,
    pips: Array.from({ length: max }, (_, i) => errors > i),
    label: plural(errors, "erreur"),
  };
}
