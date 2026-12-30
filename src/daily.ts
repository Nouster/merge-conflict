// #748 La page Daily : le mur des semaines, le graphe du jour, les labels des technos et l'allumage de la case jouée.
import { sound } from "./audio";
import { addDays, catchUpText, commitsOf, greenOf, labelStats, monday, nextGrid, nextPlayDay, playedTechnos, startedWords, target, TECHNOS, weekday, weekNumber, weekOf, type DailyDays } from "./dailycore";
import { logo } from "./dailylogos";
import { choices, loadDays, previewTrio, saveChoices, today, COUNTS, dailyGrid, type Today } from "./dailystore";
import { h } from "./dom";
import { squares } from "./tabbar";
import { dailyDone } from "./dailystore";
import { reducedMotion, vibrate } from "./fx";
import { fmt } from "./setupkit";
import { loadGridSave } from "./storage";
import "./daily.css";

const DAYS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi"];
const WEEKS = 8;
const styleOf = (t: string) => `--t: ${TECHNOS[t].color}`;

/** Le jour qui vient d'être gagné : sa case s'allume à l'arrivée sur la page, une seule fois. */
let fresh: string | null = null;
export const celebrate = (key: string) => void (fresh = key);

/** La grille d'une techno : la prochaine non jouée. */
export const gridFor = (days: DailyDays, t: string) => dailyGrid(t, nextGrid(days, t, COUNTS[t]), TECHNOS[t].name);
/** Commits déjà montrés : au retour d'une grille, seuls les nouveaux sautent. */
const shown: Record<string, number> = {};

interface View {
  days: DailyDays;
  today: string;
  /** Jour que la grille d'aujourd'hui fait compter ; null : c'est fait. */
  target: string | null;
}

type Rows = [Node | string, Node | string][];
const bold = (t: string) => h("b", { style: `color: ${TECHNOS[t].color}` }, TECHNOS[t].name);
const errorsText = (n: number) => `${n} erreur${n > 1 ? "s" : ""}`;
const dateText = (key: string) => new Date(`${key}T12:00:00Z`).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

/** Ce que dit la bulle d'un jour, sur le mur comme sur le graphe. */
function dayRows(v: View, key: string): Rows {
  const p = v.days[key], date = h("small", {}, dateText(key)), thisWeek = monday(key) === monday(v.today);
  if (p && TECHNOS[p.t]) return [[bold(p.t), date], [`${fmt(p.pts)} pts`, errorsText(p.errors)]];
  if (key === v.today && key === v.target) return [["Grille du jour, à jouer", date]];
  if (key > v.today) return [["À venir", date]];
  const again = thisWeek ? catchUpText(v.days, v.today, key) : "";
  return [["Pas de grille jouée", date], ...(again ? [[h("em", {}, again), ""] as [Node, string]] : [])];
}
const spoken = (v: View, key: string) =>
  `${DAYS[weekday(key)]}, semaine ${weekNumber(key)} : ${dayRows(v, key).flat().map((x) => (typeof x === "string" ? x : x.textContent)).filter(Boolean).join(", ")}`;

// ───────────────────────────── les bulles

let tip: { el: HTMLElement; at: HTMLElement } | null = null, hovered = false, listening = false;
export function closeTip() {
  tip?.at.classList.remove("sel");
  tip?.el.remove();
  tip = null;
}
/** Un appui ailleurs ou Échap ferme la bulle. */
function listen() {
  if (listening) return;
  listening = true;
  document.addEventListener("pointerdown", (e) => tip && !tip.at.contains(e.target as Node) && closeTip(), true);
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeTip());
  window.addEventListener("hashchange", closeTip);
}
function tipped(at: HTMLElement, rows: () => Rows) {
  at.addEventListener("click", () => (tip?.at === at && !hovered ? closeTip() : openTip(at, rows())));
  at.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && ((hovered = true), openTip(at, rows())));
  at.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && ((hovered = false), closeTip()));
  return at;
}
function openTip(at: HTMLElement, rows: Rows) {
  if (tip?.at === at) return;
  closeTip();
  const el = h("div", { class: "dl-tip", role: "status" }, ...rows.map(([a, b]) => h("div", {}, h("span", {}, a), h("span", {}, b))));
  document.body.append(el);
  const c = at.getBoundingClientRect(), W = el.offsetWidth, H = el.offsetHeight;
  const x = Math.max(8, Math.min(document.documentElement.clientWidth - W - 8, c.left + c.width / 2 - W / 2));
  const bar = document.querySelector(".appnav")?.getBoundingClientRect().bottom ?? 0;
  const below = c.top - H - 10 < bar;
  el.classList.toggle("below", below);
  el.style.cssText = `left: ${x + scrollX}px; top: ${(below ? c.bottom + 10 : c.top - H - 10) + scrollY}px; --x: ${c.left + c.width / 2 - x}px`;
  at.classList.add("sel");
  tip = { el, at };
}

