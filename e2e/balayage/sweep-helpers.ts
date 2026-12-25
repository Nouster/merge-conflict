import { expect, test, type Page, type TestInfo } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { buttonIssues } from "../button-helpers";

// #200 Balayage QA : vérifications communes à tous les écrans, sur chaque taille d'écran

/** Les projets « téléphone » jouent au clavier à l'écran. */
export const isPhone = (info: TestInfo) => info.project.name !== "balayage-ordinateur";

/** iPhone 17 en app d'écran d'accueil : zones de sécurité émulées (encoche en haut, barre d'accueil en bas). */
export async function safeAreas(page: Page, info: TestInfo) {
  if (info.project.name !== "balayage-iphone17-app") return;
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setSafeAreaInsetsOverride" as never, { insets: { top: 62, bottom: 34, left: 0, right: 0 } } as never);
}

/** Pas d'intro, son coupé : le balayage regarde la mise en page, pas les animations d'accueil. */
export const quiet = (page: Page) =>
  page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: false, asked: true }));
    // Débordement passager (une animation qui dépasse un instant de l'écran) : le plus large vu entre deux contrôles
    const w = window as unknown as { __mcMaxScroll: number };
    w.__mcMaxScroll = 0;
    const watch = () => {
      const sw = document.documentElement?.scrollWidth ?? 0;
      if (sw > w.__mcMaxScroll) w.__mcMaxScroll = sw;
      requestAnimationFrame(watch);
    };
    requestAnimationFrame(watch);
  });

export interface Layout {
  scrollWidth: number;
  /** Le plus large vu depuis le contrôle précédent, animations comprises. */
  maxScrollWidth: number;
  width: number;
  /** Touches cachées, coupées ou hors de l'écran. */
  keys: string[];
  /** Case sélectionnée cachée sous le clavier. */
  cellUnderKeyboard: boolean;
  /** Définition qui déborde de sa barre (signalée, pas bloquante). */
  clueOverflow: boolean;
}

export const readLayout = (page: Page): Promise<Layout> =>
  page.evaluate(() => {
    const W = window.innerWidth, H = window.innerHeight;
    const keys: string[] = [];
    const typing = document.querySelector<HTMLElement>(".typing");
    // Une fenêtre par-dessus le jeu (git help, fiche, fin de partie) couvre le clavier exprès
    const modal = document.querySelector(".gh-overlay, .fiche-overlay, dialog[open], .hf-overlay, [aria-modal='true']");
    const typingOn = !modal && !!typing && getComputedStyle(typing).display !== "none" && getComputedStyle(typing).position === "fixed";
    if (typingOn)
      for (const k of document.querySelectorAll<HTMLElement>(".typing .key")) {
        const r = k.getBoundingClientRect();
        const name = (k.textContent || k.getAttribute("aria-label") || "?").trim();
        if (r.width < 1 || r.left < 0 || r.top < 0 || r.right > W + 0.5 || r.bottom > H + 0.5) {
          keys.push(`${name} hors écran`);
          continue;
        }
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (!hit || !(hit === k || k.contains(hit))) keys.push(`${name} recouverte par ${hit ? (hit as HTMLElement).className || hit.tagName : "rien"}`);
      }
    const sel = document.querySelector(".cell.selected")?.getBoundingClientRect();
    const tr = typing?.getBoundingClientRect();
    const clue = document.querySelector<HTMLElement>(".clue-text");
    const ww = window as unknown as { __mcMaxScroll?: number };
    const maxScrollWidth = Math.max(ww.__mcMaxScroll ?? 0, document.documentElement.scrollWidth);
    ww.__mcMaxScroll = 0;
    return {
      scrollWidth: document.documentElement.scrollWidth,
      maxScrollWidth,
      width: W,
      keys,
      cellUnderKeyboard: !!(typingOn && sel && tr && sel.bottom > tr.top + 1),
      clueOverflow: !!clue && clue.scrollWidth > clue.clientWidth + 1,
    };
  });

/** Vérifie l'écran et garde une capture. `where` nomme l'étape dans les erreurs et le nom du fichier. */
export async function checkScreen(page: Page, info: TestInfo, where: string, { shot = false } = {}) {
  const l = await readLayout(page);
  expect.soft(l.scrollWidth, `${where} : défilement horizontal`).toBeLessThanOrEqual(l.width);
  expect.soft(l.maxScrollWidth, `${where} : une animation dépasse de l'écran`).toBeLessThanOrEqual(l.width);
  expect.soft(l.keys, `${where} : touches du clavier inaccessibles`).toEqual([]);
  expect.soft(l.cellUnderKeyboard, `${where} : case sélectionnée sous le clavier`).toBe(false);
  // #561 Les écrans passés au composant des boutons sont contrôlés tout seuls
  expect.soft(await buttonIssues(page), `${where} : règles des boutons`).toEqual([]);
  if (l.clueOverflow) info.annotations.push({ type: "définition qui déborde", description: where });
  if (shot) await capture(page, info, where);
}

/** Capture rangée par taille d'écran : balayage-captures/<projet>/<étape>.png (artefact de la CI). */
export async function capture(page: Page, info: TestInfo, name: string) {
  const dir = join("balayage-captures", info.project.name);
  mkdirSync(dir, { recursive: true });
  await page.screenshot({ path: join(dir, `${name.replace(/[^\w.-]+/g, "_")}.png`) });
}

/** Tape un texte : au clavier à l'écran sur téléphone (comme un joueur), au clavier physique sinon. */
export async function typeText(page: Page, info: TestInfo, text: string) {
  if (!isPhone(info)) return page.keyboard.type(text);
  for (const ch of text) await page.locator(".typing .key", { hasText: new RegExp(`^${ch}$`) }).tap();
}

export async function submit(page: Page, info: TestInfo) {
  if (isPhone(info)) await page.locator(".typing .key.enter").tap();
  else await page.keyboard.press("Enter");
}

export { test, expect };
