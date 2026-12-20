import type { Page } from "@playwright/test";

// #346 Faux serveur Supabase : les tests ne touchent jamais au vrai projet.
export interface FakeServer {
  calls: { path: string; body: unknown; auth?: string }[];
}

export async function fakeSupabase(page: Page, opts: { down?: boolean } = {}): Promise<FakeServer> {
  const server: FakeServer = { calls: [] };
  await page.addInitScript(() => ((window as unknown as { __MC_ONLINE__: boolean }).__MC_ONLINE__ = true));
  await page.route("https://*.supabase.co/**", async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    server.calls.push({ path, body: req.postDataJSON(), auth: req.headers()["authorization"] });
    if (opts.down) return route.fulfill({ status: 503, body: "" });
    const json = (b: unknown) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(b) });
    if (path === "/auth/v1/signup") return json({ access_token: "jwt-1", refresh_token: "r-1", expires_in: 3600 });
    if (path === "/rest/v1/rpc/set_pseudo") return json({ pseudo: (req.postDataJSON() as { p_pseudo: string }).p_pseudo, tag: "4821", accepted: true });
    if (path === "/rest/v1/rpc/delete_me") return route.fulfill({ status: 204, body: "" });
    return route.fulfill({ status: 404, body: "" });
  });
  return server;
}
