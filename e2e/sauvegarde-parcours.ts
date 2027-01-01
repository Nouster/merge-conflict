import { expect, test } from "@playwright/test";
import { fakeSupabase, type FakeSave } from "./online-helpers";
import { playToEnd } from "./classement-helpers";
import { LABEL, avatar, barButton, menuEntry, openFromMenu, played, seed, stored } from "./sauvegarde-helpers";

/** #405 Les mêmes parcours sur ordinateur et sur téléphone (faux serveur Supabase). */
export function saveJourneys(phone: boolean) {
  test("#499 pas de bouton dans la barre : l'accès permanent est dans le menu de l'avatar", async ({ page }) => {
    await fakeSupabase(page);
    await seed(page, 1);
    for (const hash of ["", "#/profil", "#/stats", "#/reglages", "#/notions", "#/patch-notes"]) {
      await page.goto(`./${hash}`);
      await expect(avatar(page)).toBeVisible();
      await expect(barButton(page)).toHaveCount(0);
      await avatar(page).click();
      await expect(menuEntry(page)).toBeVisible();
      await page.keyboard.press("Escape");
    }
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("carte à la 3e grille, « Plus tard » la cache jusqu'au grade suivant", async ({ page }) => {
    await fakeSupabase(page);
    await seed(page, 2);
    await page.goto("./");
    await expect(page.locator(".gitgraph")).toBeVisible();
    const card = page.getByRole("region", { name: LABEL });
    await expect(card).toHaveCount(0);
    await page.evaluate((g) => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(g)), played(3));
    await page.reload();
    await expect(card).toContainText("$ git status");
    await expect(card).toContainText("feature/Zoe");
    await expect(card).toContainText("Ta branche a 3 commits d'avance sur origin.");
    await expect(card).toContainText("Tes 3 grilles n'existent que sur cet appareil.");
    await card.getByRole("button", { name: "Plus tard" }).click();
    await expect(card).toHaveCount(0);
    await page.reload();
    await expect(page.locator(".gitgraph")).toBeVisible();
    await expect(card).toHaveCount(0);
    await page.evaluate(() => localStorage.setItem("merge-conflict:grade-seen:v2", "2"));
    await page.reload();
    await expect(card).toBeVisible();
  });

  test("feuille : seulement après un appui, Échap la ferme et rend le focus", async ({ page }) => {
    await fakeSupabase(page);
    await seed(page, 3);
    await page.goto("./");
    const sheet = page.getByRole("dialog", { name: LABEL });
    await expect(sheet).toHaveCount(0);
    await openFromMenu(page);
    await expect(sheet).toBeVisible();
    await expect(sheet).toContainText("git remote add origin");
    await expect(sheet).toContainText("Personne ne les voit dans le jeu.");
    for (const name of ["Continuer avec Google", "Continuer avec GitHub", "Plus tard"]) expect((await sheet.getByRole("button", { name }).boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await page.waitForTimeout(400); // fin de l'arrivée
    const box = (await sheet.boundingBox())!, vp = page.viewportSize()!;
    if (phone) expect(Math.round(box.y + box.height)).toBe(vp.height);
    else expect(Math.abs(box.x + box.width / 2 - vp.width / 2)).toBeLessThan(10);
    await page.keyboard.press("Escape");
    await expect(sheet).toHaveCount(0);
    await expect(avatar(page)).toBeFocused();
  });

  for (const [provider, path] of [["Google", "/auth/v1/user/identities/authorize"], ["GitHub", "/auth/v1/user/identities/authorize"]] as const)
    test(`connexion ${provider} : même compte, envoi, carte git push, origin rejoint HEAD`, async ({ page }) => {
      const save: FakeSave = { rev: 0 };
      const server = await fakeSupabase(page, { save, runs: {} });
      await seed(page, 3, { extra: { "online:v1": { session: { access: "a", refresh: "r", exp: Date.now() + 3_600_000 }, pseudo: "Zoe", tag: "4821" } } });
      await page.goto("./");
      await page.getByRole("region", { name: LABEL }).getByRole("button", { name: LABEL }).click();
      await page.getByRole("button", { name: `Continuer avec ${provider}` }).click();
      const card = page.getByRole("region", { name: LABEL });
      await expect(card).toContainText("$ git push");
      await expect(card).toContainText("Writing objects: 100% (3/3)");
      await expect(card).toContainText("✓ feature/Zoe → origin");
      await expect(page.locator(".sv-slot").getByRole("status")).toContainText("Progression sauvegardée");
      if (phone) await expect(page.locator(".sv-toast")).toHaveText("✓ 3 grilles sauvegardées");
      expect(new URL(page.url()).search).toBe("");
      await expect(card).toHaveCount(0);
      await expect(page.locator(".sv-ok")).toHaveCount(0);
      await expect(barButton(page)).toHaveCount(0);
      // l'identité est liée au compte anonyme : même pseudo#tag, aucun nouveau compte
      expect(server.calls.find((c) => c.path === path)?.auth).toBe("Bearer a");
      expect(server.calls.some((c) => c.path === "/auth/v1/signup")).toBe(false);
      expect(await stored(page, "online:v1")).toMatchObject({ session: { access: "jwt-linked" }, linked: provider.toLowerCase(), uid: "u-1", pseudo: "Zoe", tag: "4821" });
      expect(Object.keys((save.data as { grids: object }).grids)).toHaveLength(3);
      // Visite suivante : plus rien à l'écran, plus rien à envoyer
      await page.reload();
      await expect(barButton(page)).toHaveCount(0);
      expect(save.rev).toBe(1);
      await page.locator(".appnav .ab-av").click();
      await expect(page.getByRole("menuitem").first()).toHaveText(/✓ Progression sauvegardée\s*up to date/);
    });

  for (const [back, text] of [
    ["?error=access_denied&error_description=x", "Connexion annulée. Rien n'a changé."],
    ["?error=server_error&error_code=unexpected_failure", "Connexion à Google impossible pour le moment."],
  ] as const)
    test(`connexion refusée : ${text}`, async ({ page }) => {
      await fakeSupabase(page, { save: { rev: 0, back } });
      const account = { session: { access: "a", refresh: "r", exp: Date.now() + 3_600_000 }, pseudo: "Zoe", tag: "4821" };
      await seed(page, 3, { extra: { "online:v1": account } });
      await page.goto("./#/stats");
      await openFromMenu(page);
      await page.getByRole("button", { name: "Continuer avec Google" }).click();
      await expect(page.locator(".sv-toast")).toHaveText(text);
      await expect(page).toHaveURL(/\/#\/stats$/);
      expect(await stored(page, "online:v1")).toEqual(account);
    });

  test("grille finie hors ligne : origin attend, un message court à l'accueil, puis rattrapage", async ({ page }) => {
    const save: FakeSave = { rev: 0 };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 0, { linked: true });
    await page.goto("./");
    await expect.poll(() => save.rev).toBe(1);
    save.down = true;
    const end = await playToEnd(page);
    await expect(end).toBeVisible();
    await expect(page.locator(".sv-toast")).toHaveCount(0); // rien sur l'écran de fin
    await end.getByRole("link", { name: "Retour aux branches" }).click();
    await expect(page.locator(".sv-toast")).toHaveText("Hors ligne · envoi au retour du réseau");
    await page.locator(".appnav .ab-av").click();
    await expect(page.getByRole("menuitem").first()).toHaveText(/↑ 1 grille à envoyer/);
    await page.keyboard.press("Escape");
    save.down = false;
    await page.evaluate(() => window.dispatchEvent(new Event("online")));
    await expect.poll(() => save.rev).toBeGreaterThan(1);
    expect(Object.keys((save.data as { grids: object }).grids)).toHaveLength(1);
  });

  test("un autre appareil a écrit : fusion sans rien perdre, l'accueil se met à jour", async ({ page }) => {
    const other = { schema: 6, resets: 0, grids: { "git-1": { best: 500, stars: 2, plays: 3 }, "poo-1": { best: 100, stars: 1, plays: 9 } }, unlocked: { git: ["COMMIT"] }, grade: 1, history: [{ id: "o1", at: 3, grid: "git-1", pts: 500 }] };
    const save: FakeSave = { rev: 7, data: other };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 2, { linked: true });
    await page.goto("./");
    await expect.poll(() => save.rev).toBe(8);
    const local = await stored(page, "progress:v1");
    expect(local).toEqual({ "git-1": { best: 500, stars: 2, plays: 3 }, "poo-1": { best: 900, stars: 3, plays: 9 }, "poo-1-2": played(2)["poo-1-2"] });
    expect((save.data as { grids: object }).grids).toEqual(local);
    expect(await stored(page, "grade-seen:v2")).toBe(1);
    // #491 l'historique de l'autre appareil s'ajoute à celui d'ici, sans doublon
    const history = [{ grid: "git-1", pts: 500 }, { grid: "poo-1", pts: 900 }, { grid: "poo-1-2", pts: 900 }];
    expect(await stored(page, "points-history:v1")).toMatchObject(history);
    expect(save.data).toMatchObject({ schema: 9, history });
    await page.locator(".appnav .ab-av").click();
    await expect(page.getByRole("menuitem", { name: /Stats/ })).toContainText("3/"); // #494 toutes les grilles comptent
  });

  test("#684 ◆ d'avant les compteurs, ici et sur le serveur : même réserve, deux appareils réunis, puis git reset --hard", async ({ page }) => {
    const cards = (p: string, n: number) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`git/${p}${i}`, { seen: [0], tested: true }]));
    type Data = { schema: number; resets: number; counts: { by: Record<string, { good: number; spent: number }>; extra: number } };
    // le même joueur : 7 fiches testées et déjà synchronisées ; un autre appareil, à jour, a donné 6 bonnes réponses et dépensé 1 ◆
    const save: FakeSave = { rev: 3, schema: 7, data: { schema: 7, resets: 0, grids: {}, cards: Object.fromEntries(Object.entries(cards("A", 7)).map(([k, c]) => [k, { ...c, old: true, at: 0, asks: 1 }])), counts: { by: { autre: { good: 6, spent: 1 } }, extra: 0 } } };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 1, { linked: true });
    await page.addInitScript((c) => {
      if (localStorage.getItem("merge-conflict:notions-branch")) return;
      localStorage.setItem("merge-conflict:notions-branch", "git");
      localStorage.setItem("merge-conflict:defis:v1", JSON.stringify({ cards: c, tested: 7, bonus: 1, hinted: true }));
    }, cards("A", 7));
    await page.goto("./#/notions");
    await expect.poll(async () => (await stored(page, "defis:v2"))?.good).toBe(13);
    const gauge = page.locator(".np-gauge");
    await page.reload();
    await expect(gauge).toHaveAttribute("aria-label", "3 sur 5 bonnes réponses avant le prochain debug, 1 en réserve");
    expect(await page.evaluate(() => localStorage.getItem("merge-conflict:defis:v1"))).toBeNull();
    await expect.poll(() => save.data as Data).toMatchObject({ schema: 9, counts: { by: { autre: { good: 6, spent: 1 } }, extra: 0 } });
    await page.goto("./#/reglages");
    await page.getByRole("button", { name: "git reset --hard" }).click();
    await page.getByRole("button", { name: "Confirmer : tout effacer sur tous tes appareils" }).click();
    await expect.poll(() => save.data as Data).toMatchObject({ resets: 1, cards: {}, counts: { by: {}, extra: 0 } });
    await page.goto("./#/notions");
    await expect(gauge).toHaveAttribute("aria-label", "0 sur 5 bonnes réponses avant le prochain debug, 0 en réserve");
  });

  test("session expirée : le menu repropose la sauvegarde, jamais de compte anonyme", async ({ page }) => {
    const save: FakeSave = { rev: 1, data: { schema: 1, resets: 0, grids: played(3) } };
    const server = await fakeSupabase(page, { save, refresh: 400, runs: {} });
    await seed(page, 3, { linked: true, expired: true });
    await page.goto("./");
    await expect.poll(async () => (await stored(page, "online:v1")).expired).toBe(true);
    expect(server.calls.some((c) => c.path === "/auth/v1/signup")).toBe(false);
    expect(await stored(page, "online:v1")).toMatchObject({ expired: true, linked: "google", pseudo: "Zoe", tag: "4821" });
    await openFromMenu(page);
    await expect(page.getByRole("dialog", { name: LABEL })).toContainText("Ta session a expiré.");
    await page.getByRole("button", { name: "Continuer avec Google" }).click();
    await expect(page.locator(".sv-slot").getByRole("status")).toContainText("Progression sauvegardée");
    expect(server.calls.some((c) => c.path === "/auth/v1/signup")).toBe(false);
    expect(await stored(page, "online:v1")).toMatchObject({ session: { access: "jwt-linked" }, pseudo: "Zoe", tag: "4821" });
  });

  test("sauvegarde d'un jeu plus récent : rien n'est écrasé, le menu demande la mise à jour", async ({ page }) => {
    const save: FakeSave = { rev: 4, schema: 99, data: { schema: 99 } };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 3, { linked: true });
    await page.goto("./");
    await page.waitForFunction(() => JSON.parse(localStorage.getItem("merge-conflict:sync:v1") ?? "{}").outdated === true);
    await page.locator(".appnav .ab-av").click();
    await expect(page.getByRole("menuitem").first()).toHaveText(/Mets le jeu à jour pour sauvegarder/);
    expect(save).toMatchObject({ rev: 4, data: { schema: 99 } });
  });

  test("git reset --hard : confirmation « sur tous tes appareils », la sauvegarde repart de zéro", async ({ page }) => {
    const save: FakeSave = { rev: 0 };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 3, { linked: true });
    await page.goto("./#/reglages");
    await expect.poll(() => save.rev).toBe(1);
    await expect(page.locator(".sv-row")).toContainText("✓ Progression sauvegardée");
    await page.getByRole("button", { name: "git reset --hard" }).click();
    await page.getByRole("button", { name: "Confirmer : tout effacer sur tous tes appareils" }).click();
    await expect.poll(() => (save.data as { resets: number }).resets).toBe(1);
    expect((save.data as { grids: object }).grids).toEqual({});
  });

  test("remise à zéro faite sur un autre appareil : elle s'applique ici sans fusion", async ({ page }) => {
    const save: FakeSave = { rev: 0 };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 3, { linked: true });
    await page.goto("./");
    await expect.poll(() => save.rev).toBe(1);
    save.data = { schema: 6, resets: 1, grids: { "git-1": { best: 1, stars: 0, plays: 1 } } };
    save.rev = 2;
    await page.reload();
    await expect.poll(() => stored(page, "progress:v1")).toEqual({ "git-1": { best: 1, stars: 0, plays: 1 } });
  });

  test("animations réduites : pas de carte git push ni de glissement, l'état final tout de suite", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const save: FakeSave = { rev: 0 };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 3);
    await page.goto("./");
    await openFromMenu(page);
    await page.getByRole("button", { name: "Continuer avec Google" }).click();
    await expect(page.locator(".sv-slot").getByRole("status")).toContainText("Progression sauvegardée");
    await expect(page.locator(".sv-card")).toBeHidden();
  });
}
