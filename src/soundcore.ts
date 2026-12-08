// #203 Réglages du son, sans navigateur (testés par node --test).

export interface SoundSettings {
  ambiance: boolean;
  effets: boolean;
  /** Le joueur a déjà choisi lui-même (ancienne question « Activer le son ? » ou interrupteurs du profil). */
  asked: boolean;
  /** Bouton 🔊 / 🔇 : coupe tout sans toucher à Ambiance / Effets. */
  muted: boolean;
  /** L'indice « son activé » a déjà été montré. */
  hinted: boolean;
}

/** Son activé dès le départ : c'est une partie du plaisir de jeu. */
export const SOUND_DEFAULTS: SoundSettings = { ambiance: true, effets: true, asked: false, muted: false, hinted: false };

/**
 * Lit les réglages enregistrés. Un joueur qui a déjà choisi garde son choix (même « tout coupé ») ;
 * celui qui n'a jamais choisi passe au son activé.
 */
export function migrateSound(raw: unknown): SoundSettings {
  const s = raw && typeof raw === "object" ? (raw as Partial<SoundSettings>) : {};
  const chose = s.asked === true;
  return {
    ambiance: chose ? s.ambiance === true : true,
    effets: chose ? s.effets === true : true,
    asked: chose,
    muted: s.muted === true,
    hinted: s.hinted === true,
  };
}

/** L'indice « son activé » : une seule fois, et seulement si le son est vraiment activé. */
export function shouldHint(s: SoundSettings): boolean {
  return !s.hinted && !s.muted && (s.ambiance || s.effets);
}
