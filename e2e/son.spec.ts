import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, selectWord, solveWord, typeWord } from "./helpers";

// #16 Ambiance lo-fi qui suit le combo · #17 Effets sonores « dev »
// Le jeu tient un journal des sons demandés (window.__mcSound) : on vérifie ce qui est joué, et quand.

type SoundLog = { events: string[]; music: { playing: boolean; level: number; crashes: number } };
const log = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: SoundLog }).__mcSound);
const events = async (page: Page) => (await log(page)).events;
const g1 = loadGrid("poo", 1);
const g2 = loadGrid("poo", 2);

test.describe("Son coupé par défaut", () => {
  test("aucun son tant que le joueur n'a rien choisi", async ({ page }) => {
    await open(page, g1);
    await expect(page.locator(".soundask")).toBeVisible();
    await expect(page.locator(".sndbtn[aria-pressed=true]")).toHaveCount(0);
    await solveWord(page, g1, ordered(g1)[0]);
    expect(await events(page)).toEqual([]);
    expect((await log(page)).music.playing).toBe(false);
  });

  test("« Non merci » : la question ne revient pas", async ({ page }) => {
    await open(page, g1);
    await page.getByRole("button", { name: "Non merci" }).click();
    await expect(page.locator(".soundask")).toHaveCount(0);
    await page.reload();
    await expect(page.locator(".grid")).toBeVisible();
    await expect(page.locator(".soundask")).toHaveCount(0);
    await expect(page.locator(".sndbtn[aria-pressed=true]")).toHaveCount(0);
  });

  test("« Ambiance + effets » : choix mémorisé, musique lancée", async ({ page }) => {
    await open(page, g1);
    await page.getByRole("button", { name: "Ambiance + effets" }).click();
    await expect(page.locator(".sndbtn[aria-pressed=true]")).toHaveCount(2);
    await expect.poll(async () => (await log(page)).music.playing).toBe(true);
    await page.reload();
    await expect(page.locator(".grid")).toBeVisible();
    await expect(page.locator(".soundask")).toHaveCount(0);
    await expect(page.locator(".sndbtn[aria-pressed=true]")).toHaveCount(2);
  });

  test("le bouton ambiance coupe et relance la musique tout de suite", async ({ page }) => {
    await open(page, g1);
    await page.getByRole("button", { name: "Ambiance + effets" }).click();
    const amb = page.locator(".sndbtn").first();
    await amb.click();
    await expect(amb).toHaveAttribute("aria-pressed", "false");
    expect((await log(page)).music.playing).toBe(false);
    await amb.click();
    await expect(amb).toHaveAttribute("aria-pressed", "true");
    expect((await log(page)).music.playing).toBe(true);
  });

  test("la musique s'arrête en quittant la grille", async ({ page }) => {
    await open(page, g1);
    await page.getByRole("button", { name: "Ambiance + effets" }).click();
    await page.goto("./#/");
    await expect(page.locator("a.level").first()).toBeVisible();
    expect((await log(page)).music.playing).toBe(false);
  });
});

test.describe("Effets sonores", () => {
  test("frappe, effacement, pipeline et git push", async ({ page }) => {
    const w = ordered(g1)[0];
    await open(page, g1);
    await page.getByRole("button", { name: "Effets seuls" }).click();
    await selectWord(page, g1, w);
    await page.keyboard.type("Q");
    await page.keyboard.press("Backspace");
    await page.keyboard.press("Backspace");
    expect(await events(page)).toEqual(["type", "erase", "erase"]);
    await solveWord(page, g1, w);
    const ev = await events(page);
    expect(ev.filter((e) => e === "type")).toHaveLength(1 + w.answer.length);
    expect(ev.filter((e) => e === "pipe")).toHaveLength(w.answer.length);
    expect(ev.at(-1)).toBe("ok");
    expect((await log(page)).music.playing).toBe(false); // ambiance non activée
  });

  test("niveau 1 : la CI échoue (bips de panne) ; jeton de debug", async ({ page }) => {
    const w = ordered(g1)[0];
    await open(page, g1);
    await page.getByRole("button", { name: "Effets seuls" }).click();
    await typeWord(page, g1, w, w.answer.slice(0, 2) + "Z" + w.answer.slice(3));
    await page.keyboard.press("Enter");
    let ev = await events(page);
    expect(ev.filter((e) => e === "pipe")).toHaveLength(3); // s'arrête sur la 3e lettre
    expect(ev.at(-1)).toBe("fail");
    await page.getByRole("button", { name: /Révéler la lettre/ }).click();
    ev = await events(page);
    expect(ev).toContain("dbg");
  });

  test("niveau 2 : cloche du terminal sur un mot faux", async ({ page }) => {
    const w = ordered(g2)[0];
    await open(page, g2);
    await page.getByRole("button", { name: "Effets seuls" }).click();
    await typeWord(page, g2, w, "X".repeat(w.answer.length));
    await page.keyboard.press("Enter");
    expect((await events(page)).at(-1)).toBe("err");
  });

  test("merge final (modem) puis fin de grille", async ({ page }) => {
    await open(page, g1);
    await page.getByRole("button", { name: "Effets seuls" }).click();
    await guessMystery(page, g1.mystery.answer);
    expect(await events(page)).toContain("merge");
    for (const w of ordered(g1)) await solveWord(page, g1, w);
    await expect(page.locator("dialog.end")).toBeVisible();
    expect((await events(page)).at(-1)).toBe("end");
  });
});

test.describe("Ambiance qui suit le combo", () => {
  test("le tempo monte avec le combo, la musique décroche sur une erreur", async ({ page }) => {
    const [a, b, c, d] = ordered(g2);
    await open(page, g2);
    await page.getByRole("button", { name: "Ambiance + effets" }).click();
    await solveWord(page, g2, a);
    await solveWord(page, g2, b);
    await solveWord(page, g2, c);
    // 3 mots d'affilée → combo ×2 → palier 2 (98 BPM)
    await expect.poll(async () => (await log(page)).music.level).toBe(2);
    expect(await events(page)).toContain("up");
    await typeWord(page, g2, d, "X".repeat(d.answer.length));
    await page.keyboard.press("Enter");
    await expect.poll(async () => (await log(page)).music.crashes).toBe(1);
    expect((await log(page)).music.level).toBe(0);
    expect(await events(page)).toContain("brk");
  });
});
