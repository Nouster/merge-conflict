import { expect, test } from "@playwright/test";
import { inside, seedHotfix, startHotfix } from "./hotfix-helpers";

// #204 Téléphone : la lueur des gyrophares ne passe jamais devant la grille, la définition ou le clavier
test("téléphone : la lueur reste derrière la grille, la définition et le clavier", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await startHotfix(page);
  const g = page.locator(".hf-glow");
  expect(await g.evaluate((e) => [getComputedStyle(e).position, getComputedStyle(e).zIndex])).toEqual(["fixed", "-1"]);
  const targets = [page.locator(".grid"), page.locator(".cluebar"), page.locator(".keyboard")];
  const vp = page.viewportSize()!;
  const edge = { x: 0, y: Math.round(vp.height * 0.3), width: 16, height: 60 };
  const shots = async () => [...(await Promise.all(targets.map(async (t) => page.screenshot({ clip: inside((await t.boundingBox())!) })))), await page.screenshot({ clip: edge })];
  const still = ".hf-ring, .hf-ring * { animation: none !important; transition: none !important; } .hf-beam { display: none !important; }";
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 500);
  const style = await page.addStyleTag({ content: `${still} .hf-glow { opacity: 0 !important; }` });
  const off = await shots();
  await style.evaluate((e, still) => (e.textContent = `${still} .hf-glow { opacity: 1 !important; }`), still);
  const on = await shots();

  off.slice(0, 3).forEach((b, i) => expect(on[i].equals(b), `cible ${i} recouverte par la lueur`).toBe(true));
  expect(on[3].equals(off[3]), "la lueur se voit sur le bord").toBe(false);
});
