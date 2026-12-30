// #475 Page Notions : une collection de puces à allumer, et un pipeline de 5 questions (#562 : une définition, 4 notions).
// Une branche et un niveau à la fois (#169). Chaque réponse est enregistrée tout de suite ; `git push` n'est que la fête.
import { colorAt } from "./branchcolor";
import { branchLogo } from "./branchlogo";
import { PLAY } from "./playicon";
import { ALL_GRIDS, LEVELS, THEMES, gridAt } from "./config";
import { answerDefi, loadDefis } from "./defis";
import { cmdButton } from "./cmdbutton";
import { cardKey, isNew } from "./defiscore";
import { clueHtml, h } from "./dom";
import { IS_DEVELOP } from "./env";
import { ficheData, fichesOf, openFiche } from "./fiche";
import { reducedMotion } from "./fx";
import { hotfixClue } from "./hotfixcore";
import { levelsOf as gridLevels } from "./graph";
import { canPlayLevel } from "./testmode";
import { isNotionRead, isNotionUnlocked, takeNewlyFullLevels } from "./notions";
import { BONUS_MS, PIPE_SIZE, breakable, chipStatus, gaugeDots, orderChips, pickPipeline, quizChoices, wordingAt } from "./notionscore";
import { gaugeBox, notionsHead, roundEl, roundsEl, setGauge, termButton, type Round } from "./notionspanel";
import { playPush } from "./notionspush";
import { playFusion, winTitle } from "./notionswin";
import { markTip } from "./onboarding";
import { sound } from "./audio";
import type { Mood } from "./musiccore";
import { loadProgress } from "./storage";

const BRANCH_KEY = IS_DEVELOP ? "merge-conflict:develop:notions-branch" : "merge-conflict:notions-branch";
const MAX_HITS = 5;

type Fiche = ReturnType<typeof fichesOf>[number];
type Phase = "quiz" | "ready" | "push";
/** `clue` : la formulation de cette fois ; `was` : déjà testée (une révision) ; `endsAt` : fin de la barre bonus (posée à l'affichage) ; `pick` : la réponse choisie ; `flash` : juste pendant le bonus. */
interface Question { f: Fiche; key: string; clue: string; was: boolean; choices: string[]; ok?: boolean; pick?: string; flash?: boolean; endsAt?: number }
/** Un pipeline en cours. `token` : une de ses réponses a fait gagner une ◆. */
interface Run { items: Question[]; at: number; phase: Phase; token: boolean }

const branches = () => THEMES.filter((t) => t.available && fichesOf(t.id).length);
const levelsOf = (theme: string) =>
  LEVELS.map((l) => fichesOf(theme).filter((f) => f.niveau === l.level)).filter((list) => list.length);
const foundOf = (theme: string, list = fichesOf(theme)) => list.filter((f) => isNotionUnlocked(theme, f.mot));
const plural = (n: number, one: string) => `${n} ${one}${n > 1 ? "s" : ""}`;
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const definitions = new Map<string, Map<string, string[]>>();
/** Les définitions d'une notion, prises dans les grilles : la seconde (`alt`) puis l'indice quand le mot a les deux, sinon l'indice seul. */
function definitionsOf(theme: string, mot: string): string[] | undefined {
  let map = definitions.get(theme);
  if (!map) {
    definitions.set(theme, (map = new Map()));
    const words = ALL_GRIDS.filter((g) => g.theme === theme).flatMap((g) => [...g.words, g.mystery]) as { answer: string; clue: string; alt?: string[] }[];
    // un mot revient dans plusieurs grilles : la première seconde définition (niveau puis grille), sinon le premier indice
    for (const w of [...words.filter((w) => hotfixClue(w).orig !== undefined), ...words]) {
      const { clue, orig } = hotfixClue(w);
      if (!map.has(w.answer)) map.set(w.answer, orig === undefined ? [clue] : [clue, orig]);
    }
  }
  return map.get(mot);
}
const definitionOf = (theme: string, mot: string) => definitionsOf(theme, mot)?.[0];
/** Les notions qu'on peut tester : une notion sans définition dans les grilles reste hors du QCM. */
const quizable = (theme: string, list = fichesOf(theme)) => list.filter((f) => definitionOf(theme, f.mot));

function savedBranch(): string | null {
  try {
    return localStorage.getItem(BRANCH_KEY);
  } catch {
    return null;
  }
}

