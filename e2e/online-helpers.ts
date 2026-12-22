import type { Page } from "@playwright/test";

// #346 Faux serveur Supabase : les tests ne touchent jamais au vrai projet.
export interface FakeServer {
  calls: { path: string; body: unknown; auth?: string }[];
}

/** #347 Réponses du faux serveur pour l'envoi des runs, le classement et l'historique. */
export interface FakeRuns {
  /** submit_run : réponse (défaut : premier essai, rang 1) ; `status` ≠ 200 : le serveur refuse ou ne répond pas. */
  submit?: { reply?: object; status?: number; body?: string };
  /** grid_leaderboard : lignes par métrique (score, time, mystery). */
  board?: Partial<Record<"score" | "time" | "mystery", object[]>>;
  /** #348 scope_leaderboard (Branche, Général) : lignes par métrique ; `branch` null = Général. */
  scope?: { branch?: Partial<Record<"score" | "time" | "mystery", object[]>>; overall?: Partial<Record<"score" | "time" | "mystery", object[]>> };
  /** my_runs : essais du joueur. */
  history?: object[];
  /** #349 Duels : get_duel (run figé ou refus), create_duel, close_duel. */
  duel?: { get?: object; create?: object; close?: object; board?: object[]; opponents?: object[] };
}

/** #349 Le run figé d'un ami (rebase_queen) sur la grille poo-1 : 8 mots, merge final à 0:20. */
export const DUEL_OPEN = {
  status: "open", code: "K7Q2M", grid_id: "poo-1", version: 1, owner: "rebase_queen#2222",
  score: 2310, duration_ms: 90_000, mystery_ms: 20_000,
  word_times_ms: [3000, 6000, 10_000, 15_000, 25_000, 40_000, 55_000, 70_000], expires_at: "2027-01-01T00:00:00Z",
};
const drow = (rank: number, hash: string, pseudo: string, tag: string, wins: number, losses: number, gap: number, me = false) => ({ rank, hash, pseudo, tag, wins, losses, gap, is_me: me, total: 52 });
export const DUEL_BOARD = [drow(1, "a3f9c1e", "rebase_queen", "2222", 14, 2, 3120), drow(2, "7be2d04", "segfault", "1111", 11, 3, 2480), drow(3, "c41f8aa", "ghost", "4821", 9, 4, 1840, true), drow(4, "e09d3b7", "tabs>spaces", "3333", 6, 5, -210)];
/** #364 Adversaires : kira#4242 (3 – 2, devant), lin#8800 (1 – 2, derrière), bob#1100 (2 – 0). */
const opp = (pseudo: string, tag: string, wins: number, losses: number, last: string[], duels: object[]) => ({ pseudo, tag, wins, losses, gap: 120 * (wins - losses), last, duels });
const duelAt = (res: string, mine: number, theirs: number, days: number, grid_id = "poo-1") => ({ grid_id, res, mine, theirs, at: new Date(Date.now() - days * 86_400_000).toISOString() });
export const DUEL_OPPONENTS = [
  opp("kira", "4242", 3, 2, ["w", "l", "w", "w", "l"], [duelAt("l", 4100, 4380, 1), duelAt("w", 4900, 4200, 4, "git-1"), duelAt("w", 5430, 5120, 9)]),
  opp("lin", "8800", 1, 2, ["l", "l", "w"], [duelAt("l", 5430, 5500, 2), duelAt("w", 3900, 3500, 11)]),
  opp("bob", "1100", 2, 0, ["w", "w"], [duelAt("w", 5430, 4800, 6)]),
];
export const DUEL_DONE = { status: "ok", diff: -170, winner: "guest", owner: "rebase_queen#2222", owner_score: 2310, owner_duration_ms: 90_000, owner_mystery_ms: 20_000, guest_score: 2480, guest_duration_ms: 70_000, guest_mystery_ms: 15_000 };

export const BOARD = [
  { rank: 1, hash: "a3f9c1e", pseudo: "segfault", tag: "1111", value: 2480, is_me: false, total: 128 },
  { rank: 2, hash: "7be2d04", pseudo: "rebase_queen", tag: "2222", value: 2310, is_me: false, total: 128 },
  { rank: 3, hash: "c41f8aa", pseudo: "null_ptr", tag: "3333", value: 2190, is_me: false, total: 128 },
  { rank: 5, hash: "5d2a6f1", pseudo: "ghost", tag: "4821", value: 1870, is_me: true, total: 128 },
];

/** #405 Connexion Google / GitHub et sauvegarde. L'objet se modifie pendant le test (réseau coupé, autre appareil). */
export interface FakeSave {
  /** Ce que le retour du fournisseur met dans l'adresse (défaut : `?code=abc`). */
  back?: string;
  uid?: string;
  /** Sauvegarde gardée par le serveur ; rev 0 : aucune. */
  rev: number;
  data?: unknown;
  schema?: number;
  /** get_save et push_save en panne. */
  down?: boolean;
  /** #406 create_ticket et claim_ticket : 200 par défaut, ou le statut demandé. */
  ticket?: number;
}

