import { expect, test } from "@playwright/test";
import { DUEL_OPEN, calls, createLink, finishGrid, playDuel } from "./duels-helpers";
import { grid } from "./classement-helpers";

// #349 Duels par lien : créer le lien, l'ouvrir, jouer contre le fantôme, liens qui n'ouvrent rien
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

test("« Défier un ami » crée le lien du run envoyé", async ({ page }) => {
  const { server } = await createLink(page);
  expect(calls(server, "create_duel")[0].body).toMatchObject({ p_client_id: expect.any(String) });
  expect(calls(server, "submit_run")).toHaveLength(1);
  expect((calls(server, "submit_run")[0].body as { p_client_id: string }).p_client_id).toBe((calls(server, "create_duel")[0].body as { p_client_id: string }).p_client_id);
});

test("le lien ouvre la bonne grille avec le fantôme : en-tête, deux pistes, compteurs", async ({ page }) => {
  const server = await playDuel(page);
  await expect(page.locator(".grid")).toBeVisible();
  expect(calls(server, "get_duel")[0].body).toEqual({ p_code: "K7Q2M" });
  await expect(page.locator(".duel-card")).toContainText("@rebase_queen te propose un duel · Review request");
  await expect(page.locator(".duel-sub")).toHaveText("Son run est figé. Même grille, à toi de jouer.");
  await expect(page.getByLabel(`Grille ${grid.title}`)).toBeVisible();
  const total = grid.words.length;
  await expect(page.locator(".lane.me .cnt")).toHaveText(`0/${total}`);
  await expect(page.locator(".lane.ghost .cnt")).toBeVisible();
});

test("jouer contre le fantôme : ta piste avance, le fantôme annonce le merge final, le duel est clos", async ({ page }) => {
  await page.clock.install();
  const server = await playDuel(page);
  await expect(page.locator(".grid")).toBeVisible();
  await page.clock.runFor(2_000);
  await expect(page.locator(".lane.ghost .cnt")).toHaveText(`0/${grid.words.length}`);
  await page.clock.runFor(9_000); // 0:11 : 3 mots du fantôme
  await expect(page.locator(".lane.ghost .cnt")).toHaveText(`3/${grid.words.length}`);
  await expect(page.locator(".ghostpop")).toHaveText("");
  await page.clock.runFor(10_000); // 0:21 : merge final du fantôme à 0:20
  await expect(page.locator(".ghostpop")).toHaveText("rebase_queen a trouvé le merge final (0:20)");
  await expect(page.locator(".ghostpop")).toHaveAttribute("aria-live", "polite");
  await expect(page.locator(".lane.ghost .mark")).toHaveClass(/on/);
  await page.clock.resume();
  const end = await finishGrid(page);
  await expect(page.locator(".lane.me .cnt")).toHaveText(`${grid.words.length}/${grid.words.length}`);
  expect(calls(server, "submit_run")).toHaveLength(1);
  expect(calls(server, "close_duel")[0].body).toMatchObject({ p_code: "K7Q2M" });
  await expect(end.locator(".duel-out")).toContainText("Approved · victoire contre rebase_queen · écart +170");
  await expect(end.getByRole("button", { name: "Défier un ami" })).toHaveCount(0); // un run de duel ne relance pas de lien
});

test("mouvement réduit : les pistes sautent sans transition", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await playDuel(page);
  await expect(page.locator(".lane.me .fill")).toHaveCSS("transition-duration", "0s");
});

for (const [status, text] of [
  ["unknown", /aucun duel/],
  ["expired", /a expiré.*rebase_queen/],
  ["closed", /déjà été joué/],
  ["own", /propre lien/],
] as const) {
  test(`lien ${status} : message clair et retour à l'accueil`, async ({ page }) => {
    await playDuel(page, { get: { status, owner: "rebase_queen#2222" } });
    await expect(page.locator(".duel-msg p[role=status]")).toContainText(text);
    await expect(page.locator(".grid")).toHaveCount(0);
    await page.getByRole("link", { name: "Accueil", exact: true }).click();
    await expect(page).toHaveURL(/#\/$/);
  });
}

test("grille changée depuis la création du duel : refusé", async ({ page }) => {
  await playDuel(page, { get: { ...DUEL_OPEN, version: 99 } });
  await expect(page.locator(".duel-msg p[role=status]")).toContainText("grille a changé");
});

test("serveur injoignable : message et « Réessayer »", async ({ page }) => {
  await page.addInitScript(() => ((window as unknown as { __MC_ONLINE__: boolean }).__MC_ONLINE__ = true));
  await page.route("https://*.supabase.co/**", (r) => r.fulfill({ status: 503, body: "" }));
  await page.goto("./#/pr/K7Q2M");
  await expect(page.locator(".duel-msg p[role=status]")).toContainText("serveur");
  await expect(page.getByRole("button", { name: "Réessayer" })).toBeVisible();
});
