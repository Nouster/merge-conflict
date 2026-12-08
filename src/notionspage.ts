// #169 Page Notions : une branche (choisie avec « git checkout ») et un niveau (onglets) à la fois.
// Jamais plus d'une douzaine de notions à l'écran ; les verrouillées ne montrent ni titre ni mot.
import { LEVELS, THEMES, gridFor } from "./config";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { fichesOf, openFiche } from "./fiche";
import { defiStatus } from "./defis";
import { reducedMotion } from "./fx";
import { isNotionRead, isNotionUnlocked, takeNewlyFullLevels } from "./notions";
import { profileChip } from "./profile";

const BRANCH_KEY = IS_DEVELOP ? "merge-conflict:develop:notions-branch" : "merge-conflict:notions-branch";

const LOCK = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4a4 4 0 0 1 8 0v2h.25c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0 1 12.25 15h-8.5A1.75 1.75 0 0 1 2 13.25v-5.5C2 6.784 2.784 6 3.75 6H4Zm8.25 3.5h-8.5a.25.25 0 0 0-.25.25v5.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-5.5a.25.25 0 0 0-.25-.25ZM10.5 6V4a2.5 2.5 0 1 0-5 0v2Z"/></svg>`;

const branches = () => THEMES.filter((t) => t.available && fichesOf(t.id).length);
const levelsOf = (theme: string) =>
  LEVELS.map((l) => fichesOf(theme).filter((f) => f.niveau === l.level)).filter((list) => list.length);
const countOf = (theme: string, list = fichesOf(theme)) => list.filter((f) => isNotionUnlocked(theme, f.mot)).length;

function savedBranch(): string | null {
  try {
    return localStorage.getItem(BRANCH_KEY);
  } catch {
    return null;
  }
}

/** La page Notions s'ouvrira sur cette branche (lien de fin de partie). */
export function saveBranch(id: string) {
  try {
    localStorage.setItem(BRANCH_KEY, id);
  } catch {
    /* navigation privée */
  }
}