export async function fakeSupabase(page: Page, opts: { down?: boolean; runs?: FakeRuns; refresh?: number | "abort"; save?: FakeSave } = {}): Promise<FakeServer> {
  const server: FakeServer = { calls: [] };
  await page.addInitScript(() => ((window as unknown as { __MC_ONLINE__: boolean }).__MC_ONLINE__ = true));
  await page.route("https://*.supabase.co/**", async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    server.calls.push({ path, body: req.postDataJSON(), auth: req.headers()["authorization"] });
    if (opts.down) return route.fulfill({ status: 503, body: "" });
    const json = (b: unknown) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(b) });
    if (path === "/auth/v1/signup") return json({ access_token: "jwt-1", refresh_token: "r-1", expires_in: 3600 });
    const save = opts.save;
    if (save) {
      const q = new URL(req.url()).searchParams;
      if (path === "/auth/v1/user/identities/authorize") return json({ url: `https://fake.supabase.co/provider?back=${encodeURIComponent(q.get("redirect_to")!)}` });
      if (path === "/auth/v1/authorize" || path === "/provider") {
        const back = (q.get("back") ?? q.get("redirect_to")) + (save.back ?? "?code=abc");
        return route.fulfill({ status: 200, contentType: "text/html", body: `<script>location.replace(${JSON.stringify(back)})</script>` });
      }
      if (path === "/auth/v1/token" && q.get("grant_type") === "pkce") return json({ access_token: "jwt-linked", refresh_token: "r-linked", expires_in: 3600, user: { id: save.uid ?? "u-1", is_anonymous: false } });
      if (path === "/auth/v1/logout") return route.fulfill({ status: 204, body: "" });
      if (path.endsWith("_ticket")) return save.ticket ? route.fulfill({ status: save.ticket, body: "" }) : json(path.endsWith("create_ticket") ? "ticket-1" : { status: "ok", moved: 1 });
      if (path.endsWith("/get_save") || path.endsWith("/push_save")) {
        if (save.down) return route.abort();
        const b = req.postDataJSON() as { p_known_rev?: number; p_base_rev?: number; p_data?: unknown; p_schema?: number };
        const doc = { rev: save.rev, schema: save.schema ?? 1, data: save.data };
        if (path.endsWith("/get_save")) return json(!save.rev ? { status: "empty", rev: 0 } : b.p_known_rev === save.rev ? { status: "same", rev: save.rev } : { status: "ok", ...doc });
        if (save.rev && (save.schema ?? 1) > b.p_schema!) return json({ status: "outdated", rev: save.rev });
        if (save.rev && b.p_base_rev !== save.rev) return json({ status: "behind", ...doc });
        save.rev++;
        save.data = b.p_data;
        return json({ status: "ok", rev: save.rev });
      }
    }
    // #403 Rafraîchissement de session : accepté par défaut, sinon le statut demandé ou une coupure réseau
    if (path === "/auth/v1/token") {
      if (opts.refresh === "abort") return route.abort();
      if (opts.refresh && opts.refresh !== 200) return route.fulfill({ status: opts.refresh, contentType: "application/json", body: "{}" });
      return json({ access_token: "jwt-2", refresh_token: "r-2", expires_in: 3600 });
    }
    if (path === "/rest/v1/rpc/set_pseudo") return json({ pseudo: (req.postDataJSON() as { p_pseudo: string }).p_pseudo, tag: "4821", accepted: true });
    if (path === "/rest/v1/rpc/delete_me") return route.fulfill({ status: 204, body: "" });
    const runs = opts.runs;
    if (runs && path === "/rest/v1/rpc/submit_run") {
      if (runs.submit?.status && runs.submit.status !== 200) return route.fulfill({ status: runs.submit.status, contentType: "application/json", body: runs.submit.body ?? "" });
      return json(runs.submit?.reply ?? { attempt: 1, ranked: true, rank: 1, total: 1, beaten: 0, nearest: null });
    }
    if (runs && path === "/rest/v1/rpc/grid_leaderboard") {
      const metric = (req.postDataJSON() as { p_metric: "score" | "time" | "mystery" }).p_metric;
      return json(runs.board?.[metric] ?? runs.board?.score ?? []);
    }
    if (runs && path === "/rest/v1/rpc/scope_leaderboard") {
      const q = req.postDataJSON() as { p_branch: string | null; p_metric: "score" | "time" | "mystery" };
      const set = q.p_branch === null ? runs.scope?.overall : runs.scope?.branch;
      return json(set?.[q.p_metric] ?? set?.score ?? []);
    }
    if (runs?.duel && path === "/rest/v1/rpc/get_duel") return json(runs.duel.get ?? { status: "unknown" });
    if (runs?.duel && path === "/rest/v1/rpc/create_duel") return json(runs.duel.create ?? { code: "K7Q2M", grid_id: "poo-1", expires_at: "2027-01-01T00:00:00Z" });
    if (runs?.duel && path === "/rest/v1/rpc/duel_opponents") return json(runs.duel.opponents ?? DUEL_OPPONENTS);
    if (runs?.duel && path === "/rest/v1/rpc/duel_leaderboard") return json(runs.duel.board ?? DUEL_BOARD);
    if (runs?.duel && path === "/rest/v1/rpc/close_duel") return json(runs.duel.close ?? DUEL_DONE);
    if (runs && path === "/rest/v1/rpc/my_runs") return json(runs.history ?? []);
    return route.fulfill({ status: 404, body: "" });
  });
  return server;
}