/** Des notions trouvées jamais posées : le point doré de la branche, et du bouton Notions de l'accueil. */
export function hasToTest(theme?: string): boolean {
  const s = loadDefis();
  return branches().some((t) => (!theme || t.id === theme) && quizable(t.id, foundOf(t.id)).some((f) => isNew(s, cardKey(t.id, f.mot))));
}

/** La dernière branche regardée, rouverte à la prochaine visite. */
function saveBranch(id: string) {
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
  const open = all.filter((l, i) => canPlayLevel(all[i - 1]?.info ?? null, l.info));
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
  /** Les notions du dernier pipeline : leurs puces restent en tête jusqu'au suivant. */
  let last: string[] = [];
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
      quizable(branch.id, foundOf(branch.id)).map((f) => ({ key: cardKey(branch.id, f.mot), read: isNotionRead(branch.id, f.mot) })),
      loadDefis(),
    );
  const byKey = (key: string) => fichesOf(branch.id).find((f) => cardKey(branch.id, f.mot) === key)!;
  /** Pendant le push et le repli du panneau, rien d'autre ne s'ouvre. */
  const busy = () => run?.phase === "push";
  /** #482 La musique s'efface derrière la fiche, et revient comme avant à sa fermeture. */
  let beforeRead: Mood = "page";
  const openCard = (theme: string, mot: string, opts?: { pipeline: () => void }) => {
    const now = sound.log.music.mood;
    if (!openFiche(theme, mot, opts)) return;
    if (now !== "read") beforeRead = now;
    sound.mood("read", 0.9);
  };
  const read = (theme: string, mot: string) => void (busy() || openCard(theme, mot));

  // ───────── Collection

  const paintChip = (b: HTMLElement) => {
    const theme = b.dataset.theme!, mot = b.dataset.mot!;
    const st = chipStatus(loadDefis(), cardKey(theme, mot), unpushed);
    const fresh = st === "todo" && !isNotionRead(theme, mot);
    b.className = `notion ${st === "tested" ? "ok" : st === "waiting" ? "ko" : "todo"}`;
    b.setAttribute("aria-label", `${b.dataset.title}, ${st === "tested" ? "testée" : st === "waiting" ? "à revoir" : "à tester"}${fresh ? ", nouvelle" : ""}`);
    b.querySelector(".np-mark")!.textContent = st === "tested" ? "✓" : st === "waiting" ? "↻" : "";
    b.querySelector(".np-new")!.textContent = fresh ? "nouvelle" : "";
    const gold = st === "tested" && Boolean(loadDefis().cards[cardKey(theme, mot)]?.flash);
    b.classList.toggle("gold", gold);
    if (gold) b.setAttribute("aria-label", `${b.getAttribute("aria-label")}, bonus`);
  };
  const paintChips = () => board.querySelectorAll<HTMLElement>("button.notion").forEach(paintChip);

  const chipEl = (f: Fiche) => {
    const b = h(
      "button",
      { type: "button", "data-theme": branch.id, "data-mot": f.mot, "data-title": f.titre, onclick: () => read(b.dataset.theme!, f.mot) },
      h("span", { class: "np-die" }, branchLogo(branch.id, "", true), h("span", { class: "np-name" }, breakable(f.titre))),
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
    const front = [...new Set(run ? run.items.map((q) => q.key) : [...last, ...nextKeys()])];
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
        // #720 Deux couleurs : chaque notion en prend une, unie, selon son rang parmi les puces montrées
        ...shown.map((k, i) => h("li", branch.color2 ? { style: `--c: ${colorAt(branch, i / Math.max(1, shown.length - 1))}` } : {}, chipEl(byChip.get(k)!))),
        missing
          ? h("li", {}, h("a", { class: "np-socket", href: playHref(branch.id, list[0].niveau), "aria-label": `Jouer, ${plural(missing, "notion")} à trouver` }, h("b", {}, String(missing)), h("span", {}, "à trouver"), h("span", { class: "np-go" }, "Jouer ▸")))
          : null,
      ),
    );
    fitNames(board);
    if (!rest) return;
    const more = h("button", { class: "np-more", type: "button" }, rest > 1 ? `Voir les ${rest} autres notions` : "Voir 1 autre notion");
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
    if (busy()) return;
    if (i !== level) sound.sfx("tab", 0, i);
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
    // #720 Branche à deux couleurs : puce choisie, jauges et liseré de la carte
    page.classList.toggle("two", !!branch.color2);
    page.style.setProperty("--c2", branch.color2 ?? branch.color);
    chips.querySelectorAll<HTMLElement>(".np-branch").forEach((b) => {
      const id = b.dataset.theme!, todo = hasToTest(id);
      b.setAttribute("aria-pressed", String(id === branch.id));
      b.setAttribute("aria-label", `${b.textContent}, notions trouvées : ${foundOf(id).length} sur ${fichesOf(id).length}${todo ? ", à tester" : ""}`);
      b.querySelector(".ab-dot")!.toggleAttribute("hidden", !todo);
    });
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
          onclick: () => {
            if (busy() || t.id === branch.id) return;
            sound.sfx("branch");
            sound.mood("page", 1);
            branch = t;
            saveBranch(t.id);
            run = null; // les réponses sont déjà enregistrées : le pipeline reprendra avec la suite de la file
            won = false;
            last = [];
            unpushed.clear();
            launching++;
            showAll = false;
            level = firstOpenLevel(t.id);
            renderBranches();
            morph(renderPanel);
            renderTabs();
            live.textContent = card.dataset.phase === "folded" ? "Rien à tester" : "";
          },
        },
        branchLogo(t.id),
        t.short,
        h("span", { class: "ab-dot", "aria-hidden": "true" }),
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
              branchLogo(t.id),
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

  const show = (phase: string, cmd: string, step: string, main: (Node | null)[], foot: Node[]) => {
    card.dataset.phase = phase;
    body.style.minHeight = "";
    body.replaceChildren(
      ...(cmd ? [h("div", { class: "np-cmd" }, h("span", {}, cmd), step ? h("b", {}, step) : null)] : []),
      ...main.filter((x) => x !== null),
      h("div", { class: "np-foot" }, ...foot),
    );
  };
  const focusMain = () => body.querySelector<HTMLElement>(".np-foot .np-sh, .np-play")?.focus({ preventScroll: true });
  /** Avant le git push, la jauge et le compteur montrent leur valeur d'avant le pipeline. */
  const wins = () => run?.items.filter((q) => q.ok).length ?? 0;
  const gauge = () => {
    const s = loadDefis();
    return gaugeBox(gaugeDots(s.good, wins()), Math.max(0, s.bonus - (run?.token ? 1 : 0)));
  };

  /** Le cadre change de taille et la jauge glisse d'une place à l'autre (panneau qui se replie ou se rouvre). */
  const morph = (render: () => void) => {
    const look = () => {
      const g = body.querySelector<HTMLElement>(".np-gauge");
      return { g, h: card.offsetHeight, y: g ? g.getBoundingClientRect().top - card.getBoundingClientRect().top : null };
    };
    const a = look();
    render();
    const z = look();
    if (reducedMotion() || Math.abs(a.h - z.h) < 2) return;
    const opt = { duration: 320, easing: "cubic-bezier(.4,0,.2,1)" };
    card.classList.add("morph");
    const done = () => card.classList.remove("morph");
    card.animate([{ height: `${a.h}px` }, { height: `${z.h}px` }], opt).finished.then(done, done);
    // le contenu n'arrive qu'une fois la jauge passée
    if (z.h > a.h) for (const c of body.children) if (!c.contains(z.g)) c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, delay: 190, fill: "backwards" });
    if (z.g && a.y !== null && z.y !== null) z.g.animate([{ transform: `translateY(${a.y - z.y}px)` }, { transform: "none" }], opt);
  };

  const renderPanel = () => {
    if (run) return run.phase === "quiz" ? renderQuestion() : renderResult();
    const keys = nextKeys();
    if (keys.length) renderIdle(keys);
    else show("folded", "", "", [], [gauge()]); // aucune notion trouvée ici : il n'y a que la jauge
  };

  /** #684 Un ◆ vient d'être gagné : la suite se joue en grille. Jusqu'au prochain pipeline ou au changement de branche. */
  let won = false;
  const toGrid = () => {
    const href = playHref(branch.id), [, theme, lv, k] = href.split("/");
    const grid = gridAt(theme, Number(lv), Number(k ?? 1));
    return grid ? cmdButton({ cmd: "git switch", target: grid.branch, label: `Jouer la grille ${grid.title}`, sub: grid.title, run: () => void (location.hash = href) }) : null;
  };

  const renderIdle = (keys: string[]) => {
    const s = loadDefis();
    const todo = quizable(branch.id, foundOf(branch.id)).filter((f) => isNew(s, cardKey(branch.id, f.mot))).length;
    const play = h("button", { class: "np-play", type: "button", "aria-label": `Lancer le pipeline : tester ${plural(keys.length, "notion")}`, onclick: () => launch(keys) }, h("span", { class: "np-disc", html: PLAY }), h("span", {}, "Lancer le pipeline"));
    show(
      "idle",
      "$ git status",
      "",
      [
        h("h2", {}, todo ? `${plural(todo, "notion")} à tester` : `${plural(keys.length, "notion")} à revoir`),
        h(
          "div",
          { class: "np-pipe" },
          play,
          h("ul", {}, ...keys.map(byKey).map((f, i) => h("li", { class: "np-stage" }, roundEl("todo"), h("span", { class: "np-hidden" }, `Notion mystère ${i + 1}`), isNew(s, keys[i]) && !isNotionRead(branch.id, f.mot) ? h("span", { class: "np-tag" }, "nouvelle") : null))),
        ),
      ],
      [gauge(), won ? toGrid() : null].filter((x) => x !== null),
    );
    body.style.minHeight = `${312 - (5 - keys.length) * 34}px`;
  };

  const launch = (keys: string[]) => {
    if (body.querySelector(".np-pipe.on")) return;
    body.querySelector(".np-pipe")?.classList.add("on");
    won = false;
    body.querySelector(".cmd-p")?.remove();
    sound.sfx("launch");
    sound.mood("quiz", 1.2);
    const mine = ++launching;
    const go = () => {
      if (mine !== launching || !page.isConnected) return;
      last = [];
      markTip("defis"); // #459 à revoir dans git help
      const cards = quizable(branch.id);
      const ask = (key: string): Question => {
        const f = byKey(key), c = loadDefis().cards[key];
        return { f, key, clue: wordingAt(definitionsOf(branch.id, f.mot)!, c?.asks ?? 0), was: Boolean(c?.tested), choices: quizChoices({ ...f, voirAussi: ficheData(branch.id, f.mot).voirAussi }, cards) };
      };
      run = { items: keys.map(ask), at: 0, phase: "quiz", token: false };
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

  /** Une commande validée avec ↵ : le clic doux du clavier. */
  const typed = (go: () => void) => () => {
    sound.sfx("type");
    go();
  };

  const titleOf = (mot: string) => fichesOf(branch.id).find((f) => f.mot === mot)!.titre;
  /** Bonnes réponses d'affilée dans le pipeline, jusqu'à la dernière réponse donnée. */
  const streak = () => {
    let n = 0;
    for (const q of run!.items) {
      if (q.ok === undefined) break;
      n = q.ok ? n + 1 : 0;
    }
    return n;
  };
  let bonusTimer = 0;
  const BONUS_OVER = "Bonus passé : réponds à ton rythme";

  const renderQuestion = (focus = false) => {
    const { items, at } = run!;
    const q = items[at];
    const open = q.ok === undefined;
    const slug = q.f.mot.toLowerCase();
    if (open) q.endsAt ??= performance.now() + BONUS_MS;
    const left = Math.max(0, (q.endsAt ?? 0) - performance.now());
    const rounds = roundsEl(items.map<Round>((x, i) => (x.ok === undefined ? (i === at ? "run" : "todo") : x.ok ? "ok" : "ko")), at);
    rounds.querySelectorAll(".np-round").forEach((r, i) => r.classList.toggle("gold", Boolean(items[i].flash)));
    const bar = h(
      "div",
      { class: `np-flash${open ? (left ? "" : " np-over") : q.flash ? " np-full" : " np-over np-spent"}`, "aria-hidden": "true" },
      h("span", {}, "⚡ bonus"),
      h("i", {}, h("b", { style: `--left: ${left / BONUS_MS}; --ms: ${left}ms` })),
      h("em", {}, BONUS_OVER),
    );
    const choice = (mot: string, i: number) => {
      const state = open ? "" : mot === q.f.mot ? " good" : mot === q.pick ? " bad" : " off";
      return h(
        "button",
        { class: `np-qcm${state}`, type: "button", "data-mot": mot, "aria-disabled": String(!open), onclick: () => reply(mot) },
        h("span", { class: "np-key", "aria-hidden": "true" }, state === " good" ? "✓" : state === " bad" ? "✗" : String(i + 1)),
        h("span", {}, breakable(titleOf(mot))),
        state === " good" || state === " bad" ? h("span", { class: "sr-only" }, state === " good" ? ", bonne réponse" : ", ta réponse, fausse") : null,
      );
    };
    const foot = open
      ? []
      : q.ok
        ? [termButton("git commit", slug, `git commit ${slug} : valider la notion et continuer`, typed(next), { go: true })]
        : [termButton("git show", slug, `git show ${slug} : ouvrir la fiche ${q.f.titre}`, typed(() => openCard(branch.id, q.f.mot, { pipeline: next }))), h("button", { class: "np-act sub", type: "button", onclick: next }, "Passer")];
    const row = streak();
    show(
      "quiz",
      `$ npm test ${branch.id}`,
      `${at + 1}/${items.length}`,
      [
        rounds,
        bar,
        h(
          "div",
          { class: "np-q", tabindex: "-1" },
          h("p", { class: "np-ask" }, h("b", {}, "Quelle notion ?"), row > 1 ? h("span", { class: "np-streak" }, `série ×${row}`) : null),
          h("p", { class: "np-clue", html: clueHtml(q.clue) }),
        ),
        h("div", { class: "np-choices", role: "group", "aria-label": "Réponses" }, ...q.choices.map(choice)),
        !open && !q.ok ? h("p", { class: "np-why np-diff" }, h("b", {}, `${titleOf(q.pick!)}, c'est :`), " ", h("span", { html: clueHtml(definitionOf(branch.id, q.pick!)!) })) : null,
        q.ok ? h("p", { class: "np-why" }, h("b", {}, "✓ 1 passed"), q.flash ? h("span", { class: "np-bonus" }, " · ⚡ bonus") : null) : null,
      ],
      foot,
    );
    window.clearTimeout(bonusTimer);
    if (open && left)
      bonusTimer = window.setTimeout(() => {
        if (!page.isConnected || run?.items[run.at] !== q) return;
        body.querySelector(".np-flash")?.classList.add("np-over");
        live.textContent = BONUS_OVER;
      }, left);
    if (open) live.textContent = left ? "" : BONUS_OVER;
    if (focus) body.querySelector<HTMLElement>(".np-q")?.focus({ preventScroll: true });
  };

  const reply = (mot: string) => {
    if (run?.phase !== "quiz") return;
    const q = run.items[run.at];
    if (q.ok !== undefined) return;
    const ok = mot === q.f.mot;
    const flash = ok && performance.now() < q.endsAt!;
    const r = answerDefi(branch.id, q.f.mot, ok, flash);
    q.pick = mot;
    q.ok = ok;
    q.flash = flash;
    run.token ||= r.token;
    if (!q.was) unpushed.add(q.key); // en révision, la puce reste comme elle est
    if (ok) sound.sfx("hit", 0, streak());
    else {
      sound.sfx("miss");
      sound.dip();
    }
    renderQuestion();
    live.textContent = ok ? `1 passed${flash ? ", bonus" : ""}` : `Mauvaise réponse. C'était ${q.f.titre}`;
    focusMain();
  };

  const next = () => {
    if (run?.phase !== "quiz" || !page.isConnected) return;
    run.at++;
    if (run.at < run.items.length) return renderQuestion(true);
    run.phase = "ready";
    renderResult();
    live.textContent = `${plural(wins(), "bonne")} ${wins() > 1 ? "réponses" : "réponse"} sur ${run.items.length}${perfect() ? ", build parfait" : ""}${run.token ? ", plus un debug" : ""}`;
    focusMain();
  };

  const resultRound = (q: Question) => {
    const el = roundEl(q.ok ? "ok" : "ko");
    el.classList.toggle("gold", Boolean(q.flash));
    return el;
  };

  const perfect = () => run!.items.length === PIPE_SIZE && run!.items.every((q) => q.ok);

  const renderResult = () => {
    const { items } = run!;
    const win = perfect() ? winTitle() : null;
    const go = termButton("git push", "", "git push : valider les notions testées", () => void push(), { go: true, typed: false });
    show(
      "ready",
      `$ npm test ${branch.id}`,
      "",
      [
        win,
        h(
          "ul",
          { class: "np-stages" },
          ...items.map((q) => h("li", {}, h("div", { class: "np-stage" }, resultRound(q), h("span", {}, q.f.titre, h("span", { class: "sr-only" }, q.ok ? ", testée" : ", à revoir"))))),
        ),
      ],
      [gauge(), go],
    );
    if (!win || reducedMotion()) return;
    // le git push attend la fin de la fusion
    go.setAttribute("aria-disabled", "true");
    void playFusion(win, [...body.querySelectorAll<HTMLElement>(".np-stages .np-round")]).then(() => go.removeAttribute("aria-disabled"));
  };

  const push = async () => {
    if (run?.phase !== "ready" || body.querySelector(".np-win.busy")) return;
    const { items, token } = run;
    const good = items.map((q, i) => ({ q, i })).filter((x) => x.q.ok);
    sound.sfx("type");
    if (!good.length) return finish();
    sound.mood("hold", 0.3);
    if (reducedMotion()) {
      sound.sfx(token ? "gem" : "ok", 0, good.length);
      return finish();
    }
    run.phase = "push";
    const btn = body.querySelector<HTMLButtonElement>(".np-sh")!;
    btn.classList.add("busy");
    btn.setAttribute("aria-disabled", "true");
    btn.querySelector(".np-ty")!.textContent = `Writing objects ${good.length}/${good.length}`;
    // les puces du premier niveau testé ; une notion d'un autre niveau atterrit sur l'onglet de son niveau
    const lists = levelsOf(branch.id);
    const levelOf = (mot: string) => lists.findIndex((l) => l.some((f) => f.mot === mot));
    level = levelOf(good[0].q.f.mot);
    renderTabs();
    const rounds = body.querySelectorAll<HTMLElement>(".np-stages .np-round");
    const bar = body.querySelector<HTMLElement>(".np-gauge")!;
    const { good: total, bonus } = loadDefis();
    await playPush({
      page,
      card,
      gauge: bar,
      color: branch.color,
      before: gaugeDots(total, good.length),
      bank: bonus,
      prize: body.querySelector<HTMLElement>(".np-win .np-prize"),
      wins: good.map(({ q, i }) => ({
        round: rounds[i],
        chip: board.querySelector<HTMLElement>(`button.notion[data-mot="${CSS.escape(q.f.mot)}"]`) ?? tabs.querySelectorAll<HTMLElement>(".nb-tab")[levelOf(q.f.mot)],
        light: () => {
          unpushed.delete(q.key);
          paintChips();
        },
      })),
    });
    if (!page.isConnected) return;
    setGauge(bar, gaugeDots(total), bonus);
    finish();
  };

  /** Le pipeline est rangé : le suivant est prêt, il y a toujours de quoi rejouer (#684). */
  const finish = () => {
    won = run!.token;
    last = run!.items.map((q) => q.key);
    run = null;
    unpushed.clear();
    sound.mood("page", 2.2);
    renderPanel();
    renderBoard();
    renderBranches();
    live.textContent = body.querySelector("h2")?.textContent ?? "";
    focusMain();
  };

  // ───────── La page

  // #562 Touches 1 à 4 : les réponses (l'écouteur part avec la page)
  const onKey = (e: KeyboardEvent) => {
    if (!page.isConnected) return window.removeEventListener("keydown", onKey);
    if (run?.phase !== "quiz" || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !/^[1-4]$/.test(e.key)) return;
    if ((e.target as HTMLElement).tagName === "INPUT" || document.querySelector(".fiche-overlay, [aria-modal='true']")) return;
    const mot = run.items[run.at].choices[Number(e.key) - 1];
    if (mot) reply(mot);
  };
  window.addEventListener("keydown", onKey);
  // Une fiche refermée a pu être lue (elle n'est plus « nouvelle ») : on repeint sans reconstruire les puces (le focus y revient)
  const onFicheClosed = () => {
    if (!page.isConnected) return window.removeEventListener("merge-conflict:fiche-closed", onFicheClosed);
    if (sound.log.music.mood === "read") sound.mood(beforeRead, 1);
    paintChips();
    if (!run) renderPanel();
  };
  window.addEventListener("merge-conflict:fiche-closed", onFicheClosed);
  const onWidth = () => {
    if (!page.isConnected) return wide.removeEventListener("change", onWidth);
    if (!busy()) renderBoard();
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
