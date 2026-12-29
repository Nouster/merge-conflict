import { expect, test, type Page } from "@playwright/test";
import { everyGrid, guessMystery, loadGrid, open, selectWord, solveWord, typeWord } from "./helpers";

// #493 Setup : les mêmes parcours sur ordinateur et sur téléphone
const P = "merge-conflict:";
/** Les huit emplacements du Setup. */
const PARTS = ["decor", "theme", "frappe", "combo", "curseur", "push", "merge", "cascade"];
/** Un univers entier, débloqué et branché, sauf les emplacements de `but`. */
const world = (u: string, but: string[] = []) => ({
  owned: Object.fromEntries(PARTS.map((s) => [`${s}-${u}`, 1])),
  plugged: Object.fromEntries(PARTS.filter((s) => !but.includes(s)).map((s) => [s, { v: u, at: 1 }])),
});
const digits = (s: string) => Number(s.replace(/\D/g, ""));
/** Des records qui font `pts` points en tout (répartis sur les premières grilles). */
const records = (pts: number) => {
  const grids = everyGrid().slice(0, 10);
  return Object.fromEntries(grids.map((g, i) => [g.id, { best: Math.floor(pts / grids.length) + (i === 0 ? pts % grids.length : 0), stars: 3, plays: 1 }]));
};

const seed = (page: Page, entries: Record<string, unknown>) =>
  page.addInitScript(
    ([p, e]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      if (localStorage.getItem("test-seeded")) return;
      localStorage.setItem("test-seeded", "1");
      for (const [k, v] of Object.entries(e)) localStorage.setItem(p + k, JSON.stringify(v));
    },
    [P, entries] as const,
  );
const stored = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), `${P}setup:v1`);
const fits = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

const part = (page: Page, name: string) => page.locator(".su-mobo").getByRole("button", { name: new RegExp(`^${name} :`) });
const chip = (page: Page, id: string) => page.locator(`.su-tray .notion[data-id="${id}"]`);
/** Maintient le bouton « Souder » pendant `ms` (souris : le même geste que le doigt). */
const hold = async (page: Page, ms: number) => {
  await page.locator(".su-buy").hover();
  await page.mouse.down();
  await page.waitForTimeout(ms);
  await page.mouse.up();
};
/** Maintient jusqu'à ce que la puce soit soudée. */
const solder = async (page: Page) => {
  await page.locator(".su-buy").hover();
  await page.mouse.down();
  await expect(page.locator(".su-info .su-on")).toHaveText("✓ branchée");
  await page.mouse.up();
};
const balance = async (page: Page) => digits((await page.locator(".su-wallet b").textContent()) ?? "");
/** Compte les puces qui volent du tiroir vers la carte mère. */
const countFlights = (page: Page) =>
  page.evaluate(() => {
    (window as unknown as { flights: number }).flights = 0;
    new MutationObserver((list) => {
      for (const m of list) for (const n of m.addedNodes) if (n instanceof HTMLElement && n.classList.contains("su-fly")) (window as unknown as { flights: number }).flights++;
    }).observe(document.body, { childList: true });
  });
const flights = (page: Page) => page.evaluate(() => (window as unknown as { flights: number }).flights);

