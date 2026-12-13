// Page Patch notes : les versions de CHANGELOG.md, façon « git log --tags », et le badge « NEW » de l'accueil.
import releases from "virtual:changelog";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";

const UPCOMING = "Upcoming";
const KEY = IS_DEVELOP ? "merge-conflict:develop:patchnotes-seen:v1" : "merge-conflict:patchnotes-seen:v1";

/** Ce qui identifie la dernière nouveauté : la première version et son nombre de lignes. */
const signature = () => (releases[0] ? `${releases[0].version}:${releases[0].items.length}` : "");

/** #300 La dernière version publiée (« v1.5.0 »), à droite de Patch notes dans le menu de l'avatar. */
export const latestVersion = () => releases.find((r) => r.version !== UPCOMING)?.version;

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
  return h("a", { class: `btn pn-btn${fresh ? " new" : ""}`, href: "#/patch-notes" }, "📝 Patch notes", fresh ? h("span", { class: "pn-badge", "aria-label": "new release" }, "NEW") : null);
}

/** Bandeau de l'accueil quand une version n'a pas encore été vue. */
export function patchNotesBanner(): HTMLElement | null {
  if (!hasNewPatchNotes()) return null;
  const r = releases[0];
  return h(
    "a",
    { class: "pn-banner", href: "#/patch-notes" },
    h("span", { class: "pn-dot", "aria-hidden": "true" }),
    h("span", { class: "pn-banner-txt" }, h("strong", {}, r.version === UPCOMING ? "Coming soon" : "New release"), ` · ${r.titre}`),
    h("span", { class: "pn-voir" }, "Voir →"),
  );
}

export function patchNotesPage(): HTMLElement {
  markSeen();
  const latest = releases.find((r) => r.version !== UPCOMING)?.version;
  // Seule la dernière version (et Upcoming s'il contient des lignes) est dépliée ; les autres se replient une à une.
  const open = (r: (typeof releases)[number]) => r.version === latest || (r.version === UPCOMING && r.items.length > 0);
  const all = h("button", { class: "btn pn-all", type: "button" }, "Tout déplier") as HTMLButtonElement;
  const details = (): HTMLDetailsElement[] => [...document.querySelectorAll<HTMLDetailsElement>(".pn-card")];
  const sync = () => {
    if (!details().length) return;
    all.textContent = details().every((d) => d.open) ? "Tout replier" : "Tout déplier";
  };
  all.onclick = () => {
    const ds = details();
    const to = !ds.every((d) => d.open);
    ds.forEach((d) => (d.open = to));
    sync();
  };
  return h(
    "main",
    { class: "home patchnotes" },
    h("h1", {}, "Patch notes"),
    h("p", { class: "pn-sub" }, "git log --tags · what changed, release by release"),
    all,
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
            "details",
            { class: "pn-card", ...(open(r) ? { open: "" } : {}), ontoggle: sync },
            h(
              "summary",
              {},
              h(
                "h2",
                {},
                h("span", { class: `pn-tag${next ? " upcoming" : ""}` }, r.version),
                r.version === latest ? h("span", { class: "pn-tag latest" }, "Latest") : null,
                h("span", { class: "pn-titre" }, r.titre),
              ),
              h("span", { class: "pn-chev", "aria-hidden": "true" }, "▸"),
            ),
            h("ul", {}, ...r.items.map((it) => h("li", {}, h("span", { class: `pn-kind ${it.kind}` }, it.kind), h("span", {}, it.text)))),
          ),
        );
      }),
    ),
  );
}
