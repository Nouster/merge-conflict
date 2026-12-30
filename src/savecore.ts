// #273 Une grille quittée avant la fin : son état est gardé (un état par grille) et repris à la réouverture.
// La logique pure, sans navigateur (testée par node --test).

/** Version du format : un changement de format ne casse pas les anciennes sauvegardes, elles sont ignorées. */
export const SAVE_VERSION = 1;

export type SavedCell = [value: string, state: string, revealed: 0 | 1];

export interface SavedWord {
  solved: boolean;
  pts: number;
  lastAttempt: string;
  wordErrors: number;
  tokenUsed: boolean;
}

export interface GameSave {
  v: typeof SAVE_VERSION;
  score: number;
  streak: number;
  bestStreak: number;
  errors: number;
  tokens: number;
  topRun: number;
  /** #671 Le ◆ de la grille vient de tomber : il remplace la prochaine récompense de série. */
  seriesPaid?: boolean;
  tokenEarned: boolean;
  /** #277 Le ◆ de la grille est déjà tombé. */
  comboToken?: boolean;
  mysteryFound: boolean;
  mysteryBonus: number;
  mysteryEarly: boolean;
  /** #723 La pull request attendait l'appui du joueur. */
  prPending?: boolean;
  /** #347 Temps de jeu écoulé (ms), l'heure du merge final et celle de chaque mot trouvé : le run envoyé garde sa vraie durée après une reprise. */
  elapsedMs?: number;
  mysteryMs?: number;
  wordTimesMs?: number[];
  /** Mot et case sélectionnés. */
  current: { word: number; cell: string };
  cells: Record<string, SavedCell>;
  /** #585 Cases dont la lettre a été offerte par un cherry-pick. À part : une version plus ancienne l'ignore. */
  gifts?: string[];
  /** #655 Mots signalés « plus qu'une lettre » : leur cadre revient à la reprise. */
  almost?: number[];
  words: SavedWord[];
}

const STATES = ["empty", "filled", "correct", "wrong", "revealed"];
const num = (x: unknown) => typeof x === "number" && Number.isFinite(x) && x >= -1e6 && x <= 1e7;
const nat = (x: unknown) => num(x) && (x as number) >= 0;

/**
 * Relit une sauvegarde : renvoie null (grille neuve, sans erreur) si elle est abîmée, d'un autre format,
 * ou ne correspond pas à cette grille (autres cases, autre nombre de mots).
 */
