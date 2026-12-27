import { expect, test } from "@playwright/test";
import { openMerge, cell, guessMystery, levelIds, loadGrid, open, ordered, selectWord, solveWord, stat } from "./helpers";

// Sur téléphone : on joue uniquement avec le clavier à l'écran.
test("niveau 2 jouable au clavier à l'écran, jusqu'à la fin", async ({ page }) => {
  test.slow(); // 32 mots tapés touche par touche : plus de 60 s sur une machine de CI chargée
  test.setTimeout(120_000); // 32 mots tapés touche par touche : environ 45 s
  const g = loadGrid("poo", 2);
  await open(page, g);
  await expect(page.locator(".keyboard")).toBeVisible();

  const tapWord = async (text: string) => {
    for (const ch of text) await page.locator(".key", { hasText: new RegExp(`^${ch}$`) }).tap();
    await page.locator(".key.enter").tap();
  };

  const [first, ...rest] = ordered(g);
  await selectWord(page, g, first);
  await tapWord("X".repeat(first.answer.length));
  expect(await stat(page, "erreurs")).toBe(1);

  await selectWord(page, g, first);
  await tapWord(first.answer);
  for (const w of rest) {
    await selectWord(page, g, w);
    await tapWord(w.answer);
  }
  await guessMystery(page, g.mystery.answer);
  await expect(page.locator("dialog.end")).toBeVisible();

  // La page ne doit pas défiler loin de la grille pendant la partie
  await page.goto("./");
  await open(page, g);
  await selectWord(page, g, rest[rest.length - 1]);
  await page.locator(".key", { hasText: /^A$/ }).tap();
  await expect(page.locator(".grid")).toBeInViewport();
});

test("intro sur téléphone : la grille du logo et la PR tiennent dans l'écran", async ({ page }) => {
  await page.goto("./");
  const intro = page.locator(".intro");
  await expect(intro.locator(".iplay")).toHaveClass(/show/);
  const vw = page.viewportSize()!.width;
  const vh = page.viewportSize()!.height;
  for (const sel of [".igrid", ".ipr", ".iskip"]) {
    const b = (await intro.locator(sel).boundingBox())!;
    expect(b.x).toBeGreaterThanOrEqual(0);
    expect(b.x + b.width).toBeLessThanOrEqual(vw);
    expect(b.y + b.height).toBeLessThanOrEqual(vh);
  }
  await intro.locator(".iskip").tap();
  await expect(intro).toHaveCount(0);
});

test("fiche notion en plein écran sur mobile, croix accessible", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await solveWord(page, g, g.words.find((w) => w.answer === "INTERFACE")!);
  await page.locator(".typing .gl-btn").tap();
  await page.locator(".log .gitshow").click();
  const panel = page.locator(".fiche-panel");
  const box = (await panel.boundingBox())!;
  const vp = page.viewportSize()!;
  expect(box.width).toBeGreaterThanOrEqual(vp.width - 1);
  const close = page.getByRole("button", { name: "Fermer la fiche" });
  await expect(close).toBeInViewport();
  await page.locator(".fiche-overlay").evaluate((el) => el.scrollTo(0, 2000));
  await expect(close).toBeInViewport();
  await close.click();
  await expect(page.locator(".fiche-overlay")).toHaveCount(0);
});