// ───────────────────────────── le mur

function cell(v: View, key: string) {
  const p = v.days[key];
  const kind = p ? `on g${greenOf(p.errors)}` : key === v.target ? "now" : key > v.today ? "next" : "";
  // hors-modele: case du mur, touchable
  return tipped(h("button", { type: "button", class: `dl-c ${kind}`, "data-day": key, "aria-label": spoken(v, key) }), () => dayRows(v, key));
}

function wall(v: View) {
  const now = monday(v.today);
  const first = Object.keys(v.days).sort()[0];
  const oldest = addDays(now, -7 * (WEEKS - 1));
  let from = !first || monday(first) > now ? now : monday(first);
  if (from < oldest) from = oldest;
  const weeks: string[] = [];
  for (let w = from; w <= now; w = addDays(w, 7)) weeks.push(w);
  const column = (w: string) =>
    h("div", { class: `dl-w${w === now ? " cur" : ""}` }, ...weekOf(w).map((k) => cell(v, k)), h("small", {}, String(weekNumber(w))));
  /** Les semaines à venir d'un nouveau joueur : des cases à peine visibles, pour que le mur ait déjà sa taille. */
  const ghost = () => h("div", { class: "dl-w ghost", "aria-hidden": "true" }, ...DAYS.map(() => h("span", { class: "dl-c" })), h("small", {}, ""));
  return h("section", { class: "dl-wall", "aria-label": "Tes semaines" }, h("div", { class: "dl-days", "aria-hidden": "true" }, ...DAYS.map((x) => h("span", {}, x.slice(0, 3)))), ...weeks.map(column), ...Array.from({ length: WEEKS - weeks.length }, ghost));
}

// ───────────────────────────── les labels

/** Un par techno jouée, à sa couleur, la dernière jouée en premier. */
function labels(days: DailyDays) {
  return h("div", { class: "dl-tags", role: "group", "aria-label": "Tes technos" }, ...playedTechnos(days).map((t) =>
    // hors-modele: label de techno, touchable
    tipped(h("button", { type: "button", "data-t": t, style: styleOf(t) }, logo(t), TECHNOS[t].name), () => {
      const s = labelStats(days, t);
      return [[bold(t), `${s.grids} grille${s.grids > 1 ? "s" : ""}`], [`Record ${fmt(s.best)} pts`, errorsText(s.errors)]];
    }),
  ));
}

// ───────────────────────────── le graphe

const svg = (box: string, body: string) => h("span", { class: "dl-svg", "aria-hidden": "true", html: `<svg viewBox="${box}" preserveAspectRatio="none">${body}</svg>` });

