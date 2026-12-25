// #206 « Ne pas confondre » : une bulle hint: après un mot faux qui appartient à une paire classique,
// puis une carte git diff entre les deux notions (aussi dans la fiche de la notion).
import { escapeHtml, h } from "./dom";
import { reducedMotion } from "./fx";
import { t } from "./i18n";
import { LANG } from "./lang";
import { BASE_LANG } from "./langcore";

export interface ConfusionPair {
  theme: string;
  words: [string, string];
  def: Record<string, string>;
  extra?: { label: string } & Record<string, string>;
  code: { label: string } & Record<string, string[] | string>;
  memo: string;
}

// #526 Le français à la racine de content/, les autres langues dans leur dossier
const files = import.meta.glob<ConfusionPair[]>(["../content/confusions.json", "../content/*/confusions.json"], { eager: true, import: "pairs" });
const PAIRS = files[LANG === BASE_LANG ? "../content/confusions.json" : `../content/${LANG}/confusions.json`] ?? [];

/** La paire qui contient les deux mots (dans un sens ou dans l'autre). */
export const pairOf = (a: string, b: string) => PAIRS.find((p) => p.words.includes(a) && p.words.includes(b)) ?? null;

/** Toutes les paires d'une fiche. La branche compte : l'INDEX de Java n'est pas celui de SQL. */
export const pairsOf = (theme: string, mot: string) => PAIRS.filter((p) => p.theme === theme && p.words.includes(mot));

/** **gras** et `code` dans les textes de content/confusions.json. */
const rich = (s: string) =>
  escapeHtml(s)
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");

const line = (kind: "del" | "add", html: string, word?: string, tag?: string) =>
  h(
    "div",
    { class: `dl ${kind}` },
    h("span", { class: "s", "aria-hidden": "true" }, kind === "del" ? "−" : "+"),
    h("span", { class: "sr-only" }, `${t(kind === "del" ? "compare.notThis" : "compare.thisWord")} : `),
    h("span", { class: "dt" }, word ? h("b", { class: "w" }, word) : null, word ? " : " : null, h("span", { html })),
    tag ? h("span", { class: "cmp-tag", "aria-hidden": "true" }, tag) : null,
  );

/**
 * Le diff entre deux notions : a/ l'autre mot (lignes −), b/ le mot attendu (lignes +).
 * `tag` : « ce mot » dans la partie, « cette notion » dans la fiche.
 */
export function diffBlock(expected: string, other: string, tag = t("compare.thisWord")): HTMLElement | null {
  const p = pairOf(expected, other);
  if (!p) return null;
  const code = (m: string) => {
    const c = p.code[m];
    return Array.isArray(c) ? c : [c];
  };
  return h(
    "div",
    { class: "cmp-wrap" },
    h(
      "div",
      { class: "cmp-diff" },
      h("div", { class: "dh" }, "diff --notions a/", h("b", {}, other), " b/", h("b", {}, expected)),
      h("div", { class: "hk" }, `@@ ${t("compare.definition")} @@`),
      line("del", rich(p.def[other]), other, t("compare.notThis")),
      line("add", rich(p.def[expected]), expected, tag),
      ...(p.extra ? [h("div", { class: "hk" }, `@@ ${p.extra.label} @@`), line("del", rich(p.extra[other])), line("add", rich(p.extra[expected]))] : []),
      h("div", { class: "hk" }, `@@ ${p.code.label} @@`),
      ...code(other).map((l) => line("del", `<code>${escapeHtml(l)}</code>`)),
      ...code(expected).map((l) => line("add", `<code>${escapeHtml(l)}</code>`)),
    ),
    h("div", { class: "cmp-key", role: "note" }, h("b", {}, t("compare.memo")), h("span", { html: rich(p.memo) })),
  );
}

let open: { close: () => void } | null = null;
export const isCompareOpen = () => open !== null;
export const closeCompare = () => open?.close();

/**
 * La carte « Ne pas confondre » : centrée sur ordinateur, en bas sur téléphone.
 * Ferme avec ✕, le fond, Échap ou « Compris, je corrige » ; `onDone` remet le joueur sur le mot.
 */
export function openCompare(o: { expected: string; other: string; fiche?: () => void; onDone: () => void }) {
  closeCompare();
  const diff = diffBlock(o.expected, o.other);
  if (!diff) return;
  const closeBtn = h("button", { class: "cmp-x", type: "button", "aria-label": t("compare.close") }, "✕");
  const ok = h("button", { class: "btn primary cmp-ok", type: "button" }, t("compare.ok"));
  const fiche = o.fiche ? h("button", { class: "btn cmp-fiche", type: "button" }, t("compare.card", { mot: o.expected })) : null;
  const panel = h(
    "div",
    { class: "cmp-sheet", role: "dialog", "aria-modal": "true", "aria-labelledby": "cmp-t" },
    h("div", { class: "cmp-h" }, h("h2", { id: "cmp-t" }, t("compare.title")), closeBtn),
    diff,
    h("div", { class: "cmp-acts" }, ok, fiche),
  );
  const overlay = h("div", { class: `cmp-overlay${reducedMotion() ? " still" : ""}` }, panel);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      done();
    } else if (e.key === "Tab") {
      const f = [...panel.querySelectorAll<HTMLElement>("button")];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last.focus());
      else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first.focus());
    }
    e.stopPropagation(); // la grille ne reçoit pas les touches tant que la carte est ouverte
  };
  const close = () => {
    document.removeEventListener("keydown", onKey, true);
    overlay.remove();
    if (open === handle) open = null;
  };
  const done = () => {
    close();
    o.onDone();
  };
  const handle = { close };
  closeBtn.addEventListener("click", done);
  ok.addEventListener("click", done);
  fiche?.addEventListener("click", () => {
    close();
    o.fiche?.();
  });
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) done();
  });
  document.addEventListener("keydown", onKey, true);
  document.body.append(overlay);
  open = handle;
  ok.focus({ preventScroll: true });
}
