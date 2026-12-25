// #493 Le setup du joueur : puces débloquées et branchées (localStorage + sauvegarde en ligne), essai en cours.
import { h } from "./dom";
import { octicon } from "./octicons";
import { totalPoints } from "./pointscore";
import { slotProgress } from "./storage";
import { readJson, writeJson } from "./syncstate";
import {
  affordable, balance, complete, countOwned as countOf, owns as ownsIn, parseSetup, plug, pluggedAll, unlock, type Item, type SetupState, type Slot, type Uni,
} from "./setupcore";

export * from "./setupcore";

const STORE = "setup:v1";
export const loadSetup = (): SetupState => parseSetup(readJson<unknown>(STORE, null));
export const saveSetup = (s: SetupState) => writeJson(STORE, s);
/** git reset --hard : les records partent, donc les points : tout se reverrouille et Git se rebranche. */
export const resetSetup = () => saveSetup({ owned: {}, plugged: {} });

export const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\s/g, "\u00a0");

/** Essai d'une puce verrouillée : jamais enregistré, il finit en quittant le Setup ou en changeant d'emplacement. */
export const kit = { trial: {} as Partial<Record<Slot, Uni>> };

const earned = () => totalPoints(slotProgress());
export const eq = (s: Slot): Uni => pluggedAll(loadSetup())[s];
export const active = (s: Slot): Uni => kit.trial[s] ?? eq(s);
/** L'univers dont les cinq puces sont branchées (essai compris), sinon null. */
export const whole = (): Uni | null => complete({ decor: active("decor"), theme: active("theme"), frappe: active("frappe"), curseur: active("curseur"), push: active("push") });
export const owns = (it: Item) => ownsIn(loadSetup(), it);
export const wallet = () => balance(earned(), loadSetup());
export const countOwned = () => countOf(loadSetup());
export const canAfford = () => affordable(earned(), loadSetup());
/** Débloque une puce (refusé sans assez de points). */
export function install(it: Item): boolean {
  const next = unlock(loadSetup(), it, earned(), Date.now());
  if (next) saveSetup(next);
  return Boolean(next);
}
/** Branche une puce débloquée. */
export function plugIn(it: Item): boolean {
  const next = plug(loadSetup(), it, Date.now());
  if (next) saveSetup(next);
  return Boolean(next);
}
/** Le setup se lit sur un écran (la partie ou l'aperçu). */
export function dress(el: HTMLElement | null) {
  if (!el) return;
  el.dataset.cells = active("theme");
  el.dataset.cursor = active("curseur");
  el.dataset.keys = active("frappe");
}

