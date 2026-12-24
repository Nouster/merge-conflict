import type { Page } from "@playwright/test";

export const P = "merge-conflict:";
const GRIDS = ["poo-1", "poo-1-2", "poo-1-3", "poo-1-4", "poo-1-5"];
export const played = (n: number) => Object.fromEntries(GRIDS.slice(0, n).map((id) => [id, { best: 900, stars: 3, plays: 1 }]));

/** Un joueur avec `n` grilles finies ; `linked` : déjà connecté (session valide ou expirée). Rejoué une seule fois. */
export async function seed(page: Page, n: number, more: { linked?: boolean; expired?: boolean; extra?: Record<string, unknown> } = {}) {
  const session = { access: "a", refresh: "r", exp: Date.now() + (more.expired ? -1000 : 3_600_000) };
  const items: Record<string, unknown> = {
    "progress:v1": played(n),
    "home-seen:v1": played(n),
    ...(n ? { "head:v1": GRIDS[n - 1] } : {}),
    "profile:v1": { name: "Zoe" },
    ...(more.linked ? { "online:v1": { session, pseudo: "Zoe", tag: "4821", linked: "google", uid: "u-1" } } : {}),
    ...more.extra,
  };
  await page.addInitScript(
    ([p, entries]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      if (localStorage.getItem("test-seeded")) return;
      localStorage.setItem("test-seeded", "1");
      for (const [k, v] of Object.entries(entries)) localStorage.setItem(p + k, typeof v === "string" ? v : JSON.stringify(v));
    },
    [P, items] as const,
  );
}

export const stored = (page: Page, key: string) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), P + key);
export const LABEL = "Sauvegarder ma progression";
export const barButton = (page: Page) => page.locator(".appnav").getByRole("button", { name: LABEL });
export const avatar = (page: Page) => page.locator(".appnav").locator(".ab-me, .ab-av");
export const menuEntry = (page: Page) => page.getByRole("menuitem", { name: LABEL });
export const openFromMenu = async (page: Page) => {
  await avatar(page).click();
  await menuEntry(page).click();
};
