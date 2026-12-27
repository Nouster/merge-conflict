import { expect, test } from "@playwright/test";
import { allGrids, open } from "./helpers";

// La ligne HUD ne passe pas à la ligne : avec les valeurs les plus larges, rien ne doit sortir de l'écran
for (const width of [320, 360, 375, 402, 430]) {
  test(`la ligne HUD tient dans ${width} px avec un grand score`, async ({ page }) => {
    await page.setViewportSize({ width, height: 760 });
    await open(page, allGrids()[0]);
    const out = await page.locator(".hud").evaluate((hud) => {
      const set = (sel: string, text: string) => (hud.querySelector(sel)!.lastChild!.textContent = text);
      set(".hc-score", "99999");
      set(".combo", "×1.5");
      hud.querySelectorAll(".gems i").forEach((el, i) => el.classList.add(i < 4 ? "on" : "next"));
      set(".hc-err", "12");
      return [...hud.querySelectorAll(":scope > button")]
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width && (r.left < 0 || r.right > innerWidth)).length;
    });
    expect(out).toBe(0);
  });
}
