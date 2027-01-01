import { expect, test, type Page } from "@playwright/test";
import { fakeSupabase, DUEL_OPPONENTS, type FakeSave, type FakeServer } from "./online-helpers";
import { barButton, openFromMenu, played, seed, stored } from "./sauvegarde-helpers";

const ANON = { session: { access: "a", refresh: "r", exp: Date.now() + 3_600_000 }, pseudo: "Zoe", tag: "4821" };
const rec = { best: 500, stars: 2, plays: 3 };
/** Le compte : 4 grilles dont une déjà jouée sur l'appareil, le pseudo Kira, HEAD sur git-1. */
const account = () => ({
  schema: 6, resets: 2, grade: 1, // #633 barème v5 : un compte au format 5 perdrait ses records
  grids: { "git-1": rec, "git-1-2": rec, "sql-1": rec, "poo-1": { best: 100, stars: 1, plays: 9 } },
  unlocked: { git: ["COMMIT"] },
  choices: { name: { v: "Kira", at: 5 }, head: { v: "git-1-2", at: 5 } },
});
const paths = (s: FakeServer) => s.calls.map((c) => c.path.split("/").pop());
const restore = (page: Page) => page.getByRole("button", { name: "J'ai déjà une sauvegarde" });
/** Le menu de l'avatar ouvre la feuille, qui propose de retrouver une sauvegarde. */
const openRestore = async (page: Page) => {
  await openFromMenu(page);
  await restore(page).click();
};
const signIn = async (page: Page, provider = "Google") => {
  await openRestore(page);
  const sheet = page.getByRole("dialog", { name: "Retrouver ta progression" });
  await expect(sheet).toContainText("Choisis le compte que tu as utilisé sur ton autre appareil.");
  await sheet.getByRole("button", { name: `Continuer avec ${provider}` }).click();
};
const PULLED = "$ git pull ✓ Progression récupérée";
const pulled = (page: Page) => page.locator(".sv-toast.git");
const fits = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

