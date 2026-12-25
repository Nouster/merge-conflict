// #493 Le setup du joueur : puces débloquées et branchées (localStorage + sauvegarde en ligne), essai en cours.
import { h } from "./dom";
import { octicon } from "./octicons";
import { comboArt } from "./combofx";
import { totalPoints } from "./pointscore";
import { loadProgress } from "./storage";
import { readJson, writeJson } from "./syncstate";
import {
  ITEMS, SLOTS, affordable, balance, complete, countOwned as countOf, owns as ownsIn, parseSetup, plug, pluggedAll, unlock, type Item, type SetupState, type Slot, type Uni,
} from "./setupcore";
import { testFlag, unlockAll } from "./testmode";

export * from "./setupcore";

const STORE = "setup:v1";
/** Ce que le joueur possède vraiment : sauvegarde, points dépensés, écran des points. */
export const storedSetup = (): SetupState => parseSetup(readJson<unknown>(STORE, null));
export const writeStoredSetup = (s: SetupState) => writeJson(STORE, s);
/** #544 « Points à volonté » : les achats d'essai vont à part, le vrai Setup revient en coupant l'option. */
const slot = () => (testFlag("infinite-points") ? "setup-test:v1" : STORE);
/** #544 Puce prêtée par le mode test : se branche, mais n'est jamais enregistrée comme possédée. */
const LENT = -1;
export const loadSetup = (): SetupState => {
  const s = parseSetup(readJson<unknown>(slot(), null));
  if (!unlockAll()) return s;
  return { ...s, owned: { ...Object.fromEntries(ITEMS.map((i) => [i.slug, LENT])), ...s.owned } };
};
export const saveSetup = (s: SetupState) => writeJson(slot(), { ...s, owned: Object.fromEntries(Object.entries(s.owned).filter(([, at]) => at !== LENT)) });
/** git reset --hard : les records partent, donc les points : tout se reverrouille et Git se rebranche. */
export const resetSetup = () => {
  writeStoredSetup({ owned: {}, plugged: {} });
  saveSetup({ owned: {}, plugged: {} });
};

export const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\s/g, "\u00a0");

/** Essai d'une puce verrouillée : jamais enregistré, il finit en quittant le Setup ou en changeant d'emplacement. */
export const kit = { trial: {} as Partial<Record<Slot, Uni>> };

const earned = () => (testFlag("infinite-points") ? 9_999_999 : totalPoints(loadProgress()));
export const eq = (s: Slot): Uni => pluggedAll(loadSetup())[s];
export const active = (s: Slot): Uni => kit.trial[s] ?? eq(s);
/** L'univers dont toutes les puces sont branchées (essai compris), sinon null. */
export const whole = (): Uni | null => complete(Object.fromEntries(SLOTS.map((x) => [x.id, active(x.id)])) as Record<Slot, Uni>);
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
  el.dataset.combo = active("combo");
}

const TH: Record<Uni, [string, string, string, string]> = { git: ["#f6f8fa", "#58a6ff", "#dafbe1", "#fff3c4"], prod: ["#2a3f5e", "#38bdf8", "#17705d", "#5a4310"], os98: ["#ffffff", "#000080", "#a9dcb0", "#ffef9e"], zero: ["#2b2b2b", "#ff4fa0", "#c6ff3d", "#ffd23f"], kernel: ["#06180d", "#eafff0", "#00c853", "#ffd866"] };
const KEY: Record<Uni, [string, string]> = { git: ["#21262d", "#e6edf3"], prod: ["#2a3f5e", "#eaf3ff"], os98: ["#c0c0c0", "#000"], zero: ["#1c1c1c", "#c6ff3d"], kernel: ["#04140a", "#5dff9b"] };
const WORLD: Record<Uni, string> = {
  git: `<g transform="translate(8 8) scale(1.250)" color="#ff7a33">${octicon("git-merge").replace(/<\/?svg[^>]*>/g, "")}</g>`,
  prod: [7, 15, 23].map((y, i) => `<rect x="7" y="${y}" width="22" height="6.500" rx="1.500" fill="#24405f"/><circle cx="11" cy="${y + 3.2}" r="1.500" fill="${i === 1 ? "#fbbf24" : "#34d399"}"/><path d="M17 ${y + 3.2}h9" stroke="#5f86b0" stroke-width="1.500"/>`).join(""),
  os98: `<path d="M6 7h24v22H6z" fill="#c0c0c0"/><path d="M8 9h20v5H8z" fill="#000080"/><path d="M23.500 10h3v3h-3z" fill="#c0c0c0"/><path d="M8 16h20v11H8z" fill="#fff"/><path d="M10 19h10M10 23h13" stroke="#000" stroke-width="1.500"/>`,
  zero: `<path d="M8 8h20v20H12l-4-4z" fill="#c6ff3d"/><text x="18" y="22.500" text-anchor="middle" font-family="monospace" font-weight="800" font-size="12" fill="#0b0b0b">0x</text>`,
  kernel: [[9, 0, 4], [15, 2, 3], [21, 0, 5], [27, 1, 4]].map(([x, a, n]) => Array.from({ length: n }, (_, k) => `<text x="${x}" y="${12 + (a + k) * 5}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="6" fill="${k === n - 1 ? "#eafff0" : "#00e05a"}" fill-opacity="${(0.35 + (0.65 * (k + 1)) / n).toFixed(2)}">${"{;}=$[#]+/"[(x + k * 3) % 10]}</text>`).join("")).join(""),
};

