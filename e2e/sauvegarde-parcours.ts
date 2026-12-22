import { expect, test } from "@playwright/test";
import { fakeSupabase, type FakeSave } from "./online-helpers";
import { playToEnd } from "./classement-helpers";
import { LABEL, barButton, originRow, played, seed, stored } from "./sauvegarde-helpers";

/** #405 Les mêmes parcours sur ordinateur et sur téléphone (faux serveur Supabase). */
export function saveJourneys(phone: boolean) {
  test("bouton dès la première grille finie, sur chaque écran, jamais pendant une grille", async ({ page }) => {
    await fakeSupabase(page);
    await seed(page, 0);
    await page.goto("./");
    await expect(page.locator(".gitgraph")).toBeVisible();
    await expect(barButton(page)).toHaveCount(0);
    await page.evaluate((g) => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(g)), played(1));
    await page.reload();
    for (const hash of ["", "#/profil", "#/stickers", "#/stats", "#/reglages", "#/notions", "#/patch-notes"]) {
      await page.goto(`./${hash}`);
      const b = barButton(page);
      await expect(b).toBeVisible();
      const box = (await b.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(48);
      if (phone) expect(box.width).toBe(48);
      else await expect(b).toHaveText(LABEL);
    }
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.goto("./#/poo/1");
    await expect(page.locator(".game")).toBeVisible();
    await expect(page.getByRole("button", { name: LABEL })).toHaveCount(0);
  });

  test("carte à la 3e grille, « Plus tard » la cache jusqu'au grade suivant", async ({ page }) => {
    await fakeSupabase(page);
    await seed(page, 2);
    await page.goto("./");
    await expect(barButton(page)).toBeVisible();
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
    await expect(barButton(page)).toBeVisible();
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
    await barButton(page).click();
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
    await expect(barButton(page)).toBeFocused();
  });

  for (const [provider, path] of [["Google", "/auth/v1/user/identities/authorize"], ["GitHub", "/auth/v1/user/identities/authorize"]] as const)
    test(`connexion ${provider} : même compte, envoi, carte git push, origin rejoint HEAD`, async ({ page }) => {
      const save: FakeSave = { rev: 0 };
      const server = await fakeSupabase(page, { save, runs: {} });
      await seed(page, 3, { extra: { "online:v1": { session: { access: "a", refresh: "r", exp: Date.now() + 3_600_000 }, pseudo: "Zoe", tag: "4821" } } });
      await page.goto("./");
      await expect(originRow(page)).toHaveClass(/gg-init/);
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
      await expect(originRow(page)).toHaveAttribute("data-grid", "3");
      // l'identité est liée au compte anonyme : même pseudo#tag, aucun nouveau compte
      expect(server.calls.find((c) => c.path === path)?.auth).toBe("Bearer a");
      expect(server.calls.some((c) => c.path === "/auth/v1/signup")).toBe(false);
      expect(await stored(page, "online:v1")).toMatchObject({ session: { access: "jwt-linked" }, linked: provider.toLowerCase(), uid: "u-1", pseudo: "Zoe", tag: "4821" });
      expect(Object.keys((save.data as { grids: object }).grids)).toHaveLength(3);
      // Visite suivante : plus rien à l'écran, plus rien à envoyer
      await page.reload();
      await expect(originRow(page)).toHaveAttribute("data-grid", "3");
      await expect(barButton(page)).toHaveCount(0);
      expect(save.rev).toBe(1);
      await page.locator(".ab-me").click();
      await expect(page.getByRole("menuitem").first()).toHaveText(/✓ Progression sauvegardée\s*up to date/);
    });

  for (const [back, text] of [
    ["?error=server_error&error_code=identity_already_exists&error_description=x", "Ce compte Google a déjà une sauvegarde."],
    ["?error=access_denied&error_description=x", "Connexion annulée. Rien n'a changé."],
    ["?error=server_error&error_code=unexpected_failure", "Connexion à Google impossible pour le moment."],
  ] as const)
    test(`connexion refusée : ${text}`, async ({ page }) => {
      await fakeSupabase(page, { save: { rev: 0, back } });
      const account = { session: { access: "a", refresh: "r", exp: Date.now() + 3_600_000 }, pseudo: "Zoe", tag: "4821" };
      await seed(page, 3, { extra: { "online:v1": account } });
      await page.goto("./#/stats");
      await barButton(page).click();
      await page.getByRole("button", { name: "Continuer avec Google" }).click();
      await expect(page.locator(".sv-toast")).toHaveText(text);
      await expect(page).toHaveURL(/\/#\/stats$/);
      await expect(barButton(page)).toBeVisible();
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
    await end.getByRole("link", { name: "Accueil" }).click();
    await expect(page.locator(".sv-toast")).toHaveText("Hors ligne · envoi au retour du réseau");
    await expect(originRow(page)).toHaveClass(/gg-init/);
    await page.locator(".ab-me").click();
    await expect(page.getByRole("menuitem").first()).toHaveText(/↑ 1 grille à envoyer/);
    await page.keyboard.press("Escape");
    save.down = false;
    await page.evaluate(() => window.dispatchEvent(new Event("online")));
    await expect.poll(() => save.rev).toBeGreaterThan(1);
    await expect(originRow(page)).not.toHaveClass(/gg-init/);
    expect(Object.keys((save.data as { grids: object }).grids)).toHaveLength(1);
  });

  test("un autre appareil a écrit : fusion sans rien perdre, l'accueil se met à jour", async ({ page }) => {
    const other = { schema: 1, resets: 0, grids: { "git-1": { best: 500, stars: 2, plays: 3 }, "poo-1": { best: 100, stars: 1, plays: 9 } }, unlocked: { git: ["COMMIT"] }, grade: 1 };
    const save: FakeSave = { rev: 7, data: other };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 2, { linked: true });
    await page.goto("./");
    await expect.poll(() => save.rev).toBe(8);
    const local = await stored(page, "progress:v1");
    expect(local).toEqual({ "git-1": { best: 500, stars: 2, plays: 3 }, "poo-1": { best: 900, stars: 3, plays: 9 }, "poo-1-2": played(2)["poo-1-2"] });
    expect((save.data as { grids: object }).grids).toEqual(local);
    expect(await stored(page, "grade-seen:v2")).toBe(1);
    await page.locator(".ab-me").click();
    await expect(page.getByRole("menuitem", { name: /Stats/ })).toContainText("2/"); // Stats compte la première grille de chaque niveau
  });

  test("session expirée : le bouton revient, jamais de compte anonyme", async ({ page }) => {
    const save: FakeSave = { rev: 1, data: { schema: 1, resets: 0, grids: played(3) } };
    const server = await fakeSupabase(page, { save, refresh: 400, runs: {} });
    await seed(page, 3, { linked: true, expired: true });
    await page.goto("./");
    await expect(barButton(page)).toBeVisible();
    expect(server.calls.some((c) => c.path === "/auth/v1/signup")).toBe(false);
    expect(await stored(page, "online:v1")).toMatchObject({ expired: true, linked: "google", pseudo: "Zoe", tag: "4821" });
    await barButton(page).click();
    await expect(page.getByRole("dialog", { name: LABEL })).toContainText("Ta session a expiré.");
    await page.getByRole("button", { name: "Continuer avec Google" }).click();
    await expect(page.locator(".sv-slot").getByRole("status")).toContainText("Progression sauvegardée");
    expect(server.calls.some((c) => c.path === "/auth/v1/signup")).toBe(false);
    expect(await stored(page, "online:v1")).toMatchObject({ session: { access: "jwt-linked" }, pseudo: "Zoe", tag: "4821" });
  });

  test("sauvegarde d'un jeu plus récent : rien n'est écrasé, le menu demande la mise à jour", async ({ page }) => {
    const save: FakeSave = { rev: 4, schema: 2, data: { schema: 2 } };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 3, { linked: true });
    await page.goto("./");
    await page.waitForFunction(() => JSON.parse(localStorage.getItem("merge-conflict:sync:v1") ?? "{}").outdated === true);
    await page.locator(".ab-me").click();
    await expect(page.getByRole("menuitem").first()).toHaveText(/Mets le jeu à jour pour sauvegarder/);
    expect(save).toMatchObject({ rev: 4, data: { schema: 2 } });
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
    save.data = { schema: 1, resets: 1, grids: { "git-1": { best: 1, stars: 0, plays: 1 } } };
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
    await barButton(page).click();
    await page.getByRole("button", { name: "Continuer avec Google" }).click();
    await expect(page.locator(".sv-slot").getByRole("status")).toContainText("Progression sauvegardée");
    await expect(page.locator(".sv-card")).toBeHidden();
    await expect(originRow(page)).toHaveAttribute("data-grid", "3");
    expect(await page.locator(".gg-origin").evaluate((e) => e.getAnimations().length)).toBe(0);
  });
}
