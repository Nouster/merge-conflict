import type { Page } from "@playwright/test";

/** #319 Accueil avec une progression et un HEAD donnés (sessionStorage évite de re-semer au rechargement). */
export async function seedHead(page: Page, o: { progress?: Record<string, unknown>; head?: string; byTheme?: Record<string, string>; reduced?: boolean } = {}) {
  await page.addInitScript((o) => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    if (o.progress) localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(o.progress));
    if (o.head) localStorage.setItem("merge-conflict:head:v1", o.head);
    if (o.byTheme) localStorage.setItem("merge-conflict:head-by:v1", JSON.stringify(o.byTheme));
    localStorage.setItem("merge-conflict:profile:v1", JSON.stringify({ name: "Nouster" }));
    localStorage.setItem("merge-conflict:settings:v1", JSON.stringify({ vibrations: false, reducedMotion: Boolean(o.reduced) }));
  }, o);
}
export const done = (n = 1) => ({ best: 900, stars: n, plays: 1 });