test("page Notions lisible sur téléphone", async ({ page }) => {
  await page.goto("./#/notions");
  await expect(page.locator(".np-socket")).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("#48 touche effacer bien visible, à l'opposé de la validation", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const erase = page.locator(".key.erase");
  const enter = page.locator(".key.enter");
  await expect(erase).toBeVisible();
  const [e, v, w] = [await erase.boundingBox(), await enter.boundingBox(), await page.locator(".key", { hasText: /^W$/ }).boundingBox()];
  expect(e!.x).toBeLessThan(w!.x); // à gauche des lettres
  expect(v!.x).toBeGreaterThan(w!.x); // la validation à droite
  expect(e!.width).toBeGreaterThan(w!.width * 1.5);
  const colors = await Promise.all([erase, enter].map((l) => l.evaluate((el) => getComputedStyle(el).backgroundColor)));
  expect(colors[0]).not.toBe(colors[1]);
  const w0 = ordered(g)[0];
  await selectWord(page, g, w0);
  await page.locator(".key", { hasText: new RegExp(`^${w0.answer[0]}$`) }).click();
  await erase.click();
  await expect(page.locator(".cell.selected .letter")).toHaveText("");
});

test("#49 un seul bouton de validation sur téléphone : « commit », à tous les niveaux", async ({ page }) => {
  for (const level of [1, 2, 3]) {
    await open(page, loadGrid("poo", level));
    await expect(page.locator(".key.enter")).toHaveText("commit");
    await expect(page.locator(".dock .btn.validate")).toBeHidden();
  }
});

test("#47 clavier fixé en bas : la case active et la définition restent visibles pendant la saisie", async ({ page }) => {
  for (const level of [1, 3]) {
    const g = loadGrid("poo", level);
    await open(page, g);
    const typing = page.locator(".typing");
    await expect(typing).toBeVisible();
    const vh = page.viewportSize()!.height;
    const tb = (await typing.boundingBox())!;
    expect(Math.round(tb.y + tb.height)).toBeGreaterThanOrEqual(vh - 1); // collé au bas de l'écran
    for (const w of ordered(g).slice(0, 4)) {
      await selectWord(page, g, w);
      for (const ch of w.answer) {
        await page.locator(".typing .key", { hasText: new RegExp(`^${ch}$`) }).tap();
        const sel = page.locator(".cell.selected");
        const top = (await typing.boundingBox())!.y;
        const b = (await sel.boundingBox())!;
        expect(b.y + b.height).toBeLessThanOrEqual(top); // jamais sous le clavier
        expect(b.y).toBeGreaterThanOrEqual(0);
        await expect(page.locator(".typing .clue-text")).toBeInViewport();
      }
    }
  }
});

test("#47 le clavier s'efface en fin de partie", async ({ page }) => {
  test.slow(); // #615 32 mots tapés touche par touche
  const g = loadGrid("poo", 1);
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) {
    await selectWord(page, g, w);
    for (const ch of w.answer) await page.locator(".typing .key", { hasText: new RegExp(`^${ch}$`) }).tap();
    await page.locator(".key.enter").tap();
  }
  await expect(page.locator("dialog.end")).toBeVisible();
  await expect(page.locator(".typing")).toBeHidden();
});

test("#58 grille validée : la saisie du merge final s'ouvre avec le clavier du jeu", async ({ page }) => {
  test.slow(); // #615 32 mots tapés touche par touche
  const g = loadGrid("poo", 1);
  await open(page, g);
  await expect(page.locator(".typing")).toBeVisible();
  for (const w of ordered(g)) {
    await selectWord(page, g, w);
    for (const ch of w.answer) await page.locator(".typing .key", { hasText: new RegExp(`^${ch}$`) }).tap();
    await page.locator(".key.enter").tap();
  }
  await expect(page.locator(".mystery .fx-pill")).toHaveText("Open");
  await expect(page.locator(".typing .merge-bar")).toBeInViewport();
  await expect(page.locator(".typing .keyboard")).toBeVisible();
  await expect(page.locator(".mystery input")).toHaveCount(0); // pas de clavier du téléphone
  await guessMystery(page, g.mystery.answer);
  await expect(page.locator("dialog.end")).toBeVisible({ timeout: 20_000 });
});

test("#80 accueil en git graph lisible sur téléphone", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/");
  await expect(page.locator(".gitgraph a.level").first()).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  await expect(page.locator(".gitgraph a.level.next .gg-msg")).toHaveText(/^(niveau|grille) 1 · Premiers commits$/, { useInnerText: true }); // préfixe masqué
  await page.locator(".gitgraph a.level.next").tap();
  await expect(page.locator(".grid")).toBeVisible();
});

