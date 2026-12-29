import { expect, test } from "@playwright/test";
import { cell, guessMystery, joker, loadGridK, open, selectWord, solveWord, typeWord, score } from "./helpers";
// @ts-expect-error modèle en JavaScript, sans types
import { V6, alea, charge, meilleur, melange, partie } from "./bareme-modele.mjs";

// #497 #633 Barème v5 : de vraies parties (erreurs, linter, jokers, mauvais merge final, ◆ des Notions) donnent au point près
// le score d'un modèle écrit à part du jeu. Le score est comparé tous les 4 mots, puis le record de fin de grille.
test.use({ contextOptions: { reducedMotion: "reduce" } });

const GRIDS = charge();
const DEFIS = "merge-conflict:defis:v1";
// grille, graine, ◆ en réserve dans les Notions, partie parfaite (meilleur ordre, merge final à vide)
const CASES: [string, number, number, boolean][] = [
  // parties parfaites : le meilleur ordre ne se calcule que sur les petites grilles (2^n états)
  ["securite-1", 2, 0, false],
  ["spring-1", 2, 4, false],
  ["sql-2-2", 4, 3, false],
  ["poo-2", 5, 1, false],
  ["devops-3", 6, 4, false],
  ["securite-3-5", 10, 2, false],
];

for (const [id, seed, bank, perfect] of CASES)
  test(`${id} (graine ${seed}, ${bank} ◆ en réserve) : jeu = modèle`, async ({ page }) => {
    test.setTimeout(120_000);
    const G = GRIDS.find((x: { id: string }) => x.id === id);
    const [theme, level, k] = id.split("-");
    const g = loadGridK(theme, Number(level), Number(k ?? 1));
    const r = alea(seed);
    const p = partie(G, V6, bank);
    await page.addInitScript(
      ([key, b]) => {
        if (sessionStorage.getItem("seeded")) return;
        sessionStorage.setItem("seeded", "1");
        localStorage.setItem(key as string, JSON.stringify({ cards: {}, tested: 0, bonus: b, hinted: true, failNoted: true }));
      },
      [DEFIS, bank],
    );
    await open(page, g);
    const order: number[] = perfect ? meilleur(G, V6).ordre : melange(G.n, r);
    const mergeAt = perfect ? 0 : Math.floor(r() * (G.n + 1));
    const log: string[] = [];
    const merge = async () => {
      if (!perfect && mergeAt < order.length && r() < 0.4) { // grille finie : la pull request s'ouvre seule, rien à proposer
        p.mergeRate();
        log.push("merge raté");
        await guessMystery(page, "Z".repeat(g.mystery.answer.length));
      }
      p.merge();
      log.push("merge");
      await guessMystery(page, g.mystery.answer);
      for (const c of g.mystery.cells) p.offert.add(c.join()); // #449 les cases dorées sont remplies et verrouillées
    };
    for (let s = 0; s < order.length; s++) {
      if (s === mergeAt) await merge();
      const i = order[s];
      const w = g.words[i];
      // #585 #652 Les cases servies par un cherry-pick ou posées au départ sont prises dans la page : elles ne changent aucun point
      // (lues dans la sauvegarde, qui compte aussi une lettre encore en vol : sa case est déjà verrouillée pour le jeu)
      const offered = await page.evaluate((grid) => {
        window.dispatchEvent(new Event("pagehide"));
        const gifts: string[] = JSON.parse(localStorage.getItem("merge-conflict:grid-saves:v1") ?? "{}")[grid]?.gifts ?? [];
        return [...gifts, ...[...document.querySelectorAll<HTMLElement>(".cell.given")].map((e) => `${e.dataset.r},${e.dataset.c}`)];
      }, id);
      for (const c of offered) p.offert.add(c);
      const free: string[] = G.cases[i].filter((c: string) => !p.verrou(c));
      if (!perfect && free.length) {
        const x = r();
        if (x < 0.15) {
          // une seule lettre fausse, puis commit
          p.faux();
          log.push(`faux ${w.answer}`);
          // Le mot entier, comme un joueur : retaper la lettre d'une case verrouillée avance simplement
          const bad = G.cases[i].indexOf(free[0]);
          await typeWord(page, g, w, w.answer.slice(0, bad) + (w.answer[bad] === "Q" ? "Z" : "Q") + w.answer.slice(bad + 1));
          await page.keyboard.press("Enter");
        } else if (x < 0.3 && G.niv > 1 && p.jetons >= 1) {
          p.linter();
          log.push(`linter ${w.answer}`);
          await typeWord(page, g, w);
          await joker(page, "Linter");
        } else if (x < 0.4 && p.jetons >= 1) {
          await selectWord(page, g, w);
          const c = await page.locator(".cell.selected").evaluate((e: HTMLElement) => `${e.dataset.r},${e.dataset.c}`);
          if (!p.verrou(c)) {
            p.lettre(c);
            log.push(`lettre ${w.answer}`);
            await joker(page, "Lettre");
          }
        } else if (x < 0.47 && p.jetons >= 2) {
          p.motRevele(i);
          log.push(`mot ${w.answer}`);
          await selectWord(page, g, w);
          await joker(page, "Mot");
          continue;
        }
      }
      p.mot(i);
      log.push(w.answer);
      await solveWord(page, g, w);
      // le dernier mot peut finir la partie (merge final déjà trouvé) : le jeu ajoute alors les ◆ gardés, vérifiés avec le record
      if (s % 4 === 3 && s < order.length - 1) expect(await score(page), log.join(" | ")).toBe(p.score);
    }
    if (mergeAt >= order.length) await merge();
    p.fin();
    const best = () =>
      page.evaluate(() => {
        const found = Object.entries(localStorage).find(([key, v]) => /merge-conflict/.test(key) && /"best"/.test(v));
        return found ? Number((found[1].match(/"best":(\d+)/) ?? [])[1] ?? 0) : null;
      });
    await expect.poll(best, { timeout: 20_000, message: log.join(" | ") }).toBe(p.score);
    // #497 Les ◆ qui ne tiennent pas en main restent en réserve
    const left = Math.max(0, bank - (5 - V6.depart[G.niv]));
    expect(await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "{}").bonus, "merge-conflict:defis:v2")).toBe(left);
  });
