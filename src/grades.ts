// #170 Grades de carrière : débloquer des notions fait monter de Stagiaire à Core maintainer (13 grades, #272), quelle que soit la branche.
import { testGrade, setTestGrade } from "./testmode";
import { EXAMS, gradeHeld, openExamFor, pruneRefusals } from "./examcore";
import { currentRefusals, examSaveId, examsKnown, clearGridSave, saveRefusals } from "./storage";
import { cmdButton } from "./cmdbutton";
import { eventButton, examWait, waitBar } from "./examcard";
import { octicon, type Octicon } from "./octicons";
import { OPEN_THEMES } from "./config";
import { FIRST_MASTERED_GRADE, GRADE_DEFS, LAST, countFor, gradeIndex, isMastered, legacyGrade, thresholds, version, versionText } from "./careercore";
import { loadWordHistory } from "./wordhistory";
import { wordKey } from "./wordhistorycore";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { notionIds } from "./fiches";
import { reducedMotion } from "./fx";
import { allUnlockedNotions } from "./notions";
import { sound } from "./audio";
import { HOTFIX_GRADE } from "./hotfixcore";
import { markMet } from "./onboarding";
import { promoBubble, refreshAvatars } from "./appbar";

export interface Grade {
  name: string;
  color: string;
  /** Condition, telle qu'affichée (« 60 notions découvertes »). */
  cond: string;
  /** Seuil de notions uniques. */
  at: number;
}

/** #272 13 grades ; le dernier (« toutes les notions ») prend le seuil du catalogue dans `gradeState`. */
export const GRADES: Grade[] = GRADE_DEFS.map((g, i) => ({
  name: g.name,
  color: g.color,
  at: g.at,
  cond: i === LAST ? "toutes les notions" : `${g.at} notions ${i < FIRST_MASTERED_GRADE ? "découvertes" : "maîtrisées"}`,
}));

/** Où en est le joueur vers un grade. */
export interface Progress {
  done: number;
  total: number;
  /** « 12/25 notions ». */
  where: string;
}

export interface GradeState {
  /** Indice du grade atteint, -1 sous 5 notions. */
  index: number;
  /** Notions découvertes et maîtrisées (uniques), et total du catalogue. */
  unlocked: number;
  mastered: number;
  total: number;
  /** #550 Grade dont l'examen est ouvert (seuil de notions atteint), 0 sinon. */
  exam: number;
  /** Version vX.Y.Z du joueur. */
  version: string;
  /** Les notions qui comptent pour le grade actuel : « découvertes » jusqu'à Junior, « maîtrisées » ensuite. */
  unit: "découvertes" | "maîtrisées";
  /** Progression vers chaque grade (même ceux déjà atteints). */
  progress: Progress[];
}

const SEEN_KEY = IS_DEVELOP ? "merge-conflict:develop:grade-seen:v2" : "merge-conflict:grade-seen:v2";
/** Ancienne échelle à 7 grades : sert une seule fois à ne rétrograder personne. */
const LEGACY_KEY = IS_DEVELOP ? "merge-conflict:develop:grade-seen:v1" : "merge-conflict:grade-seen:v1";

/** Calcul du grade à partir des notions débloquées sur l'appareil. */
export function gradeState(): GradeState {
  const hist = loadWordHistory();
  const unlocked = allUnlockedNotions();
  let found = 0, mastered = 0, total = 0;
  for (const theme of OPEN_THEMES) {
    const mine = new Set(unlocked[theme] ?? []);
    // #526 Toutes langues réunies : une notion vue en deux langues compte une fois
    for (const id of notionIds(theme)) {
      total++;
      if (!mine.has(id)) continue;
      found++;
      if (isMastered(hist[wordKey(theme, id)]?.how)) mastered++;
    }
  }
  const counts = { found, mastered, total };
  const th = thresholds(total);
  const progress = th.map((at, i) => {
    const n = countFor(i, counts);
    return { done: Math.min(n, at), total: at, where: `${Math.min(n, at)}/${at} notions` };
  });
  // #189 Un grade obtenu reste acquis : quand une grille gagne des notions (densification) ou que l'échelle change,
  // le joueur ne redescend pas. Seul git reset --hard (resetGrade) le remet à zéro.
  // #550 Les notions ouvrent l'examen, seul l'examen donne le grade. Un joueur d'avant les examens garde le grade de ses notions.
  const earned = gradeIndex(counts);
  const test = testGrade();
  const index = test ?? (examsKnown() ? gradeHeld(seen() ?? -1, earned) : Math.max(earned, seen() ?? -1));
  const exam = test === null ? openExamFor(index, earned) : openExamFor(test, LAST);
  return { index, exam, unlocked: found, mastered, total, version: versionText(version(index, counts)), unit: index < FIRST_MASTERED_GRADE ? "découvertes" : "maîtrisées", progress };
}

