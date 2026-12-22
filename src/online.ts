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
import { SYNC_CHANGE, forgetSync, lsKey, readJson, writeJson } from "./syncstate";

const { url: URL_, key: KEY } = IS_DEVELOP ? PROJECTS.develop : PROJECTS.prod;

interface Session {
  access: string;
  refresh: string;
  /** Expiration du jeton d'accès (ms epoch). */
  exp: number;
}
export type Provider = "google" | "github";
export interface OnlineState {
  session?: Session;
  pseudo?: string;
  tag?: string;
  /** #405 Compte connecté avec Google ou GitHub, son identifiant, et si sa session a expiré (à reconnecter). */
  linked?: Provider;
  uid?: string;
  expired?: boolean;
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

/** `body` null : une lecture (GET). */
async function call<T>(path: string, body: unknown, token?: string): Promise<T> {
  if (blockedInTests()) throw new Error("online disabled in automated tests");
  const payload = body === null ? undefined : JSON.stringify(body);
  const res = await fetch(`${URL_}${path}`, {
    method: body === null ? "GET" : "POST",
    headers: { apikey: KEY, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...(body === null ? {} : { body: payload }),
    // #405 Page quittée : la requête finit sans elle (le navigateur refuse keepalive au-delà de 64 Ko)
    keepalive: document.visibilityState === "hidden" && (payload?.length ?? 0) < 30_000,
  });
  const text = await res.text();
  if (!res.ok) throw new HttpError(path, res.status, text);
  return (text ? JSON.parse(text) : null) as T;
}

interface AuthReply {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user?: { id?: string; is_anonymous?: boolean };
}
const toSession = (r: AuthReply): Session => ({ access: r.access_token, refresh: r.refresh_token, exp: Date.now() + r.expires_in * 1000 });

/** #405 Compte connecté dont la session a expiré : le jeu demande de se reconnecter, jamais de compte anonyme à la place. */
export class SessionExpired extends Error {}

/** Session vraiment perdue (compte effacé côté serveur, jeton révoqué) : le serveur refuse le rafraîchissement. */
const sessionLost = (e: unknown) => e instanceof HttpError && (e.status === 400 || e.status === 401);

let renewing: Promise<string> | null = null;

/** Jeton d'accès valide : celui gardé, rafraîchi s'il expire, sinon un nouveau compte anonyme. */
async function token(): Promise<string> {
  const s = loadOnline();
  if (s.session && s.session.exp - Date.now() > 60_000) return s.session.access;
  if (s.linked && !s.session) throw new SessionExpired();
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
      if (s.linked) {
        saveOnline({ ...loadOnline(), session: undefined, expired: true });
        document.dispatchEvent(new Event(SYNC_CHANGE));
        throw new SessionExpired();
      }
      session = await signUp(); // nouveau compte anonyme, nouveau tag
      lost = true;
    }
  } else session = await signUp();
  // Connexion faite pendant ce temps : sa session gagne
  const now = loadOnline();
  if (now.session && now.session.refresh !== s.session?.refresh) return now.session.access;
  saveOnline({ ...now, session, deleted: false, ...(lost ? { pseudo: undefined, tag: undefined } : {}) });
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
  if ((s.session || s.linked) && s.pseudo && s.tag) return handle(s.pseudo, s.tag);
  return syncPseudo();
}

/** Supprimer mes données en ligne : pseudo, runs et duels côté serveur ; la progression locale reste. */
export async function deleteOnlineData(): Promise<void> {
  const s = loadOnline();
  if (s.session) await call("/rest/v1/rpc/delete_me", {}, await token());
  saveRunQueue([]); // rien ne doit repartir au serveur après l'effacement
  saveDuelNews(null);
  saveOnline({ deleted: true });
  forgetSync(); // #405 la sauvegarde est partie avec le compte
}

// ── #405 Connexion Google / GitHub (OAuth, flux PKCE : le retour arrive dans ?code=, le hash reste au routeur) ─────

/** Connexion en cours : gardée pendant l'aller-retour chez Google ou GitHub. */
interface Pending {
  verifier: string;
  provider: Provider;
  /** L'écran d'où le joueur est parti. */
  hash: string;
}
const PENDING = "auth-pending:v1";

const base64url = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

/**
 * Part chez Google ou GitHub. Un joueur anonyme garde son compte (l'identité y est liée : même id, pseudo, tag,
 * runs et duels) ; sans compte en ligne ou après une session expirée, c'est une connexion simple.
 */
export async function beginSignIn(provider: Provider): Promise<void> {
  if (blockedInTests()) throw new Error("online disabled in automated tests");
  const verifier = base64url(crypto.getRandomValues(new Uint8Array(48)));
  const challenge = base64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
  const q = new URLSearchParams({ provider, redirect_to: location.origin + location.pathname, code_challenge: challenge, code_challenge_method: "s256" });
  const s = loadOnline();
  let url = `${URL_}/auth/v1/authorize?${q}`;
  if (s.session && !s.linked) {
    q.set("skip_http_redirect", "true");
    url = (await call<{ url: string }>(`/auth/v1/user/identities/authorize?${q}`, null, await token())).url;
  }
  writeJson(PENDING, { verifier, provider, hash: location.hash } satisfies Pending);
  location.assign(url);
}

export type SignInResult =
  | { ok: true; provider: Provider }
  /** `taken` : ce compte Google ou GitHub appartient déjà à un autre joueur ; `cancelled` : le joueur a refusé. */
  | { ok: false; provider: Provider; why: "taken" | "cancelled" | "failed" };

/** Retour de Google ou GitHub : échange le code contre une session. `params` : ce que le retour a mis dans l'adresse. */
export async function finishSignIn(params: URLSearchParams): Promise<SignInResult | null> {
  const p = readJson<Pending | null>(PENDING, null);
  try {
    localStorage.removeItem(lsKey(PENDING));
  } catch {
    /* navigation privée */
  }
  if (!p) return null;
  const { provider } = p;
  const error = params.get("error_code") ?? params.get("error");
  if (error) return { ok: false, provider, why: error === "identity_already_exists" ? "taken" : error === "access_denied" ? "cancelled" : "failed" };
  const code = params.get("code");
  if (!code) return { ok: false, provider, why: "failed" };
  try {
    const r = await call<AuthReply>("/auth/v1/token?grant_type=pkce", { auth_code: code, code_verifier: p.verifier });
    const before = loadOnline();
    const same = !before.uid || before.uid === r.user?.id;
    saveOnline({ ...(same ? before : {}), session: toSession(r), linked: provider, uid: r.user?.id, expired: undefined, deleted: false });
    return { ok: true, provider };
  } catch {
    return { ok: false, provider, why: "failed" };
  }
}

/** Réponses de get_save et push_save (supabase/migrations). */
export type SaveReply =
  | { status: "empty" | "same" | "outdated"; rev: number }
  | { status: "ok" | "behind"; rev: number; schema?: number; data?: unknown };
export const getSave = (rev: number | null) => rpc<SaveReply>("get_save", { p_known_rev: rev });
export const pushSave = (rev: number, schema: number, data: unknown, checkpoint: boolean) =>
  rpc<SaveReply>("push_save", { p_base_rev: rev, p_schema: schema, p_data: data, p_checkpoint: checkpoint });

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
