import { stubShare } from "./duels-helpers";
import { expect, type Page } from "@playwright/test";
import { DUEL_OPPONENTS, fakeSupabase } from "./online-helpers";
import { playToEnd } from "./classement-helpers";

// #370 Classement face-à-face : scénarios partagés par le test ordinateur et le test téléphone
export const lbOf = (page: Page) => page.locator("dialog.lb");

/** 25 duels contre kira#4242 (un par jour, le plus récent d'abord), pour la pagination du détail. */
export const MANY = [
  {
    pseudo: "kira", tag: "4242", wins: 13, losses: 12, gap: 120, last: ["w", "l", "w", "w", "l"],
    duels: Array.from({ length: 25 }, (_, i) => ({ id: `${(i + 1).toString(16).padStart(7, "0")}-aaaa-bbbb-cccc-000000000000`, grid_id: "poo-1", res: i % 2 ? "l" : "w", mine: 4000 + i, theirs: 4100 - i, at: new Date(Date.now() - (i + 1) * 86_400_000).toISOString() })),
  },
];

/** Joue la grille jusqu'à l'écran de fin, puis ouvre le classement par la tuile « Classement ». */
export async function openFromEnd(page: Page, opponents: object[] = DUEL_OPPONENTS) {
  const server = await fakeSupabase(page, { runs: { duel: { opponents } } });
  const end = await playToEnd(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = lbOf(page);
  await expect(lb).toBeVisible();
  return { server, end, lb };
}

export async function summaryAndRows(page: Page) {
  const { lb } = await openFromEnd(page);
  await expect(lb.getByRole("heading", { name: "Classement" })).toBeVisible();
  await expect(lb.locator(".lb-cmd").first()).toHaveText("git log --duels");
  await expect(lb.getByRole("tab")).toHaveCount(0);
  await expect(lb.getByText(/Branche|Général|Classé par/)).toHaveCount(0);
  // bilan : 6 victoires, 4 défaites, 3 carrés verts et 2 rouges
  await expect(lb.locator(".lb-bil .p")).toHaveText("+6");
  await expect(lb.locator(".lb-bil .m")).toHaveText("−4");
  await expect(lb.locator(".lb-ds i.a")).toHaveCount(3);
  await expect(lb.locator(".lb-ds i.r")).toHaveCount(2);
  await expect(lb.locator(".lb-bil")).toContainText("3 adversaires");
  // lin 1–2 (écart 1), kira 3–2 (écart 1, plus récent), bob 2–0 (écart 2)
  const rows = lb.locator(".lb-rv");
  await expect(rows).toHaveCount(3);
  await expect(rows.nth(0)).toHaveAttribute("aria-label", "kira#4242, 3 victoires, 2 défaites");
  await expect(rows.nth(1)).toHaveAttribute("aria-label", "lin#8800, 1 victoire, 2 défaites");
  await expect(rows.nth(0).locator(".lb-gr i")).toHaveText(["✓", "✗", "✓", "✓", "✗"]);
  await expect(rows.nth(1).locator(".lb-gr i")).toHaveText(["✗", "✗", "✓"]);
  await expect(rows.nth(0)).toContainText("+3");
  await expect(rows.nth(0)).toContainText("−2");
  // étiquettes : kira devant (rien), lin derrière (revanche ?), bob devant (rien)
  await expect(rows.nth(1)).toContainText("revanche ?");
  await expect(rows.nth(1)).toHaveClass(/hot/);
  await expect(rows.nth(0).locator(".lb-tag")).toHaveCount(0);
  await expect(rows.nth(0)).not.toHaveClass(/hot/);
  await expect(rows.nth(2).locator(".lb-tag")).toHaveCount(0);
  return lb;
}

export async function detailAndRematch(page: Page) {
  const { server, lb } = await openFromEnd(page);
  await lb.locator(".lb-rv").first().click();
  await expect(lb.getByRole("heading", { name: "toi ⇄ kira#4242" })).toBeVisible();
  await expect(lb.locator(".lb-cmd").first()).toHaveText("git log toi..kira#4242");
  await expect(lb.locator(".lb-vs .n.w")).toHaveText("3");
  await expect(lb.locator(".lb-vs .n.l")).toHaveText("2");
  const lines = lb.locator(".lb-du");
  await expect(lines).toHaveCount(3);
  await expect(lines.nth(0)).toContainText("4\u202f100 vs 4\u202f380");
  await expect(lines.nth(0).locator(".hash")).toHaveText(/^[0-9a-f]{7}$/);
  await expect(lines.nth(0).getByRole("img")).toHaveAttribute("aria-label", "Défaite");
  await expect(lb.getByRole("button", { name: /Voir les/ })).toHaveCount(0);
  expect(server.calls.filter((c) => c.path.endsWith("/duel_opponents"))).toHaveLength(1);
  await lb.getByRole("button", { name: "Revanche · Défier kira#4242" }).click();
  await expect.poll(() => server.calls.filter((c) => c.path.endsWith("/create_duel")).length).toBe(1);
  await lb.getByRole("button", { name: "Retour" }).click();
  await expect(lb.locator(".lb-rv")).toHaveCount(3);
  await lb.getByRole("button", { name: "Retour" }).click();
  await expect(lb).toBeHidden();
}

export async function paging(page: Page) {
  const { lb } = await openFromEnd(page, MANY);
  await lb.locator(".lb-rv").click();
  await expect(lb.locator(".lb-du")).toHaveCount(10);
  await lb.getByRole("button", { name: "Voir les 15 duels précédents" }).click();
  await expect(lb.locator(".lb-du")).toHaveCount(20);
  await lb.getByRole("button", { name: "Voir les 5 duels précédents" }).click();
  await expect(lb.locator(".lb-du")).toHaveCount(25);
  await expect(lb.getByRole("button", { name: /Voir les/ })).toHaveCount(0);
  await expect(lb.locator(".lb-du .hash").first()).toHaveText("0000001");
}

export async function emptyFromEnd(page: Page) {
  await stubShare(page, "none");
  const { server, lb } = await openFromEnd(page, []);
  await expect(lb.getByText("0 duel")).toBeVisible();
  await expect(lb.getByText("Défie quelqu'un sur la grille que tu viens de finir : son score apparaîtra ici face au tien.")).toBeVisible();
  await expect(lb.getByRole("tab")).toHaveCount(0);
  const card = lb.locator(".duel-btn");
  await expect(card).toHaveAccessibleName(/^Défier un ami [\d\s\u202f]+ à battre$/);
  await card.click();
  await expect.poll(() => server.calls.filter((c) => c.path.endsWith("/create_duel")).length).toBe(1);
  await expect(card).toHaveClass(/\bsent\b/);
  await expect(card.locator(".lab")).toHaveText(/(Défi envoyé|Lien copié)\s✓/);
}

export async function offlineThenRetry(page: Page) {
  const server = await fakeSupabase(page, { runs: { duel: { opponents: DUEL_OPPONENTS } }, down: true });
  const end = await playToEnd(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = lbOf(page);
  await expect(lb).toContainText("fatal: unable to access remote");
  await expect(lb).toContainText("Pas de réseau : le classement des duels a besoin d'une connexion.");
  const retry = lb.getByRole("button", { name: "Réessayer" });
  expect((await retry.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  expect(server.calls.length).toBeGreaterThan(0);
}

export async function reducedMotion(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const { lb } = await openFromEnd(page);
  await expect(lb.locator(".lb-rv")).toHaveCount(3);
  await expect(lb.locator(".lb-body")).not.toHaveClass(/lb-anim/);
  for (const sel of [".lb-rv", ".lb-gr i", ".lb-ds i"]) {
    const el = lb.locator(sel).first();
    expect(await el.evaluate((e) => e.getAnimations().length)).toBe(0);
    expect(await el.evaluate((e) => getComputedStyle(e).opacity)).toBe("1");
  }
}
