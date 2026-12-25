import { expect, test, type Page } from "@playwright/test";
import type * as ButtonModule from "../src/button";
import { buttonIssues, openBench } from "./button-helpers";

// #561 Composant unique des boutons : mêmes vérifications sur ordinateur et sur téléphone

type Options = ButtonModule.ButtonOptions;
type Bench = Window & { mcButton: typeof ButtonModule; __buzz: unknown[]; __mcSound: { events: string[] }; __n: number; __b: ButtonModule.ButtonHandle[] };

/** Pose des boutons sur le banc ; chaque appui accepté compte dans `__n`. */
const mount = (page: Page, list: Options[]) =>
  page.evaluate((opts) => {
    const w = window as unknown as Bench;
    w.__n = 0;
    w.__b = opts.map((o) => w.mcButton.button({ ...o, onPress: () => void w.__n++ }));
    document.querySelector("#banc")!.replaceChildren(...w.__b.map((b) => b.el));
  }, list);
/** Appuis acceptés, sons et vibrations depuis le dernier relevé. */
const drain = (page: Page) =>
  page.evaluate(() => {
    const w = window as unknown as Bench;
    const r = { n: w.__n, sons: w.__mcSound.events.splice(0), buzz: w.__buzz.splice(0) };
    w.__n = 0;
    return r;
  });
const nothing = { n: 0, sons: [], buzz: [] };

const MODELS: [Options, string[], number[]][] = [
  [{ model: "primary", text: "git switch docker-02", sub: "Volumes et réseaux · 2/5", guard: false }, ["keyenter"], [15]],
  [{ model: "event", text: "Défier un ami · 1 240 à battre", icon: "⇄" }, ["branch"], [30]],
  [{ model: "secondary", text: "Voir la fiche" }, ["type"], []],
  [{ model: "risky", text: "git reset --hard" }, ["type"], []],
  [{ model: "risky", text: "Oui, tout effacer", confirm: true }, ["erase"], [40]],
  [{ model: "quiet", text: "Plus tard" }, [], []],
];

export function boutonsParcours(phone: boolean) {
  test.beforeEach(({ page }) => openBench(page));

  test("tailles : 48 px au minimum, rien ne dépasse le principal", async ({ page }) => {
    await mount(page, MODELS.map(([o]) => o));
    expect(await buttonIssues(page)).toEqual([]);
    const primary = (await page.locator(".mcb-primary").boundingBox())!;
    expect(primary.height).toBeGreaterThanOrEqual(56);
    expect(primary.width).toBeLessThanOrEqual(phone ? page.viewportSize()!.width : 360);
    const key = await page.locator(".mcb-key").evaluate((e) => getComputedStyle(e, "::before").content);
    expect(key).toBe(phone ? '"›"' : '"↵"');
  });

  test("tailles : 360 px de large, texte long et texte agrandi", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    const long: Options[] = [
      { model: "primary", text: "git switch developpement-spring-boot-02", sub: "Injection de dépendances · 2/5", guard: false },
      { model: "secondary", text: "Revoir toutes les notions de la grille" },
      { model: "quiet", text: "git checkout main" },
    ];
    await mount(page, long);
    expect(await buttonIssues(page)).toEqual([]);
    const before = (await page.locator(".mcb-secondary").boundingBox())!.height;
    await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
    expect((await page.locator(".mcb-secondary").boundingBox())!.height).toBeGreaterThan(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    const clipped = await page.locator(".mcb").evaluateAll((els) => els.filter((e) => e.scrollWidth > e.clientWidth).length);
    expect(clipped).toBe(0);
  });

  test("version compacte et hotfix", async ({ page }) => {
    await mount(page, [{ model: "primary", text: "commit", compact: true }, { model: "quiet", text: "Plus tard" }]);
    expect(await buttonIssues(page)).toEqual([]);
    expect((await page.locator(".mcb-compact").boundingBox())!.height).toBe(48);
    await mount(page, [{ model: "primary", text: "git switch hotfix", hotfix: true, guard: false }]);
    await page.locator(".mcb").click();
    expect(await drain(page)).toEqual({ n: 1, sons: ["go"], buzz: [40] });
  });

  test("chaque modèle a son son et sa vibration", async ({ page }) => {
    await mount(page, MODELS.map(([o]) => o));
    for (const [i, [, sons, buzz]] of MODELS.entries()) {
      await page.locator(".mcb").nth(i).click();
      expect(await drain(page), MODELS[i][0].text).toEqual({ n: 1, sons, buzz });
    }
  });

  test("grisé, en cours, son de résultat, réglages coupés", async ({ page }) => {
    await mount(page, [
      { model: "secondary", text: "Partager", disabled: true },
      { model: "primary", text: "git push", guard: false },
      { model: "secondary", text: "Vérifier", resultSound: true },
      { model: "event", text: "Défi", icon: "⇄" },
    ]);
    const b = page.locator(".mcb");
    await b.nth(0).click({ force: true });
    await page.evaluate(() => (window as unknown as Bench).__b[1].setBusy(true));
    await expect(b.nth(1)).toHaveAttribute("aria-busy", "true");
    await b.nth(1).click({ force: true });
    expect(await drain(page)).toEqual(nothing);
    await page.evaluate(() => (window as unknown as Bench).__b[1].setBusy(false));
    await b.nth(1).click();
    expect((await drain(page)).n).toBe(1);
    await b.nth(2).click();
    expect(await drain(page)).toEqual({ n: 1, sons: [], buzz: [] });
    await page.evaluate(() => localStorage.setItem("merge-conflict:settings:v1", JSON.stringify({ vibrations: false })));
    await b.nth(3).click();
    expect(await drain(page)).toEqual({ n: 1, sons: ["branch"], buzz: [] });
  });

  test("double appui : le principal qui apparaît sous le doigt attend, puis répond", async ({ page }) => {
    await page.clock.install();
    await mount(page, [{ model: "secondary", text: "Valider" }]);
    // « Valider » laisse sa place à un principal, comme à la fin d'une grille
    await page.evaluate(() => {
      const w = window as unknown as Bench;
      w.__b[0].el.addEventListener("click", () => {
        const next = w.mcButton.button({ model: "primary", text: "git switch docker-02", onPress: () => void w.__n++ });
        document.querySelector("#banc")!.replaceChildren(next.el);
      });
    });
    await page.locator(".mcb-secondary").click();
    await drain(page);
    const next = page.getByRole("button", { name: "git switch docker-02" }); // nom complet dès le début
    await expect(next).toHaveAttribute("aria-disabled", "true");
    const size = await next.boundingBox();
    await page.clock.runFor(300);
    const typed = (await page.locator(".mcb-w > span:first-child").allTextContents()).join(" ").trim();
    expect(typed.length).toBeGreaterThan(3);
    expect(typed.length).toBeLessThan("git switch docker-02".length);
    await next.click({ force: true });
    expect(await drain(page)).toEqual(nothing);
    await page.clock.runFor(400);
    await expect(next).not.toHaveAttribute("aria-disabled");
    await expect(next).toHaveText(/git switch docker-02/);
    expect(await next.boundingBox()).toEqual(size);
    await next.click();
    expect(await drain(page)).toEqual({ n: 1, sons: ["keyenter"], buzz: [15] });
  });

  test("pas de protection sans appui récent", async ({ page }) => {
    await page.waitForTimeout(700);
    await mount(page, [{ model: "primary", text: "git pull" }]);
    await expect(page.locator(".mcb")).not.toHaveAttribute("aria-disabled");
  });

  test("animations réduites : la commande est entière, le délai reste", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.clock.install();
    await mount(page, [{ model: "primary", text: "git pull", guard: true }]);
    await expect(page.locator(".mcb-w > span:first-child").last()).toHaveText("pull");
    await expect(page.locator(".mcb")).toHaveAttribute("aria-disabled", "true");
    await page.clock.runFor(700);
    await expect(page.locator(".mcb")).not.toHaveAttribute("aria-disabled");
  });
}

