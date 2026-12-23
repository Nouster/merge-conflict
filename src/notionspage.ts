// #475 Page Notions : une collection de puces à allumer, et un pipeline de 5 vrai ou faux.
// Une branche et un niveau à la fois (#169). Chaque réponse est enregistrée tout de suite ; `git push` n'est que la fête.
import { BRANCH_LOGOS } from "./branchlogos";
import { LEVELS, THEMES } from "./config";
import { answerDefi, loadDefis } from "./defis";
import { cardKey, statementIndex, statusOf } from "./defiscore";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { ficheData, fichesOf, openFiche } from "./fiche";
import { reducedMotion } from "./fx";
import { levelsOf as gridLevels } from "./graph";
import { levelUnlocked } from "./levelcore";
import { isNotionRead, isNotionUnlocked, takeNewlyFullLevels } from "./notions";
import { breakable, chipStatus, gaugeDots, orderChips, pickPipeline } from "./notionscore";
import { gaugeEl, notionsHead, roundEl, roundsEl, termButton, type Round } from "./notionspanel";
import { playPush } from "./notionspush";
import { sound } from "./audio";
import { loadProgress } from "./storage";

const BRANCH_KEY = IS_DEVELOP ? "merge-conflict:develop:notions-branch" : "merge-conflict:notions-branch";
const PLAY = `<svg width="20" height="20" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6L13 8z" fill="#fff"/></svg>`;
const MAX_HITS = 5;

type Fiche = ReturnType<typeof fichesOf>[number];
type Phase = "quiz" | "ready" | "push";
interface Question { f: Fiche; key: string; idx: number; ok?: boolean }
/** Un pipeline en cours. `token` : une de ses réponses a fait gagner une ◆. */
interface Run { items: Question[]; at: number; phase: Phase; token: boolean }

const branches = () => THEMES.filter((t) => t.available && fichesOf(t.id).length);
const levelsOf = (theme: string) =>
  LEVELS.map((l) => fichesOf(theme).filter((f) => f.niveau === l.level)).filter((list) => list.length);
const foundOf = (theme: string, list = fichesOf(theme)) => list.filter((f) => isNotionUnlocked(theme, f.mot));
const plural = (n: number, one: string) => `${n} ${one}${n > 1 ? "s" : ""}`;
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const logo = (theme: string) => h("span", { class: "np-logo", "aria-hidden": "true", html: `<svg viewBox="0 0 24 24"><path d="${BRANCH_LOGOS[theme] ?? ""}"/></svg>` });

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

/** La grille où trouver des notions : la prochaine à jouer du niveau demandé s'il est ouvert, sinon de la branche. */
function playHref(theme: string, level?: number): string {
  const progress = loadProgress();
  const all = gridLevels(theme, (id) => Boolean(progress[id]));
  const open = all.filter((l, i) => levelUnlocked(all[i - 1]?.info ?? null, l.info));
  const missing = (l: (typeof all)[number]) => l.grids.findIndex((g) => [...g.words.map((w) => w.answer), g.mystery.answer].some((m) => !isNotionUnlocked(theme, m)));
  const wanted = open.filter((l) => l.level === level);
  const to = wanted[0] ?? open.find((l) => l.info.next >= 0) ?? open.find((l) => missing(l) >= 0) ?? open[0];
  if (!to) return "#/";
  const k = to.info.next >= 0 ? to.info.next : Math.max(0, missing(to));
  return `#/${theme}/${to.level}${k ? `/${k + 1}` : ""}`;
}

/**
 * Un nom ne se coupe jamais au milieu d'un mot : si son mot le plus long dépasse la puce, le texte rapetisse
 * jusqu'à 11 px, puis se resserre. Un nom sur 4 lignes ou plus réduit le logo.
 */
function fitNames(board: HTMLElement) {
  const names = [...board.querySelectorAll<HTMLElement>(".np-name")];
  if (!names[0]?.clientWidth) return; // pas encore à l'écran
  for (const n of names) {
    n.removeAttribute("style");
    n.closest(".np-die")!.classList.remove("long");
  }
  const px = parseFloat(getComputedStyle(names[0]).fontSize), min = Math.min(1, 11 / px);
  // toutes les mesures d'abord, les styles ensuite : une seule mise en page
  const fits = names.map((n) => (n.parentElement!.clientWidth - 2) / Math.max(n.scrollWidth, n.clientWidth));
  names.forEach((n, i) => {
    if (fits[i] >= 1 || n.scrollWidth <= n.parentElement!.clientWidth - 2) return;
    const size = Math.max(min, fits[i]);
    n.style.fontSize = `${size * px}px`;
    const squeeze = fits[i] / size;
    if (squeeze < 1) n.style.cssText += `; width: ${100 / squeeze}%; max-width: none; transform: scaleX(${squeeze})`;
  });
  names.map((n) => n.offsetHeight > 3.5 * 1.15 * parseFloat(getComputedStyle(n).fontSize)).forEach((long, i) => names[i].closest(".np-die")!.classList.toggle("long", long));
}

