// #346 Multijoueur asynchrone : compte anonyme Supabase, pseudo#tag, suppression des données en ligne.
// Client minimal en fetch (pas de dépendance) chargé à la demande (import()) : rien ne part tant
// que le joueur n'ouvre pas une fonction en ligne. Les écritures passent par les fonctions SQL
// (supabase/migrations) : aucune table n'est écrite directement.
import { IS_DEVELOP } from "./env";
import { ONLINE_KEY, playerName } from "./profile";
import { handle, pseudoFor } from "./pseudocore";
import BLOCKLIST from "./pseudo-blocklist.json";
import { parseOpponents, type Opponent } from "./rankcore";
import { duelLink, parseDuel, parseDuelResult, type DuelLookup, type DuelResult } from "./duelcore";
import { dequeue, type Run, type SubmitReply } from "./runcore";
import { PROJECTS } from "./onlineprojects";
import { loadRunQueue, saveDuelNews, saveRunQueue } from "./storage";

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

/** Réponse d'erreur du serveur : un 400 (règle SQL refusée) ne sert à rien de le renvoyer. */
export class HttpError extends Error {
  constructor(path: string, readonly status: number, readonly body = "") {
    super(`${path}: ${status}`);
  }
}

async function call<T>(path: string, body: unknown, token?: string): Promise<T> {
  if (blockedInTests()) throw new Error("online disabled in automated tests");
  const res = await fetch(`${URL_}${path}`, {
    method: "POST",
    headers: { apikey: KEY, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new HttpError(path, res.status, text);
  return (text ? JSON.parse(text) : null) as T;
}

interface AuthReply {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}
const toSession = (r: AuthReply): Session => ({ access: r.access_token, refresh: r.refresh_token, exp: Date.now() + r.expires_in * 1000 });

/** Session vraiment perdue (compte effacé côté serveur, jeton révoqué) : le serveur refuse le rafraîchissement. */
const sessionLost = (e: unknown) => e instanceof HttpError && (e.status === 400 || e.status === 401);

let renewing: Promise<string> | null = null;

/** Jeton d'accès valide : celui gardé, rafraîchi s'il expire, sinon un nouveau compte anonyme. */
async function token(): Promise<string> {
  const s = loadOnline();
  if (s.session && s.session.exp - Date.now() > 60_000) return s.session.access;
  return (renewing ??= renew(s).finally(() => (renewing = null)));
}

async function renew(s: OnlineState): Promise<string> {
  const signUp = async () => toSession(await call<AuthReply>("/auth/v1/signup", { data: {} }));
  let session: Session;
  let lost = false;
  if (s.session) {
    try {
      session = toSession(await call<AuthReply>("/auth/v1/token?grant_type=refresh_token", { refresh_token: s.session.refresh }));
    } catch (e) {
      // #403 Panne, limite de débit ou réseau coupé : la session est gardée, l'appel sera refait plus tard
      if (!sessionLost(e)) throw e;
      session = await signUp(); // nouveau compte anonyme, nouveau tag
      lost = true;
    }
  } else session = await signUp();
  saveOnline({ ...loadOnline(), session, deleted: false, ...(lost ? { pseudo: undefined, tag: undefined } : {}) });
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
  saveRunQueue([]); // rien ne doit repartir au serveur après l'effacement
  saveDuelNews(null);
  saveOnline({ deleted: true });
}

// ── #347 Envoi des runs, classement, historique ────────────────────────────────────────

/** Résultat d'envoi d'un run (premier essai classé : rang et joueurs doublés). */
export interface Sent {
  run: Run;
  reply: SubmitReply;
  /** #349 Le run jouait un duel : son résultat (écart A − B, vainqueur), null si le duel n'a pas pu être clos. */
  duel?: DuelResult | null;
}

const rpc = <T>(fn: string, body: unknown) => token().then((t) => call<T>(`/rest/v1/rpc/${fn}`, body, t));

async function submit(run: Run): Promise<SubmitReply> {
  const body = {
    p_grid_id: run.gridId,
    p_grid_version: run.version,
    p_score: run.score,
    p_duration_ms: run.durationMs,
    p_mystery_ms: run.mysteryMs,
    p_checks: run.checks,
    p_word_times_ms: run.wordTimesMs,
    p_app_version: run.appVersion,
    p_client_id: run.clientId,
  };
  try {
    return await rpc<SubmitReply>("submit_run", body);
  } catch (e) {
    // Joueur effacé côté serveur (ou jamais créé) : on le recrée, puis un seul nouvel essai
    if (e instanceof HttpError && e.status === 400 && e.body.includes("unknown player")) {
      await syncPseudo();
      return rpc<SubmitReply>("submit_run", body);
    }
    throw e;
  }
}

let flushing: Promise<Sent[]> | null = null;

/**
 * Envoie les runs en attente, dans l'ordre (le serveur numérote les essais dans l'ordre d'arrivée).
 * Réseau coupé ou serveur en panne : la file est gardée pour plus tard. Run refusé par une règle du serveur
 * (400) : abandonné. Joueur qui a supprimé ses données : rien n'est envoyé.
 */
export function flushRuns(): Promise<Sent[]> {
  if (flushing) return flushing;
  flushing = (async () => {
    const sent: Sent[] = [];
    if (!loadRunQueue().length || loadOnline().deleted) return sent;
    try {
      if (!(await ensureAccount())) return sent;
      for (const run of loadRunQueue()) {
        try {
          const reply = await submit(run);
          sent.push({ run, reply, ...(run.duelCode ? { duel: await closeDuel(run.duelCode, run.clientId) } : {}) });
        } catch (e) {
          if (!(e instanceof HttpError && e.status === 400)) throw e;
        }
        saveRunQueue(dequeue(loadRunQueue(), run.clientId));
      }
    } catch {
      /* hors ligne ou serveur indisponible : la file est gardée, nouvel essai plus tard */
    }
    return sent;
  })().finally(() => (flushing = null));
  return flushing;
}

// ── #349 Duels par lien ────────────────────────────────────────────────────────────────

/** Clôt le duel avec le run joué (null : le serveur le refuse, lien expiré ou déjà joué : rien à renvoyer). */
async function closeDuel(code: string, clientId: string): Promise<DuelResult | null> {
  try {
    return parseDuelResult(await rpc<unknown>("close_duel", { p_code: code, p_client_id: clientId }));
  } catch (e) {
    if (e instanceof HttpError && e.status === 400) return null;
    throw e;
  }
}

/** Le lien d'un duel pour un de mes runs (déjà envoyé au serveur) ; null si le run n'est pas encore arrivé. */
export async function createDuel(clientId: string): Promise<{ code: string; link: string } | null> {
  await flushRuns();
  await ensureAccount(true);
  try {
    const r = await rpc<{ code: string }>("create_duel", { p_client_id: clientId });
    return { code: r.code, link: duelLink(location.href, r.code) };
  } catch (e) {
    if (e instanceof HttpError && e.status === 400) return null;
    throw e;
  }
}

/** Ouvre un lien de duel : le run figé de l'ami·e, ou la raison pour laquelle il ne s'ouvre pas. */
export async function fetchDuel(code: string): Promise<DuelLookup> {
  try {
    await ensureAccount(true);
    return parseDuel(await rpc<unknown>("get_duel", { p_code: code }));
  } catch {
    return { status: "offline" };
  }
}

// ── #350 Bilan et classement des duels ─────────────────────────────────────────────────

/** #384 Les mêmes duels, pour l'accueil : jamais de compte créé pour ça. */
export const fetchDuelNews = async (): Promise<Opponent[]> => (loadOnline().session ? parseOpponents(await rpc<unknown>("duel_opponents", {})) : []);

/** #364 Mes adversaires de duel, avec leurs 5 derniers résultats et le détail de chaque duel. */
export async function fetchDuelOpponents(): Promise<Opponent[]> {
  await ensureAccount(true);
  return parseOpponents(await rpc<unknown>("duel_opponents", {}));
}
