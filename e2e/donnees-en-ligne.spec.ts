import { expect, test } from "@playwright/test";
import { fakeSupabase } from "./online-helpers";

// #346 Réglages · données en ligne : compte anonyme ghost#NNNN sans rien demander, suppression des données
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

test("un nouveau joueur reçoit un compte anonyme et ghost#NNNN sans rien demander", async ({ page }) => {
  const server = await fakeSupabase(page);
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-online-handle")).toHaveText("ghost#4821");
  expect(server.calls.map((c) => c.path)).toEqual(["/auth/v1/signup", "/rest/v1/rpc/set_pseudo"]);
  expect(server.calls[1]).toMatchObject({ body: { p_pseudo: "ghost" }, auth: "Bearer jwt-1" });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator(".pf-online-danger small")).toHaveText("Efface tes données en ligne. Ta progression locale reste.");
  // Visite suivante : le compte est gardé, aucun nouvel envoi
  await page.reload();
  await expect(page.locator(".pf-online-handle")).toHaveText("ghost#4821");
  expect(server.calls).toHaveLength(2);
});

test("le pseudo en ligne vient du nom de profil", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:profile:v1", JSON.stringify({ name: "Zoé Martin" })));
  const server = await fakeSupabase(page);
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-online-handle")).toHaveText("Zoe_Martin#4821");
  expect(server.calls[1].body).toEqual({ p_pseudo: "Zoe_Martin" });
});

test("supprimer mes données en ligne : confirmation, effacement serveur, progression locale gardée", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ "git-1": { best: 900, stars: 2 } })));
  const server = await fakeSupabase(page);
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-online-handle")).toHaveText("ghost#4821");

  const del = page.getByRole("button", { name: "Supprimer mes données en ligne" });
  await del.click();
  const dialog = page.getByRole("alertdialog", { name: /Supprimer tes données en ligne/ });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  expect(server.calls.some((c) => c.path.endsWith("delete_me"))).toBe(false);

  await del.click();
  await dialog.getByRole("button", { name: "Supprimer" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Données en ligne supprimées" })).toBeVisible();
  await expect(page.locator(".pf-online-handle")).toHaveText("—");
  expect(server.calls.at(-1)).toMatchObject({ path: "/rest/v1/rpc/delete_me", auth: "Bearer jwt-1" });
  expect(await page.evaluate(() => localStorage.getItem("merge-conflict:progress:v1"))).toContain("git-1");

  // Après suppression, rouvrir les Réglages ne recrée pas de compte
  const before = server.calls.length;
  await page.reload();
  await expect(page.locator(".pf-online-handle")).toHaveText("—");
  expect(server.calls).toHaveLength(before);
});

test("serveur injoignable : rien n'est effacé et le joueur est prévenu", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("merge-conflict:online:v1", JSON.stringify({ session: { access: "a", refresh: "r", exp: Date.now() + 3_600_000 }, pseudo: "ghost", tag: "1234" })),
  );
  await fakeSupabase(page, { down: true });
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-online-handle")).toHaveText("ghost#1234");
  await page.getByRole("button", { name: "Supprimer mes données en ligne" }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "Supprimer" }).click();
  await expect(page.locator(".pf-online-out")).toHaveText(/rien n'a été supprimé/);
  await expect(page.locator(".pf-online-handle")).toHaveText("ghost#1234");
});

test("sans autorisation du test, aucune requête ne part vers le serveur", async ({ page }) => {
  let hits = 0;
  await page.route("https://*.supabase.co/**", (r) => (hits++, r.abort()));
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-online-handle")).toHaveText("hors ligne");
  expect(hits).toBe(0);
});

test("#356 nom de profil réservé : ghost#NNNN et un message court qui dit pourquoi", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:profile:v1", JSON.stringify({ name: "Momo" })));
  const server = await fakeSupabase(page);
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-online-handle")).toHaveText("ghost#4821");
  expect(server.calls[1].body).toEqual({ p_pseudo: "ghost" });
  await expect(page.locator(".pf-online-why")).toHaveText("Ce nom ne peut pas être utilisé en ligne : tu apparais en ghost. Changer de nom");
  await page.locator(".pf-online-why").getByRole("link", { name: "Changer de nom" }).click();
  await expect(page).toHaveURL(/#\/profil$/);
});

test("#356 nom accepté ou absent : pas de message", async ({ page }) => {
  await fakeSupabase(page);
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-online-handle")).toHaveText("ghost#4821");
  await expect(page.locator(".pf-online-why")).toHaveCount(0);
});

test("les réglages mènent à la politique de confidentialité", async ({ page }) => {
  await fakeSupabase(page);
  await page.goto("./#/reglages");
  await page.getByRole("link", { name: "Confidentialité" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Politique de confidentialité" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Ajuster la difficulté des grilles" })).toBeVisible();
  await page.getByRole("link", { name: "← Retour au jeu" }).click();
  await expect(page.locator(".gitgraph")).toBeVisible();
});

test("session expirée : la suppression n'annonce pas de succès et demande de se reconnecter", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:online:v1", JSON.stringify({ linked: "github", uid: "u1", expired: true, pseudo: "ghost", tag: "1234" })));
  const server = await fakeSupabase(page);
  await page.goto("./#/reglages");
  await page.getByRole("button", { name: "Supprimer mes données en ligne" }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "Supprimer" }).click();
  await expect(page.locator(".pf-online-out")).toHaveText(/Session expirée : rien n'a été supprimé/);
  expect(server.calls.map((c) => c.path)).not.toContain("/rest/v1/rpc/delete_me");
});

test("l'accueil a aussi un lien vers la politique de confidentialité", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("link", { name: "Confidentialité" })).toHaveAttribute("href", "./confidentialite.html");
});