export function parseSave(raw: unknown, cellKeys: readonly string[], wordCount: number, answers?: ReadonlyMap<string, { answer: string }>): GameSave | null {
  try {
    if (typeof raw !== "object" || raw === null) return null;
    const s = raw as Record<string, unknown>;
    if (s.v !== SAVE_VERSION) return null;
    for (const k of ["score", "streak", "bestStreak", "errors", "tokens", "topRun", "mysteryBonus"]) if (!num(s[k])) return null;
    for (const k of ["streak", "bestStreak", "errors", "tokens", "topRun"]) if (!nat(s[k])) return null;
    for (const k of ["tokenEarned", "mysteryFound", "mysteryEarly"]) if (typeof s[k] !== "boolean") return null;
    const cur = s.current as { word?: unknown; cell?: unknown } | undefined;
    if (!cur || !Number.isInteger(cur.word) || (cur.word as number) < 0 || (cur.word as number) >= wordCount || typeof cur.cell !== "string") return null;
    const cells = s.cells as Record<string, unknown> | undefined;
    if (!cells || typeof cells !== "object") return null;
    const keys = Object.keys(cells);
    if (keys.length !== cellKeys.length || !cellKeys.every((k) => keys.includes(k))) return null;
    const outCells: Record<string, SavedCell> = {};
    for (const k of cellKeys) {
      const c = cells[k];
      if (!Array.isArray(c) || c.length !== 3) return null;
      const [value, state, revealed] = c;
      if (typeof value !== "string" || value.length > 1 || !STATES.includes(state as string) || (revealed !== 0 && revealed !== 1)) return null;
      // #555 Une case acquise qui n'a plus la bonne lettre : les mots de la grille ont changé
      if (answers && (state === "correct" || state === "revealed") && value !== answers.get(k)?.answer) return null;
      outCells[k] = [value, state as string, revealed];
    }
    const words = s.words;
    if (!Array.isArray(words) || words.length !== wordCount) return null;
    const outWords: SavedWord[] = [];
    for (const w of words as Record<string, unknown>[]) {
      if (typeof w !== "object" || w === null) return null;
      if (typeof w.solved !== "boolean" || !num(w.pts) || typeof w.lastAttempt !== "string" || !nat(w.wordErrors) || typeof w.tokenUsed !== "boolean") return null;
      outWords.push({ solved: w.solved, pts: w.pts as number, lastAttempt: w.lastAttempt, wordErrors: w.wordErrors as number, tokenUsed: w.tokenUsed });
    }
    return {
      v: SAVE_VERSION,
      score: s.score as number,
      streak: s.streak as number,
      bestStreak: s.bestStreak as number,
      errors: s.errors as number,
      tokens: s.tokens as number,
      topRun: s.topRun as number,
      ...(s.seriesPaid === true ? { seriesPaid: true } : {}),
      tokenEarned: s.tokenEarned as boolean,
      comboToken: s.comboToken === true,
      mysteryFound: s.mysteryFound as boolean,
      mysteryBonus: s.mysteryBonus as number,
      mysteryEarly: s.mysteryEarly as boolean,
      ...(s.prPending === true ? { prPending: true } : {}),
      ...(nat(s.elapsedMs) ? { elapsedMs: s.elapsedMs as number } : {}),
      ...(nat(s.mysteryMs) ? { mysteryMs: s.mysteryMs as number } : {}),
      ...(Array.isArray(s.wordTimesMs) && s.wordTimesMs.length <= 60 && s.wordTimesMs.every(nat) ? { wordTimesMs: s.wordTimesMs as number[] } : {}),
      current: { word: cur.word as number, cell: cur.cell },
      cells: outCells,
      ...(Array.isArray(s.gifts) ? { gifts: cellKeys.filter((k) => (s.gifts as unknown[]).includes(k)) } : {}),
      ...(Array.isArray(s.almost) ? { almost: s.almost.filter((i): i is number => Number.isInteger(i) && i >= 0 && i < wordCount) } : {}),
      words: outWords,
    };
  } catch {
    return null;
  }
}

/** Une grille qu'on quitte sans y avoir rien fait n'a rien à garder. */
export const worthSaving = (s: GameSave): boolean =>
  s.errors > 0 || s.score !== 0 || s.mysteryFound || s.words.some((w) => w.solved) || Object.values(s.cells).some((c) => c[0] !== "");

/** #757 La grille remise à zéro qui garde ses erreurs : ni lettre, ni mot, ni score. */
export const restarted = (s: GameSave, tokens: number): GameSave => ({
  v: s.v,
  score: 0,
  streak: 0,
  bestStreak: 0,
  errors: s.errors,
  tokens,
  topRun: 0,
  tokenEarned: false,
  comboToken: false,
  mysteryFound: false,
  mysteryBonus: 0,
  mysteryEarly: false,
  elapsedMs: 0,
  wordTimesMs: [],
  current: s.current,
  cells: Object.fromEntries(Object.keys(s.cells).map((k) => [k, ["", "empty", 0]])),
  words: s.words.map(() => ({ solved: false, pts: 0, lastAttempt: "", wordErrors: 0, tokenUsed: false })),
});

/** Ce que le joueur a fait sur la grille (ni le curseur, ni le temps) : sert à savoir s'il a joué depuis. */
export const progressKey = (s: GameSave): string =>
  JSON.stringify([
    s.score,
    s.mysteryFound,
    Object.keys(s.cells).sort().map((k) => [k, ...s.cells[k]]),
    s.words.map((w) => [w.solved, w.wordErrors, w.lastAttempt]),
  ]);

/** Les sauvegardes de toutes les grilles : un état par identifiant de grille. */
export type Saves = Record<string, unknown>;

export const withSave = (saves: Saves, id: string, save: unknown): Saves => ({ ...saves, [id]: save });
export const withoutSave = (saves: Saves, id: string): Saves => {
  const { [id]: _gone, ...rest } = saves;
  return rest;
};
