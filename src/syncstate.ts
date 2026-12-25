// #405 État de la sauvegarde en ligne gardé sur l'appareil, sans charger le client : connecté ou non, version connue
// du serveur, dates des derniers choix du joueur, carte de l'accueil. L'envoi lui-même est dans sync.ts (à la demande).
import { IS_DEVELOP } from "./env";
import { emptyCard, type CardMemory } from "./savecardcore";

export const lsKey = (name: string) => (IS_DEVELOP ? `merge-conflict:develop:${name}` : `merge-conflict:${name}`);

export function readJson<T>(name: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(lsKey(name));
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}
export function writeJson(name: string, value: unknown) {
  try {
    localStorage.setItem(lsKey(name), JSON.stringify(value));
  } catch {
    /* navigation privée */
  }
}

/** Choix du joueur dont la date compte : le plus récent gagne à la fusion. HEAD d'une branche : `head:<thème>`. */
export type StampKey = "name" | "avatar" | "look" | "autoLook" | "vibrations" | "reducedMotion" | "hintsOff" | "head" | `head:${string}`;

export interface SyncState {
  /** Compte avec lequel cet appareil est synchronisé ; absent tant que rien n'est parti. */
  uid?: string;
  /** Version du serveur déjà fusionnée ici. */
  rev: number;
  /** Empreinte du dernier document envoyé : différente de l'actuelle, il reste quelque chose à envoyer. */
  sig: string;
  /** Grilles telles qu'envoyées (« best/stars/plays »), pour compter celles qui attendent. */
  sent: Record<string, string>;
  /** Grille de HEAD au dernier envoi : là où se pose l'étiquette origin. */
  origin?: string;
  /** Un jeu plus récent a écrit la sauvegarde : celui-ci doit être mis à jour avant d'envoyer. */
  outdated?: boolean;
  /** git reset --hard faits depuis que l'appareil est synchronisé. */
  resets: number;
  stamps: Record<string, number>;
  card: CardMemory;
}

const NAME = "sync:v1";
const empty = (): SyncState => ({ rev: 0, sig: "", sent: {}, resets: 0, stamps: {}, card: emptyCard() });

export const loadSync = (): SyncState => ({ ...empty(), ...readJson<Partial<SyncState>>(NAME, {}) });

/** Émis quand l'état de la sauvegarde change : bouton, menu, étiquette origin. */
export const SYNC_CHANGE = "mc-sync-change";

export function saveSync(patch: Partial<SyncState>) {
  writeJson(NAME, { ...loadSync(), ...patch });
  document.dispatchEvent(new Event(SYNC_CHANGE));
}

export function stamp(key: StampKey, now = Date.now()) {
  const s = loadSync();
  writeJson(NAME, { ...s, stamps: { ...s.stamps, [key]: now } });
}

/** git reset --hard effacera-t-il aussi le compte ? Oui sur un appareil synchronisé, même si la session a expiré (#429). */
export const resetsAccount = () => signedIn() || Boolean(loadSync().uid);

/** git reset --hard : le compteur ne monte que sur un appareil synchronisé, sinon il effacerait le compte rejoint plus tard. */
export function countReset() {
  const s = loadSync();
  const stamps = Object.fromEntries(Object.entries(s.stamps).filter(([k]) => !k.startsWith("head")));
  saveSync({ stamps, card: emptyCard(), ...(s.uid ? { resets: s.resets + 1 } : {}) });
}

/** Données en ligne supprimées : l'appareil n'est plus synchronisé avec rien (les choix du joueur restent datés). */
export const forgetSync = () => saveSync({ ...empty(), stamps: loadSync().stamps, card: loadSync().card, uid: undefined, origin: undefined, outdated: undefined });

const online = () => readJson<{ linked?: string; expired?: boolean; session?: unknown }>(IS_DEVELOP ? "online:v2" : "online:v1", {});

/** Connecté avec Google ou GitHub (une session expirée ne compte plus : il faut se reconnecter). */
export const signedIn = () => {
  const o = online();
  return Boolean(o.linked && o.session && !o.expired);
};
export const sessionExpired = () => online().expired === true;
