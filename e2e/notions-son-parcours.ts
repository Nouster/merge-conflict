import { expect, test, type Page } from "@playwright/test";
import { answerQuestion } from "./defis-helpers";

// #482 Son de la page Notions : la musique de l'accueil continue et suit la page, joué à l'identique sur ordinateur et téléphone

const POO = ["ABSTRACTION", "ATTRIBUT", "BOUCLE", "CLASSE", "CONSTANTE"];
type Log = { events: string[]; music: { playing: boolean; track: string | null; mood: string } };
const log = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: Log }).__mcSound);
const mood = (page: Page) => expect.poll(async () => (await log(page)).music.mood);
/** Pistes lancées (chacune a son craquement en boucle) et niveau réellement envoyé aux haut-parleurs. */
const heard = (page: Page) =>
  page.evaluate(() => {
    const w = window as unknown as { __loops: number; __tap?: AnalyserNode };
    const data = new Float32Array(2048);
    w.__tap?.getFloatTimeDomainData(data);
    return { loops: w.__loops, level: Math.max(...data.map(Math.abs)) };
  });

async function start(page: Page, sound: object = {}) {
  await page.addInitScript(
    ([mots, s]) => {
      const w = window as unknown as { __loops: number; __tap?: AnalyserNode };
      w.__loops = 0;
      const play = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (...a) {
        if (this.loop) w.__loops++;
        play.apply(this, a);
      };
      const connect = AudioNode.prototype.connect as (...a: unknown[]) => AudioNode;
      AudioNode.prototype.connect = function (this: AudioNode, ...a: unknown[]) {
        if (a[0] instanceof AudioDestinationNode) connect.call(this, (w.__tap = this.context.createAnalyser()));
        return connect.apply(this, a);
      } as typeof AudioNode.prototype.connect;
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      const set = (k: string, v: unknown) => localStorage.setItem(`merge-conflict:${k}`, typeof v === "string" ? v : JSON.stringify(v));
      set("notions:v1", { poo: mots });
      set("notions-read:v1", { poo: mots });
      set("notions-branch", "poo");
      set("defis:v1", { cards: {}, hinted: true });
      set("sound:v1", { ambiance: true, effets: true, asked: true, hinted: true, ...(s as object) });
    },
    [POO, sound] as const,
  );
  await page.goto("./#/notions"); // sans l'intro
  await page.locator("h1").first().click(); // premier geste : le son est autorisé
}
const toNotions = (page: Page) => page.evaluate(() => (location.hash = "#/notions"));
const home = (page: Page) => page.evaluate(() => (location.hash = "#/"));

export function notionsSoundTests() {
  test("accueil → Notions → accueil : la même piste continue, les autres pages restent muettes", async ({ page }) => {
    await start(page);
    await home(page);
    await mood(page).toBe("home");
    await expect.poll(async () => (await heard(page)).level).toBeGreaterThan(0);
    await toNotions(page);
    await mood(page).toBe("page");
    expect((await log(page)).music.track).toBe("home");
    await home(page);
    await mood(page).toBe("home");
    expect((await log(page)).music.track).toBe("home");
    expect((await heard(page)).loops).toBe(1); // jamais relancée
    await page.evaluate(() => (location.hash = "#/profil"));
    await mood(page).toBe("page"); // les menus du profil la gardent, étouffée
    expect((await log(page)).music.track).toBe("home");
    expect((await heard(page)).loops).toBe(1);
  });

  test("la musique suit la fiche, les questions et le git push", async ({ page }) => {
    await start(page);
    await page.locator("button.notion").first().click();
    await mood(page).toBe("read");
    await page.keyboard.press("Escape");
    await mood(page).toBe("page");
    await page.getByRole("button", { name: /^Lancer le pipeline/ }).click();
    await mood(page).toBe("quiz");
    expect((await log(page)).events).toContain("launch");
    for (let i = 0; i < 5; i++) {
      await answerQuestion(page, "poo", POO, true);
      await page.getByRole("button", { name: /^git commit/ }).click();
    }
    await mood(page).toBe("quiz");
    await page.evaluate(() => {
      const w = window as unknown as { __mcSound: Log; __moods: string[] };
      w.__moods = [];
      setInterval(() => w.__moods.at(-1) !== w.__mcSound.music.mood && w.__moods.push(w.__mcSound.music.mood), 10);
    });
    await page.getByRole("button", { name: "git push : valider les notions testées" }).click();
    await mood(page).toBe("page");
    expect(await page.evaluate(() => (window as unknown as { __moods: string[] }).__moods)).toEqual(["quiz", "hold", "open", "duck", "page"]);
    expect((await log(page)).events).toContain("gem");
  });

  test("son coupé : rien ne sort, sur Notions non plus", async ({ page }) => {
    await start(page, { muted: true });
    await page.getByRole("button", { name: /^Lancer le pipeline/ }).click();
    await page.waitForTimeout(1200);
    expect((await heard(page)).level).toBe(0);
  });
}
