// Page Patch notes : les versions de CHANGELOG.md, façon « git log --tags », et le badge « NEW » de l'accueil.
import releases from "virtual:changelog";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";

const UPCOMING = "À venir";
const KEY = IS_DEVELOP ? "merge-conflict:develop:patchnotes-seen:v1" : "merge-conflict:patchnotes-seen:v1";

/** Ce qui identifie la dernière nouveauté : la première version et son nombre de lignes. */
const signature = () => (releases[0] ? `${releases[0].version}:${releases[0].items.length}` : "");

export function hasNewPatchNotes(): boolean {
  if (!releases.length) return false;
  try {
    return localStorage.getItem(KEY) !== signature();
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    localStorage.setItem(KEY, signature());
  } catch {
    /* navigation privée */
  }
}

/** Bouton de l'accueil, avec le badge NEW tant que la dernière version n'a pas été vue. */
export function patchNotesButton(): HTMLElement {
  const fresh = hasNewPatchNotes();
  return h("a", { class: `btn pn-btn${fresh ? " new" : ""}`, href: "#/patch-notes" }, "📝 Patch notes", fresh ? h("span", { class: "pn-badge", "aria-label": "nouveautés" }, "NEW") : null);
}

/** Bandeau de l'accueil quand une version n'a pas encore été vue. */
export function patchNotesBanner(): HTMLElement | null {
  if (!hasNewPatchNotes()) return null;
  const r = releases[0];
  return h(
    "a",
    { class: "pn-banner", href: "#/patch-notes" },
    h("span", { class: "pn-dot", "aria-hidden": "true" }),
    h("span", { class: "pn-banner-txt" }, h("strong", {}, r.version === UPCOMING ? "Bientôt" : "Nouvelle version"), ` · ${r.titre}`),
    h("span", { class: "pn-voir" }, "Voir →"),
  );
}

export function patchNotesPage(): HTMLElement {
  markSeen();
  const latest = releases.find((r) => r.version !== UPCOMING)?.version;
  return h(
    "main",
    { class: "home patchnotes" },
    h("p", {}, h("a", { class: "back", href: "#/" }, "← Accueil")),
    h("h1", {}, "Patch notes"),
    h("p", { class: "pn-sub" }, "git log --tags · ce qui a changé, version par version"),
    h(
      "ol",
      { class: "pn-list" },
      ...releases.map((r) => {
        const next = r.version === UPCOMING;
        return h(
          "li",
          { class: `pn-rel${next ? " next" : ""}` },
          h("span", { class: "pn-knot", "aria-hidden": "true" }),
          h(
            "article",
            { class: "pn-card" },
            h(
              "h2",
              {},
              h("span", { class: `pn-tag${next ? " upcoming" : ""}` }, r.version),
              r.version === latest ? h("span", { class: "pn-tag latest" }, "Latest") : null,
              h("span", { class: "pn-titre" }, r.titre),
            ),
            h("ul", {}, ...r.items.map((it) => h("li", {}, h("span", { class: `pn-kind ${it.kind}` }, it.kind), h("span", {}, it.text)))),
          ),
        );
      }),
    ),
  );
}