/** Raison d'une promotion, pour la carte (« Toutes les notions de poo · niveau 1 débloquées »). */
function reasonFor(i: number, s: GradeState) {
  if (i === LAST) return `Les ${s.total} notions maîtrisées`;
  return `${GRADES[i].at} notions ${i < FIRST_MASTERED_GRADE ? "découvertes" : "maîtrisées"}`;
}

/** #272 Version au début d'une grille, pour la ligne « release vA → vB » de l'écran de fin. */
let gridStartVersion: string | null = null;
export const markGridStart = () => {
  gridStartVersion = gradeState().version;
};
/** La version a bougé depuis le début de la grille : { from, to }, sinon null. À appeler une fois, à la fin. */
export function takeVersionBump(): { from: string; to: string } | null {
  const to = gradeState().version;
  const from = gridStartVersion;
  gridStartVersion = null;
  return from && from !== to ? { from, to } : null;
}

/** Version d'arrivée à un grade : vN.0.0. */
const gradeTag = (g: Grade) => `v${GRADES.indexOf(g) + 1}.0.0`;

function seen(): number | null {
  try {
    const v = localStorage.getItem(SEEN_KEY);
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}

function setSeen(i: number) {
  try {
    localStorage.setItem(SEEN_KEY, String(i));
  } catch {
    /* navigation privée */
  }
}

/** git reset --hard : le grade repart de zéro avec la progression. */
export function resetGrade() {
  setSeen(-1);
  resetGradeBar();
}

/** Première visite avec cette fonction : le grade déjà atteint compte comme vu (pas de promotion rejouée). */
export function ensureGradeSeen() {
  if (testGrade() !== null) return;
  announced = gradeState().exam;
  if (seen() !== null) {
    // #550 Première visite avec les examens : le grade des notions déjà réunies reste acquis
    if (!examsKnown()) {
      setSeen(gradeState().index);
      saveRefusals({});
      announced = 0;
    }
    return;
  }
  // #272 Échelle à 13 grades : un joueur qui avait un ancien grade garde au moins le grade de même nom
  let legacy = -1;
  try {
    const v = localStorage.getItem(LEGACY_KEY);
    if (v !== null) legacy = legacyGrade(Number(v));
  } catch {
    /* navigation privée */
  }
  setSeen(Math.max(gradeState().index, legacy));
  if (!examsKnown()) saveRefusals({});
}

/** #550 Examen déjà annoncé en partie (ou déjà ouvert à l'arrivée) : la bulle ne revient pas à chaque mot. */
let announced = 0;

/** #550 Examen réussi : le grade est acquis tout de suite. En mode test, seul le grade imposé avance. */
export function passExam(i: number) {
  clearGridSave(examSaveId(i));
  if (testGrade() !== null) return setTestGrade(i);
  setSeen(Math.max(i, seen() ?? -1));
  saveRefusals(pruneRefusals(currentRefusals(), i));
  if (i === HOTFIX_GRADE) markMet("hotfix-unlock"); // #459 la bulle attend l'accueil
  announced = gradeState().exam;
}

/**
 * Après un déblocage de notion : si le grade monte, la carte « Promotion » s'affiche (une seule fois par grade).
 * Renvoie le nouveau grade, ou null.
 */
export function checkPromotion(opts: PromoOpts = {}): Grade | null {
  if (testGrade() !== null) return null; // #544 un grade imposé n'est jamais enregistré
  const s = gradeState();
  const before = seen() ?? s.index;
  if (s.index <= before) {
    refreshAvatars(false); // #272 la version de la puce avance à chaque notion
    if (s.exam && s.exam !== announced) {
      announced = s.exam;
      sound.sfx("promo");
      promoBubble(`Examen ${GRADES[s.exam].name}`, "prêt", GRADES[s.exam].color, "");
    }
    return null;
  }
  setSeen(s.index);
  showPromotion(before >= 0 ? GRADES[before] : null, GRADES[s.index], opts.why?.(s) ?? reasonFor(s.index, s), opts);
  return GRADES[s.index];
}

/**
 * `modal` : #213 la carte attend « Continuer » (alertdialog, pas de fermeture automatique), puis la pastille pulse.
 * `why` : la raison affichée, si elle diffère de la règle générale (git init).
 */
export interface PromoOpts {
  modal?: boolean;
  why?: (s: GradeState) => string | undefined;
  onClose?: () => void;
}

const TROPHY = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.217 6.962A3.75 3.75 0 0 1 0 3.25v-.5C0 1.784.784 1 1.75 1h1.356c.228-.585.796-1 1.462-1h6.864c.647 0 1.227.397 1.462 1h1.356c.966 0 1.75.784 1.75 1.75v.5a3.75 3.75 0 0 1-3.217 3.712 5.014 5.014 0 0 1-2.771 3.117l.144 1.446c.005.05.03.12.114.204.086.087.217.17.373.227.283.103.618.274.89.568.285.31.467.723.467 1.226v.75h1.25a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1 0-1.5H4v-.75c0-.503.182-.916.468-1.226.27-.294.606-.465.889-.568.139-.048.266-.126.373-.227.084-.085.109-.153.114-.204l.144-1.446a5.015 5.015 0 0 1-2.77-3.117ZM4.5 1.568V5.5a3.5 3.5 0 1 0 7 0V1.568a.068.068 0 0 0-.068-.068H4.568a.068.068 0 0 0-.068.068Zm2.957 8.902-.12 1.204c-.093.925-.858 1.47-1.467 1.691a.766.766 0 0 0-.3.176c-.037.04-.07.093-.07.21v.75h5v-.75c0-.117-.033-.17-.07-.21a.766.766 0 0 0-.3-.176c-.609-.221-1.374-.766-1.466-1.69l-.12-1.204a5.064 5.064 0 0 1-1.087 0ZM13 2.5v2.872a2.25 2.25 0 0 0 1.5-2.122v-.5a.25.25 0 0 0-.25-.25H13Zm-10 0H1.75a.25.25 0 0 0-.25.25v.5c0 .98.626 1.813 1.5 2.122Z"/></svg>`;

/** Carte « Promotion » : trophée, ancien grade barré → nouveau grade, la raison, quelques étincelles et un son. */
export function showPromotion(from: Grade | null, to: Grade, why: string, opts: PromoOpts = {}) {
  document.querySelector(".promo")?.remove();
  document.querySelector(".promo-scrim")?.remove();
  const sparks = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return h("span", { class: "promo-spark", style: `--x: ${Math.round(Math.cos(a) * 120)}px; --y: ${Math.round(Math.sin(a) * 70)}px`, "aria-hidden": "true" });
  });
  const repaintPills = () => {
    document.querySelectorAll(".rank-slot").forEach((slot) => slot.replaceWith(rankPill(true)));
    refreshAvatars(true); // #239 l'anneau et le badge de l'avatar prennent le nouveau grade
  };
  // #272 Notes de release majeure : BREAKING (tu passes <grade>), feat (ce qui s'ouvre), next (le prochain objectif)
  const idx = GRADES.indexOf(to);
  const tag = gradeTag(to);
  const nx = GRADES[idx + 1];
  const feat = idx === HOTFIX_GRADE ? "mode Hotfix débloqué" : "nouveau titre sur ton profil";
  const goal = nx ? `Prochain : ${nx.name} à ${nx.cond}` : "Tu as tout débloqué. Chaque nouvelle branche rouvre Core maintainer.";
  let close = () => {};
  const go = opts.modal ? cmdButton({ cmd: "continuer", label: "Continuer", run: () => close() }) : null;
  const card = h(
    "div",
    opts.modal
      ? { class: "promo modal", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "promo-t", "aria-describedby": "promo-why", style: `--nc: ${to.color}` }
      : { class: "promo", role: "status", "aria-live": "polite", style: `--nc: ${to.color}` },
    ...sparks,
    h("div", { class: "promo-lab", id: "promo-t" }, `RELEASE MAJEURE ${tag}`),
    h("div", { class: "promo-troph", html: TROPHY }),
    h(
      "div",
      { class: "promo-swap" },
      from ? h("span", { class: "promo-old" }, from.name) : null,
      from ? h("span", { class: "muted", "aria-hidden": "true" }, "→") : null,
      h("span", { class: "promo-new" }, to.name),
    ),
    h(
      "ul",
      { class: "promo-notes", id: "promo-why" },
      h("li", {}, h("b", {}, "BREAKING"), ` tu passes ${to.name}`),
      h("li", {}, h("b", {}, "feat"), ` ${feat}`),
      h("li", {}, h("b", {}, "next"), ` ${goal}`),
    ),
    why ? h("p", { class: "promo-why" }, why) : null,
    h("div", { class: "promo-tagl", "aria-hidden": "true" }, h("span", { class: "promo-typ" }, `$ git tag carriere/${tag}`)),
    go,
  );
  sound.sfx("promo");
  // #239 En partie : l'anneau de l'avatar brille et une bulle s'affiche 4 s, la grille reste visible
  if (!opts.modal && promoBubble(to.name, gradeTag(to), to.color)) return;
  if (opts.modal && go) {
    // #213 Rien ne se ferme tout seul : « Continuer » (ou Échap), puis la pastille du grade pulse une fois
    const scrim = h("div", { class: "promo-scrim", "aria-hidden": "true" });
    const opener = document.activeElement as HTMLElement | null;
    close = () => {
      document.removeEventListener("keydown", onKey, true);
      card.remove();
      scrim.remove();
      repaintPills();
      opener?.focus?.({ preventScroll: true });
      opts.onClose?.();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); }
      if (e.key === "Tab") { e.preventDefault(); go.focus(); } // un seul bouton : le focus y reste
    };
    document.addEventListener("keydown", onKey, true);
    document.body.append(scrim, card);
    go.focus({ preventScroll: true });
    return;
  }
  document.body.append(card);
  const stay = reducedMotion() ? 3500 : 3200;
  window.setTimeout(() => card.classList.add("out"), stay);
  window.setTimeout(() => {
    card.remove();
    // la pastille du pseudo prend le nouveau grade
    repaintPills();
  }, stay + 350);
}