export function notionsPage(): HTMLElement {
  const all = branches();
  const total = all.reduce((n, t) => n + fichesOf(t.id).length, 0);
  const unlocked = all.reduce((n, t) => n + countOf(t.id), 0);
  const first = gridFor("poo", 1);

  // Niveaux complets depuis la dernière visite : leur onglet brille une fois
  const full = all.flatMap((t) => levelsOf(t.id).map((list, i) => (countOf(t.id, list) === list.length ? `${t.id}-${i + 1}` : "")).filter(Boolean));
  const shine = new Set(reducedMotion() ? [] : takeNewlyFullLevels(full));

  let branch = all.find((t) => t.id === savedBranch()) ?? all[0];
  // Niveau affiché : le dernier où au moins une notion est débloquée (là où l'on joue), sinon le premier
  const firstOpenLevel = (theme: string) => {
    const lists = levelsOf(theme);
    for (let i = lists.length - 1; i > 0; i--) if (countOf(theme, lists[i]) > 0) return i;
    return 0;
  };
  let level = firstOpenLevel(branch.id);

  const picker = h("div", { class: "nb-picker" });
  const tabs = h("div", { class: "nb-tabs", role: "tablist", "aria-label": "Niveaux" });
  const panel = h("div", { class: "nb-panel", role: "tabpanel", id: "nb-panel" });

  const closeMenu = (focus = false) => {
    picker.querySelector(".nb-menu")?.remove();
    const btn = picker.querySelector<HTMLButtonElement>(".nb-branch");
    btn?.setAttribute("aria-expanded", "false");
    if (focus) btn?.focus();
  };

  const renderPicker = () => {
    const btn = h(
      "button",
      { class: "nb-branch", type: "button", "aria-haspopup": "listbox", "aria-expanded": "false", "aria-label": `Branche : ${branch.branch}` },
      h("span", { class: "muted" }, "git checkout"),
      h("span", { class: "nb-dot", style: `background: ${branch.color}` }),
      h("strong", {}, branch.branch),
      h("span", { class: "muted", "aria-hidden": "true" }, "▾"),
    );
    btn.addEventListener("click", () => (picker.querySelector(".nb-menu") ? closeMenu() : openMenu()));
    picker.replaceChildren(btn);
  };

  const openMenu = () => {
    const options = all.map((t) => {
      const n = countOf(t.id), m = fichesOf(t.id).length;
      const opt = h(
        "button",
        { class: `nb-opt${t.id === branch.id ? " on" : ""}`, type: "button", role: "option", "aria-selected": String(t.id === branch.id), "data-theme": t.id },
        h("span", { class: "nb-dot", style: `background: ${t.color}` }),
        t.branch,
        h("span", { class: "nb-mini", "aria-hidden": "true" }, h("span", { style: `width: ${Math.round((n / m) * 100)}%; background: ${t.color}` })),
        h("span", { class: "nb-c" }, `${n}/${m}`),
      );
      opt.addEventListener("click", () => {
        branch = t;
        saveBranch(t.id);
        level = firstOpenLevel(t.id);
        closeMenu();
        renderPicker();
        renderTabs();
        picker.querySelector<HTMLButtonElement>(".nb-branch")?.focus();
      });
      return opt;
    });
    const menu = h("div", { class: "nb-menu", role: "listbox", "aria-label": "Branches" }, ...options);
    menu.addEventListener("keydown", (e) => {
      const i = options.indexOf(document.activeElement as HTMLButtonElement);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        options[(i + (e.key === "ArrowDown" ? 1 : options.length - 1)) % options.length].focus();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
      }
    });
    picker.append(menu);
    picker.querySelector(".nb-branch")?.setAttribute("aria-expanded", "true");
    (options.find((o) => o.classList.contains("on")) ?? options[0]).focus();
  };

  const renderTabs = () => {
    const lists = levelsOf(branch.id);
    const buttons = lists.map((list, i) => {
      const n = countOf(branch.id, list), m = list.length, done = n === m;
      const tab = h(
        "button",
        {
          class: `nb-tab${i === level ? " on" : ""}${done ? " full" : ""}${shine.has(`${branch.id}-${i + 1}`) && i === level ? " shine" : ""}`,
          type: "button",
          role: "tab",
          "aria-selected": String(i === level),
          "aria-controls": "nb-panel",
          tabindex: i === level ? "0" : "-1",
        },
        h("span", { class: "nb-tabrow" }, `Niveau ${i + 1}`, h("span", { class: "nb-n" }, done ? `✓ ${n}/${m}` : `${n}/${m}`)),
        h("span", { class: "nb-gauge", "aria-hidden": "true" }, h("span", { style: `width: ${Math.round((n / m) * 100)}%` })),
      );
      tab.addEventListener("click", () => {
        level = i;
        renderTabs();
        tabs.querySelectorAll<HTMLButtonElement>(".nb-tab")[i]?.focus();
      });
      return tab;
    });
    // le reflet ne se joue qu'une fois
    if (shine.has(`${branch.id}-${level + 1}`)) shine.delete(`${branch.id}-${level + 1}`);
    tabs.replaceChildren(...buttons);
    tabs.style.setProperty("--c", branch.color);
    renderPanel(lists[level] ?? []);
  };

  tabs.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = levelsOf(branch.id).length;
    level = (level + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
    renderTabs();
    tabs.querySelectorAll<HTMLButtonElement>(".nb-tab")[level]?.focus();
  });

  let filter: "all" | "todo" | "done" = "all";
  /** #214 Coin de la notion : ✓ testée, ◆ à tester, ↻ à retenter (texte lu par les lecteurs d'écran). */
  const stBadge = (s: ReturnType<typeof defiStatus>) => {
    const label = s === "tested" ? "testée" : s === "waiting" ? "à retenter" : "à tester";
    return h("span", { class: `nb-st ${s}`, title: `Vrai ou faux : ${label}` }, h("span", { "aria-hidden": "true" }, s === "tested" ? "✓" : s === "waiting" ? "↻" : "◆"), h("span", { class: "sr-only" }, ` · ${label}`));
  };
  const unreadDot = () => h("span", { class: "nb-unread", title: "Pas encore lue", "aria-label": "pas encore lue" });

  const renderPanel = (list: ReturnType<typeof fichesOf>) => {
    panel.setAttribute("aria-label", `${branch.branch} · niveau ${level + 1}`);
    // #214 Filtre des fiches débloquées : toutes / à tester / testées (« à tester » seulement s'il en reste)
    const open = list.filter((f) => isNotionUnlocked(branch.id, f.mot));
    const st = (m: string) => defiStatus(branch.id, m);
    const nDone = open.filter((f) => st(f.mot) === "tested").length, nTodo = open.length - nDone;
    if (filter === "todo" && !nTodo) filter = "all";
    const chip = (id: typeof filter, label: string) =>
      h("button", { class: `fc${filter === id ? " on" : ""}`, type: "button", "aria-pressed": String(filter === id), onclick: () => { filter = id; renderPanel(list); } }, label);
    const chips = open.length
      ? h("div", { class: "nb-filter", role: "group", "aria-label": "Filtrer les fiches" }, chip("all", `toutes (${open.length})`), nTodo ? chip("todo", `à tester (${nTodo})`) : null, chip("done", `testées (${nDone})`))
      : null;
    const shown = list.filter((f) => !isNotionUnlocked(branch.id, f.mot) ? filter === "all" : filter === "all" || (filter === "done") === (st(f.mot) === "tested"));
    panel.replaceChildren(
      ...(chips ? [chips] : []),
      h(
        "ul",
        { class: "nb-list" },
        ...shown.map((f) => {
          if (!isNotionUnlocked(branch.id, f.mot))
            return h("li", {}, h("span", { class: "notion locked", "aria-label": "Notion verrouillée : trouve-la en jouant" }, h("span", { html: LOCK }), "? ? ? ? ?"));
          const btn = h(
            "button",
            { class: "notion", type: "button", "data-theme": branch.id, "data-mot": f.mot },
            h("span", { class: "nb-t" }, f.titre),
            h("code", { class: "nb-file" }, `${f.mot.toLowerCase()}.md`),
            isNotionRead(branch.id, f.mot) ? null : unreadDot(),
            stBadge(st(f.mot)),
          );
          btn.addEventListener("click", () => {
            openFiche(branch.id, f.mot, { defi: { from: "notions" } });
            btn.querySelector(".nb-unread")?.remove();
          });
          return h("li", {}, btn);
        }),
      ),
    );
  };

  // Une fiche lue depuis une autre (« Voir aussi ») : on met les points à jour sans reconstruire (le focus reste)
  const refreshDots = () => {
    if (!page.isConnected) return window.removeEventListener("merge-conflict:fiche-closed", refreshDots);
    page.querySelectorAll<HTMLButtonElement>("button.notion[data-mot]").forEach((b) => {
      if (isNotionRead(b.dataset.theme!, b.dataset.mot!)) b.querySelector(".nb-unread")?.remove();
      // #214 statut du vrai ou faux
      b.querySelector(".nb-st")?.replaceWith(stBadge(defiStatus(b.dataset.theme!, b.dataset.mot!)));
    });
  };
  window.addEventListener("merge-conflict:fiche-closed", refreshDots);

  document.addEventListener(
    "click",
    function outside(e) {
      if (!page.isConnected) return document.removeEventListener("click", outside);
      if (!picker.contains(e.target as Node)) closeMenu();
    },
  );

  renderPicker();
  renderTabs();

  const page = h(
    "main",
    { class: "home notions" },
    h("div", { class: "nb-top" }, h("a", { class: "back", href: "#/" }, "← Accueil"), profileChip()),
    h("div", { class: "nb-head" }, h("h1", {}, "Notions"), h("p", { class: "lead", id: "notion-count" }, h("strong", {}, `${unlocked} / ${total}`), " notions débloquées")),
    unlocked === 0
      ? h(
          "div",
          { class: "notions-empty" },
          h("p", {}, "Aucune notion débloquée pour l'instant. Chaque mot trouvé dans une grille débloque sa fiche : définition, analogie, exemple concret (Java, SQL, shell…) et pièges à éviter."),
          first ? h("a", { class: "btn primary", href: `#/${first.theme}/${first.level}` }, "Jouer la première grille →") : null,
        )
      : null,
    picker,
    tabs,
    panel,
  );
  return page;
}