test("#81 téléphone : pas de panneau, un appui lance directement le niveau", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/");
  await expect(page.locator(".gg-detail")).toBeHidden();
  await page.locator('.gitgraph a.level[href="#/git/1/2"]').tap(); // #288 la grille 2 du premier niveau, dépliée par défaut
  await expect(page).toHaveURL(/#\/git\/1\/2$/);
  await expect(page.locator(".grid")).toBeVisible();
});

test("#85 page Patch notes lisible sur téléphone", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/patch-notes");
  await expect(page.locator(".pn-card").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test("#24 téléphone : le message est visible au-dessus du clavier et ne bloque pas les appuis", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const w = ordered(g)[0];
  await selectWord(page, g, w);
  await page.locator(".typing .key", { hasText: new RegExp(`^${w.answer[0]}$`) }).tap();
  await page.locator(".key.enter").tap();
  const toast = page.locator(".toast");
  await expect(toast).toBeInViewport();
  const [t, k] = [(await toast.boundingBox())!, (await page.locator(".typing").boundingBox())!];
  expect(t.y + t.height).toBeLessThanOrEqual(k.y + 1);           // au-dessus du clavier
  expect(await toast.evaluate((el) => getComputedStyle(el).pointerEvents)).toBe("none");
});

test("#95 téléphone : marqueurs complets lisibles, dans le plateau", async ({ page }) => {
  const g = loadGrid("poo", 2);
  await open(page, g);
  const w = ordered(g)[0];
  await selectWord(page, g, w);
  for (const ch of w.answer.slice(0, -1) + (w.answer.endsWith("Z") ? "Y" : "Z")) await page.locator(".typing .key", { hasText: new RegExp(`^${ch}$`) }).tap();
  await page.locator(".key.enter").tap();
  await expect(page.locator(".cf-mark.ours")).toHaveText("<<<<<<< HEAD");
  const wrap = (await page.locator(".board-wrap").boundingBox())!;
  for (const m of await page.locator(".cf-mark").all()) {
    const b = (await m.boundingBox())!;
    expect(b.x + b.width).toBeLessThanOrEqual(wrap.x + wrap.width + 1);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test("#99 téléphone : pastille de profil et page de profil sans débordement", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/");
  await expect(page.locator(".ab-me")).toBeVisible();
  await page.locator(".ab-me").tap();
  await page.getByRole("menuitem", { name: "Mon profil" }).tap();
  await expect(page.getByLabel("name =")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test("#605 téléphone : « git log » remplace la jauge et ouvre le panneau des commits", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await expect(page.locator(".combo-gauge")).toHaveCount(0);
  await expect(page.locator(".factcard")).toBeHidden();
  const btn = page.locator(".typing .gl-btn");
  const sheet = page.getByRole("dialog", { name: "git log" });
  await expect(sheet).toBeHidden();
  const [w1, w2] = ordered(g);
  await solveWord(page, g, w1);
  await expect(btn).toHaveClass(/glow/);
  await expect(btn).not.toHaveClass(/glow/);
  await solveWord(page, g, w2);
  await expect(btn).toHaveText("$ git log2");
  // l'anneau de la flamme suit la série : 2 mots sur 5
  await expect(page.locator(".hud .stat.combo")).toHaveAttribute("style", /--fill: ?0\.4/);
  await expect(page.locator(".hud-msg .cg-msg.show")).toHaveText("combo ×1.5");
  await btn.tap();
  await expect(sheet).toContainText(w2.fact);
  await sheet.locator(".gitshow").first().tap();
  await expect(page.locator(".fiche-panel")).toBeInViewport();
  await page.getByRole("button", { name: "Fermer la fiche" }).tap();
  await expect(sheet).toBeVisible();
  await sheet.getByRole("button", { name: "Fermer le git log" }).tap();
  await expect(sheet).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test("#605 téléphone : l'anneau prend la couleur de la puce Combo", async ({ page }) => {
  await open(page, loadGrid("poo", 1));
  const chip = page.locator(".hud .stat.combo");
  const ring = () => chip.evaluate((el) => getComputedStyle(el).getPropertyValue("--ring").trim());
  const gold = await ring();
  const colors = new Set([gold]);
  for (const uni of ["prod", "os98", "zero", "kernel", "silicium", "reseau", "ia", "quantique"]) {
    await chip.evaluate((el, u) => el.closest<HTMLElement>("[data-combo]")!.setAttribute("data-combo", u), uni);
    colors.add(await ring());
  }
  expect(colors.size).toBe(9);
});

test("#149 pas de défilement horizontal sur les téléphones de 360 et 320 px", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  for (const width of [360, 320]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ["#/", "#/profil", "#/notions", "#/patch-notes"]) {
      await page.goto(`./${path}`);
      await expect(page.locator("main")).toBeVisible();
      // Comparé à la largeur demandée : quand la page déborde, le navigateur dézoome et innerWidth grandit avec elle.
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollWidth, `${path} à ${width} px`).toBeLessThanOrEqual(width);
    }
  }
  await page.goto("./#/");
  const msg = page.locator(".gitgraph a.level .gg-msg").first();
  expect(await msg.evaluate((el) => getComputedStyle(el).textOverflow)).toBe("ellipsis");
});

test("#144 téléphone : l'icône merge tient dans le coin de la case", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const w = ordered(g)[0];
  await selectWord(page, g, w);
  for (const ch of w.answer) await page.locator(".typing .key", { hasText: new RegExp(`^${ch}$`) }).tap();
  await page.locator(".key.enter").tap();
  await expect(page.locator(".cell .mi")).toHaveCount(w.answer.length);
  await expect(page.locator(".cell .mi.born")).toHaveCount(0);
  for (const i of [0, w.answer.length - 1]) {
    const c = w.dir === "across" ? cell(page, w.row, w.col + i) : cell(page, w.row + i, w.col);
    const cb = (await c.boundingBox())!;
    const mb = (await c.locator(".mi").boundingBox())!;
    expect(mb.width).toBeGreaterThanOrEqual(8); // lisible
    expect(mb.x + mb.width).toBeLessThanOrEqual(cb.x + cb.width + 0.5); // dans la case
    expect(mb.y).toBeGreaterThanOrEqual(cb.y - 0.5);
  }
});

test("#141 téléphone : merge final trouvé tôt, le terminal et la PR mergée restent au-dessus du clavier", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await guessMystery(page, g.mystery.answer, { wait: false });
  const pr = page.locator(".mystery.as-overlay .pr-head");
  await expect(pr.locator(".fx-pill")).toHaveText("Merged");
  await expect(pr).toBeInViewport();
  await expect(page.locator(".mystery.as-overlay")).toHaveCount(0); // la carte se referme seule
  await expect(page.locator(".typing")).toBeVisible(); // la grille n'est pas finie : le clavier reste
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("#143 téléphone : le push refusé se lit dans la saisie du merge final, sans défilement", async ({ page }) => {
  const g = loadGrid("git", 2);
  await open(page, g);
  await openMerge(page);
  const y = await page.evaluate(() => document.querySelector(".game")!.scrollTop);
  await page.keyboard.type("Z".repeat(g.mystery.answer.length));
  await page.keyboard.press("Enter");
  await expect(page.locator(".merge-err")).toContainText("! [rejected]");
  await expect(page.locator(".merge-err")).toBeInViewport();
  await page.waitForTimeout(1200); // le terminal de la carte finit de s'écrire
  expect(await page.evaluate(() => document.querySelector(".game")!.scrollTop)).toBe(y);
});

test("#142 téléphone : le bandeau Deployed to production est visible avant l'écran de fin", async ({ page }) => {
  const g = loadGrid("poo", 1);
  test.setTimeout(Math.max(60_000, g.words.length * 4_000)); // #615 32 mots tapés un à un sur téléphone
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  await expect(page.locator(".deploy-wait")).toBeVisible();
  for (const w of ordered(g)) {
    await selectWord(page, g, w);
    for (const ch of w.answer) await page.locator(".typing .key", { hasText: new RegExp(`^${ch}$`) }).tap();
    await page.locator(".key.enter").tap();
  }
  await expect(page.locator(".mystery .deploy")).toBeInViewport();
  await expect(page.locator("dialog.end")).toBeVisible();
});

test("#146 téléphone : les checks du git graph tiennent sur la ligne", async ({ page }) => {
  const T = "git"; // #288 le test ne dépend plus du nombre de grilles par niveau d'une branche
  await page.addInitScript((id) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ [id]: { best: 1240, stars: 2, plays: 1 } }));
  }, `${T}-1`);
  await page.goto("./#/");
  await page.locator(".gg-sum").click(); // la grille déjà jouée est repliée
  const checks = page.locator(`.gitgraph a.level[href="#/${T}/1"] .checks`);
  await expect(checks.locator(".mck.on")).toHaveCount(2);
  const row = (await page.locator(`.gitgraph a.level[href="#/${T}/1"]`).boundingBox())!;
  const box = (await checks.boundingBox())!;
  expect(box.x + box.width).toBeLessThanOrEqual(row.x + row.width);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("#148 téléphone : le niveau qui vient de changer est amené à l'écran", async ({ page }) => {
  // #288 POO : le niveau 1 est fini ; il manquait une grille au niveau 2, terminée depuis la dernière visite (merge du niveau)
  const done = (ids: string[], best: number, stars: number) => Object.fromEntries(ids.map((id) => [id, { best, stars, plays: 1 }]));
  const l2 = levelIds("poo", 2);
  const before = { ...done(levelIds("poo", 1), 1240, 3), ...done(l2.slice(0, -1), 980, 2) };
  const now = { ...before, ...done(l2.slice(-1), 1120, 2) };
  await page.addInitScript(([b, n]) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    sessionStorage.setItem("merge-conflict:graph-drawn", "1");
    if (!sessionStorage.getItem("seeded")) {
      localStorage.setItem("merge-conflict:home-seen:v1", JSON.stringify(b));
      localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(n));
      sessionStorage.setItem("seeded", "1");
    }
  }, [before, now] as const);
  await page.goto("./#/");
  await expect(page.locator(".gg-just")).toBeInViewport();
  await expect(page.locator(".gg-toast")).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

// #262 Accueil d'un niveau à plusieurs grilles sur téléphone : la sous-branche se déplie dans la liste, sans débordement
test("accueil : niveau à plusieurs grilles, la grille suivante se lance d'un toucher", async ({ page }) => {
  const ids = levelIds("git", 1);
  await page.addInitScript((p) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    sessionStorage.setItem("merge-conflict:graph-drawn", "1");
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p));
  }, Object.fromEntries(ids.slice(0, 2).map((id) => [id, { best: 900, stars: 2, plays: 1 }])));
  await page.goto("./#/");
  const l1 = page.locator('.gg-lvl[data-theme="git"][data-level="1"]');
  await expect(l1).toContainText("2/5 grilles");
  await expect(page.locator(".gg-sum")).toContainText("✓ 2 grilles jouées");
  await expect(page.locator('.gg-lvlock[data-theme="git"][data-level="2"]')).toContainText("🔒 encore 3 grilles");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const box = await page.locator(".gitgraph a.level.next").boundingBox();
  expect(box!.height).toBeGreaterThanOrEqual(44); // zone tactile
  await page.locator(".gitgraph a.level.next").tap();
  await expect(page).toHaveURL(/#\/git\/1\/3$/);
  await expect(page.locator(".grid")).toBeVisible();
});

