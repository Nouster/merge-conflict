import { expect, test } from "@playwright/test";
import { loadGrid } from "./helpers";

// #13 Page d'introduction : conflit résolu → grille MERGE / GIT / CONFLICT → PR validée
test.describe("#13 Introduction", () => {
  test("se déroule en entier puis laisse la place à l'accueil", async ({ page }) => {
    await page.goto("./");
    const intro = page.locator(".intro");
    await expect(intro).toBeVisible();
    await expect(intro.locator(".il.ours")).toHaveText("<<<<<<< HEAD");
    await expect(intro.locator(".il.theirs")).toHaveText(">>>>>>> feature/ghost");
    // Les marqueurs sont supprimés, la grille de mots croisés se forme
    await expect(intro.locator(".il.del")).toHaveCount(3);
    await expect(intro.locator(".icell")).toHaveCount(5 + 1 + 8);
    await expect(intro.locator(".igrid")).toHaveText(/MERGE.*I.*CONFLICT/s);
    await expect(intro.locator(".icell.git")).toHaveCount(3);
    await expect(intro.locator(".icell.cross")).toHaveCount(2);
    await expect(intro.locator(".itag")).toHaveClass(/show/);
    // La pull request est validée
    await expect(intro.locator(".icheck.ok")).toHaveCount(3);
    await expect(intro.locator(".iapproved")).toHaveClass(/show/);
    await expect(intro.locator(".ipill")).toHaveText("Merged");
    await expect(intro.locator(".iplay")).toHaveClass(/show/);
    // Puis l'accueil
    await expect(intro).toHaveCount(0);
    await expect(page.locator("a.level").first()).toBeVisible();
    await page.locator("a.level").first().click();
    await expect(page.locator(".grid")).toBeVisible();
  });

  test("une seule fois par visite", async ({ page }) => {
    await page.goto("./");
    await page.locator(".iskip").click();
    await expect(page.locator(".intro")).toHaveCount(0);
    await page.reload();
    await page.waitForTimeout(300);
    await expect(page.locator(".intro")).toHaveCount(0);
  });

  test("« Passer », un clic ou une touche l'arrêtent tout de suite", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator(".intro")).toBeVisible();
    await page.locator(".iskip").click();
    await expect(page.locator(".intro")).toHaveCount(0);

    await page.goto("./?intro");
    await expect(page.locator(".intro")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(page.locator(".intro")).toHaveCount(0);

    await page.goto("./?intro");
    await expect(page.locator(".intro")).toBeVisible();
    await page.mouse.click(20, 20);
    await expect(page.locator(".intro")).toHaveCount(0);
  });

  test("pas d'intro sur un lien direct vers une grille", async ({ page }) => {
    const g = loadGrid("poo", 1);
    await page.goto(`./#/${g.theme}/${g.level}`);
    await expect(page.locator(".grid")).toBeVisible();
    await page.waitForTimeout(300);
    await expect(page.locator(".intro")).toHaveCount(0);
  });

  test("changer de page pendant l'intro l'arrête", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator(".intro")).toBeVisible();
    await page.evaluate(() => (location.hash = "#/poo/1"));
    await expect(page.locator(".intro")).toHaveCount(0);
    await expect(page.locator(".grid")).toBeVisible();
  });

  test("?intro la rejoue même si elle a déjà été vue", async ({ page }) => {
    await page.goto("./");
    await page.locator(".iskip").click();
    await page.goto("./?intro");
    await expect(page.locator(".intro")).toBeVisible();
  });
});

test.describe("#13 Introduction et « réduire les animations »", () => {
  test.use({ reducedMotion: "reduce" });

  test("pas d'intro", async ({ page }) => {
    await page.goto("./");
    await page.waitForTimeout(300);
    await expect(page.locator(".intro")).toHaveCount(0);
    await expect(page.locator("a.level").first()).toBeVisible();
  });
});
