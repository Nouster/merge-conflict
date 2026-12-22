// #374 État des branches pliées de l'accueil (logique pure, testée à part)

/** « thème → pliée ». */
export type Folds = Record<string, boolean>;

export function parseFolds(raw: unknown): Folds {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return Object.fromEntries(Object.entries(raw).filter((e): e is [string, boolean] => typeof e[1] === "boolean"));
}

/** Une branche jamais vue est pliée, sauf celle de HEAD ; l'état déjà enregistré ne bouge pas. */
export function initFolds(stored: Folds, branches: string[], headTheme: string | undefined): Folds {
  const out = { ...stored };
  for (const id of branches) out[id] ??= id !== headTheme;
  return out;
}