/** Clavier et souris : ordinateur seulement. */
export function boutonsClavier() {
  test("une touche Entrée maintenue ne compte qu'une fois", async ({ page }) => {
    await openBench(page);
    await mount(page, [{ model: "primary", text: "git commit", guard: false }]);
    await page.locator(".mcb").focus();
    await page.keyboard.down("Enter");
    await page.keyboard.down("Enter"); // répétition
    await page.keyboard.down("Enter");
    expect((await drain(page)).n).toBe(1);
    await page.keyboard.up("Enter");
    await page.keyboard.press("Enter");
    expect((await drain(page)).n).toBe(1);
  });

  test("focus clavier visible, survol sans changer de taille", async ({ page }) => {
    await openBench(page);
    await mount(page, [{ model: "primary", text: "git commit", guard: false }, { model: "quiet", text: "Plus tard" }]);
    await page.keyboard.press("Tab");
    const b = page.locator(".mcb");
    await expect(b.first()).toBeFocused();
    expect(await b.first().evaluate((e) => getComputedStyle(e).outlineStyle)).toBe("solid");
    const size = await b.last().boundingBox();
    await b.last().hover();
    await expect(b.last()).toHaveCSS("text-decoration-line", "underline");
    expect(await b.last().boundingBox()).toEqual(size);
  });

  test("un lien garde la même apparence et navigue", async ({ page }) => {
    await openBench(page);
    await mount(page, [{ model: "primary", text: "git switch poo", href: "#/essai", guard: false }]);
    await page.getByRole("link", { name: "git switch poo" }).click();
    await expect(page).toHaveURL(/#\/essai$/);
  });

  test("le contrôle des tailles voit un écart", async ({ page }) => {
    await openBench(page);
    await mount(page, [{ model: "primary", text: "git commit", guard: false }, { model: "event", text: "Défi", icon: "⇄" }]);
    await page.locator(".mcb-event").evaluate((e) => (e.style.minHeight = "72px"));
    expect((await buttonIssues(page)).join()).toContain("plus haut que le principal");
  });
}