const TH: Record<Uni, [string, string, string, string]> = { git: ["#f6f8fa", "#58a6ff", "#dafbe1", "#fff3c4"], prod: ["#2a3f5e", "#38bdf8", "#17705d", "#5a4310"], os98: ["#ffffff", "#000080", "#a9dcb0", "#ffef9e"], zero: ["#2b2b2b", "#ff4fa0", "#c6ff3d", "#ffd23f"] };
const KEY: Record<Uni, [string, string]> = { git: ["#21262d", "#e6edf3"], prod: ["#2a3f5e", "#eaf3ff"], os98: ["#c0c0c0", "#000"], zero: ["#1c1c1c", "#c6ff3d"] };
const WORLD: Record<Uni, string> = {
  git: `<g transform="translate(8 8) scale(1.250)" color="#ff7a33">${octicon("git-merge").replace(/<\/?svg[^>]*>/g, "")}</g>`,
  prod: [7, 15, 23].map((y, i) => `<rect x="7" y="${y}" width="22" height="6.500" rx="1.500" fill="#24405f"/><circle cx="11" cy="${y + 3.2}" r="1.500" fill="${i === 1 ? "#fbbf24" : "#34d399"}"/><path d="M17 ${y + 3.2}h9" stroke="#5f86b0" stroke-width="1.500"/>`).join(""),
  os98: `<path d="M6 7h24v22H6z" fill="#c0c0c0"/><path d="M8 9h20v5H8z" fill="#000080"/><path d="M23.500 10h3v3h-3z" fill="#c0c0c0"/><path d="M8 16h20v11H8z" fill="#fff"/><path d="M10 19h10M10 23h13" stroke="#000" stroke-width="1.500"/>`,
  zero: `<path d="M8 8h20v20H12l-4-4z" fill="#c6ff3d"/><text x="18" y="22.500" text-anchor="middle" font-family="monospace" font-weight="800" font-size="12" fill="#0b0b0b">0x</text>`,
};
const box = (inner: string) => `<svg viewBox="0 0 36 36" aria-hidden="true"><rect x="1" y="1" width="34" height="34" rx="7" fill="#0d1117"/>${inner}</svg>`;
/** Une icône par puce : ce qu'elle change, en petit, aux couleurs de son univers. */
export function art(it: { id: Uni; slot?: Slot }): HTMLElement {
  const c = TH[it.id];
  let s = WORLD[it.id];
  if (it.slot === "theme") s = [[7, 7], [19, 7], [7, 19], [19, 19]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="10" height="10" rx="${it.id === "os98" || it.id === "zero" ? 0 : 2}" fill="${c[i]}"/>`).join("");
  else if (it.slot === "frappe") s = `<rect x="7" y="9" width="22" height="20" rx="${it.id === "os98" || it.id === "zero" ? 0 : 4}" fill="#000"/><rect x="7" y="7" width="22" height="19" rx="${it.id === "os98" || it.id === "zero" ? 0 : 4}" fill="${KEY[it.id][0]}" stroke="${it.id === "os98" ? "#fff" : it.id === "zero" ? "#c6ff3d" : "#6b7f99"}" stroke-width="1.200"/><text x="18" y="21.500" text-anchor="middle" font-family="monospace" font-weight="800" font-size="13" fill="${KEY[it.id][1]}">K</text>`;
  else if (it.slot === "curseur") {
    const cell = `<rect x="8" y="8" width="20" height="20" rx="2" fill="#f6f8fa"/>`;
    s = it.id === "git" ? `<rect x="8" y="8" width="20" height="20" rx="3" fill="#58a6ff"/>`
      : it.id === "prod" ? [6, 15, 24].map((x) => `<rect x="${x}" y="11" width="7" height="14" rx="1.500" fill="#1c5d85"/><rect x="${x + 1.5}" y="13" width="2" height="10" fill="#fff"/>`).join("")
      : it.id === "os98" ? cell + `<path d="M14 11.500h8M14 24.500h8M18 11.500v13" stroke="#000" stroke-width="2"/>`
      : `<rect x="8" y="8" width="20" height="20" fill="#1c1c1c" stroke="#4a4a4a"/><rect x="12" y="22" width="12" height="3" fill="#c6ff3d"/>`;
  } else if (it.slot === "push") {
    s = it.id === "git" ? `<g transform="translate(8.500 8.500) scale(1.190)" color="#3fb950">${octicon("git-commit").replace(/<\/?svg[^>]*>/g, "")}</g>`
      : it.id === "prod" ? `<rect x="6" y="18" width="16" height="10" rx="1" fill="#f97316"/><rect x="14" y="8" width="16" height="10" rx="1" fill="#38bdf8"/><path d="M10 20v6M14 20v6M18 20v6M18 10v6M22 10v6M26 10v6" stroke="#0a1220" stroke-opacity=".5" stroke-width="1.500"/>`
      : it.id === "os98" ? `<path d="M8 6h9l4 4v12H8z" fill="#fff" stroke="#000"/><path d="M15 13h9l4 4v13H15z" fill="#fff" stroke="#000"/><path d="M18 20h7M18 24h7" stroke="#000080" stroke-width="1.500"/>`
      : `<text x="18" y="23.500" text-anchor="middle" font-family="monospace" font-weight="800" font-size="15" fill="#c6ff3d">01</text>`;
  }
  return h("span", { class: "su-art", "aria-hidden": "true", html: box(s) });
}
