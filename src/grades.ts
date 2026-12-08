// #170 Grades de carrière : débloquer des notions fait monter de Stagiaire à Architecte, quelle que soit la branche.
import { LEVELS, THEMES } from "./config";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { fichesOf } from "./fiche";
import { reducedMotion } from "./fx";
import { isNotionUnlocked } from "./notions";
import { sound } from "./audio";
import { promoBubble, refreshAvatars } from "./appbar";

export interface Grade {
  name: string;
  tag: string;
  color: string;
  /** Condition, telle qu'affichée (« un niveau 1 complet »). */
  cond: string;
}

export const GRADES: Grade[] = [
  { name: "Stagiaire", tag: "v0.1", color: "#8b949e", cond: "5 notions débloquées" },
  { name: "Junior", tag: "v0.2", color: "#3fb950", cond: "10 notions débloquées" },
  { name: "Développeur·se", tag: "v1.0", color: "#58a6ff", cond: "toutes les notions d'un niveau 1" },
  { name: "Confirmé·e", tag: "v2.0", color: "#a371f7", cond: "toutes les notions d'un niveau 2" },
  { name: "Senior", tag: "v3.0", color: "#f0883e", cond: "toutes les notions d'un niveau 3" },
  { name: "Lead tech", tag: "v4.0", color: "#f778ba", cond: "toutes les notions d'une branche" },
  { name: "Architecte", tag: "v5.0", color: "#f0b429", cond: "toutes les notions" },
];

/** Où en est le joueur vers un grade : la meilleure branche ou le meilleur niveau. */
export interface Progress {
  done: number;
  total: number;
  /** « poo · niveau 1 : 6/11 », « poo : 7/34 », « 10/202 notions ». */
  where: string;
}

export interface GradeState {
  /** Indice du grade atteint, -1 sous 5 notions. */
  index: number;
  unlocked: number;
  total: number;
  /** Progression vers chaque grade (même ceux déjà atteints). */
  progress: Progress[];
}

const SEEN_KEY = IS_DEVELOP ? "merge-conflict:develop:grade-seen:v1" : "merge-conflict:grade-seen:v1";

/** Calcul du grade à partir des notions débloquées sur l'appareil. */
export function gradeState(): GradeState {
  const branches = THEMES.filter((t) => t.available && fichesOf(t.id).length).map((t) => {
    const all = fichesOf(t.id);
    const got = (list: typeof all) => list.filter((f) => isNotionUnlocked(t.id, f.mot)).length;
    return {
      id: t.id,
      done: got(all),
      total: all.length,
      levels: LEVELS.map((l) => {
        const list = all.filter((f) => f.niveau === l.level);
        return { level: l.level, done: got(list), total: list.length };
      }).filter((l) => l.total > 0),
    };
  });
  const unlocked = branches.reduce((n, b) => n + b.done, 0);
  const total = branches.reduce((n, b) => n + b.total, 0);
  const ratio = (p: { done: number; total: number }) => (p.total ? p.done / p.total : 0);

  const bestLevel = (level: number): Progress => {
    const cands = branches.flatMap((b) => b.levels.filter((l) => l.level === level).map((l) => ({ ...l, id: b.id })));
    const best = cands.sort((a, b) => ratio(b) - ratio(a) || b.done - a.done)[0];
    return best ? { done: best.done, total: best.total, where: `${best.id} · niveau ${level} : ${best.done}/${best.total}` } : { done: 0, total: 1, where: "" };
  };
  const bestBranch = (): Progress => {
    const best = [...branches].sort((a, b) => ratio(b) - ratio(a) || b.done - a.done)[0];
    return best ? { done: best.done, total: best.total, where: `${best.id} : ${best.done}/${best.total}` } : { done: 0, total: 1, where: "" };
  };
  const count = (n: number): Progress => ({ done: Math.min(unlocked, n), total: n, where: `${unlocked}/${n} notions` });

  const progress = [count(5), count(10), bestLevel(1), bestLevel(2), bestLevel(3), bestBranch(), { done: unlocked, total, where: `${unlocked}/${total} notions` }];
  let index = -1;
  progress.forEach((p, i) => {
    if (p.total > 0 && p.done >= p.total) index = i;
  });
  // #189 Un grade obtenu reste acquis : quand une grille gagne des notions (densification), le joueur ne redescend pas.
  // Seul git reset --hard (resetGrade) le remet à zéro.
  index = Math.max(index, seen() ?? -1);
  return { index, unlocked, total, progress };
}

