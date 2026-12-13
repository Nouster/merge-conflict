// #310 Infobulles de la barre du haut : textes et états, sans DOM (testé par node --test).

export const COMBO_LADDER = [1, 1.5, 2, 2.5, 3];
export const TOKEN_ROWS = [
  { cost: 1, label: "Une lettre" },
  { cost: 1, label: "Linter un mot" },
  { cost: 2, label: "Un mot entier" },
];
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

export function tokensTip(tokens: number): HudTip {
  const title = `${plural(tokens, "jeton")} ◆`;
  if (tokens <= 0) return { title, text: "Plus de jeton. Gagne-en en enchaînant ×3.", label: "0 jeton", rows: [] };
  return {
    title,
    text: "Pour t'aider :",
    rows: TOKEN_ROWS.map((r) => ({ text: `◆${r.cost} ${r.label}`, dim: r.cost > tokens })),
    label: plural(tokens, "jeton"),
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
