import { expect, test, type Page } from "@playwright/test";
import { guessMystery, joker, loadGrid, open, ordered, selectWord, solveWord, typeWord, unaided } from "./helpers";

// #16 Ambiance lo-fi qui suit le combo · #17 Effets sonores « dev »
// Le jeu tient un journal des sons demandés (window.__mcSound) : on vérifie ce qui est joué, et quand.

type SoundLog = { events: string[]; music: { playing: boolean; level: number; crashes: number; track: string | null; bpm: number } };
const log = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: SoundLog }).__mcSound);
const events = async (page: Page) => (await log(page)).events;
const g1 = loadGrid("poo", 1);
const g2 = loadGrid("poo", 2);
const g3 = loadGrid("poo", 3);

const KEY = "merge-conflict:sound:v1";
const stored = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), KEY);
const seed = (page: Page, v: object) => page.addInitScript(([k, val]) => {
  if (!sessionStorage.getItem("seeded")) localStorage.setItem(k, val);
  sessionStorage.setItem("seeded", "1");
}, [KEY, JSON.stringify(v)] as const);
const mute = (page: Page) => page.locator(".topbar .mutebtn");

test.describe("#203 Son activé par défaut", () => {
  test("nouveau joueur : musique et effets dès le premier geste, sans question", async ({ page }) => {
    await open(page, g1);
    await expect(page.locator(".soundask")).toHaveCount(0);
    expect((await log(page)).music.playing).toBe(false); // pas avant un geste
    await solveWord(page, g1, ordered(g1)[0]);
    await expect.poll(async () => (await log(page)).music.playing).toBe(true);
    expect(await events(page)).toContain("ok");
  });

  test("ancien joueur qui n'avait jamais choisi : le son s'active", async ({ page }) => {
    await seed(page, { ambiance: false, effets: false, asked: false });
    await open(page, g1);
    await solveWord(page, g1, ordered(g1)[0]);
    expect(await events(page)).toContain("ok");
  });

  test("joueur qui avait coupé le son : il reste coupé", async ({ page }) => {
    await seed(page, { ambiance: false, effets: false, asked: true });
    await open(page, g1);
    await solveWord(page, g1, ordered(g1)[0]);
    expect(await events(page)).toEqual([]);
    expect((await log(page)).music.playing).toBe(false);
    await expect(page.locator(".snd-hint")).toHaveCount(0);
  });

  test("bouton 🔊 / 🔇 : libellé, aria-pressed, mémorisé, réglages intacts", async ({ page }) => {
    await open(page, g1);
    const b = mute(page);
    await expect(b).toHaveAttribute("aria-pressed", "false");
    await expect(b).toHaveAccessibleName("Couper le son");
    const box = await b.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(44); // #304 rond de 44 px dans la capsule
    expect(box!.height).toBeGreaterThanOrEqual(44);
    await b.click();
    await expect(b).toHaveAttribute("aria-pressed", "true");
    await expect(b).toHaveAccessibleName("Remettre le son");
    expect((await log(page)).muted).toBe(true);
    expect(await stored(page)).toMatchObject({ muted: true, ambiance: true, effets: true });
    await page.reload();
    await expect(mute(page)).toHaveAttribute("aria-pressed", "true");
    await page.goto("./#/reglages");
    await expect(page.getByRole("switch", { name: "Ambiance" })).toHaveAttribute("aria-checked", "true");
    await expect(page.getByRole("switch", { name: "Effets sonores" })).toHaveAttribute("aria-checked", "true");
    await expect(page.locator(".appnav .mutebtn")).toHaveAttribute("aria-pressed", "true");
    await page.locator(".appnav .mutebtn").click();
    await expect(page.locator(".appnav .mutebtn")).toHaveAttribute("aria-pressed", "false");
    expect((await log(page)).muted).toBe(false);
  });

  test("le bouton est aussi sur l'accueil", async ({ page }) => {
    await page.goto("./#/");
    await page.locator(".iskip").click(); // #221 l'intro attend un geste
    await expect(page.locator(".appnav .mutebtn")).toBeVisible();
    await page.locator(".appnav .mutebtn").click();
    await expect(page.locator(".appnav .mutebtn")).toHaveAttribute("aria-pressed", "true");
  });

  test("indice « son activé » : 5 s au premier geste, une seule fois", async ({ page }) => {
    await open(page, g1);
    await page.locator(".clue-list li").first().click();
    const hint = page.locator(".snd-hint");
    await expect(hint).toHaveText("hint: son activé. Touche 🔊 pour tout couper.");
    expect(await stored(page)).toMatchObject({ hinted: true });
    await expect(hint).toHaveCount(0, { timeout: 7000 });
    await page.reload();
    await page.locator(".clue-list li").first().click();
    await page.waitForTimeout(800);
    await expect(hint).toHaveCount(0);
  });

  test("#221 en quittant la grille, la piste de l'accueil prend le relais, et continue sur les Notions", async ({ page }) => {
    await open(page, g1);
    await page.locator(".clue-list li").first().click();
    await expect.poll(async () => (await log(page)).music.track).toBe("poo");
    await page.goto("./#/");
    await expect(page.locator("a.level").first()).toBeVisible();
    expect((await log(page)).music.track).toBe("home");
    await page.goto("./#/notions");
    expect((await log(page)).music.track).toBe("home"); // #482
  });
});

test.describe("Effets sonores", () => {
  test("frappe, effacement, pipeline et git push", async ({ page }) => {
    const w = unaided(g1);
    await open(page, g1);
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
  });

  test("niveau 1 : la CI échoue (bips de panne) ; jeton de debug", async ({ page }) => {
    const w = unaided(g1);
    await open(page, g1);
    await typeWord(page, g1, w, w.answer.slice(0, 2) + "Z" + w.answer.slice(3));
    await page.keyboard.press("Enter");
    let ev = await events(page);
    expect(ev.filter((e) => e === "pipe")).toHaveLength(3); // s'arrête sur la 3e lettre
    expect(ev.at(-1)).toBe("fail");
    await joker(page, "Lettre");
    ev = await events(page);
    expect(ev).toContain("dbg");
  });

  test("niveau 3 : cloche du terminal sur un mot faux", async ({ page }) => {
    const w = ordered(g3)[0];
    await open(page, g3);
    await typeWord(page, g3, w, "X".repeat(w.answer.length));
    await page.keyboard.press("Enter");
    expect((await events(page)).at(-1)).toBe("err");
  });

  test("merge final (coup franc) puis fin de grille", async ({ page }) => {
    await open(page, g1);
    await guessMystery(page, g1.mystery.answer);
    await expect.poll(() => events(page)).toContain("merge"); // #449 le coup part quand le tronc touche le score
    for (const w of ordered(g1)) await solveWord(page, g1, w);
    await expect(page.locator("dialog.end")).toBeVisible();
    // #514 les checks, la montée du score puis « ok » remplacent le jingle de fin
    await expect.poll(() => events(page)).toEqual(expect.arrayContaining(["pt", "rise", "ok"]));
    expect(await events(page)).not.toContain("end");
  });
});

test.describe("Ambiance qui suit le combo", () => {
  test("l'ambiance monte avec le combo, la musique décroche sur une erreur", async ({ page }) => {
    const [a, b, c, d] = ordered(g2);
    await open(page, g2);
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