export function setupTests() {
  test("chaque emplacement s'ouvre depuis la carte mère, Git est branché partout", async ({ page }) => {
    await seed(page, { "progress:v1": records(1000) });
    await page.goto("./#/setup");
    await expect(page.locator(".nav-t")).toHaveText("Setup");
    await expect(page.locator(".su-wallet")).toContainText("points à dépenser ›");
    for (const [name, chipName] of [["Grille", "Light"], ["Clavier", "Membrane"], ["Combo", "Flamme"], ["Curseur", "Bloc"], ["Push", "Commits"], ["Merge", "Branches"], ["Cascade", "Étincelles"], ["Décor", "Circuit"]]) {
      await part(page, name).click();
      await expect(part(page, name)).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(".su-tray")).toHaveAttribute("aria-label", `Puces ${name}`);
      await expect(page.locator(".su-tray .notion")).toHaveCount(9);
      await expect(page.locator(".su-tray .notion.eq")).toHaveAttribute("aria-label", new RegExp(`^${chipName},.*branchée$`));
      // la carte mère porte le nom de l'emplacement, jamais celui de la puce
      await expect(part(page, name)).toContainText(name);
    }
    // les prix montent d'un univers à l'autre
    for (const [i, price] of [/65\u00a0536 points$/, /98\u00a0304 points$/, /131\u00a0072 points$/, /163\u00a0840 points$/].entries())
      await expect(page.locator(".su-tray .notion").nth(i + 1)).toHaveAttribute("aria-label", price);
    await fits(page);
  });

  test("une puce verrouillée s'essaie sans jamais être enregistrée, même en quittant la page", async ({ page }) => {
    await seed(page, { "progress:v1": records(1000) });
    await page.goto("./#/setup");
    await chip(page, "os98").click(); // Décor Fenêtres
    await expect(page.locator("html")).toHaveAttribute("data-uni", "os98");
    await expect(page.locator(".su-buy")).toHaveCount(0); // pas assez de points : pas de bouton
    await expect(page.locator(".su-price")).toContainText("98\u00a0304 pts");
    expect(await stored(page)).toBeNull();
    await part(page, "Grille").click(); // changer d'emplacement finit l'essai
    await expect(page.locator("html")).toHaveAttribute("data-uni", "git");
    await chip(page, "zero").click();
    await page.goto("./#/");
    await expect(page.locator("html")).toHaveAttribute("data-uni", "git");
    expect(await stored(page)).toBeNull();
    await page.goto("./#/setup");
    await expect(part(page, "Grille")).toHaveAttribute("aria-label", "Grille : Light, univers Git");
  });

  test("débloquer puis brancher : le solde descend, la puce reste après rechargement, Stats l'inscrit", async ({ page }) => {
    await seed(page, { "progress:v1": records(100000) });
    await page.goto("./#/setup");
    expect(await balance(page)).toBe(100000);
    await part(page, "Clavier").click();
    await chip(page, "prod").click(); // un toucher seul ne dépense rien
    await expect(page.getByRole("button", { name: "Maintenir pour débloquer Relais pour 32\u00a0768 points" })).toBeVisible();
    expect(await stored(page)).toBeNull();
    await solder(page);
    await expect(page.locator(".su-info .su-on")).toHaveText("✓ branchée");
    await expect.poll(() => balance(page)).toBe(100000 - 32768);
    await expect(part(page, "Clavier")).toHaveAttribute("aria-label", "Clavier : Relais, univers Prod");
    const s = await stored(page);
    expect(Object.keys(s.owned)).toEqual(["frappe-prod"]);
    expect(s.plugged.frappe.v).toBe("prod");
    await page.reload();
    await expect(part(page, "Clavier")).toHaveAttribute("aria-label", "Clavier : Relais, univers Prod");
    // le solde mène aux Stats, la flèche y ramène, Stats renvoie au Setup
    await page.locator(".su-wallet").click();
    await expect(page).toHaveURL(/#\/stats$/);
    await expect(page.locator(".st-spend")).toHaveText(`${(100000 - 32768).toLocaleString("fr-FR").replace(/\s/g, "\u00a0")} à dépenser ›`);
    await page.getByRole("tab", { name: "Historique" }).click();
    const line = page.locator(".st-hist .st-spent");
    await expect(line).toHaveCount(1);
    await expect(line).toContainText("Relais");
    await expect(line).toContainText("puce Clavier débloquée");
    await expect(line).toContainText("−32\u00a0768");
    await page.locator(".appnav .back").click();
    await expect(page).toHaveURL(/#\/setup$/);
    await page.goto("./#/stats");
    await page.locator(".st-spend").click();
    await expect(page).toHaveURL(/#\/setup$/);
  });

  test("souder : un appui court ou relâché ne dépense rien, le bouton tenu achète une fois", async ({ page }) => {
    await seed(page, { "progress:v1": records(100000) });
    await page.goto("./#/setup");
    await part(page, "Clavier").click();
    await chip(page, "prod").click();
    await hold(page, 60);
    await expect(page.locator(".su-toast")).toHaveText("Maintiens pour souder");
    await hold(page, 500);
    await expect.poll(() => balance(page)).toBe(100000);
    await expect(page.locator(".su-buy")).toContainText("Souder");
    expect(await stored(page)).toBeNull();
    await solder(page);
    await expect(page.locator(".su-buy")).toHaveCount(0);
    expect(await balance(page)).toBe(100000 - 32768);
    expect(Object.keys((await stored(page)).owned)).toEqual(["frappe-prod"]);
    await fits(page);
  });

  test("souder au clavier : Espace relâché annule, Entrée tenue achète ; un clic sans pointeur avance seul", async ({ page }) => {
    await seed(page, { "progress:v1": records(200000) });
    await page.goto("./#/setup");
    await part(page, "Clavier").click();
    await chip(page, "prod").click();
    await page.locator(".su-buy").focus();
    await page.keyboard.down(" ");
    await page.waitForTimeout(400);
    await page.keyboard.up(" ");
    await page.waitForTimeout(500);
    expect(await stored(page)).toBeNull();
    await page.keyboard.down("Enter");
    await expect(page.locator(".su-info .su-on")).toHaveText("✓ branchée");
    await page.keyboard.up("Enter");
    await expect(page.locator(".su-buy")).toHaveCount(0); // la puce est branchée, la fête est finie
    await part(page, "Curseur").click();
    await chip(page, "prod").click();
    await page.locator(".su-buy").dispatchEvent("click"); // lecteur d'écran
    await expect(page.locator(".su-info .su-on")).toHaveText("✓ branchée");
    expect(Object.keys((await stored(page)).owned).sort()).toEqual(["curseur-prod", "frappe-prod"]);
  });

  test("une sélection = un vol, même avec des touchers rapides et un changement d'emplacement", async ({ page }) => {
    await seed(page, { "progress:v1": records(100) });
    await page.goto("./#/setup");
    await part(page, "Push").click();
    await countFlights(page);
    await chip(page, "git").click(); // la puce déjà branchée vole aussi
    await chip(page, "prod").click({ delay: 0 });
    await chip(page, "os98").click({ delay: 0 });
    await part(page, "Curseur").click();
    await expect(page.locator(".su-tray")).toHaveAttribute("aria-label", "Puces Curseur");
    await chip(page, "zero").click();
    await expect.poll(() => flights(page)).toBe(4);
    await page.waitForTimeout(1200);
    expect(await flights(page)).toBe(4);
    const s = await stored(page); // seule la puce Git a été branchée : rien de verrouillé enregistré
    expect(s.owned).toEqual({});
    expect(Object.entries(s.plugged).map(([k, v]) => [k, (v as { v: string }).v])).toEqual([["push", "git"]]);
    await expect(page.locator(".su-fly")).toHaveCount(0);
  });

  test("univers complet : le démarrage n'arrive qu'avec la huitième puce", async ({ page }) => {
    const owned = Object.fromEntries(PARTS.map((s, i) => [`${s}-os98`, i + 1]));
    const plugged = Object.fromEntries(["decor", "theme", "frappe", "curseur", "combo", "merge"].map((s) => [s, { v: "os98", at: 1 }]));
    await seed(page, { "progress:v1": records(300000), "setup:v1": { owned, plugged } });
    await page.goto("./#/setup");
    await expect(page.locator("html")).toHaveAttribute("data-uni", "os98");
    await part(page, "Grille").click();
    await chip(page, "os98").click(); // déjà branchée : pas de démarrage
    await page.waitForTimeout(900);
    await expect(page.locator(".su-boot")).toHaveCount(0);
    await part(page, "Push").click();
    await chip(page, "os98").click(); // la septième
    await expect(part(page, "Push")).toHaveAttribute("aria-label", "Push : Copie, univers Bureau 98");
    await page.waitForTimeout(900);
    await expect(page.locator(".su-boot")).toHaveCount(0);
    await part(page, "Cascade").click();
    await chip(page, "os98").click();
    const boot = page.locator(".su-boot");
    await expect(boot).toContainText("Démarrage de Bureau 98");
    await expect(boot).toContainText("Univers Bureau 98 complet");
    await boot.click();
    await expect(boot).toHaveCount(0);
  });

  test("huit emplacements ; une puce Cascade s'achète, se branche et se joue dans l'aperçu", async ({ page }) => {
    await seed(page, { "progress:v1": records(100000) });
    await page.goto("./#/setup");
    await expect(page.locator(".su-mobo button")).toHaveCount(8);
    await part(page, "Cascade").click();
    await chip(page, "prod").click();
    await solder(page);
    await expect(part(page, "Cascade")).toHaveAttribute("aria-label", "Cascade : Dockers, univers Prod");
    await expect(page.locator(".cx-layer.cxw-prod .cxw-box").first()).toBeAttached();
    await expect(page.locator(".su-screen .hc-score strong")).toHaveText("60"); // 3 liaisons (#633)
    expect(Object.keys((await stored(page)).owned)).toEqual(["cascade-prod"]);
    // le bouton Rejouer la relance ; changer d'emplacement coupe tout
    await page.getByRole("button", { name: "Rejouer l'aperçu" }).click();
    await expect(page.locator(".cx-layer.cxw-prod .cxw-box").first()).toBeAttached();
    await part(page, "Grille").click();
    await expect(page.locator(".cx-layer, .cx-stamp, .cx-arm")).toHaveCount(0);
  });

  test("l'aperçu joue le combo et le merge final de la puce choisie, et s'arrête en quittant la page", async ({ page }) => {
    await seed(page, { "progress:v1": records(1000) });
    await page.goto("./#/setup");
    await part(page, "Combo").click();
    await chip(page, "kernel").click();
    await expect(page.locator(".su-screen .combo.t4")).toBeVisible();
    await expect(page.locator(".su-screen .combo .cb-kernel")).toBeVisible();
    await expect(page.locator(".su-screen .combo .fl-svg")).toBeHidden();
    await part(page, "Merge").click();
    await chip(page, "kernel").click();
    await expect(page.locator(".pfx canvas.mfx")).toBeAttached();
    await page.goto("./#/");
    await expect(page.locator(".pfx")).toHaveCount(0);
  });

  test("Kernel complet : lignes de démarrage, « noyau stable » et « noyau panic », pluie, cascade et merge final", async ({ page }) => {
    test.setTimeout(90_000);
    await seed(page, { "progress:v1": records(300000), "setup:v1": world("kernel", ["combo"]) });
    await page.goto("./#/setup");
    await part(page, "Combo").click();
    await chip(page, "kernel").click();
    const boot = page.locator(".su-boot");
    for (const t of ["[ OK ] noyau chargé", "[ OK ] 8 modules sur 8", "[ OK ] init démarré", "Univers Kernel complet"]) await expect(boot).toContainText(t);
    await boot.click();

    const g = loadGrid("git", 1), word = (a: string) => g.words.find((w) => w.answer === a)!;
    await open(page, g);
    await expect(page.locator(".ud-rain i")).toHaveCount(g.words.length);
    // jamais deux colonnes au même endroit
    expect(new Set(await page.locator(".ud-rain i").evaluateAll((l) => l.map((e) => (e as HTMLElement).style.getPropertyValue("--x")))).size).toBe(g.words.length);
    // que des signes dans les cases vides : une lettre ou un chiffre ferait croire à une réponse
    const signs = await page.locator(".cell").evaluateAll((l) => l.map((e) => (e as HTMLElement).dataset.gx ?? "").join(""));
    expect(signs).toMatch(/^[^\p{L}\p{N}\s]+$/u);

    await selectWord(page, g, word("SHORT"));
    await typeWord(page, g, word("SHORT"), "XXXXX");
    await page.keyboard.press("Enter");
    await expect(page.getByText("panic", { exact: true })).toBeVisible();
    await solveWord(page, g, word("SHORT"));
    await expect(page.getByText("stable", { exact: true })).toBeVisible();
    await expect(page.locator(".ud-rain i.on")).toHaveCount(1);
    await solveWord(page, g, word("INVITE")); // croise SHORT
    await expect(page.locator(".cx-layer.cxw-kernel .cxw-gl").first()).toBeAttached();
    await expect(page.locator(".cx-layer")).toHaveCount(0);

    await guessMystery(page, g.mystery.answer, { wait: false });
    await expect(page.locator(".pfx canvas.mfx")).toBeAttached();
    await expect(page.locator(".pfx .mfx-l")).toHaveCount(g.mystery.answer.length);
    await expect(page.locator(".pfx-tag.gold")).toContainText("merged +");
  });

  test("animations réduites : la cascade n'explose pas, la pluie ne tombe pas", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seed(page, { "progress:v1": records(300000), "setup:v1": world("kernel") });
    await page.addInitScript(() => {
      const w = window as unknown as { blasts: number };
      w.blasts = 0;
      new MutationObserver((list) => {
        for (const m of list) for (const n of m.addedNodes) if (n instanceof HTMLElement && n.matches(".cx-layer, .cx-arm, .cx-glow, .mfx")) w.blasts++;
      }).observe(document, { childList: true, subtree: true });
    });
    await page.goto("./#/setup");
    await part(page, "Cascade").click();
    await page.getByRole("button", { name: "Rejouer l'aperçu" }).click();
    await expect(page.locator(".cx-stamp .cx-name")).toHaveText("octopus merge");
    await expect(page.locator(".su-screen .hc-score strong")).toHaveText("60");
    const g = loadGrid("git", 1);
    await open(page, g);
    for (const a of ["SHORT", "INVITE"]) await solveWord(page, g, g.words.find((w) => w.answer === a)!);
    expect(await page.evaluate(() => (window as unknown as { blasts: number }).blasts)).toBe(0);
    expect(await page.locator(".ud-rain i").first().evaluate((e) => getComputedStyle(e).animationName)).toBe("none");
  });

  // Bureau 98 a la police la plus large
  for (const uni of ["git", "os98"]) test(`360 px de large, univers ${uni} : huit emplacements, cinq puces par rangée et les quatre récompenses dessous, sans défilement ni nom coupé`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await seed(page, { "progress:v1": records(300000), "setup:v1": world(uni) });
    await page.goto("./#/setup");
    for (const name of ["Décor", "Grille", "Clavier", "Combo", "Curseur", "Push", "Merge", "Cascade"]) {
      await part(page, name).click();
      await expect(page.locator(".su-tray")).toHaveAttribute("aria-label", `Puces ${name}`);
      await fits(page);
      const seen = await page.evaluate(() => {
        const tops = new Set([...document.querySelectorAll<HTMLElement>(".su-tray li")].map((e) => e.offsetTop));
        const cut = [...document.querySelectorAll<HTMLElement>(".su-tray .notion, .su-mobo .notion")].flatMap((b) => {
          const box = b.getBoundingClientRect();
          return [...b.querySelectorAll(".np-name, .su-tag, .su-band > span")].flatMap((t) => {
            const r = document.createRange();
            r.selectNodeContents(t);
            const w = r.getBoundingClientRect();
            return w.width && (w.left < box.left - 1 || w.right > box.right + 1) ? [`${t.textContent} ${Math.round(w.width)}/${Math.round(box.width)}`] : [];
          });
        });
        return { rows: tops.size, cut };
      });
      expect(seen, name).toEqual({ rows: 2, cut: [] });
    }
  });

  test("le décor branché habille l'accueil et la partie, aussi après rechargement", async ({ page }) => {
    await seed(page, { "progress:v1": records(300000), "setup:v1": { owned: { "decor-zero": 1, "theme-prod": 1 }, plugged: { decor: { v: "zero", at: 1 }, theme: { v: "prod", at: 1 } } } });
    await page.goto("./#/");
    await expect(page.locator("html")).toHaveAttribute("data-uni", "zero");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-uni", "zero");
    const g = loadGrid("git", 1);
    await page.goto(`./#/${g.theme}/${g.level}`);
    await expect(page.locator("html")).toHaveAttribute("data-uni", "zero");
    await expect(page.locator(".game")).toHaveAttribute("data-cells", "prod");
    await expect(page.locator(".game")).toHaveAttribute("data-cursor", "git");
  });

  test("animations réduites : pas de vol, la puce se branche tout de suite", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seed(page, { "progress:v1": records(100000) });
    await page.goto("./#/setup");
    await countFlights(page);
    await part(page, "Curseur").click();
    await chip(page, "zero").click();
    await solder(page);
    await expect(part(page, "Curseur")).toHaveAttribute("aria-label", "Curseur : Prompt, univers Zero-day");
    expect(await flights(page)).toBe(0);
  });

  test("menu de l'avatar à 6 entrées ; Réglages : [à propos] juste avant [danger], qui reste la dernière", async ({ page }) => {
    await seed(page, {});
    await page.goto("./#/");
    await page.locator(".appnav .ab-me, .appnav .ab-av").first().click();
    await expect(page.getByRole("menuitem")).toHaveCount(6);
    await expect(page.getByRole("menuitem", { name: /Notions|Patch notes|Setup/ })).toHaveCount(0);
    await page.getByRole("menuitem", { name: "Réglages" }).click();
    const titles = await page.locator(".pf-card > h2").allTextContents();
    expect(titles.slice(-2)).toEqual(["[à propos]", "[danger]"]);
    await expect(page.locator(".pf-foot")).toHaveCount(0);
    await expect(page.locator(".pf-apropos a[href='./confidentialite.html']")).toBeVisible();
    await page.locator(".pf-apropos a[href='#/patch-notes']").click();
    await expect(page).toHaveURL(/#\/patch-notes$/);
    await page.goto("./#/");
    await expect(page.locator("a[href='./confidentialite.html']")).toBeVisible(); // Google OAuth : le lien reste en bas de l'accueil
  });

  test("git reset --hard : les puces se reverrouillent et Git se rebranche", async ({ page }) => {
    await seed(page, { "progress:v1": records(300000), "setup:v1": { owned: { "decor-zero": 1 }, plugged: { decor: { v: "zero", at: 1 } } } });
    await page.goto("./#/reglages");
    await expect(page.locator("html")).toHaveAttribute("data-uni", "zero");
    await expect(page.locator(".pf-danger")).toContainText("puces du Setup");
    await page.locator(".pf-reset").click();
    await page.locator(".pf-reset").click();
    await expect(page.locator(".pf-reset-out")).toContainText("HEAD is now at");
    await expect(page.locator("html")).toHaveAttribute("data-uni", "git"); // sans changer d'écran
    await page.goto("./#/setup");
    await expect(page.locator("html")).toHaveAttribute("data-uni", "git");
    expect(await balance(page)).toBe(0);
    expect(await stored(page)).toEqual({ owned: {}, plugged: {} });
  });
}

