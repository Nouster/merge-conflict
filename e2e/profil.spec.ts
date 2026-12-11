import { expect, test, type Page } from "@playwright/test";

// #99 Profil du joueur : pseudo et avatar
const KEY = "merge-conflict:profile:v1";
const skipIntro = (page: Page) => page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));

/** Une image PNG non carrée (300 × 200) fabriquée par le navigateur. */
async function png(page: Page) {
  const b64 = await page.evaluate(() => {
    const c = document.createElement("canvas");
    c.width = 300;
    c.height = 200;
    const x = c.getContext("2d")!;
    x.fillStyle = "#e33";
    x.fillRect(0, 0, 300, 200);
    return c.toDataURL("image/png").split(",")[1];
  });
  return { name: "moi.png", mimeType: "image/png", buffer: Buffer.from(b64, "base64") };
}

test.beforeEach(async ({ page }) => skipIntro(page));

test("nouveau joueur : ghost, identicon et rappel « Author identity unknown »", async ({ page }) => {
  await page.goto("./#/");
  const chip = page.locator(".ab-me .ab-name");
  await expect(chip).toHaveText("ghost");
  await expect(page.locator(".ab-me .identicon")).toBeVisible();
  await expect(page.locator(".identity")).toContainText("Author identity unknown");
  await page.locator(".identity").getByRole("link", { name: "git config user.name" }).click();
  await expect(page).toHaveURL(/#\/profil$/);
  await expect(page.locator(".pf-file")).toHaveText("~/.gitconfig");
});

test("pseudo : 20 caractères au plus, gardé, affiché dans le header, le rappel disparaît", async ({ page }) => {
  await page.goto("./#/profil");
  const input = page.getByLabel("name =");
  await expect(input).toHaveAttribute("placeholder", "ghost");
  await input.fill("Nouster");
  await expect(page.locator(".pf-count")).toHaveText("7/20");
  await input.fill("abcdefghijklmnopqrstuvwxyz");
  await expect(input).toHaveValue("abcdefghijklmnopqrst");
  await expect(page.locator(".pf-count")).toHaveText("20/20");
  await input.fill(" Nouster   le dev ");
  await input.blur();
  await expect(input).toHaveValue("Nouster le dev");
  expect(JSON.parse((await page.evaluate((k) => localStorage.getItem(k), KEY))!).name).toBe("Nouster le dev");
  await page.goto("./#/");
  await expect(page.locator(".ab-me .ab-name")).toHaveText("Nouster le dev");
  await expect(page.locator(".identity")).toHaveCount(0);
  await page.reload();
  await expect(page.locator(".ab-me .ab-name")).toHaveText("Nouster le dev");
});

test("avatar : image recadrée en carré 128 px, gardée, puis retirée", async ({ page }) => {
  await page.goto("./#/profil");
  await expect(page.locator(".pf-avatar .identicon")).toBeVisible();
  await page.locator("#pf-file").setInputFiles(await png(page));
  const img = page.locator(".pf-avatar img");
  await expect(img).toBeVisible();
  const size = await img.evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight, el.src.length]);
  expect(size[0]).toBe(128);
  expect(size[1]).toBe(128);
  expect(size[2]).toBeLessThan(40_000);
  await page.reload();
  await expect(page.locator(".pf-avatar img")).toBeVisible();
  await page.goto("./#/");
  await expect(page.locator(".ab-me img")).toBeVisible();
  await page.goto("./#/profil");
  await page.getByRole("button", { name: "Retirer" }).click();
  await expect(page.locator(".pf-avatar .identicon")).toBeVisible();
  await expect(page.getByRole("button", { name: "Choisir une image…" })).toBeVisible();
});

test("un fichier qui n'est pas une image affiche une erreur, sans rien casser", async ({ page }) => {
  await page.goto("./#/profil");
  await page.locator("#pf-file").setInputFiles({ name: "x.png", mimeType: "image/png", buffer: Buffer.from("pas une image") });
  await expect(page.locator(".pf-err")).toContainText("Impossible de lire cette image");
  await expect(page.locator(".pf-avatar .identicon")).toBeVisible();
});

test("l'identicon dépend du pseudo", async ({ page }) => {
  await page.goto("./#/profil");
  const shape = () => page.locator(".pf-avatar .identicon").innerHTML();
  const ghost = await shape();
  await page.getByLabel("name =").fill("Nouster");
  await expect.poll(shape).not.toBe(ghost);
});
