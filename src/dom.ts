import { splitBlanks } from "./blankcore";

type Attrs = Record<string, string | number | boolean | EventListener | undefined>;

/** Petit utilitaire pour créer des éléments. */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: (Node | string | null | undefined | false)[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue;
    if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = String(v);
    else if (k === "html") el.innerHTML = String(v);
    else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of children) if (c !== null && c !== undefined && c !== false) el.append(c);
  return el;
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Texte d'une définition : les passages entre `accents graves` deviennent du code.
 *  #555 Une définition faite d'un seul extrait devient un bloc, sur plusieurs lignes. */
/** Le trou « ___ » : un trait (le texte reste dans la page, invisible) ; dans la barre de définition, le jeu y écrit les lettres (fillHoles). */
const HOLE = '<span class="trou" role="img" aria-label="mot à trouver">___</span>';

export const clueHtml = (s: string) => {
  const html = splitBlanks(s).map((p) => escapeHtml(p.text) + (p.blank ? HOLE : "")).join("").replace(/`([^`]+)`/g, "<code>$1</code>");
  return /^`[^`]+`$/.test(s) ? html.replace("<code>", '<code class="code-block">') : html;
};

/** Majuscules sans accents : « é » devient « E ». */
export const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z]/g, "");

export const fakeHash = () => Math.random().toString(16).slice(2, 9).padEnd(7, "0");
