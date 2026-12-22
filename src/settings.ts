// Réglages du joueur (vibrations, animations réduites), gardés dans le navigateur, à part pour le site develop.
// Le son a ses propres réglages (audio.ts) : la page de profil les affiche aussi.
import { IS_DEVELOP } from "./env";
import { stamp } from "./syncstate";

const KEY = IS_DEVELOP ? "merge-conflict:develop:settings:v1" : "merge-conflict:settings:v1";

export interface Prefs {
  vibrations: boolean;
  reducedMotion: boolean;
  /** #173 Notifications d'incident (opt-in, coupées par défaut). */
  notifications: boolean;
}

const DEFAULTS: Prefs = { vibrations: true, reducedMotion: false, notifications: false };

export function getPrefs(): Prefs {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Prefs>;
    return { vibrations: v.vibrations !== false, reducedMotion: v.reducedMotion === true, notifications: v.notifications === true };
  } catch {
    return { ...DEFAULTS };
  }
}

export function setPrefs(patch: Partial<Prefs>) {
  const next = { ...getPrefs(), ...patch };
  if (patch.vibrations !== undefined) stamp("vibrations");
  if (patch.reducedMotion !== undefined) stamp("reducedMotion");
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* navigation privée */
  }
  applyPrefs(next);
}

/** Animations réduites : la classe coupe les animations CSS, comme le réglage du système. */
export function applyPrefs(p: Prefs = getPrefs()) {
  document.documentElement.classList.toggle("reduce-motion", p.reducedMotion);
}
