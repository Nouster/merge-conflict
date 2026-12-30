import { expect, test } from "@playwright/test";
import { DUEL_OPEN, calls, createLink, finishGrid, playDuel, sharedBy, stubShare } from "./duels-helpers";
import { fakeSupabase } from "./online-helpers";
import { grid, playToEnd } from "./classement-helpers";

// #349 Duels par lien : créer le lien, l'ouvrir, jouer contre le fantôme, liens qui n'ouvrent rien
const clearLog = (page: import("@playwright/test").Page) => page.evaluate(() => void ((window as unknown as { __mcSound: { events: string[] } }).__mcSound.events.length = 0));
const soundLog = (page: import("@playwright/test").Page) => page.evaluate(() => (window as unknown as { __mcSound: { events: string[] } }).__mcSound.events);
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

test("« Défier un ami » crée le lien du run envoyé", async ({ page }) => {
  const { server } = await createLink(page);
  expect(calls(server, "create_duel")[0].body).toMatchObject({ p_client_id: expect.any(String) });
  expect(calls(server, "submit_run")).toHaveLength(1);
  expect((calls(server, "submit_run")[0].body as { p_client_id: string }).p_client_id).toBe((calls(server, "create_duel")[0].body as { p_client_id: string }).p_client_id);
});

test("#382 sans feuille de partage : le lien est copié, un nouveau clic le recopie", async ({ page }) => {
  const { end } = await createLink(page);
  expect((await sharedBy(page)).copied).toEqual([expect.stringMatching(/#\/pr\/K7Q2M$/)]);
  await end.locator(".end-challenge").click();
  await expect.poll(async () => (await sharedBy(page)).copied.length).toBe(2);
});

test("#382 partage annulé : le bouton reste comme avant, rien n'est copié", async ({ page }) => {
  await stubShare(page, "cancel");
  const server = await fakeSupabase(page, { runs: { duel: {} } });
  const end = await playToEnd(page);
  const card = end.locator(".end-challenge");
  await card.click();
  await expect.poll(() => calls(server, "create_duel").length).toBe(1);
  await expect(card).not.toHaveAttribute("aria-busy", "true");
  await expect(card.locator(".lab")).toHaveText("Défier un ami");
  await expect(card).not.toHaveClass(/\b(go|sent)\b/);
  await expect(end.locator(".duel-out")).toBeEmpty();
  expect((await sharedBy(page)).copied).toHaveLength(0);
});

test("#382 partage et copie refusés : le lien s'affiche pour être recopié", async ({ page }) => {
  await stubShare(page, "none", "refused");
  await fakeSupabase(page, { runs: { duel: {} } });
  const end = await playToEnd(page);
  await end.locator(".end-challenge").click();
  await expect(end.locator(".duel-out .duel-link")).toHaveAttribute("href", /#\/pr\/K7Q2M$/);
  await expect(end.locator(".lab")).toHaveText("Défier un ami");
});

test("#511 envoi : type, puis pipe, pipe, ok ; double tap ignoré ; partage annulé après un envoi", async ({ page }) => {
  await stubShare(page, "ok");
  const server = await fakeSupabase(page, { runs: { duel: {} } });
  const end = await playToEnd(page);
  const card = end.locator(".end-challenge");
  await expect(card).toHaveAccessibleName(/^Défier un ami [\d\s\u202f]+ à battre$/);
  await expect(end.locator(".end-next")).toBeFocused(); // les sons de l'écran de fin sont passés
  await clearLog(page);
  await card.evaluate((b: HTMLButtonElement) => (b.click(), b.click()));
  await expect(card.locator(".lab")).toHaveText("Défi envoyé ✓");
  expect(calls(server, "create_duel")).toHaveLength(1);
  expect(await soundLog(page)).toEqual(["type", "pipe", "pipe", "ok"]);
  await expect(card).not.toHaveAttribute("aria-busy", "true");
  await page.evaluate(() => Object.defineProperty(navigator, "share", { configurable: true, value: async () => { throw new DOMException("fermée", "AbortError"); } }));
  await card.click();
  await expect.poll(() => calls(server, "create_duel").length).toBe(2);
  await expect(card).not.toHaveAttribute("aria-busy", "true");
  await expect(card).toHaveClass(/\bsent\b/);
  await expect(card.locator(".lab")).toHaveText("Défi envoyé ✓");
});

test("#382 animations réduites : état final direct", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const { end } = await createLink(page);
  await expect(end.locator(".end-challenge")).not.toHaveClass(/\bgo\b/);
  await expect(end.locator(".end-challenge")).toHaveClass(/\bsent\b/);
  expect(await end.locator(".job.fr").evaluate((e) => getComputedStyle(e, "::after").animationName)).toBe("none");
  await expect(end.locator(".np-ty")).toBeVisible();
  await clearLog(page);
  await end.locator(".end-challenge").click();
  await expect.poll(() => soundLog(page)).toEqual(["type", "ok"]);
});

test("le lien ouvre la bonne grille avec la bande fantôme : deux rails, accroche de 3 s, « ? »", async ({ page }) => {
  await page.clock.install();
  const server = await playDuel(page);
  await expect(page.locator(".grid")).toBeVisible();
  expect(calls(server, "get_duel")[0].body).toEqual({ p_code: "K7Q2M" });
  const band = page.locator(".ghost-band");
  expect((await band.boundingBox())!.height).toBe(40);
  await expect(band.locator(".rail")).toHaveCount(2);
  await expect(band.locator(".rail.ghost .who")).toHaveText("rebase_queen");
  await expect(band.locator(".rail.me .who")).toHaveText("toi");
  await expect(band.locator(".rail.me .dot")).toHaveCount(grid.words.length);
  await expect(band.locator(".rail.me .gem")).toHaveCount(1);
  await expect(band.locator(".rail.ghost .dot").first()).toHaveCSS("color", "rgb(163, 113, 247)"); // violet, comme le pseudo
  await expect(page.locator(".ghost-msg")).toHaveText("Face au fantôme de @rebase_queen · son run rejoué à l'identique. Bats-le.");
  await page.clock.runFor(3_500);
  await expect(page.locator(".ghost-msg")).toHaveText("");
  await expect(page.getByLabel(`Grille ${grid.title}`)).toBeVisible();
  await band.getByRole("button", { name: "Qu'est-ce que le fantôme ?" }).click();
  await expect(page.locator(".ghost-help")).toContainText("run enregistré de @rebase_queen");
  await page.keyboard.press("Escape");
});

test("jouer contre le fantôme : il avance à l'instant de word_times_ms, annonce le merge final, le duel est clos", async ({ page }) => {
  await page.clock.install();
  const server = await playDuel(page);
  await expect(page.locator(".grid")).toBeVisible();
  const ghostDots = page.locator(".rail.ghost .dot.on");
  await page.clock.runFor(2_000);
  await expect(ghostDots).toHaveCount(0);
  await page.clock.runFor(9_000); // 0:11 : 3 mots du fantôme
  await expect(ghostDots).toHaveCount(3);
  await page.clock.runFor(10_000); // 0:21 : merge final du fantôme à 0:20
  await expect(page.locator(".ghost-msg")).toHaveText("rebase_queen a trouvé le merge final (0:20)");
  await expect(page.locator(".ghost-msg")).toHaveAttribute("aria-live", "polite");
  await expect(page.locator(".rail.ghost .gem")).toHaveClass(/on/);
  await page.clock.resume();
  const end = await finishGrid(page);
  await expect.poll(() => calls(server, "submit_run").length).toBe(1); // part après l'affichage de la fin (chargement différé)
  await expect.poll(() => calls(server, "close_duel").length).toBe(1); // part après la réponse de submit_run
  expect(calls(server, "close_duel")[0].body).toMatchObject({ p_code: "K7Q2M" });
  const duel = end.locator(".duel-end");
  await expect(duel.locator(".dh")).toHaveText("diff --duel rebase_queen..toi");
  await expect(duel.locator(".verdict")).toContainText("Approved · victoire au score");
  await expect(end.getByRole("button", { name: "Défier un ami" })).toHaveCount(0); // un run de duel ne relance pas de lien
});

test("la bande n'existe pas en solo", async ({ page }) => {
  await page.goto(`./#/${grid.theme}/${grid.level}`);
  await expect(page.locator(".grid")).toBeVisible();
  await expect(page.locator(".ghost-band")).toHaveCount(0);
});

test("mouvement réduit : pas de pulsation ni d'anneau sur les points", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await playDuel(page);
  await expect(page.locator(".ghost-band")).toHaveCSS("transition-duration", "0s");
  await expect(page.locator(".ghost-msg")).toHaveCSS("animation-name", "none");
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
    await page.locator(".duel-msg").getByRole("link", { name: "Retour aux branches" }).click();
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

// #350 Écran de fin : diff, verdict, bilans, Revanche, Partager, onglet Duels
test("fin de duel : diff Score / Temps / Merge final avec + et −, écart, verdict", async ({ page }) => {
  const server = await playDuel(page);
  const end = await finishGrid(page);
  const duel = end.locator(".duel-end");
  const lines = duel.locator(".dl:not(.tot)");
  await expect(lines).toHaveCount(3);
  // fixtures : toi 2 480 / 1:10 / 0:15 contre rebase_queen 2 310 / 1:30 / 0:20 → tout en mieux
  await expect(lines.nth(0)).toContainText("Score");
  await expect(lines.nth(0)).toContainText("2\u202f310");
  await expect(lines.nth(0)).toContainText("2\u202f480");
  await expect(lines.nth(0).locator(".s")).toHaveText("+");
  await expect(lines.nth(1)).toContainText("1:30");
  await expect(lines.nth(1)).toContainText("1:10");
  await expect(lines.nth(1).locator(".s")).toHaveText("+");
  await expect(lines.nth(2)).toContainText("Merge final");
  await expect(lines.nth(2).locator(".s")).toHaveText("+");
  await expect(duel.locator(".dl.tot")).toContainText("Écart");
  await expect(duel.locator(".dl.tot")).toContainText("+170");
  await expect(duel.locator(".verdict")).toHaveClass(/win/);
  await expect(duel.locator(".verdict")).toContainText("Approved · victoire au score");
  await expect(duel).not.toContainText("Bilan des duels");
  await expect(duel.getByRole("button", { name: "git revert" })).toHaveClass(/primary/);
  await expect(duel.getByRole("button", { name: "Partager" })).toBeVisible();
});

test("défaite : − rouge, « Changes requested · défaite », écart négatif", async ({ page }) => {
  const lost = { status: "ok", diff: 400, winner: "owner", owner: "rebase_queen#2222", owner_score: 2310, owner_duration_ms: 90_000, owner_mystery_ms: 20_000, guest_score: 1910, guest_duration_ms: 120_000, guest_mystery_ms: null };
  await fakeSupabase(page, { runs: { duel: { get: DUEL_OPEN, close: lost } } });
  await page.goto("./#/pr/K7Q2M");
  const end = await finishGrid(page);
  const lines = end.locator(".duel-end .dl:not(.tot)");
  await expect(lines.nth(0).locator(".s")).toHaveText("\u2212");
  await expect(lines.nth(0)).toHaveClass(/del/);
  await expect(lines.nth(1).locator(".s")).toHaveText("\u2212");
  await expect(lines.nth(2)).toContainText("\u2014"); // merge final inconnu : pas de signe
  await expect(end.locator(".dl.tot")).toContainText("\u2212400");
  await expect(end.locator(".verdict")).toHaveClass(/lose/);
  await expect(end.locator(".verdict")).toContainText("Changes requested · défaite");
});

test("Revanche crée un nouveau lien depuis ton run du duel", async ({ page }) => {
  await stubShare(page, "none");
  const server = await playDuel(page);
  const end = await finishGrid(page);
  await end.getByRole("button", { name: "git revert" }).click();
  await expect(end.locator(".duel-rematch")).toHaveText("Lien copié ✓");
  expect((await sharedBy(page)).copied).toEqual([expect.stringMatching(/#\/pr\/K7Q2M$/)]);
  const run = (calls(server, "submit_run")[0].body as { p_client_id: string }).p_client_id;
  expect(calls(server, "create_duel")[0].body).toEqual({ p_client_id: run });
});

test("mouvement réduit : diff et verdict apparaissent d'un coup", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await playDuel(page);
  const end = await finishGrid(page);
  await expect(end.locator(".verdict")).toHaveClass(/sh/);
  await expect(end.locator(".dl.tot")).toHaveClass(/sh/);
  await expect(end.locator(".dl:not(.tot)").first()).toHaveClass(/sh/);
});

test("abandonner un duel laisse intacte la partie en pause sur la même grille", async ({ page }) => {
  const key = "merge-conflict:grid-saves:v1";
  await page.addInitScript((k) => localStorage.setItem(k, JSON.stringify({ "poo-1": { gardée: true } })), key);
  await playDuel(page);
  await expect(page.locator(".ghost-band")).toBeVisible();
  await page.locator(".hud .abort").click({ delay: 1500 });
  await expect(page.locator(".gitgraph")).toBeVisible();
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toContain("gardée");
});

test("ouverture d'un duel : un message à la fois, le fantôme puis les ◆ puis la piste", async ({ page }) => {
  await page.clock.install();
  await page.addInitScript(() => localStorage.setItem("merge-conflict:defis:v1", JSON.stringify({ cards: {}, tested: 0, bonus: 2, hinted: true, failNoted: false })));
  await playDuel(page);
  const msg = page.locator(".ghost-msg"), toast = page.locator(".track-toast");
  await expect(msg).toContainText("Face au fantôme");
  await expect(toast).toHaveCount(0);
  await expect(page.locator(".tok-note")).toHaveCount(0);
  await page.clock.runFor(3_500);
  await expect(msg).toContainText("des notions");
  await expect(toast).toHaveCount(0);
  await page.clock.runFor(3_500);
  await expect(msg).toHaveText("");
  await expect(toast).toContainText("Nouvelle piste");
});
