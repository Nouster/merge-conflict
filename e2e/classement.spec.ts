import { expect, test } from "@playwright/test";
import { BOARD, fakeSupabase } from "./online-helpers";
import { RUN_KEYS, grid, playToEnd } from "./classement-helpers";

// #347 Envoi des runs, file hors ligne ; #370 le classement face-à-face est dans classement-duels.spec.ts
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

const submits = (server: Awaited<ReturnType<typeof fakeSupabase>>) => server.calls.filter((c) => c.path.endsWith("/submit_run"));
const queue = (page: import("@playwright/test").Page) => page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:runs-queue:v1") ?? "[]") as { gridId: string }[]);

test("la partie finie envoie son run : score, durée, merge final, heure de chaque mot", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: {} });
  const end = await playToEnd(page);
  await expect.poll(() => submits(server).length).toBe(1);
  const body = submits(server)[0].body as Record<string, unknown>;
  expect(Object.keys(body).sort()).toEqual([...RUN_KEYS].sort());
  expect(body).toMatchObject({ p_grid_id: grid.id, p_grid_version: 1, p_checks: 3 });
  expect(body.p_score as number).toBeGreaterThan(0);
  expect(body.p_duration_ms as number).toBeGreaterThan(0);
  expect(body.p_mystery_ms as number).toBeLessThanOrEqual(body.p_duration_ms as number);
  expect((body.p_word_times_ms as number[]).length).toBe(grid.words.length);
  expect(submits(server)[0].auth).toBe("Bearer jwt-1");
  await expect(end.getByRole("button", { name: "Classement" })).toBeVisible();
  expect(await queue(page)).toEqual([]); // envoyé : la file est vide
});

test("rebase : un premier essai qui double des joueurs affiche le toast, la ligne remonte", async ({ page }) => {
  await fakeSupabase(page, { runs: { submit: { reply: { attempt: 1, ranked: true, rank: 2, total: 9, beaten: 3, nearest: "null_ptr#3333" } }, board: { score: BOARD } } });
  const end = await playToEnd(page);
  const toast = page.getByRole("status").filter({ hasText: "rebase +3 ↑ tu doubles null_ptr" });
  await expect(toast).toBeVisible();
  await expect(toast).toHaveCount(0, { timeout: 5000 }); // ~2,4 s
});

test("pas de toast quand le run n'est pas un premier essai classé", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: { submit: { reply: { attempt: 2, ranked: false } } } });
  await playToEnd(page);
  await expect.poll(() => submits(server).length).toBe(1);
  await expect(page.getByText("rebase +")).toHaveCount(0);
});

test("mouvement réduit : le toast s'affiche sans glisser", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await fakeSupabase(page, { runs: { submit: { reply: { attempt: 1, ranked: true, rank: 1, total: 3, beaten: 2, nearest: "null_ptr#3333" } }, board: { score: BOARD } } });
  const end = await playToEnd(page);
  const toast = page.locator(".rebase-toast");
  await expect(toast).toBeVisible();
  expect(await toast.evaluate((el) => getComputedStyle(el).animationName)).toBe("lbfade");
});

test("hors ligne : le run reste en file, part au retour du réseau, une seule fois", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: { submit: { status: 503 } } });
  await playToEnd(page);
  await expect.poll(() => submits(server).length).toBeGreaterThanOrEqual(1);
  expect((await queue(page)).map((r) => r.gridId)).toEqual([grid.id]);
  const first = (submits(server)[0].body as { p_client_id: string }).p_client_id;

  // Le réseau revient : la page est rechargée, le run part avec le même identifiant d'envoi
  await page.unroute("https://*.supabase.co/**");
  const back = await fakeSupabase(page, { runs: {} });
  await page.reload();
  await expect.poll(() => submits(back).length).toBe(1);
  expect((submits(back)[0].body as { p_client_id: string }).p_client_id).toBe(first);
  await expect.poll(() => queue(page)).toEqual([]);
  await page.reload();
  await page.waitForTimeout(300);
  expect(submits(back)).toHaveLength(1); // plus rien en file
});

test("un run refusé par une règle du serveur est abandonné, pas renvoyé en boucle", async ({ page }) => {
  const server = await fakeSupabase(page, { runs: { submit: { status: 400, body: JSON.stringify({ message: "score out of bounds" }) } } });
  await playToEnd(page);
  await expect.poll(() => submits(server).length).toBe(1);
  await expect.poll(() => queue(page)).toEqual([]);
});

test("données en ligne supprimées : aucun run n'est envoyé ni gardé", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:online:v1", JSON.stringify({ deleted: true })));
  const server = await fakeSupabase(page, { runs: {} });
  const end = await playToEnd(page);
  await expect(end.getByRole("button", { name: "Classement" })).toHaveCount(0);
  await page.waitForTimeout(300);
  expect(submits(server)).toHaveLength(0);
  expect(await queue(page)).toEqual([]);
});

test("serveur indisponible : le classement le dit et propose de réessayer", async ({ page }) => {
  await fakeSupabase(page, { runs: { submit: { status: 503 } }, down: true });
  const end = await playToEnd(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  await expect(lb.getByRole("status")).toContainText("fatal: unable to access remote");
  await expect(lb).toContainText("Pas de réseau : le classement des duels a besoin d'une connexion.");
  await expect(lb.getByRole("button", { name: "Réessayer" })).toBeVisible();
});

test("git reset --hard efface aussi la file d'envoi", async ({ page }) => {
  await fakeSupabase(page, { runs: { submit: { status: 503 } } });
  await playToEnd(page);
  await expect.poll(async () => (await queue(page)).length).toBe(1);
  await page.keyboard.press("Escape"); // ferme l'écran de fin
  await page.goto("./#/reglages");
  await page.getByRole("button", { name: "git reset --hard" }).click();
  await page.getByRole("button", { name: "Confirmer : tout effacer" }).click();
  await expect.poll(async () => (await queue(page)).length).toBe(0);
});