/** La cascade de chaque univers : ce qui jaillit d'une case partagée. */
const CASCADE: Record<Uni, string> = {
  git: `<path d="M18 4l3 9 9-3-6 8 8 5-10 1 1 9-6-7-6 6 1-9-9-2 8-5-5-8 9 4z" fill="#f0883e"/><circle cx="18" cy="18" r="4.500" fill="#fff3c4"/>`,
  prod: `<rect x="9" y="22" width="18" height="7" fill="#38bdf8"/><rect x="9" y="14" width="18" height="7" fill="#f97316"/><rect x="13" y="5" width="18" height="7" fill="#34d399" transform="rotate(14 22 8)"/><path d="M13 23v5M18 23v5M23 23v5M13 15v5M18 15v5M23 15v5" stroke="#0a1220" stroke-opacity=".5" stroke-width="1.500"/>`,
  os98: `<path d="M7 7h22v22H7z" fill="#c0c0c0"/><path d="M7 29V7h22" stroke="#fff" stroke-width="2" fill="none"/><path d="M18 9v18M9 18h18M12 12l12 12M24 12L12 24" stroke="#000" stroke-width="2"/><circle cx="18" cy="18" r="6" fill="#000"/><rect x="15" y="15" width="3" height="3" fill="#fff"/>`,
  zero: `<path d="M20 4L9 19h7l-3 13 14-17h-8z" fill="#c6ff3d"/><path d="M25 5h6M5 26h6M26 28h4" stroke="#ff4fa0" stroke-width="2.500"/>`,
  kernel: `<g font-family="monospace" font-weight="800" text-anchor="middle" fill="#00e05a"><text x="18" y="22" font-size="13" fill="#eafff0">$</text><text x="9" y="12" font-size="9">{</text><text x="27" y="12" font-size="9">;</text><text x="8" y="29" font-size="9">}</text><text x="28" y="30" font-size="9">#</text></g>`,
};
/** Le merge final de chaque univers, en or : la couleur du merge ne change jamais. */
const MERGE: Record<Uni, string> = {
  git: `<g fill="none" stroke="#f0b429" stroke-width="3" stroke-linecap="round"><path d="M9 29c0-9 9-8 9-18M27 29c0-9-9-8-9-18M18 29V11"/></g><circle cx="18" cy="9" r="4" fill="#ffd866"/>`,
  prod: [7, 15, 23].map((y, i) => `<rect x="7" y="${y}" width="22" height="6" rx="1.500" fill="#12594b"/><path d="M10 ${y + 3}h${[16, 11, 6][2 - i]}" stroke="#34d399" stroke-width="2.500"/>`).join("") + `<circle cx="26" cy="10" r="2" fill="#fbbf24"/>`,
  os98: `<g stroke="#000"><path d="M6 6h13v18H6z" fill="#fff"/><path d="M11 9h13v18H11z" fill="#fff"/><path d="M16 12h13v18H16z" fill="#fff"/></g><path d="M22.500 16l4 5-4 5-4-5z" fill="#d00000"/>`,
  zero: `<path d="M6 10h24v4H6zM10 22h20v4H10z" fill="#ff4fa0"/><path d="M8 8h20v3H8zM6 25h18v3H6z" fill="#c6ff3d"/><text x="18" y="21.500" text-anchor="middle" font-family="monospace" font-weight="800" font-size="11" fill="#ffd23f">root</text>`,
  kernel: [8, 13, 18, 23, 28].map((x, i) => `<path d="M${x} ${5 + (i * 7) % 9}V${20 + (i * 5) % 9}" stroke="#00c853" stroke-width="3" stroke-dasharray="3.500 1.500"/>`).join("") + `<path d="M7 31h22" stroke="#ffd866" stroke-width="4"/>`,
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
      : it.id === "zero" ? `<rect x="8" y="8" width="20" height="20" fill="#1c1c1c" stroke="#4a4a4a"/><rect x="12" y="22" width="12" height="3" fill="#c6ff3d"/>`
      : `<rect x="10" y="6" width="16" height="13" fill="#eafff0"/><path d="M18 21v3M18 26v2M18 30v1" stroke="#00e05a" stroke-width="4"/>`;
  } else if (it.slot === "push") {
    s = it.id === "git" ? `<g transform="translate(8.500 8.500) scale(1.190)" color="#3fb950">${octicon("git-commit").replace(/<\/?svg[^>]*>/g, "")}</g>`
      : it.id === "prod" ? `<rect x="6" y="18" width="16" height="10" rx="1" fill="#f97316"/><rect x="14" y="8" width="16" height="10" rx="1" fill="#38bdf8"/><path d="M10 20v6M14 20v6M18 20v6M18 10v6M22 10v6M26 10v6" stroke="#0a1220" stroke-opacity=".5" stroke-width="1.500"/>`
      : it.id === "os98" ? `<path d="M8 6h9l4 4v12H8z" fill="#fff" stroke="#000"/><path d="M15 13h9l4 4v13H15z" fill="#fff" stroke="#000"/><path d="M18 20h7M18 24h7" stroke="#000080" stroke-width="1.500"/>`
      : it.id === "zero" ? `<text x="18" y="23.500" text-anchor="middle" font-family="monospace" font-weight="800" font-size="15" fill="#c6ff3d">01</text>`
      : `<text x="13" y="17" text-anchor="middle" font-family="monospace" font-weight="800" font-size="12" fill="#00e05a">$</text><text x="23" y="28" text-anchor="middle" font-family="monospace" font-weight="800" font-size="14" fill="#eafff0">}</text>`;
  } else if (it.slot === "combo") s = `<svg x="6" y="5" width="24" height="26" class="art-combo">${comboArt(it.id)}</svg>`;
  else if (it.slot === "merge") s = MERGE[it.id];
  else if (it.slot === "cascade") s = CASCADE[it.id];
  return h("span", { class: "su-art", "aria-hidden": "true", html: box(s) });
}
