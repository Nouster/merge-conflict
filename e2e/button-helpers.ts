import { expect, type Page } from "@playwright/test";
import { build, type Rollup } from "vite";

// #561 Règles de taille des boutons (docs/boutons.md) et banc d'essai du composant

/**
 * Écarts aux règles sur l'écran affiché, pour les boutons du composant : 48 px au minimum, un seul principal,
 * rien de plus haut ni de plus large que lui. Une fenêtre (dialog) est jugée à part de l'écran qu'elle couvre.
 */
export const buttonIssues = (page: Page): Promise<string[]> =>
  page.evaluate(() => {
    const issues: string[] = [];
    const scopes = new Map<Element, HTMLElement[]>();
    for (const b of document.querySelectorAll<HTMLElement>(".mcb")) {
      if (!b.offsetWidth || getComputedStyle(b).visibility === "hidden") continue;
      const scope = b.closest("dialog, [role='dialog'], [aria-modal='true']") ?? document.body;
      scopes.set(scope, [...(scopes.get(scope) ?? []), b]);
    }
    const name = (b: HTMLElement) => `« ${b.getAttribute("aria-label") ?? b.textContent?.trim()} »`;
    for (const buttons of scopes.values()) {
      const primaries = buttons.filter((b) => b.classList.contains("mcb-primary"));
      if (primaries.length > 1) issues.push(`${primaries.length} principaux : ${primaries.map(name).join(", ")}`);
      const p = primaries[0];
      for (const b of buttons) {
        // Tailles de mise en page : une animation d'échelle ne compte pas
        const w = b.offsetWidth, hh = b.offsetHeight;
        if (w < 48 || hh < 48) issues.push(`${name(b)} : ${w}×${hh}, moins de 48 px`);
        if (p && b !== p && hh > p.offsetHeight) issues.push(`${name(b)} : plus haut que le principal (${hh} > ${p.offsetHeight})`);
        if (p && b !== p && w > p.offsetWidth) issues.push(`${name(b)} : plus large que le principal (${w} > ${p.offsetWidth})`);
      }
    }
    return issues;
  });

let bundle: Promise<{ js: string; css: string }> | undefined;
/** Le composant seul, compilé pour les tests : aucune page de démonstration ne part en ligne. */
const compiled = () =>
  (bundle ??= build({
    configFile: false,
    logLevel: "error",
    publicDir: false,
    build: { write: false, minify: false, lib: { entry: "src/button.ts", formats: ["iife"], name: "mcButton", fileName: "button" } },
  }).then((r) => {
    const out = (r as Rollup.RollupOutput[])[0].output;
    const css = out.find((f) => f.fileName.endsWith(".css")) as Rollup.OutputAsset;
    return { js: (out[0] as Rollup.OutputChunk).code, css: String(css.source) };
  }));

/** Page du jeu vidée (ses vrais styles restent), avec `mcButton.button` et une colonne `#banc`. Sons et vibrations notés. */
export async function openBench(page: Page) {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: true, asked: true }));
    const calls: unknown[] = ((window as unknown as { __buzz: unknown[] }).__buzz = []);
    Object.defineProperty(navigator, "vibrate", { configurable: true, value: (p: unknown) => (calls.push(p), true) });
  });
  await page.goto("./");
  await expect(page.locator("#app")).not.toBeEmpty();
  const { js, css } = await compiled();
  await page.evaluate(() => {
    document.body.innerHTML = '<main id="banc" style="display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px 14px"></main>';
  });
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: js });
}
