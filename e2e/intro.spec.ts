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
    // #221 Elle attend « Jouer → » (le geste qui autorise le son), sans partir seule
    await expect(intro.locator(".iplay")).toBeFocused();
    await page.waitForTimeout(1500);
    await expect(intro).toBeVisible();
    await intro.locator(".iplay").click();
    // Puis l'accueil
    await expect(intro).toHaveCount(0);
    await expect(page.locator(".gg-dot").first()).toBeVisible();
    await page.locator(".gg-dot").first().click();
    await expect(page.locator(".grid")).toBeVisible();
  });

  test("#221 la musique de l'accueil part dès la fin de l'intro, qu'on la regarde ou qu'on la passe", async ({ page }) => {
    const track = () => page.evaluate(() => (window as unknown as { __mcSound: { music: { track: string | null } } }).__mcSound.music.track);
    // Regardée jusqu'au bout, puis « Jouer → »
    await page.goto("./");
    await expect(page.locator(".iplay")).toHaveClass(/show/, { timeout: 8000 });
    await page.locator(".iplay").click();
    await expect(page.locator(".gg-dot").first()).toBeVisible();
    await expect.poll(track).toBe("home");
    // Passée au clavier
    await page.goto("./?intro");
    await page.reload();
    await expect(page.locator(".intro")).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page.locator(".intro")).toHaveCount(0);
    await expect.poll(track).toBe("home");
  });

  test("#712 « $ jouer » : bouton terminal dans la carte, contour de focus seulement au clavier", async ({ page }) => {
    await page.goto("./");
    const intro = page.locator(".intro");
    const play = intro.getByRole("button", { name: "jouer", exact: true });
    await expect(play).toHaveClass(/show/, { timeout: 8000 });
    await expect(play).toHaveText("$ jouer");
    await expect(intro.locator(".itag")).toHaveText("Des mots croisés pour développeurs");
    // Même taille et même place que l'ancien bouton
    await play.evaluate((el) => Promise.all(el.getAnimations().map((x) => x.finished))); // après son apparition
    const box = await play.evaluate((el) => {
      const card = el.closest(".ipr") as HTMLElement;
      return { w: (el as HTMLElement).offsetWidth, h: (el as HTMLElement).offsetHeight, x: (el as HTMLElement).getBoundingClientRect().left - card.getBoundingClientRect().left };
    });
    expect(Math.abs(box.w - 96)).toBeLessThanOrEqual(2);
    expect(box.h).toBe(44);
    expect(box.x).toBeLessThan(20);
    // Il a le focus sans le montrer, Tab le montre puis passe à « Passer »
    await expect(play).toBeFocused();
    await expect(play).toHaveCSS("outline-style", "none");
    await page.keyboard.press("Tab");
    await expect(play).toBeFocused();
    await expect(play).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Tab");
    await expect(intro.locator(".iskip")).toBeFocused();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(intro).toHaveClass(/go/);
    await expect(intro).toHaveCount(0);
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
    await expect(page.locator(".gg-dot").first()).toBeVisible();
  });
});