/** Pastille du grade à côté du pseudo, avec son info-bulle (prochain grade, ce qui manque). */
export function rankPill(pulse = false): HTMLElement {
  const s = gradeState();
  const slot = h("span", { class: "rank-slot" });
  const g = s.index >= 0 ? GRADES[s.index] : null;
  const next = GRADES[s.index + 1];
  const label = g ? g.name : "Sans grade";
  const btn = h(
    "button",
    { class: `rank${pulse ? " pulse" : ""}${g ? "" : " none"}`, type: "button", style: `--rc: ${g?.color ?? "#6e7681"}`, "aria-expanded": "false", "aria-label": `Grade : ${label}${next ? `. Prochain : ${next.name}` : ""}` },
    label,
  );
  let pop: HTMLElement | null = null;
  const close = () => {
    pop?.remove();
    pop = null;
    btn.setAttribute("aria-expanded", "false");
  };
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (pop) return close();
    const p = next ? s.progress[s.index + 1] : null;
    pop = h(
      "div",
      { class: "rank-pop", role: "dialog", "aria-label": "Grade" },
      h("div", {}, "Grade actuel : ", h("b", { style: `color: ${g?.color ?? "#8b949e"}` }, label)),
      next && p
        ? h(
            "div",
            {},
            "Prochain : ",
            h("b", { style: `color: ${next.color}` }, next.name),
            `, ${next.cond}.`,
            h("div", { class: "rank-gauge", "aria-hidden": "true" }, h("span", { style: `width: ${Math.round((p.done / p.total) * 100)}%; background: ${next.color}` })),
            h("div", { class: "muted small" }, p.where),
          )
        : h("div", { class: "muted small" }, "Tu as atteint le plus haut grade."),
    );
    slot.append(pop);
    btn.setAttribute("aria-expanded", "true");
    const away = (ev: Event) => {
      if (!slot.contains(ev.target as Node)) {
        close();
        document.removeEventListener("click", away);
      }
    };
    document.addEventListener("click", away);
  });
  btn.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
  slot.append(btn);
  return slot;
}