/** Raison d'une promotion, pour la carte (« Toutes les notions de poo · niveau 1 débloquées »). */
function reasonFor(i: number, s: GradeState) {
  if (i <= 1) return `${s.unlocked} notions débloquées`;
  if (i <= 4) return `Toutes les notions de ${s.progress[i].where.split(" :")[0]} débloquées`;
  if (i === 5) return `Toute la branche ${s.progress[5].where.split(" :")[0]} débloquée`;
  return `Les ${s.total} notions débloquées`;
}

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
  if (seen() === null) setSeen(gradeState().index);
}

/**
 * Après un déblocage de notion : si le grade monte, la carte « Promotion » s'affiche (une seule fois par grade).
 * Renvoie le nouveau grade, ou null.
 */
export function checkPromotion(opts: PromoOpts = {}): Grade | null {
  const s = gradeState();
  const before = seen() ?? s.index;
  if (s.index <= before) return null;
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
  const title = opts.modal ? `Promu ${to.name} · ${to.tag}` : to.name;
  const go = opts.modal ? h("button", { class: "btn primary promo-go", type: "button" }, "Continuer") : null;
  const card = h(
    "div",
    opts.modal
      ? { class: "promo modal", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "promo-t", "aria-describedby": "promo-why", style: `--nc: ${to.color}` }
      : { class: "promo", role: "status", "aria-live": "polite", style: `--nc: ${to.color}` },
    ...sparks,
    h("div", { class: "promo-lab" }, "PROMOTION"),
    h("div", { class: "promo-troph", html: TROPHY }),
    h(
      "div",
      { class: "promo-swap" },
      from ? h("span", { class: "promo-old" }, from.name) : null,
      from ? h("span", { class: "muted", "aria-hidden": "true" }, "→") : null,
      h("span", { class: "promo-new", id: "promo-t" }, title),
    ),
    h("p", { class: "promo-why", id: "promo-why" }, why),
    go,
  );
  sound.sfx("promo");
  // #239 En partie : l'anneau de l'avatar brille et une bulle s'affiche 4 s, la grille reste visible
  if (!opts.modal && promoBubble(to.name, to.tag, to.color)) return;
  if (opts.modal && go) {
    // #213 Rien ne se ferme tout seul : « Continuer » (ou Échap), puis la pastille du grade pulse une fois
    const scrim = h("div", { class: "promo-scrim", "aria-hidden": "true" });
    const opener = document.activeElement as HTMLElement | null;
    const close = () => {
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
    go.addEventListener("click", close);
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

/** Profil : « Carrière », chaque grade est un tag sur la branche du joueur (git log --tags). */
export function careerCard(): HTMLElement {
  const s = gradeState();
  return h(
    "section",
    { class: "pf-card pf-career", "aria-labelledby": "pf-career" },
    h("h2", { id: "pf-career", class: "pf-sec" }, "git log --tags"),
    h(
      "ol",
      { class: "career", "aria-label": "Grades de carrière" },
      ...GRADES.map((g, i) => {
        const done = i <= s.index, next = i === s.index + 1;
        const p = s.progress[i];
        return h(
          "li",
          { class: `career-step${done ? " done" : next ? " next" : ""}`, style: `--c: ${g.color}; --p: ${Math.round((p.done / p.total) * 100)}%`, "aria-label": `${g.name} : ${done ? "obtenu" : g.cond}` },
          h("span", { class: "career-node", "aria-hidden": "true" }, h("b", {}, done ? "✓" : String(i + 1))),
          h(
            "span",
            { class: "career-txt" },
            h("span", { class: "career-name" }, g.name, h("span", { class: "career-tag" }, g.tag)),
            h("span", { class: "career-cond" }, g.cond),
            next ? h("span", { class: "career-prog" }, p.where) : null,
          ),
        );
      }),
    ),
    h("p", { class: "muted small" }, "Chaque notion débloquée, sur n'importe quelle branche, rapproche du grade suivant."),
  );
}

const BAR_KEY = IS_DEVELOP ? "merge-conflict:develop:grade-bar:v1" : "merge-conflict:grade-bar:v1";

/**
 * #213 Accueil : le chemin vers le grade suivant, tant qu'on est sous Junior.
 * Sans grade : « Premier grade Stagiaire · x/5 notions ». Stagiaire : « Prochain grade Junior · x/10 notions »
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
      h("b", { style: `color: ${s.index < 0 ? "var(--text)" : next.color}` }, `${next.name} · ${next.tag}`),
      h("span", { class: "muted ng-count" }, `${Math.min(p.done, p.total)}/${p.total} notions`),
    ),
    h(
      "div",
      { class: "ng-bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(p.total), "aria-valuenow": String(Math.min(p.done, p.total)), "aria-label": `${Math.min(p.done, p.total)} notions sur ${p.total} vers ${next.name}` },
      fill,
    ),
    s.index === 0 ? h("p", { class: "ng-teaser" }, "Au grade Junior, la prod commence à tomber…") : null,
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