/** La semaine : une ligne, chaque jour joué est une branche mergée, celui d'aujourd'hui s'ouvre en trois. */
function graph(v: View, chosen: Today, lit: string | null) {
  const done = v.target === null;
  const week = weekOf(v.today), wd = weekday(v.today);
  const nextDay = done ? nextPlayDay(v.days, v.today) : v.today;
  const ids = done ? previewTrio(nextDay) : chosen.ids;
  let pick = chosen.pick;
  const progress = Object.fromEntries(ids.map((id) => [id, done ? null : startedWords(loadGridSave(gridFor(v.days, id)?.id ?? ""))]));
  const X = (i: number) => 9 + i * 20.5;
  const t = v.target ? weekday(v.target) : -1;
  const from = done ? (wd < 4 ? X(wd + 1) : 99) : X(t);
  const upto = done ? from : X(Math.min(4, Math.max(t, wd)));
  const root = done ? (nextDay === addDays(v.today, 1) ? "demain" : "lundi") : DAYS[t];
  const box = h("section", { class: `dl-g${done ? " done" : ""}`, "aria-label": done ? `Les technos de ${root}` : "La grille du jour" });
  const play = h("a", { class: "gg-go dl-play" });
  const paint = () => {
    for (const o of box.querySelectorAll<HTMLElement>("button.dl-opt")) {
      const on = o.dataset.id === pick;
      o.setAttribute("aria-checked", String(on));
      o.tabIndex = on ? 0 : -1;
      box.querySelectorAll(`[data-b="${o.dataset.id}"]`).forEach((e) => e.classList.toggle("on", on));
    }
    play.setAttribute("href", `#/daily/${pick}`);
    const verb = progress[pick] ? "Reprendre" : "Jouer";
    play.textContent = `${verb} ▸`;
    play.setAttribute("aria-label", `${verb} la grille ${TECHNOS[pick].name}`);
    box.querySelector(`.dl-row[data-b="${pick}"]`)?.append(play);
  };
  const select = (id: string) => {
    if (id === pick) return;
    pick = id;
    saveChoices({ ...chosen, pick });
    sound.sfx("tab");
    paint();
  };
  const option = (id: string, i: number) => {
    const kids = [h("span", { class: "dl-n" }, logo(id)), h("span", { class: "dl-nm" }, TECHNOS[id].name)];
    if (done) return h("div", { class: "dl-opt" }, ...kids);
    // hors-modele: nœud du graphe (radiogroup)
    const b = h("button", { type: "button", class: "dl-opt", role: "radio", "data-id": id, "aria-label": progress[id] ? `${TECHNOS[id].name}, grille commencée, ${progress[id].found} mots sur ${progress[id].total}` : TECHNOS[id].name, onclick: () => select(id) }, ...kids);
    b.addEventListener("keydown", (e) => {
      const s = /Down|Right/.test(e.key) ? 1 : /Up|Left/.test(e.key) ? ids.length - 1 : 0;
      if (!s) return;
      e.preventDefault();
      select(ids[(i + s) % ids.length]);
      box.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    });
    return b;
  };
  const V = 'vector-effect="non-scaling-stroke"';
  const loops = week.map((k, i) => {
    const p = v.days[k];
    if (!p || !TECHNOS[p.t]) return "";
    const mine = k === lit;
    return `<path class="lp${mine ? " mine" : ""}" style="${styleOf(p.t)}" ${V} d="M${X(i) - 9} 52C${X(i) - 5} 52 ${X(i) - 6} 30 ${X(i)} 30S${X(i) + 5} 52 ${X(i) + 9} 52"/>`;
  }).join("");
  const fork = ids.map((id, k) => `<path class="br" data-b="${id}" style="${styleOf(id)}" ${V} d="M${from} 52C${from} 92 ${(100 / ids.length) * (k + 0.5)} 76 ${(100 / ids.length) * (k + 0.5)} 122"/>`).join("");
  const stops = week.map((k, i) => {
    const p = v.days[k], cls = p ? "ok" : k === v.target ? "now" : k > v.today ? "next" : "miss";
    // hors-modele: jour du graphe, touchable
    return tipped(h("button", { type: "button", class: `dl-st ${cls}`, "data-day": k, "aria-label": spoken(v, k), style: `left: ${X(i)}%; ${p && TECHNOS[p.t] ? styleOf(p.t) : ""}` }, h("small", {}, DAYS[i].slice(0, 3)), h("i", {})), () => dayRows(v, k));
  });
  // Les commits d'une grille commencée, posés sur la courbe de sa branche (même Bézier que `fork`)
  const commits = ids.flatMap((id, k) => {
    const n = commitsOf(progress[id]), before = shown[id] ?? n, to = (100 / ids.length) * (k + 0.5);
    if (!done) shown[id] = n;
    return Array.from({ length: n }, (_, i) => {
      const u = 0.36 + i * 0.145, w = 1 - u;
      const x = (w ** 3 + 3 * w * w * u) * from + (3 * w * u * u + u ** 3) * to, y = w ** 3 * 52 + 3 * w * w * u * 92 + 3 * w * u * u * 76 + u ** 3 * 122;
      return h("i", { class: `dl-ci${i >= before ? " new" : ""}`, "aria-hidden": "true", style: `${styleOf(id)}; left: ${x}%; top: ${y}px; --d: ${300 + (i - before) * 130}ms` });
    });
  });
  const rows = ids.map((id, i) => h("div", { class: "dl-row", "data-b": id, style: styleOf(id) }, option(id, i)));
  box.append(
    h("div", { class: "dl-line" }, svg("0 0 100 122", `<path class="tr" ${V} d="M0 52H${upto}"/><path class="tr dash" ${V} d="M${upto} 52H100"/>${loops}${fork}`), ...commits, ...stops),
    h("div", { class: "dl-rows", ...(done ? {} : { role: "radiogroup", "aria-label": "Choisis ta branche" }) }, ...rows),
  );
  if (done) box.append(h("p", { class: "dl-when" }, root));
  else paint();
  return box;
}