// #273 Téléphone : une grille quittée est reprise
test("grille quittée avant la fin, reprise au clavier à l'écran", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const [first] = ordered(g);
  await selectWord(page, g, first);
  for (const ch of first.answer) await page.locator(".key", { hasText: new RegExp(`^${ch}$`) }).tap();
  await page.locator(".key.enter").tap();
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await page.goto("./#/poo/1");
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
  await expect(page.locator(".cg-msg.show")).toHaveText("Grille reprise");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

for (const [width, height] of [[320, 640], [390, 844], [430, 932], [820, 1180]]) {
  test(`téléphone ${width}×${height} : merge final trouvé tôt, la grille est centrée au-dessus du clavier`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const g = loadGrid("poo", 1);
    await open(page, g);
    await guessMystery(page, g.mystery.answer);
    await page.waitForTimeout(600);
    const off = await page.evaluate(() => {
      const r = document.querySelector(".board-wrap")!.getBoundingClientRect();
      const top = document.querySelector<HTMLElement>(".topbar")!.offsetHeight;
      const bottom = document.querySelector(".typing")!.getBoundingClientRect().top;
      const game = document.querySelector(".game")!;
      const max = game.scrollHeight - game.clientHeight;
      const ideal = game.scrollTop + r.top - top - Math.max(8, (bottom - top - r.height) / 2);
      return Math.abs(game.scrollTop - Math.min(max, Math.max(0, ideal)));
    });
    expect(off).toBeLessThanOrEqual(2);
  });
}

