import { expect, type Page } from "@playwright/test";
import { loadGrid, open, openMerge, ordered, solveWord } from "./helpers";

// Inventaire des incohérences, troisième passage

const seed = (page: Page, entries: Record<string, unknown> = {}) =>
  page.addInitScript((e) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    for (const [k, v] of Object.entries(e)) if (!localStorage.getItem(`merge-conflict:${k}`)) localStorage.setItem(`merge-conflict:${k}`, JSON.stringify(v));
  }, entries);

export async function solderFills(page: Page) {
  await seed(page, { "progress:v1": { "git-1": { best: 100_000, plays: 1 } } });
  await page.goto("./#/setup");
  await page.locator(".su-mobo").getByRole("button", { name: /^Clavier :/ }).click();
  await page.locator('.su-tray .notion[data-id="prod"]').click();
  await page.locator(".su-buy").hover();
  await page.mouse.down();
  await expect.poll(() => page.locator(".su-fill").evaluate((e) => e.getBoundingClientRect().width)).toBeGreaterThan(20);
  await page.mouse.up();
}

export async function newDay(page: Page) {
  await page.clock.install({ time: new Date(2027, 0, 5, 23, 59, 0) });
  await seed(page);
  await page.goto("./#/daily");
  const names = () => page.locator("main.dl").innerText();
  const before = await names();
  await page.clock.fastForward("02:00");
  await expect.poll(names).not.toBe(before);
}

export async function noHintDuringInit(page: Page) {
  await seed(page);
  await page.goto("./#/init");
  await expect(page.locator(".game")).toBeVisible();
  await expect(page.locator(".lang-hint")).toHaveCount(0);
  await open(page, loadGrid("git", 1));
  await expect(page.locator(".lang-hint")).toBeVisible();
}

export async function twoTabs(page: Page) {
  await seed(page);
  const g = loadGrid("poo", 1);
  await open(page, g);
  const other = await page.context().newPage();
  await seed(other);
  await open(other, g);
  await page.bringToFront();
  await solveWord(page, g, ordered(g)[0]);
  await expect(other.locator(".log .commit")).toHaveCount(1);
}

export async function rejectedAtZero(page: Page) {
  await seed(page);
  const g = loadGrid("poo", 1);
  await open(page, g);
  await openMerge(page);
  await page.keyboard.type("Z".repeat(g.mystery.answer.length));
  await page.keyboard.press("Enter");
  await expect(page.locator(".merge-err")).toHaveText(`! [rejected] (${"Z".repeat(g.mystery.answer.length)})`);
}

export async function unknownAddress(page: Page) {
  await seed(page);
  for (const hash of ["#/git/9", "#/nimporte"]) {
    await page.goto(`./${hash}`);
    await expect(page).toHaveURL(/#\/$/);
  }
}
