// Page Patch notes : les versions de CHANGELOG.md, façon « git log --tags », et le bandeau des nouveautés de l'accueil.
import nouveautes from "../content/nouveautes.json";
import { sound } from "./audio";
import { chevron } from "./chevron";
import releases from "virtual:changelog";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { introClosed } from "./intro";
import { octicon } from "./octicons";
import { entryOf, footerText, signatureOf, type Entry } from "./newscore";
import { animate, openDemo } from "./newsdemo";

const UPCOMING = "Upcoming";
const KEY = IS_DEVELOP ? "merge-conflict:develop:patchnotes-seen:v1" : "merge-conflict:patchnotes-seen:v1";

/** #300 La dernière version publiée (« v1.5.0 »), à droite de Patch notes dans le menu de l'avatar. */
export const latestVersion = () => releases.find((r) => r.version !== UPCOMING)?.version;

/** Les lignes en français de la dernière version, si elle en a. */
const entry = () => entryOf(nouveautes as Entry[], releases);

function seen(e: Entry) {
  try {
    return localStorage.getItem(KEY) === signatureOf(e);
  } catch {
    return true;
  }
}

function markSeen() {
  const e = entry();
  if (!e) return;
  try {
    localStorage.setItem(KEY, signatureOf(e));
  } catch {
    /* navigation privée */
  }
}

/**
 * #788 Bandeau de l'accueil tant que la version n'a pas été vue : replié, il se déplie comme un diff.
 * `headHref` : la grille de HEAD, pour « essayer ».
 */
export function patchNotesBanner(headHref: () => string): HTMLElement | null {
  const e = entry();
  if (!e || seen(e)) return null;
  const r = releases[0];
  const title = e.news ? r.titre : "Corrections";
  const sign = e.news ? "+" : "✓";
  const lines = e.news?.length ?? e.fixes!.length;
  const rows = e.news
    ? e.news.map((n) => {
        const kids = [h("span", { class: "nv-sign", "aria-hidden": "true" }, sign), h("span", { class: "nv-t" }, h("b", {}, n.title), h("small", {}, n.text))];
        if (!n.demo) return h("div", { class: "nv-row" }, ...kids);
        // hors-modele: ligne entière à presser (Explorer), « Voir » à droite
        const row = h("button", { type: "button", class: "nv-row" }, ...kids, h("span", { class: "nv-see" }, "Voir"));
        row.addEventListener("click", () => {
          sound.sfx("type");
          openDemo({ tag: r.version, title, news: n, href: n.to === "head" ? headHref() : n.to!, from: row });
        });
        return row;
      })
    : e.fixes!.map((text) => h("div", { class: "nv-row" }, h("span", { class: "nv-sign", "aria-hidden": "true" }, sign), h("span", { class: "nv-t" }, text)));
  const signs = h(
    "span",
    { class: "nv-signs", role: "img", "aria-label": `${lines} ${e.news ? "nouveauté" : "correction"}${lines > 1 ? "s" : ""}` },
    ...Array.from({ length: lines }, () => h("i", {}, sign)),
  );
  // hors-modele: en-tête à déplier (Explorer), avec le chevron commun
  const head = h("button", { type: "button", class: "nv-head", "aria-expanded": "false" }, h("span", { class: "nv-tag" }, r.version), h("strong", {}, title), signs, chevron());
  const foot = h("a", { class: "nv-all", href: "#/patch-notes" }, footerText(e, r), h("span", { "aria-hidden": "true", html: octicon("chevron-right") }));
  const body = h("div", { class: "nv-body", hidden: "" }, ...rows, foot);
  // Les signes arrivent un à un, une fois l'intro passée
  void introClosed().then(() => {
    [...signs.children].forEach((s, i) => animate(s, [{ opacity: 0, transform: "scale(2.2)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: 700 + i * 140, fill: "backwards", easing: "ease-out" }));
  });
  let first = true;
  head.addEventListener("click", () => {
    const on = body.hidden;
    sound.sfx("type");
    body.hidden = !on;
    head.setAttribute("aria-expanded", String(on));
    markSeen(); // dépliée une fois : elle ne revient pas à la visite suivante
    if (!on || !first) return;
    first = false;
    animate(body, [{ height: "0px" }, { height: `${body.offsetHeight}px` }], { duration: 220, easing: "ease-out" });
    rows.forEach((row, i) => {
      const at = 120 + i * 190;
      animate(row, [{ clipPath: "inset(0 100% 0 0)", background: "rgba(63,185,80,.55)" }, { clipPath: "inset(0 0 0 0)", background: "rgba(63,185,80,.4)", offset: 0.45 }, { clipPath: "inset(0 0 0 0)", background: "rgba(63,185,80,.12)" }], { duration: 560, delay: at, fill: "backwards", easing: "ease-out" });
      sound.sfx("day", at, i * 2);
    });
  });
  return h("section", { class: "nv", "aria-label": `Version ${r.version}` }, head, body);
}

/** Le « Voir » du message de mise à jour : sur l'accueil, il déplie la carte au lieu d'ouvrir les patch notes. */
export function unfoldNews(): boolean {
  const head = document.querySelector<HTMLButtonElement>(".nv-head");
  if (!head) return false;
  if (head.getAttribute("aria-expanded") !== "true") head.click();
  window.scrollTo({ top: 0 });
  head.focus({ preventScroll: true });
  return true;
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
              chevron(),
            ),
            h("ul", {}, ...r.items.map((it) => h("li", {}, h("span", { class: `pn-kind ${it.kind}` }, it.kind), h("span", {}, it.text)))),
          ),
        );
      }),
    ),
  );
}