/** « encore 27 notions maîtrisées » */
const left = (k: number, i: number) => `encore ${k} notion${k > 1 ? "s" : ""}${i >= FIRST_MASTERED_GRADE ? " maîtrisées" : ""}`;

/**
 * Profil : « Carrière » lue comme `git tag --list` (#272). Par défaut trois lignes : le tag en cours (version, grade,
 * jauge, prochain tag) et le prochain tag en pointillé ; les grades passés et à venir sont repliés (« tout voir »).
 */
export function careerCard(fillFrom?: (pct: number) => number): HTMLElement {
  const s = gradeState();
  const cur = s.index >= 0 ? GRADES[s.index] : null;
  const nextI = s.index + 1;
  const next = GRADES[nextI];
  const count = s.index < FIRST_MASTERED_GRADE ? s.unlocked : s.mastered;
  const row = (i: number, kind: "past" | "next" | "fut") => {
    const g = GRADES[i];
    const at = s.progress[i].total;
    return h(
      "li",
      { class: `career-step ${kind === "past" ? "done" : kind}`, style: `--c: ${g.color}`, "aria-label": `${g.name} : ${kind === "past" ? "obtenu" : g.cond}`, hidden: kind !== "next" },
      h("span", { class: "career-ic", "aria-hidden": "true" }),
      h("span", { class: "career-name" }, g.name),
      h("span", { class: "career-tag" }, gradeTag(g)),
      h("span", { class: "career-at" }, kind === "past" ? (EXAMS[i]?.name ?? "git init") : i === LAST ? "toutes" : `${at} notions`),
    );
  };
  const past = GRADES.slice(0, Math.max(0, s.index)).map((_, i) => row(i, "past"));
  const fut = GRADES.slice(nextI + 1).map((_, k) => row(nextI + 1 + k, "fut"));
  // le tag en cours : version, grade, compteur, jauge et ce qui manque pour le prochain
  const pct = next ? Math.max(0, Math.min(100, Math.round(((count - (cur?.at ?? 0)) / (s.progress[nextI].total - (cur?.at ?? 0))) * 100))) : 100;
  // #300 La jauge se remplit depuis la valeur vue à la dernière visite (mouvement réduit : valeur finale)
  const from = fillFrom ? fillFrom(pct) : pct;
  const bar = h("i", { style: `width: ${from}%` });
  const gauge = h("div", { class: "career-gauge", "aria-hidden": "true" }, bar);
  if (from !== pct) {
    if (reducedMotion()) bar.style.width = `${pct}%`;
    else requestAnimationFrame(() => requestAnimationFrame(() => (bar.style.width = `${pct}%`)));
  }
  const curRow = h(
    "li",
    { class: "career-step cur", style: `--c: ${cur?.color ?? "#6e7681"}; --nc: ${next?.color ?? cur?.color ?? "#6e7681"}`, "aria-current": "true", "aria-label": `Tag en cours : ${cur?.name ?? "sans grade"}, version ${s.version}` },
    h("span", { class: "career-ic", "aria-hidden": "true" }),
    h("span", { class: "career-ver" }, s.version),
    h("span", { class: "career-name" }, cur?.name ?? "Sans grade"),
    h("span", { class: "career-at" }, `${count} notion${count > 1 ? "s" : ""} ${s.unit}`),
    gauge,
    h("span", { class: "career-nxt" }, ...(s.exam ? [examWait(s.exam) ? `Examen dans ${examWait(s.exam)} grille${examWait(s.exam) > 1 ? "s" : ""}.` : "Seuil atteint : ton examen est prêt."] : next ? ["Prochain tag : ", h("b", { style: `color: ${next.color}` }, next.name), ` à ${s.progress[nextI].total} · ${left(s.progress[nextI].total - count, nextI)}`] : ["Tu as atteint le plus haut grade."])),
  );
  const nextRow = next ? row(nextI, "next") : null;
  if (nextRow && s.exam) {
    nextRow.classList.add("ready");
    nextRow.append(examWait(s.exam) ? waitBar(s.exam) : eventButton(s.exam));
  }
  // #437 Les replis ont l'air de boutons : libellé et chevron ▸ des patch notes, qui pivote à l'ouverture
  const fold = () => h("button", { class: "career-fold", type: "button", "aria-expanded": "false" });
  const label = (b: HTMLElement, icon: Octicon, text: string) => b.replaceChildren(h("span", { class: "career-fic", "aria-hidden": "true", html: octicon(icon) }), h("span", { class: "career-ftx" }, text), h("span", { class: "career-chev", "aria-hidden": "true" }, "▸"));
  const plural = (k: number) => (k > 1 ? "s" : "");
  const pastText = `${past.length} grade${plural(past.length)} passé${plural(past.length)}`;
  const pastFold = fold();
  const futFold = fold();
  label(pastFold, "check", pastText);
  label(futFold, "lock", `${fut.length} grade${plural(fut.length)} à débloquer`);
  const list = h("ol", { class: "career", "aria-label": "Grades de carrière" }, ...past, curRow, nextRow, ...fut);
  const pastLis = [...list.querySelectorAll<HTMLElement>(".career-step.done")];
  const futLis = [...list.querySelectorAll<HTMLElement>(".career-step.fut")];
  let open = false;
  const toggle = () => {
    open = !open;
    for (const li of [...pastLis, ...futLis]) li.hidden = !open;
    for (const b of [pastFold, futFold]) b.setAttribute("aria-expanded", String(open));
    label(pastFold, "check", open ? "Replier les grades" : pastText);
    futFold.hidden = open;
    pastFold.hidden = past.length === 0 && !open;
  };
  pastFold.addEventListener("click", toggle);
  futFold.addEventListener("click", toggle);
  pastFold.hidden = past.length === 0;
  futFold.hidden = fut.length === 0;
  return h(
    "section",
    { class: "pf-card pf-career", "aria-labelledby": "pf-career" },
    h("h2", { id: "pf-career", class: "pf-sec" }, '$ git tag --list "carriere/*"'),
    pastFold,
    list,
    futFold,
    h("p", { class: "muted small" }, s.exam || (s.index > 0 && s.index < LAST) ? "Chaque notion, sur n'importe quelle branche, te rapproche du prochain examen." : "Chaque notion, sur n'importe quelle branche, fait avancer ta version."),
  );
}

