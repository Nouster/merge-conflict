// #145 Écran de fin façon run de CI (GitHub Actions) : les 3 checks (ex-étoiles) sont 3 jobs joués l'un après
// l'autre, puis le récapitulatif (score qui défile, record, meilleure série). Le terminal « git merge » a disparu :
// le bandeau « Deployed to production » (#142) vient juste avant.
import { COMBO_TIERS, SCORE, THEMES } from "./config";
import { h } from "./dom";
import { fmtNumber } from "./runcore";
import { reducedMotion } from "./fx";
import { octicon } from "./octicons";
import { checkIcon, checksLabel } from "./checks";
import type { Grid, Result } from "./types";

/** Rythme du run : chaque job tourne JOB_MS avant de passer (ou d'échouer), le récapitulatif suit. */
const START = 300;
const JOB_MS = 700;

interface Job {
  name: string;
  detail: string;
  ok: boolean;
}

export function ciRun(grid: Grid, r: Result, opts: { build: number; newBest: boolean; release?: { from: string; to: string } | null }) {
  const theme = THEMES.find((t) => t.id === grid.theme);
  const branch = `${theme?.branch ?? grid.theme}/niveau-${grid.level}`;
  const jobs: Job[] = [
    { name: "grille-finie", detail: "tous les mots validés", ok: true },
    { name: "max-2-erreurs", detail: `tu en as fait ${r.errors}`, ok: r.errors <= 2 },
    {
      name: "merge-anticipe",
      detail: `${grid.mystery.answer} · trouvé ${r.mysteryEarly ? "avant" : "après"} la fin de la grille`,
      ok: r.mysteryEarly,
    },
  ];
  const passed = jobs.filter((j) => j.ok).length;

  const status = h("span", { class: "ci-st running", "aria-hidden": "true" });
  const pill = h("span", { class: "ci-pill running" }, "in progress");
  const head = h(
    "div",
    { class: "ci-run" },
    status,
    h("div", { class: "ci-title" }, h("h2", {}, `Build #${opts.build} · ${grid.title}`), h("p", { class: "ci-meta" }, `${branch} → main`)),
    pill,
  );
  const bigs = jobs.map(() => checkIcon("ci-check"));
  const checks = h("div", { class: "ci-checks", role: "img", "aria-label": checksLabel(passed) }, ...bigs);
  const rows = jobs.map((j) =>
    h(
      "li",
      { class: "ci-job queued", "data-job": j.name },
      h("span", { class: "ci-ic", "aria-hidden": "true" }, h("span", { class: "ci-spin" }), h("span", { class: "ci-mark" }, "○")),
      h("div", { class: "ci-txt" }, h("span", { class: "ci-name" }, j.name), h("span", { class: "ci-det" }, j.detail)),
      checkIcon("ci-jcheck"),
    ),
  );
  const list = h("ul", { class: "ci-jobs", "aria-label": "Jobs du run" }, ...rows);

  // Récapitulatif
  const tokenPts = r.tokensLeft * SCORE.tokenLeft;
  const scoreEl = h("b", { class: "ci-score", "data-target": String(r.score) }, "0");
  const tier = COMBO_TIERS[SCORE.combo[Math.min(r.bestStreak, SCORE.combo.length - 1)]];
  // #272 « release v1.0.5 → v1.0.9 » : l'ancienne version barrée, la nouvelle en vert, 1,5 s (fixe avec le mouvement réduit)
  const release = opts.release
    ? h("p", { class: "ci-release", role: "status" }, "release ", h("s", { class: "old" }, opts.release.from), " → ", h("b", { class: "new" }, opts.release.to))
    : null;
  if (release && !reducedMotion()) window.setTimeout(() => release.classList.add("out"), 1500 + START + JOB_MS * 3 + 300);
  const summary = h(
    "div",
    { class: "ci-summary" },
    opts.newBest ? h("p", { class: "best ci-best" }, h("span", { class: "best-ic", "aria-hidden": "true", html: octicon("trophy") }), " Nouveau record sur cette grille") : null,
    release,
    h(
      "div",
      { class: "ci-sum" },
      h("div", { class: "ci-tile score" }, scoreEl, h("span", { class: "ci-l" }, tokenPts ? `points · dont +${tokenPts} de jetons gardés` : "points")),
      h(
        "div",
        { class: "ci-tile ci-streak" },
        h("b", {}, String(r.bestStreak), tier ? h("span", { class: "cg-tier" }, tier) : null),
        h("span", { class: "ci-l" }, r.bestStreak === 0 ? "meilleure série : aucun commit d'affilée" : `commit${r.bestStreak > 1 ? "s" : ""} d'affilée · meilleure série`),
      ),
    ),
  );

  const setJob = (i: number, state: "running" | "ok" | "ko") => {
    const row = rows[i];
    row.className = `ci-job ${state}`;
    row.querySelector(".ci-mark")!.textContent = state === "ok" ? "✓" : state === "ko" ? "✗" : "";
    if (state === "ok") bigs[i].classList.add("on");
    if (state === "ko") bigs[i].classList.add("ko");
  };
  const finishRun = () => {
    const ok = passed === 3;
    status.className = `ci-st ${ok ? "success" : "partial"}`;
    status.textContent = ok ? "✓" : "!";
    pill.className = `ci-pill ${ok ? "success" : "partial"}`;
    pill.textContent = `${passed}/3 checks`;
  };
  const countUp = (still: boolean) => {
    if (still || r.score <= 0) {
      scoreEl.textContent = fmtNumber(r.score);
      return;
    }
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 800);
      scoreEl.textContent = fmtNumber(r.score * (1 - (1 - k) ** 3));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  /** Joue le run, puis `onSummary` affiche le récapitulatif ; renvoie le moment (ms) où il arrive. */
  const play = (onSummary: () => void) => {
    const still = reducedMotion();
    if (still) {
      jobs.forEach((j, i) => setJob(i, j.ok ? "ok" : "ko"));
      finishRun();
      countUp(true);
      onSummary();
      return 0;
    }
    setJob(0, "running");
    jobs.forEach((j, i) =>
      window.setTimeout(() => {
        setJob(i, j.ok ? "ok" : "ko");
        if (i + 1 < jobs.length) setJob(i + 1, "running");
        else finishRun();
      }, START + (i + 1) * JOB_MS),
    );
    const at = START + jobs.length * JOB_MS + 300;
    window.setTimeout(() => {
      onSummary();
      countUp(false);
    }, at);
    return at;
  };

  return { el: h("div", { class: "ci" }, head, checks, list), summary, play, passed };
}
