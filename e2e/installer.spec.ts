import { expect, test, type Page } from "@playwright/test";

// #119 Bouton « Installer l'app » : Android seulement
const ANDROID = "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";

/** Simule la proposition d'installation du navigateur ; renvoie si notre code l'a interceptée. */
const offerInstall = (page: Page, outcome: "accepted" | "dismissed" = "accepted") =>
  page.evaluate((o) => {
    const e = new Event("beforeinstallprompt", { cancelable: true }) as Event & Record<string, unknown>;
    (window as unknown as { prompted: number }).prompted = 0;
    e.prompt = async () => void (window as unknown as { prompted: number }).prompted++;
    e.userChoice = Promise.resolve({ outcome: o });
    window.dispatchEvent(e);
    return e.defaultPrevented;
  }, outcome);

const button = (page: Page) => page.locator(".homenav").getByRole("button", { name: "📲 Installer l'app" });

test.beforeEach(async ({ page }) => page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1")));

test.describe("Android", () => {
  test.use({ userAgent: ANDROID });

  test("pas de bouton tant que le navigateur ne propose pas l'installation", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator(".homenav .install-btn")).toBeHidden();
  });

  test("le bouton ouvre la fenêtre d'installation, puis disparaît", async ({ page }) => {
    await page.goto("./");
    expect(await offerInstall(page)).toBe(true); // le bandeau du navigateur est remplacé par notre bouton
    await expect(button(page)).toBeVisible();
    await button(page).click();
    await expect.poll(() => page.evaluate(() => (window as unknown as { prompted: number }).prompted)).toBe(1);
    await expect(button(page)).toBeHidden();
  });

  test("une fois l'app installée, le bouton disparaît", async ({ page }) => {
    await page.goto("./");
    await offerInstall(page);
    await expect(button(page)).toBeVisible();
    await page.evaluate(() => window.dispatchEvent(new Event("appinstalled")));
    await expect(button(page)).toBeHidden();
  });

  test("le bouton reste disponible en revenant sur l'accueil", async ({ page }) => {
    await page.goto("./");
    await offerInstall(page);
    await page.goto("./#/notions");
    await page.goto("./#/");
    await expect(button(page)).toBeVisible();
  });
});

test.describe("iPhone", () => {
  test.use({ userAgent: IPHONE });
  test("ni bouton, ni interception", async ({ page }) => {
    await page.goto("./");
    expect(await offerInstall(page)).toBe(false);
    await expect(page.locator(".homenav .install-btn")).toBeHidden();
  });
});

test("ordinateur : pas de bouton, le navigateur garde son icône d'installation", async ({ page }) => {
  await page.goto("./");
  expect(await offerInstall(page)).toBe(false);
  await expect(page.locator(".homenav .install-btn")).toBeHidden();
});