const BAR_KEY = IS_DEVELOP ? "merge-conflict:develop:grade-bar:v1" : "merge-conflict:grade-bar:v1";

/**
 * #213 Accueil : le chemin vers le grade suivant, tant qu'on est sous Junior.
 * Sans grade : « Premier grade Stagiaire · x/5 notions ». Stagiaire : « Prochain grade Alternant·e · x/25 notions »
 * et le teaser du Hotfix. La barre se remplit une fois, quand le nombre de notions a monté.
 */
export function nextGradeBlock(): HTMLElement | null {
  const s = gradeState();
  if (s.index > 0) return null;
  const next = GRADES[s.index + 1];
  const p = s.progress[s.index + 1];
  const pct = Math.round((Math.min(p.done, p.total) / p.total) * 100);
  let before = pct;
  try {
    const v = localStorage.getItem(BAR_KEY);
    before = v === null ? 0 : Math.min(pct, Number(v) || 0);
    localStorage.setItem(BAR_KEY, String(pct));
  } catch {
    /* navigation privée */
  }
  const fill = h("span", { style: `width: ${pct}%; --from: ${before}%; background: ${next.color}` });
  if (before < pct && !reducedMotion()) fill.classList.add("fill");
  return h(
    "section",
    { class: "next-grade", "aria-label": s.index < 0 ? "Premier grade" : "Prochain grade" },
    h(
      "div",
      { class: "ng-row" },
      h("span", {}, s.index < 0 ? "Premier grade" : "Prochain grade"),
      h("b", { style: `color: ${s.index < 0 ? "var(--text)" : next.color}` }, `${next.name} · ${gradeTag(next)}`),
      h("span", { class: "muted ng-count" }, `${Math.min(p.done, p.total)}/${p.total} notions`),
    ),
    h(
      "div",
      { class: "ng-bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(p.total), "aria-valuenow": String(Math.min(p.done, p.total)), "aria-label": `${Math.min(p.done, p.total)} notions sur ${p.total} vers ${next.name}` },
      fill,
    ),
    s.index === 0 ? h("p", { class: "ng-teaser" }, "Au grade Alternant·e, la prod commence à tomber…") : null,
  );
}

/** git reset --hard : la barre repartira de zéro. */
export function resetGradeBar() {
  try {
    localStorage.removeItem(BAR_KEY);
  } catch {
    /* navigation privée */
  }
}
