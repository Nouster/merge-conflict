// #346 Multijoueur asynchrone : compte anonyme Supabase, pseudo#tag, suppression des données en ligne.
// Client minimal en fetch (pas de dépendance) chargé à la demande (import()) : rien ne part tant
// que le joueur n'ouvre pas une fonction en ligne. Les écritures passent par les fonctions SQL
// (supabase/migrations) : aucune table n'est écrite directement.
import { IS_DEVELOP } from "./env";
import { ONLINE_KEY, playerName } from "./profile";
import { handle, pseudoFor } from "./pseudocore";
import BLOCKLIST from "./pseudo-blocklist.json";

/** Projets Supabase (clé publishable : publique par nature, la sécurité est dans les règles SQL). */
const PROJECTS = {
  prod: { url: "https://mielkpvzofnwrbiexvtr.supabase.co", key: "sb_publishable_jK7jNJ3vMs2nGWHwOH3_Ew_W2KiYD3D" },
  // Projet develop à part : à renseigner quand il existera (même projet en attendant).
  develop: { url: "https://mielkpvzofnwrbiexvtr.supabase.co", key: "sb_publishable_jK7jNJ3vMs2nGWHwOH3_Ew_W2KiYD3D" },
};
const { url: URL_, key: KEY } = IS_DEVELOP ? PROJECTS.develop : PROJECTS.prod;

interface Session {
  access: string;
  refresh: string;
  /** Expiration du jeton d'accès (ms epoch). */
  exp: number;
}
export interface OnlineState {
  session?: Session;
  pseudo?: string;
  tag?: string;
  /** Données supprimées par le joueur : pas de nouveau compte automatique depuis les Réglages. */
  deleted?: boolean;
}

export function loadOnline(): OnlineState {
  try {
    return JSON.parse(localStorage.getItem(ONLINE_KEY) ?? "{}") as OnlineState;
  } catch {
    return {};
  }
}
function saveOnline(s: OnlineState) {
  try {
    localStorage.setItem(ONLINE_KEY, JSON.stringify(s));
  } catch {
    /* navigation privée */
  }
}

/** pseudo#tag du joueur s'il a un compte en ligne. */
export const onlineHandle = (s = loadOnline()) => (s.pseudo && s.tag ? handle(s.pseudo, s.tag) : null);

/**
 * Navigateur piloté par les tests (Playwright) : aucune requête vers le vrai serveur, sauf si le test
 * l'autorise (window.__MC_ONLINE__) après avoir intercepté les routes Supabase.
 */
const blockedInTests = () => navigator.webdriver && !(window as { __MC_ONLINE__?: boolean }).__MC_ONLINE__;

async function call<T>(path: string, body: unknown, token?: string): Promise<T> {
  if (blockedInTests()) throw new Error("online disabled in automated tests");
  const res = await fetch(`${URL_}${path}`, {
    method: "POST",
    headers: { apikey: KEY, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}

interface AuthReply {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}
const toSession = (r: AuthReply): Session => ({ access: r.access_token, refresh: r.refresh_token, exp: Date.now() + r.expires_in * 1000 });

/** Jeton d'accès valide : celui gardé, rafraîchi s'il expire, sinon un nouveau compte anonyme. */
async function token(): Promise<string> {
  const s = loadOnline();
  if (s.session && s.session.exp - Date.now() > 60_000) return s.session.access;
  let session: Session;
  if (s.session) {
    try {
      session = toSession(await call<AuthReply>("/auth/v1/token?grant_type=refresh_token", { refresh_token: s.session.refresh }));
    } catch {
      // Session perdue (compte effacé côté serveur…) : nouveau compte anonyme, nouveau tag
      session = toSession(await call<AuthReply>("/auth/v1/signup", { data: {} }));
      s.pseudo = s.tag = undefined;
    }
  } else session = toSession(await call<AuthReply>("/auth/v1/signup", { data: {} }));
  saveOnline({ ...s, session, deleted: false });
  return session.access;
}

/** Envoie le pseudo tiré du profil ; le serveur crée le joueur au premier appel et tire son tag. */
export async function syncPseudo(): Promise<string> {
  const access = await token();
  const r = await call<{ pseudo: string; tag: string }>("/rest/v1/rpc/set_pseudo", { p_pseudo: pseudoFor(playerName(), BLOCKLIST) }, access);
  saveOnline({ ...loadOnline(), pseudo: r.pseudo, tag: r.tag });
  return handle(r.pseudo, r.tag);
}

/**
 * Compte anonyme et pseudo#tag, sans rien demander au joueur. `force` : même après une suppression
 * (le joueur relance une fonction en ligne). Renvoie null si le joueur a supprimé ses données.
 */
export async function ensureAccount(force = false): Promise<string | null> {
  const s = loadOnline();
  if (s.deleted && !force) return null;
  if (s.session && s.pseudo && s.tag) return handle(s.pseudo, s.tag);
  return syncPseudo();
}

/** Supprimer mes données en ligne : pseudo, runs et duels côté serveur ; la progression locale reste. */
export async function deleteOnlineData(): Promise<void> {
  const s = loadOnline();
  if (s.session) await call("/rest/v1/rpc/delete_me", {}, await token());
  saveOnline({ deleted: true });
}