/** #702 L'univers des puces : 4 puces Prod débloquées, une Zero, de quoi souder les moins chères. */
const some = {
  owned: Object.fromEntries(["theme-prod", "frappe-prod", "combo-prod", "curseur-prod", "theme-zero"].map((s) => [s, 1])),
  plugged: { theme: { v: "zero", at: 1 }, push: { v: "os98", at: 1 } },
};
some.owned["push-os98"] = 1;
const tab = (page: Page, name: string) => page.locator(".su-tabs").getByRole("button", { name, exact: true });
const tile = (page: Page, name: string) => page.locator(".su-tray").getByRole("button", { name: new RegExp(`^Univers ${name},`) });
const plugIt = (page: Page) => page.locator(".su-info .cmd-p");
const worn = async (page: Page) => Object.fromEntries(Object.entries((await stored(page))?.plugged ?? {}).map(([k, v]) => [k, (v as { v: string }).v]));

export function worldTests() {
  test("#702 chaque puce porte le nom de son univers, dans le tiroir et sur l'aperçu", async ({ page }) => {
    await seed(page, { "progress:v1": records(100000), "setup:v1": some });
    await page.goto("./#/setup");
    await expect(tab(page, "Par pièce")).toHaveAttribute("aria-pressed", "true");
    for (const name of ["Grille", "Merge", "Décor"]) {
      await part(page, name).click();
      await expect(page.locator(".su-tray .su-band")).toHaveText(["Git", "Prod", "Bureau 98", "Zero-day", "Kernel", "Silicium", "Réseau", "IA", "Quantique"]);
    }
    await part(page, "Grille").click();
    await expect(page.locator(".su-info .su-world")).toContainText("Zero-day");
    await expect(part(page, "Push").locator(".su-mark")).toBeVisible(); // le logo de l'univers branché
    await expect(part(page, "Merge").locator(".su-mark")).toHaveCount(0); // Git ne met rien
  });

  test("#702 par univers : la carte mère montre ses 8 puces ; brancher ne change que celles qu'on a", async ({ page }) => {
    await seed(page, { "progress:v1": records(1000), "setup:v1": some });
    await page.goto("./#/setup");
    await tab(page, "Par univers").click();
    await expect(tab(page, "Par univers")).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".su-tray .su-tag")).toHaveText(["8/8", "4/8", "1/8", "1/8", "0/8", "0/8", "0/8", "0/8", "0/8"]);
    await tile(page, "Prod").click();
    await expect(tile(page, "Prod")).toHaveAttribute("aria-pressed", "true");
    for (const name of ["Grille", "Clavier", "Combo", "Curseur"]) await expect(part(page, name)).toHaveAttribute("aria-label", /univers Prod, débloquée$/);
    for (const name of ["Décor", "Push", "Merge", "Cascade"]) await expect(part(page, name)).toHaveAttribute("aria-label", /univers Prod, verrouillée$/);
    expect(await worn(page)).toEqual({ theme: "zero", push: "os98" }); // l'essai n'est pas enregistré
    await expect(plugIt(page)).toHaveText(/brancher\s*4 puces/);
    await plugIt(page).click();
    const after = { theme: "prod", frappe: "prod", combo: "prod", curseur: "prod", push: "os98" };
    await expect.poll(() => worn(page)).toEqual(after);
    await expect(part(page, "Grille")).toHaveAttribute("aria-label", /univers Prod, branchée$/, { timeout: 10_000 });
    await expect(plugIt(page)).toHaveCount(0);
    await expect(page.getByText("Univers Prod complet")).toHaveCount(0); // pas d'écran de démarrage à moitié
    await page.reload();
    expect(await worn(page)).toEqual(after);
    await expect(part(page, "Push")).toHaveAttribute("aria-label", /univers Bureau 98$/);
  });

  test("#702 un univers entier se branche avec son écran de démarrage", async ({ page }) => {
    await seed(page, { "progress:v1": records(1000), "setup:v1": { ...world("kernel"), plugged: {} } });
    await page.goto("./#/setup");
    await tab(page, "Par univers").click();
    await tile(page, "Kernel").click();
    await expect(page.locator("html")).toHaveAttribute("data-uni", "kernel");
    await page.keyboard.press("Tab"); // l'écran reste utilisable au clavier
    await expect(plugIt(page)).not.toHaveAttribute("aria-disabled", "true");
    await plugIt(page).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText("Univers Kernel complet")).toBeVisible({ timeout: 10_000 });
    expect(await worn(page)).toEqual(Object.fromEntries(PARTS.map((s) => [s, "kernel"])));
    await expect(plugIt(page)).toHaveCount(0);
  });

  test("#702 depuis un univers, une puce verrouillée s'ouvre et se soude ; le compte suit", async ({ page }) => {
    await seed(page, { "progress:v1": records(900000), "setup:v1": some });
    await page.goto("./#/setup");
    await tab(page, "Par univers").click();
    await tile(page, "Prod").click();
    await part(page, "Merge").click();
    await expect(page.locator(".su-buy")).toBeVisible();
    await solder(page);
    await tab(page, "Par univers").click();
    await expect(tile(page, "Prod")).toHaveAccessibleName("Univers Prod, 5 puces sur 8");
    expect((await worn(page)).merge).toBe("prod");
  });

  test("#702 regarder un univers puis partir ne change rien", async ({ page }) => {
    await seed(page, { "progress:v1": records(1000), "setup:v1": some });
    await page.goto("./#/setup");
    await tab(page, "Par univers").click();
    await tile(page, "Quantique").click();
    await expect(page.locator("html")).toHaveAttribute("data-uni", "quantique");
    await expect(plugIt(page)).toHaveCount(0);
    await page.goto("./#/");
    await expect(page.locator("html")).toHaveAttribute("data-uni", "git");
    expect(await worn(page)).toEqual({ theme: "zero", push: "os98" });
  });

  test("#702 petits écrans : rien ne déborde, et le bouton brancher se voit sans défiler", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seed(page, { "progress:v1": records(1000), "setup:v1": { owned: { ...some.owned, ...world("os98").owned }, plugged: {} } });
    for (const [width, height] of [[390, 664], [360, 640]]) {
      await page.setViewportSize({ width, height });
      await page.goto("./#/setup");
      await tab(page, "Par univers").click();
      for (const name of ["Prod", "Bureau 98", "Réseau"]) {
        await tile(page, name).click();
        await fits(page);
        const cut = await page.locator(".su-band").evaluateAll((l) => l.filter((b) => b.firstElementChild!.getBoundingClientRect().width > b.clientWidth).map((b) => b.textContent));
        expect(cut, `${name} à ${width} px`).toEqual([]);
        if (name === "Réseau") continue;
        await page.evaluate(() => scrollTo(0, 0));
        await expect(plugIt(page)).toBeInViewport({ ratio: 1 });
      }
      await page.goto("./#/");
    }
    await page.goto("./#/setup");
    await tab(page, "Par univers").click();
    await tile(page, "Prod").click();
    await plugIt(page).click(); // animations réduites : tout de suite en place
    await expect(part(page, "Grille")).toHaveAttribute("aria-label", /branchée$/);
    expect((await worn(page)).theme).toBe("prod");
  });
}