test("téléphone : pendant une partie la page ne défile pas, le clavier reste entier", async ({ page }) => {
  await open(page, loadGrid("poo", 1));
  const bottom = () => page.locator(".typing").evaluate((el) => Math.round(innerHeight - el.getBoundingClientRect().bottom));
  await page.locator(".game").evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await page.evaluate(() => window.scrollTo(0, 500));
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  expect(await bottom()).toBe(0);
});

test("#505 sur téléphone, l'annonce de la réserve de ◆ est sous la pastille et tient dans l'écran", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:defis:v1", JSON.stringify({ cards: {}, tested: 0, bonus: 8, hinted: false, failNoted: false })));
  await open(page, loadGrid("poo", 1));
  const note = page.locator(".tok-note");
  await expect(note).toHaveText("+2 ◆ des notions · 6 en réserve");
  const box = (await note.boundingBox())!;
  const pill = (await page.locator(".hc-tok").boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  expect(box.y).toBeGreaterThanOrEqual(pill.y + pill.height - 8);
});

test("#599 toucher la grille abandonne la saisie du merge final", async ({ page }) => {
  const g = loadGrid("git", 1);
  await open(page, g);
  await page.locator(".merge-chip").tap();
  await expect(page.locator(".merge-bar")).toBeVisible();
  await page.locator(".cell:not(.block)").first().tap();
  await expect(page.locator(".merge-bar")).toBeHidden();
  await expect(page.locator(".cluebar")).toBeVisible();
});

test("#607 toucher hors de la saisie du merge final la ferme, pas le clavier", async ({ page }) => {
  const g = loadGrid("git", 1);
  await open(page, g);
  const bar = page.locator(".merge-bar");
  await page.locator(".merge-chip").tap();
  await page.locator(".typing .key", { hasText: /^A$/ }).tap();
  await expect(bar).toBeVisible();
  await page.locator(".hud").tap({ position: { x: 5, y: 5 } });
  await expect(bar).toBeHidden();
  await page.locator(".merge-chip").tap();
  await expect(page.locator(".merge-bar .slot").first()).toHaveText("A"); // lettres gardées à la réouverture
  await page.locator(".grid").tap({ position: { x: 2, y: 2 } });
  await expect(bar).toBeHidden();
});

test("au doigt, ni règles ni listes de définitions sous la grille", async ({ page }) => {
  await open(page, loadGrid("poo", 1));
  await expect(page.locator(".side .rules")).toHaveCount(0);
  for (const list of await page.locator(".clue-list").all()) await expect(list).toBeHidden();
  await expect(page.locator(".log-wrap")).toBeHidden(); // #605 il s'ouvre par le bouton « git log »
});