// ───────────────────────────── la page

export function dailyPage(): HTMLElement {
  listen();
  closeTip();
  const days = loadDays(), now = today();
  const v: View = { days, today: now, target: target(days, now) };
  const chosen = choices(now);
  saveChoices(chosen);
  const lit = fresh && days[fresh] ? fresh : null;
  fresh = null;
  const page = h("main", { class: "dl" }, h("div", { class: "np-head dl-head" }, h("div", { class: "np-title" }, h("span", { class: "np-deck", "aria-hidden": "true", html: squares(dailyDone()) }), h("h1", {}, "Daily"))), wall(v), graph(v, chosen, lit), Object.keys(days).length ? labels(days) : null);
  if (lit) light(page, v, lit);
  return page;
}

/** La case du jour s'allume (temps comptés depuis l'arrivée de la page) ; une semaine complète fait sauter ses 5 carrés. */
function light(page: HTMLElement, v: View, key: string) {
  const col = [...page.querySelectorAll<HTMLElement>(".dl-wall .dl-w:not(.ghost)")].find((c) => c.querySelector(`[data-day="${key}"]`));
  const el = col?.querySelector<HTMLElement>(`[data-day="${key}"]`);
  if (!col || !el) return;
  const week = weekOf(key), count = week.filter((k) => v.days[k]).length, all = count === 5;
  if (reducedMotion()) {
    sound.sfx("day", 0, count - 1);
    if (all) sound.sfx("week", 260);
    return;
  }
  const mine = page.querySelector<HTMLElement>(`.dl-tags [data-t="${v.days[key].t}"]`);
  const way = page.querySelector<HTMLElement>(".dl-g")!;
  mine?.classList.add("wait");
  way.classList.add("wait");
  el.classList.add("wait");
  const timers: number[] = [], at = (ms: number, fn: () => void) => void timers.push(window.setTimeout(() => page.isConnected && fn(), ms));
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    timers.forEach(clearTimeout);
    el.classList.remove("wait", "sink", "pop");
    mine?.classList.remove("wait", "pop");
    way.classList.remove("wait", "draw");
    col.querySelectorAll(".dl-c").forEach((c) => c.getAnimations().forEach((a) => a.cancel()));
    document.removeEventListener("pointerdown", finish, true);
  };
  document.addEventListener("pointerdown", finish, true);
  at(400, () => (el.classList.add("sink"), sound.sfx("plug")));
  at(580, () => {
    el.classList.remove("wait", "sink");
    el.classList.add("pop");
    sound.sfx("day", 0, count - 1);
    vibrate(25);
  });
  at(870, () => {
    mine?.classList.replace("wait", "pop");
    way.classList.replace("wait", "draw");
    sound.sfx("tab");
  });
  if (!all) return at(1400, finish);
  // Semaine complète : les 5 carrés sautent l'un après l'autre, les 5 notes se rejouent, puis l'accord
  col.querySelectorAll<HTMLElement>(".dl-c").forEach((c, i) => at(1300 + i * 90, () => {
    c.animate([{ transform: "none" }, { transform: "translateY(-9px) scale(1.12)", filter: "brightness(1.5)", boxShadow: "0 0 18px #39d353", offset: 0.4 }, { transform: "none" }], { duration: 360, easing: "ease-out" });
    sound.sfx("day", 0, i);
  }));
  at(1850, () => {
    sound.sfx("week");
    vibrate([25, 40, 60]);
  });
  at(2450, finish);
}