/** #406 Les mêmes parcours sur ordinateur et sur téléphone (faux serveur Supabase). */
export function secondDevice(phone: boolean) {
  test("appareil neuf : « J'ai déjà une sauvegarde », tout revient sans question, puis reprendre", async ({ page }) => {
    const save: FakeSave = { rev: 7, data: account() };
    const server = await fakeSupabase(page, { save, runs: {} });
    await seed(page, 0, { extra: { "onboarding:v1": { init: "skipped" }, "profile:v1": {} } });
    await page.goto("./");
    // Plus de bouton sur l'accueil ni dans la barre (#499) : le menu de l'avatar est le seul accès
    await expect(restore(page)).toHaveCount(0);
    await expect(barButton(page)).toHaveCount(0);
    await signIn(page);
    await expect(pulled(page)).toHaveText(PULLED);
    await fits(page);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    expect(Object.keys(await stored(page, "progress:v1")).sort()).toEqual(["git-1", "git-1-2", "poo-1", "sql-1"]);
    expect(await stored(page, "profile:v1")).toMatchObject({ name: "Kira" });
    // Connexion simple : ni compte anonyme créé, ni identité liée, ni question
    expect(paths(server)).not.toContain("signup");
    expect(server.calls.some((c) => c.path.includes("identities"))).toBe(false);
    await expect(page.getByText("Fusionner avec ton compte ?")).toHaveCount(0);
    await expect(restore(page)).toHaveCount(0);
    // Le message s'efface seul et le joueur reste sur l'accueil
    await expect(pulled(page)).toHaveCount(0);
    await expect(page.locator(".gitgraph")).toBeVisible();
  });

  test("appareil déjà joué : « Fusionner » garde le meilleur des deux et emporte runs et duels", async ({ page }) => {
    const save: FakeSave = { rev: 7, data: account() };
    const server = await fakeSupabase(page, { save, runs: {} });
    await seed(page, 2, { extra: { "online:v1": ANON } });
    await page.goto("./");
    await signIn(page);
    const ask = page.getByRole("dialog", { name: "Fusionner avec ton compte ?" });
    await expect(ask.locator(".sv-counts div")).toHaveText([/^4grilles surton compte$/, /^2grilles surcet appareil$/, /^5grilles aprèsla fusion$/]);
    await fits(page);
    for (const b of await ask.getByRole("button").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    // Tant que rien n'est choisi, rien ne change, même après un rechargement
    expect(await stored(page, "online:v1")).toEqual(ANON);
    expect(await stored(page, "progress:v1")).toEqual(played(2));
    await page.reload();
    await ask.getByRole("button", { name: "Fusionner" }).click();
    await expect(pulled(page)).toHaveText(PULLED);
    const local = await stored(page, "progress:v1");
    expect(local["poo-1"]).toEqual({ best: 900, stars: 3, plays: 9 });
    expect(save.rev).toBe(8);
    expect((save.data as { grids: object; resets: number }).grids).toEqual(local);
    expect((save.data as { resets: number }).resets).toBe(2);
    expect(server.calls.find((c) => c.path.endsWith("create_ticket"))?.auth).toBe("Bearer a");
    expect(server.calls.find((c) => c.path.endsWith("claim_ticket"))).toMatchObject({ body: { p_token: "ticket-1" }, auth: "Bearer jwt-linked" });
    expect(await stored(page, "online:v1")).toMatchObject({ session: { access: "jwt-linked" }, linked: "google", uid: "u-1", pseudo: "Kira" });
    await expect(barButton(page)).toHaveCount(0);
  });

  test("« Garder seulement mon compte » : l'appareil prend la progression du compte, rien n'est transféré", async ({ page }) => {
    const save: FakeSave = { rev: 7, data: account() };
    const server = await fakeSupabase(page, { save, runs: {} });
    await seed(page, 2, { extra: { "online:v1": ANON } });
    await page.goto("./");
    await signIn(page, "GitHub");
    await page.getByRole("button", { name: "Garder seulement mon compte" }).click();
    await expect(pulled(page)).toHaveText(PULLED);
    expect(await stored(page, "progress:v1")).toEqual(account().grids);
    expect(Object.keys((save.data as { grids: object }).grids)).toHaveLength(4);
    expect(paths(server)).not.toContain("create_ticket");
    expect(await stored(page, "online:v1")).toMatchObject({ linked: "github", uid: "u-1" });
  });

  test("annuler ou serveur en panne : rien ne change", async ({ page }) => {
    const save: FakeSave = { rev: 7, data: account(), ticket: 503 };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 2, { extra: { "online:v1": ANON } });
    await page.goto("./");
    await signIn(page);
    const ask = page.getByRole("dialog", { name: "Fusionner avec ton compte ?" });
    await ask.getByRole("button", { name: "Fusionner" }).click();
    await expect(ask.getByRole("status")).toHaveText("Serveur injoignable : rien n'a changé. Réessaie.");
    expect(await stored(page, "online:v1")).toEqual(ANON);
    await page.keyboard.press("Escape");
    await expect(ask).toHaveCount(0);
    await expect(page.locator(".sv-toast")).toHaveText("Connexion annulée. Rien n'a changé.");
    expect(await stored(page, "progress:v1")).toEqual(played(2));
    expect(await stored(page, "online:v1")).toEqual(ANON);
    expect(save.rev).toBe(7);
    await page.reload();
    await expect(page.locator(".gitgraph")).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("« Sauvegarder » avec un compte qui a déjà une sauvegarde : il propose de la retrouver", async ({ page }) => {
    const save: FakeSave = { rev: 7, data: account(), back: "?error=server_error&error_code=identity_already_exists&error_description=x" };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 3, { extra: { "online:v1": ANON } });
    await page.goto("./#/stats");
    await openFromMenu(page);
    await page.getByRole("button", { name: "Continuer avec Google" }).click();
    const sheet = page.getByRole("dialog", { name: "Retrouver ta progression" });
    await expect(sheet).toContainText("Ce compte Google a déjà une sauvegarde. Continue avec Google pour la retrouver ici.");
    await expect(page).toHaveURL(/\/#\/stats$/);
    expect(await stored(page, "online:v1")).toEqual(ANON);
    save.back = undefined;
    await sheet.getByRole("button", { name: "Continuer avec Google" }).click();
    await expect(page.getByRole("dialog", { name: "Fusionner avec ton compte ?" })).toBeVisible();
  });

  test("compte sans sauvegarde : « Nouveau compte », l'autre bouton ou le garder", async ({ page }) => {
    const save: FakeSave = { rev: 0 };
    const server = await fakeSupabase(page, { save, runs: {} });
    await seed(page, 2, { extra: { "online:v1": ANON } });
    await page.goto("./");
    await signIn(page);
    const ask = page.getByRole("dialog", { name: "Nouveau compte" });
    await expect(ask).toContainText("Aucune sauvegarde sur ce compte Google.");
    await expect(ask).toContainText("Tu as joué avec GitHub ?");
    // #433 Boutons aux couleurs des fournisseurs, l'autre compte en premier
    await expect(ask.locator(".sv-go.brand")).toHaveText(["Continuer avec GitHub", "Continuer avec Googlegarder ce nouveau compte"]);
    await expect(ask.getByRole("button", { name: /Google/ })).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(ask.getByRole("button", { name: "Continuer avec GitHub" })).toHaveCSS("background-color", "rgb(36, 41, 47)");
    expect((await ask.getByRole("button", { name: /Google/ }).boundingBox())!.height).toBeGreaterThanOrEqual(48);
    await ask.getByRole("button", { name: "Continuer avec GitHub" }).click();
    await expect(ask).toContainText("Aucune sauvegarde sur ce compte GitHub.");
    expect(save.rev).toBe(0);
    await ask.getByRole("button", { name: "garder ce nouveau compte" }).click();
    await expect.poll(() => save.rev).toBe(1);
    expect(paths(server)).toContain("claim_ticket");
    expect((save.data as { grids: object }).grids).toEqual(played(2));
    expect(await stored(page, "online:v1")).toMatchObject({ linked: "github" });
  });

  test("session expirée, puis connexion à un autre compte : la question est posée avant de mélanger", async ({ page }) => {
    const save: FakeSave = { rev: 7, data: account(), uid: "u-2" };
    const server = await fakeSupabase(page, { save, refresh: 400, runs: {} });
    await seed(page, 3, { linked: true, expired: true });
    await page.goto("./");
    await openFromMenu(page);
    await page.getByRole("button", { name: "Continuer avec Google" }).click();
    await page.getByRole("dialog", { name: "Fusionner avec ton compte ?" }).getByRole("button", { name: "Fusionner" }).click();
    await expect(pulled(page)).toHaveText(PULLED);
    expect(paths(server)).not.toContain("create_ticket"); // un compte connecté ne se transfère pas
    expect(await stored(page, "online:v1")).toMatchObject({ uid: "u-2" });
  });

  test("Se déconnecter : envoie ce qui reste, puis l'appareil repart de zéro (volume gardé)", async ({ page }) => {
    const save: FakeSave = { rev: 0 };
    const server = await fakeSupabase(page, { save, runs: {} });
    await seed(page, 3, { linked: true, extra: { "sound:v1": { volume: 0.2, hinted: true } } });
    await page.goto("./#/reglages");
    await expect.poll(() => save.rev).toBe(1);
    await page.evaluate((g) => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(g)), played(4));
    const open = page.locator(".sv-signout").getByRole("button", { name: "Se déconnecter" });
    await open.click();
    const ask = page.getByRole("dialog", { name: "Se déconnecter ?" });
    await expect(ask).toContainText("Ta progression reste sur ton compte. Cet appareil repart de zéro.");
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
    await open.click();
    await ask.getByRole("button", { name: "Se déconnecter" }).click();
    await expect.poll(() => stored(page, "progress:v1")).toBeNull();
    expect(Object.keys((save.data as { grids: object }).grids)).toHaveLength(4);
    expect(await stored(page, "sound:v1")).toMatchObject({ volume: 0.2 });
    expect((await stored(page, "online:v1"))?.linked).toBeUndefined();
    expect(paths(server)).toContain("logout");
    await expect(page).toHaveURL(/#\/(init)?$/);
  });

  test("Se déconnecter hors ligne : bloqué s'il reste une grille à envoyer", async ({ page }) => {
    const save: FakeSave = { rev: 0 };
    await fakeSupabase(page, { save, runs: {} });
    await seed(page, 3, { linked: true });
    await page.goto("./#/reglages");
    await expect.poll(() => save.rev).toBe(1);
    save.down = true;
    await page.evaluate((g) => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(g)), played(4));
    await page.locator(".sv-signout").getByRole("button").click();
    const ask = page.getByRole("dialog", { name: "Se déconnecter ?" });
    await ask.getByRole("button", { name: "Se déconnecter" }).click();
    await expect(ask.getByRole("status")).toHaveText("1 grille pas encore envoyée : te déconnecter maintenant la perdrait. Réessaie au retour du réseau.");
    expect(await stored(page, "progress:v1")).toEqual(played(4));
    expect(await stored(page, "online:v1")).toMatchObject({ linked: "google" });
    await fits(page);
  });

  test("✓ Verified : adversaires et joueur connectés, jamais le fournisseur", async ({ page }) => {
    const opponents = DUEL_OPPONENTS.map((o, i) => ({ ...o, verified: i === 0 }));
    await fakeSupabase(page, { save: { rev: 0 }, runs: { duel: { opponents } } });
    await seed(page, 3, { linked: true });
    await page.goto("./");
    await page.locator(".appnav .ab-av").click();
    await page.getByRole("menuitem", { name: "Classement" }).click();
    const kira = page.getByRole("button", { name: "kira#4242, compte vérifié, 3 victoires, 2 défaites" });
    await expect(kira).toContainText("✓ Verified");
    await expect(page.locator(".lb-rv .lb-ok")).toHaveCount(1);
    await fits(page);
    await kira.click();
    await expect(page.getByRole("group", { name: "Toi, compte vérifié 3, kira#4242, compte vérifié 2" }).locator(".lb-ok")).toHaveCount(2);
  });

  test("rien de neuf sur le compte : « Already up to date. »", async ({ page }) => {
    await fakeSupabase(page, { save: { rev: 7, data: account() }, runs: {} });
    await seed(page, 0, { extra: { "onboarding:v1": { init: "skipped" }, "progress:v1": account().grids, "notions:v1": account().unlocked } });
    await page.goto("./");
    await signIn(page);
    await page.getByRole("button", { name: "Fusionner" }).click();
    await expect(pulled(page)).toHaveText("Already up to date.");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
}
