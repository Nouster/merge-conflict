import { expect, test } from "@playwright/test";

// Au doigt, Safari iOS n'autorise le son qu'à la fin du toucher ou au clic, pas au pointerdown.
// On reproduit cette règle : le contexte audio ne repart que pendant un clic.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { __ctxs: AudioContext[]; __inClick: boolean };
    w.__ctxs = [];
    w.__inClick = false;
    window.addEventListener("click", () => {
      w.__inClick = true;
      setTimeout(() => (w.__inClick = false));
    }, true);
    const Base = window.AudioContext;
    const resume = Base.prototype.resume;
    Base.prototype.resume = function (this: AudioContext) {
      return w.__inClick ? resume.call(this) : Promise.resolve();
    };
    window.AudioContext = class extends Base {
      constructor(o?: AudioContextOptions) {
        super(o);
        void this.suspend();
        w.__ctxs.push(this);
      }
    };
  });
});

const state = (page: import("@playwright/test").Page) => page.evaluate(() => (window as unknown as { __ctxs: AudioContext[] }).__ctxs.map((c) => c.state));

test("la musique d'accueil part au toucher de « Jouer → », même si pointerdown n'autorise pas le son", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".iplay")).toHaveClass(/show/, { timeout: 8000 });
  await page.locator(".iplay").tap();
  await expect(page.locator(".intro")).toHaveCount(0);
  await expect.poll(() => state(page)).toEqual(["running"]);
  const track = await page.evaluate(() => (window as unknown as { __mcSound: { music: { track: string | null } } }).__mcSound.music.track);
  expect(track).toBe("home");
});

test("sans intro : le premier toucher sur l'accueil lance la musique", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/");
  await expect(page.locator("a.level").first()).toBeVisible();
  await page.locator("h1").tap();
  await expect.poll(() => state(page)).toEqual(["running"]);
});