export function notionsPage(): HTMLElement {
  const all = branches();
  // Niveaux complets depuis la dernière visite : leur onglet brille une fois
  const full = all.flatMap((t) => levelsOf(t.id).map((list, i) => (foundOf(t.id, list).length === list.length ? `${t.id}-${i + 1}` : "")).filter(Boolean));
  const shine = new Set(reducedMotion() ? [] : takeNewlyFullLevels(full));
  const wide = matchMedia("(min-width: 700px)");

  let branch = all.find((t) => t.id === savedBranch()) ?? all[0];
  // Niveau affiché : le dernier où au moins une notion est débloquée (là où l'on joue), sinon le premier
  const firstOpenLevel = (theme: string) => Math.max(0, levelsOf(theme).map((list) => foundOf(theme, list).length > 0).lastIndexOf(true));
  let level = firstOpenLevel(branch.id);
  let showAll = false;
  let run: Run | null = null;
  let launching = 0;
  /** Le dernier pipeline terminé : ses puces restent en tête, et « Tout est à jour » rappelle la ◆ gagnée. */
  let last: { keys: string[]; token: boolean } | null = null;
  /** Réponses données mais pas encore poussées : leurs puces ne changent qu'au git push. */
  const unpushed = new Set<string>();

  const chips = h("div", { class: "np-branches", role: "group", "aria-label": "Branches" });
  const tabs = h("div", { class: "nb-tabs", role: "tablist", "aria-label": "Niveaux" });
  const board = h("div", { class: "np-boardbox", role: "tabpanel", id: "nb-panel" });
  const live = h("div", { class: "sr-only", "aria-live": "polite" });
  const body = h("div", { class: "np-body" });
  const card = h("section", { class: "np-card", "aria-label": "Pipeline" }, body, live);

  const nextKeys = () =>
    pickPipeline(
      foundOf(branch.id).filter((f) => ficheData(branch.id, f.mot).defis.length === 2).map((f) => ({ key: cardKey(branch.id, f.mot), read: isNotionRead(branch.id, f.mot) })),
      loadDefis(),
    );
  const byKey = (key: string) => fichesOf(branch.id).find((f) => cardKey(branch.id, f.mot) === key)!;
  /** Une fiche ouverte hors du pipeline. Pendant un pipeline, elle ne pose pas son vrai ou faux : un seul test à la fois. */
  const read = (theme: string, mot: string) => openFiche(theme, mot, run ? {} : { defi: { from: "notions" } });

  // ───────── Collection

  const paintChip = (b: HTMLElement) => {
    const theme = b.dataset.theme!, mot = b.dataset.mot!;
    const st = chipStatus(loadDefis(), cardKey(theme, mot), unpushed);
    const fresh = st === "todo" && !isNotionRead(theme, mot);
    b.className = `notion ${st === "tested" ? "ok" : st === "waiting" ? "ko" : "todo"}`;
    b.setAttribute("aria-label", `${b.dataset.title}, ${st === "tested" ? "testée" : st === "waiting" ? "à retenter" : "à tester"}${fresh ? ", nouvelle" : ""}`);
    b.querySelector(".np-mark")!.textContent = st === "tested" ? "✓" : st === "waiting" ? "↻" : "";
    b.querySelector(".np-new")!.textContent = fresh ? "nouvelle" : "";
  };
  const paintChips = () => board.querySelectorAll<HTMLElement>("button.notion").forEach(paintChip);

  const chipEl = (f: Fiche) => {
    const b = h(
      "button",
      { type: "button", "data-theme": branch.id, "data-mot": f.mot, "data-title": f.titre, onclick: () => read(b.dataset.theme!, f.mot) },
      h("span", { class: "np-die" }, logo(branch.id), h("span", { class: "np-name" }, breakable(f.titre))),
      h("span", { class: "np-new" }),
      h("span", { class: "np-mark" }),
    );
    paintChip(b);
    return b;
  };

  const renderBoard = () => {
    const list = levelsOf(branch.id)[level] ?? [];
    const found = foundOf(branch.id, list);
    const missing = list.length - found.length;
    const s = loadDefis();
    const front = [...new Set(run ? run.items.map((q) => q.key) : [...(last?.keys ?? []), ...nextKeys()])];
    const byChip = new Map(found.map((f) => [cardKey(branch.id, f.mot), f]));
    const keys = orderChips([...byChip.keys()], front, (k) => chipStatus(s, k, unpushed) === "tested");
    const max = wide.matches ? 11 : 8;
    const shown = showAll ? keys : keys.slice(0, max);
    const rest = keys.length - shown.length;
    board.setAttribute("aria-label", `${branch.branch} · niveau ${level + 1}`);
    board.replaceChildren(
      h(
        "ul",
        { class: "np-board" },
        ...shown.map((k) => h("li", {}, chipEl(byChip.get(k)!))),
        missing
          ? h("li", {}, h("a", { class: "np-socket", href: playHref(branch.id, list[0].niveau), "aria-label": `Jouer, ${plural(missing, "notion")} à trouver` }, h("b", {}, String(missing)), h("span", {}, "à trouver"), h("span", { class: "np-go" }, "Jouer ▸")))
          : null,
      ),
    );
    fitNames(board);
    if (!rest) return;
    const more = h("button", { class: "np-more", type: "button" }, rest > 1 ? `Voir les ${rest} autres puces` : "Voir l'autre puce");
    more.addEventListener("click", () => {
      showAll = true;
      renderBoard();
      board.querySelectorAll<HTMLElement>("button.notion")[max]?.focus({ preventScroll: true });
    });
    board.append(more);
  };

  const renderTabs = () => {
    const lists = levelsOf(branch.id);
    const buttons = lists.map((list, i) => {
      const n = foundOf(branch.id, list).length, m = list.length, done = n === m;
      return h(
        "button",
        {
          class: `nb-tab${i === level ? " on" : ""}${done ? " full" : ""}${shine.has(`${branch.id}-${i + 1}`) && i === level ? " shine" : ""}`,
          type: "button",
          role: "tab",
          "aria-selected": String(i === level),
          "aria-controls": "nb-panel",
          tabindex: i === level ? "0" : "-1",
          onclick: () => goLevel(i),
        },
        h("span", { class: "nb-tabrow" }, `Niveau ${i + 1}`, h("span", { class: "nb-n" }, done ? `✓ ${n}/${m}` : `${n}/${m}`)),
        h("span", { class: "nb-gauge", "aria-hidden": "true" }, h("span", { style: `width: ${Math.round((n / m) * 100)}%` })),
      );
    });
    shine.delete(`${branch.id}-${level + 1}`); // le reflet ne se joue qu'une fois
    tabs.replaceChildren(...buttons);
    renderBoard();
  };
  const goLevel = (i: number) => {
    if (run?.phase === "push") return;
    level = i;
    showAll = false;
    renderTabs();
    tabs.querySelectorAll<HTMLButtonElement>(".nb-tab")[i]?.focus();
  };
  tabs.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = levelsOf(branch.id).length;
    goLevel((level + (e.key === "ArrowRight" ? 1 : n - 1)) % n);
  });

  const renderBranches = () => {
    page.style.setProperty("--c", branch.color);
    chips.querySelectorAll<HTMLElement>(".np-branch").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.theme === branch.id)));
  };
  chips.append(
    ...all.map((t) =>
      h(
        "button",
        {
          class: "np-branch",
          type: "button",
          style: `--c: ${t.color}`,
          "data-theme": t.id,
          "aria-label": `${t.short}, notions trouvées : ${foundOf(t.id).length} sur ${fichesOf(t.id).length}`,
          onclick: () => {
            if (run?.phase === "push" || t.id === branch.id) return;
            branch = t;
            saveBranch(t.id);
            run = last = null; // les réponses sont déjà enregistrées : le pipeline reprendra avec ce qui reste
            unpushed.clear();
            launching++;
            showAll = false;
            level = firstOpenLevel(t.id);
            renderBranches();
            renderPanel();
            renderTabs();
          },
        },
        logo(t.id),
        t.short,
      ),
    ),
  );

  // ───────── Recherche : les notions trouvées, dans toutes les branches

  const input = h("input", { type: "search", "aria-label": "Chercher une notion trouvée", placeholder: "une notion", autocomplete: "off", autocapitalize: "off", spellcheck: "false", enterkeyhint: "search" });
  const hits = h("div", { class: "np-hits", role: "group", "aria-label": "Notions trouvées", hidden: true });
  const search = h("div", { class: "np-search" }, h("label", {}, h("span", { "aria-hidden": "true" }, "$ git grep"), input), hits);
  const clearSearch = () => {
    input.value = "";
    hits.hidden = true;
    hits.replaceChildren();
  };
  input.addEventListener("input", () => {
    const q = fold(input.value.trim());
    if (!q) return clearSearch();
    const list = all
      .flatMap((t) => foundOf(t.id).map((f) => ({ t, f, at: fold(f.titre).indexOf(q) })))
      .filter((x) => x.at >= 0)
      .sort((a, b) => Math.min(a.at, 1) - Math.min(b.at, 1))
      .slice(0, MAX_HITS);
    hits.replaceChildren(
      ...(list.length
        ? list.map(({ t, f }) =>
            h(
              "button",
              {
                class: "np-hit",
                type: "button",
                style: `--c: ${t.color}`,
                onclick: () => {
                  clearSearch();
                  input.focus({ preventScroll: true }); // la fiche rendra le focus au champ
                  read(t.id, f.mot);
                },
              },
              logo(t.id),
              h("b", {}, f.titre),
              h("span", {}, `${t.short} · ${f.niveau}`),
            ),
          )
        : [h("p", {}, "Aucune notion trouvée ne correspond.")]),
    );
    hits.hidden = false;
  });
  search.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || hits.hidden) return;
    e.preventDefault();
    clearSearch();
    input.focus({ preventScroll: true });
  });

  // ───────── Panneau : au repos, question, résultat, à jour

  const show = (phase: string, cmd: string, step: string, main: (Node | null)[], foot: (Node | null)[], blink = false) => {
    card.dataset.phase = phase;
    body.replaceChildren(
      h("div", { class: "np-cmd" }, h("span", {}, cmd, blink ? h("span", { class: "np-cur", "aria-hidden": "true" }) : null), step ? h("b", {}, step) : null),
      ...main.filter((x) => x !== null),
      h("div", { class: "np-foot" }, ...foot),
    );
  };
  const focusMain = () => body.querySelector<HTMLElement>(".np-foot .np-sh, .np-play, .np-foot a.np-act")?.focus({ preventScroll: true });
  const gauge = () => gaugeEl(gaugeDots(loadDefis().tested, run?.items.filter((q) => q.ok).length ?? 0));
  const waitingCount = () => {
    const s = loadDefis();
    return foundOf(branch.id).filter((f) => statusOf(s, cardKey(branch.id, f.mot)) === "waiting").length;
  };

  const renderPanel = () => {
    if (run) return run.phase === "quiz" ? renderQuestion() : renderResult();
    const keys = nextKeys();
    if (keys.length) renderIdle(keys);
    else renderClean();
  };

  const renderIdle = (keys: string[]) => {
    const s = loadDefis();
    const todo = foundOf(branch.id).filter((f) => statusOf(s, cardKey(branch.id, f.mot)) === "todo").length;
    const play = h("button", { class: "np-play", type: "button", "aria-label": `Lancer le pipeline : tester ${plural(keys.length, "notion")}`, onclick: () => launch(keys) }, h("span", { class: "np-disc", html: PLAY }), h("span", {}, "Lancer le pipeline"));
    show(
      "idle",
      "$ git status",
      "",
      [
        h("h2", {}, `${plural(todo, "notion")} à tester`),
        h(
          "div",
          { class: "np-pipe" },
          play,
          h("ul", {}, ...keys.map(byKey).map((f) => h("li", { class: "np-stage" }, roundEl("todo"), h("span", {}, f.titre), isNotionRead(branch.id, f.mot) ? null : h("span", { class: "np-tag" }, "nouvelle")))),
        ),
      ],
      [gauge()],
    );
  };

  const launch = (keys: string[]) => {
    if (body.querySelector(".np-pipe.on")) return;
    body.querySelector(".np-pipe")?.classList.add("on");
    const mine = ++launching;
    const go = () => {
      if (mine !== launching || !page.isConnected) return;
      const s = loadDefis();
      last = null;
      run = { items: keys.map((key) => ({ f: byKey(key), key, idx: statementIndex(s, key, Math.random() < 0.5 ? 0 : 1) })), at: 0, phase: "quiz", token: false };
      level = Math.max(0, levelsOf(branch.id).findIndex((l) => l.some((f) => f.mot === run!.items[0].f.mot)));
      showAll = false;
      renderTabs();
      renderQuestion(true);
      const top = card.getBoundingClientRect().top - 72;
      if (top < 0) window.scrollBy({ top, behavior: reducedMotion() ? "auto" : "smooth" });
    };
    if (reducedMotion()) go();
    else window.setTimeout(go, 650);
  };

  const renderQuestion = (focus = false) => {
    const { items, at } = run!;
    const q = items[at], d = ficheData(branch.id, q.f.mot).defis[q.idx];
    const slug = q.f.mot.toLowerCase();
    const rounds = items.map<Round>((x, i) => (x.ok === undefined ? (i === at ? "run" : "todo") : x.ok ? "ok" : "ko"));
    const vf = (choice: "vrai" | "faux") => h("button", { class: "np-act vf", type: "button", "data-choice": choice, onclick: () => reply(choice) }, h("span", { "aria-hidden": "true" }, choice === "vrai" ? "✓" : "✗"), choice === "vrai" ? "Vrai" : "Faux");
    const foot =
      q.ok === undefined
        ? [h("div", { class: "np-vf" }, vf("vrai"), vf("faux"))]
        : q.ok
          ? [termButton("git commit", slug, `git commit ${slug} : valider la notion et continuer`, next, { go: true })]
          : [termButton("git show", slug, `git show ${slug} : ouvrir la fiche ${q.f.titre}`, () => openFiche(branch.id, q.f.mot, { pipeline: next })), h("button", { class: "np-act sub", type: "button", onclick: next }, "Passer")];
    show(
      "quiz",
      `$ npm test ${branch.id}`,
      `${at + 1}/${items.length}`,
      [
        roundsEl(rounds, at),
        h("div", { class: "np-q", tabindex: "-1" }, h("h2", {}, q.f.titre), h("p", {}, h("b", {}, "Vrai ou faux ?"), " ", h("span", { html: d.affirmation }))),
        q.ok ? h("p", { class: "np-why" }, h("b", {}, "✓ Exact."), " ", h("span", { html: d.explication })) : null,
      ],
      foot,
    );
    if (focus) body.querySelector<HTMLElement>(".np-q")?.focus({ preventScroll: true });
  };

  const reply = (choice: "vrai" | "faux") => {
    if (run?.phase !== "quiz") return;
    const q = run.items[run.at];
    const r = answerDefi(branch.id, ficheData(branch.id, q.f.mot), q.idx, choice);
    if (!r) return next(); // testée entre-temps dans un autre onglet
    q.ok = r.ok;
    run.token ||= r.token;
    unpushed.add(q.key);
    renderQuestion();
    live.textContent = r.ok ? `Exact. ${body.querySelector(".np-why span")?.textContent ?? ""}` : "Mauvaise réponse";
    focusMain();
  };

  const next = () => {
    if (run?.phase !== "quiz" || !page.isConnected) return;
    if (run.items[run.at].ok === undefined) run.items.splice(run.at, 1);
    else run.at++;
    if (run.at < run.items.length) return renderQuestion(true);
    if (!run.items.length) return finish();
    run.phase = "ready";
    renderResult();
    live.textContent = body.querySelector(".np-sum")?.textContent ?? "";
    focusMain();
  };

  const renderResult = () => {
    const { items } = run!;
    const good = items.filter((q) => q.ok).length, miss = items.length - good;
    show(
      "ready",
      `$ npm test ${branch.id}`,
      "",
      [
        h("div", { class: "np-sum" }, h("h2", {}, `${good}/${items.length} testées`), " ", h("p", {}, miss ? `${miss} à retenter après ta prochaine grille` : "All checks have passed")),
        h(
          "ul",
          { class: "np-stages" },
          ...items.map((q) => h("li", {}, h("button", { class: "np-stage", type: "button", "aria-label": `${q.f.titre}, ${q.ok ? "testée" : "à retenter"}, lire la fiche`, onclick: () => run?.phase === "ready" && read(branch.id, q.f.mot) }, roundEl(q.ok ? "ok" : "ko"), h("span", {}, q.f.titre), h("span", { class: "np-chev", "aria-hidden": "true" }, "›")))),
        ),
      ],
      [gauge(), termButton("git push", "", "git push : brancher les puces testées", () => void push(), { go: true, typed: false })],
    );
  };

  const push = async () => {
    if (run?.phase !== "ready") return;
    const { items } = run;
    const wins = items.map((q, i) => ({ q, i })).filter((x) => x.q.ok);
    sound.sfx("type");
    if (!wins.length) return finish();
    run.phase = "push";
    const btn = body.querySelector<HTMLButtonElement>(".np-sh")!;
    btn.classList.add("busy");
    btn.setAttribute("aria-disabled", "true");
    btn.querySelector(".np-ty")!.textContent = `Writing objects ${wins.length}/${wins.length}`;
    if (reducedMotion()) {
      sound.sfx(run.token ? "token" : "ok", 0, wins.length);
      return finish();
    }
    // les puces du premier niveau testé ; une notion d'un autre niveau atterrit sur l'onglet de son niveau
    const lists = levelsOf(branch.id);
    const levelOf = (mot: string) => lists.findIndex((l) => l.some((f) => f.mot === mot));
    level = levelOf(wins[0].q.f.mot);
    renderTabs();
    const rounds = body.querySelectorAll<HTMLElement>(".np-stages .np-round");
    await playPush({
      page,
      card,
      gauge: body.querySelector<HTMLElement>(".np-gauge")!,
      color: branch.color,
      before: gaugeDots(loadDefis().tested, wins.length),
      wins: wins.map(({ q, i }) => ({
        round: rounds[i],
        chip: board.querySelector<HTMLElement>(`button.notion[data-mot="${CSS.escape(q.f.mot)}"]`) ?? tabs.querySelectorAll<HTMLElement>(".nb-tab")[levelOf(q.f.mot)],
        light: () => {
          unpushed.delete(q.key);
          paintChips();
        },
      })),
    });
    if (page.isConnected) finish();
  };

  /** Le pipeline est rangé : la suite s'il reste des notions à tester, sinon « Tout est à jour ». */
  const finish = () => {
    last = run ? { keys: run.items.map((q) => q.key), token: run.token } : null;
    run = null;
    unpushed.clear();
    renderPanel();
    renderBoard();
    live.textContent = body.querySelector("h2")?.textContent ?? "";
    focusMain();
  };

  const renderClean = () => {
    const total = fichesOf(branch.id).length, found = foundOf(branch.id).length, left = total - found, wait = waitingCount();
    const title = !found ? "Branche à découvrir" : wait ? "Plus rien à tester" : "Tout est à jour ✓";
    const text = !found ? `${plural(total, "notion")} t'attendent dans les grilles.` : wait ? `${wait} à retenter après ta prochaine grille.` : "nothing to commit, working tree clean";
    show(
      "clean",
      "$ git status",
      "",
      [h("h2", {}, title), h("p", { class: "np-sub" }, last?.token ? h("b", {}, "+1 ◆ pour ta prochaine grille. ") : null, text)],
      [found ? gauge() : null, h("a", { class: "np-act white", href: playHref(branch.id) }, left ? `Jouer · ${left} à trouver ▸` : "Jouer ▸")],
      true,
    );
  };

  // ───────── La page

  // Une fiche refermée a pu être lue ou testée : on repeint sans reconstruire les puces (le focus y revient)
  const onFicheClosed = () => {
    if (!page.isConnected) return window.removeEventListener("merge-conflict:fiche-closed", onFicheClosed);
    paintChips();
    if (!run) renderPanel();
  };
  window.addEventListener("merge-conflict:fiche-closed", onFicheClosed);
  const onWidth = () => {
    if (!page.isConnected) return wide.removeEventListener("change", onWidth);
    if (run?.phase !== "push") renderBoard();
  };
  wide.addEventListener("change", onWidth);
  new ResizeObserver(() => fitNames(board)).observe(board); // aussi au premier affichage, quand la page entre dans le document

  const page = h(
    "main",
    { class: "home notions" },
    notionsHead(),
    h("div", { class: "np-cols" }, card, h("section", { class: "np-coll", "aria-label": "Collection" }, chips, h("div", { class: "np-tools" }, tabs, search), board)),
  );
  renderBranches();
  renderPanel();
  renderTabs();
  return page;
}
