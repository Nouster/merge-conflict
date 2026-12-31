// #493 La page Setup : la carte mère est le menu, le tiroir montre les puces, l'aperçu une vraie petite grille.
import { h } from "./dom";
import { sound } from "./audio";
import { FxLayer, reducedMotion, vibrate } from "./fx";
import { Cascade } from "./cascade";
import { flyPoints, mergeFinale } from "./pointsfx";
import { octicon } from "./octicons";
import { refreshBarLooks } from "./appbar";
import { requestSync } from "./saveui";
import { cascadePoints } from "./scorecore";
import { cmdButton } from "./cmdbutton";
import { nextBar } from "./examnext";
import { keyFx } from "./wonfx";
import { burst, flash, rise, solderButton, type Solder } from "./solder";
import { comboIcon } from "./combofx";
import { applyUni, boot, deco, decrypt, seedCells } from "./univers";
import { SLOTS, UNI_COLOR, art, currentLook, dress, eq, fmt, install, itemOf, itemBySlug, kit, markChipsSeen, newChips, ownedIn, owns, plugAllIn, plugIn, plugged, slotOf, tray as trayItems, uniOf, wallet, type Item, type Slot, type Uni } from "./setupkit";
import { band, logo, markSocket, nPuces, toPlug, trayTabs, worldNote, worldTiles } from "./setupworlds";
import { wonById } from "./setupcore";
import { GRADE_DEFS } from "./careercore";

/** Trois emplacements à gauche, trois à droite, la cascade sous le processeur ; le décor est au centre. */
const SOCK = SLOTS.filter((s) => s.id !== "decor");
const SIDE = 3;
/** Trois passages du reflet sur une puce nouvelle (setup.css). */
const GLINT_MS = 3600;
/** La barre du haut sur téléphone, avec un peu d'air. */
const BAR_PX = 60;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const again = (el: HTMLElement, cls: string, ms = 0) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); if (ms) window.setTimeout(() => el.classList.remove(cls), ms); };
/** Le cadenas d'une puce verrouillée : l'anse s'ouvre au déblocage. */
const padlock = () => h("span", { class: "su-lock", "aria-hidden": "true", html: `<svg viewBox="0 0 16 16"><path class="sh" d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/><rect x="3" y="7" width="10" height="7" rx="1.500" fill="currentColor"/></svg>` });
export const CPU = `<svg viewBox="0 0 24 24" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M9 1.500v3M15 1.500v3M9 19.500v3M15 19.500v3M1.500 9h3M1.500 15h3M19.500 9h3M19.500 15h3" stroke="#8b949e" stroke-width="1.700"/><rect x="4.500" y="4.500" width="15" height="15" rx="2.500" fill="#21262d" stroke="#e6edf3" stroke-width="1.700"/><rect x="9" y="9" width="6" height="6" rx="1" stroke="#3fb950" stroke-width="1.700"/></svg>`;

// ───────── L'aperçu : une vraie petite grille
const GRID: [number, number, string, string][] = [
  // ligne, colonne, lettre, état
  [0, 3, "T", "locked"], [0, 4, "A", "locked"], [0, 5, "G", "locked"],
  [1, 1, "L", "locked"], [1, 5, "I", "is-mystery"],
  [2, 0, "C", ""], [2, 1, "O", "locked"], [2, 2, "M", ""], [2, 3, "M", ""], [2, 4, "I", ""], [2, 5, "T", ""],
  [3, 1, "G", "locked"],
];
export function screen() {
  const cells = new Map<string, HTMLElement>();
  const board = h("div", { class: "grid", style: "--cols: 6; --rows: 4" }, ...GRID.map(([r, c, ch, st]) => {
    const letter = h("span", { class: "letter" }, st === "locked" ? ch : "");
    const el = h("div", { class: `cell ${st}`, style: `grid-row: ${r + 1}; grid-column: ${c + 1}; --k: ${r + c}` }, letter, st === "locked" ? h("span", { class: "mi", html: octicon("git-merge") }) : null);
    cells.set(`${r},${c}`, el);
    return el;
  }));
  const word = [0, 1, 2, 3, 4, 5].map((c) => cells.get(`2,${c}`)!);
  const d = deco();
  d.update(3, 6);
  const keys = new Map<string, HTMLElement>();
  const key = (k: string) => { const b = h("span", { class: `key${k === "commit" ? " enter" : ""}` }, k); keys.set(k, b); return b; };
  const board3 = h("div", { class: "su-keys" }, ...["AZERTYUIOP", "QSDFGHJKLM", "WXCVBN"].map((r, i) => h("div", { class: "krow" }, ...[...r].map(key), i === 2 ? key("commit") : null)));
  const press = (k: string) => { const b = keys.get(k); if (!b) return; again(b, "down", 130); if (k.length === 1) keyFx(b, k); };
  const score = h("strong", {}, "0");
  const pill = h("span", { class: "stat hc hc-score" }, h("span", { class: "muted" }, "score "), score);
  const mult = h("strong", { class: "combo-val" }, "×1");
  const flame = h("span", { class: "stat hc combo t0" }, h("span", { class: "flame", "aria-hidden": "true", html: comboIcon() }), mult);
  /** Le combo monte d'un palier (0 à 4), ou casse. */
  const tier = (n: number) => {
    mult.textContent = ["×1", "×1,5", "×2", "×2,5", "×3"][n];
    flame.className = `stat hc combo t${n}${n ? " hot surge" : ""}`;
  };
  const el = h("div", { class: "su-screen", role: "img", "aria-label": "Aperçu en jeu" },
    h("div", { class: "hud stats" }, flame, pill),
    h("div", { class: "grid-wrap tinted", style: "--br: #ff7a33" }, d.el, h("div", { class: "board-wrap" }, board, board3)));
  seedCells(el);
  // La cascade : COMMIT croise LOG, GIT et ID, déjà trouvés ; « ID » n'est là que pour elle
  const fx = new FxLayer(board.parentElement!);
  board.after(fx.el);
  const idCell = h("div", { class: "cell locked su-id", style: "grid-row: 4; grid-column: 5; --k: 7" }, h("span", { class: "letter" }, "D"), h("span", { class: "mi", html: octicon("git-merge") }));
  board.append(idCell);
  const words = [["2,0", "2,1", "2,2", "2,3", "2,4", "2,5"], ["1,1", "2,1", "3,1"], ["2,4", "3,4"], ["0,5", "1,5", "2,5"]].map((c, index) => ({ index, cells: c, solved: index > 0 }));
  const COMMIT = words[0];
  const cascade = new Cascade({
    root: el, fx, score,
    cells: new Map([...cells, ["3,4", idCell] as const].map(([k, e]) => [k, { r: +k[0], c: +k[2], el: e }])),
    words,
    typing: () => null,
    mult: () => 1,
    land: (n) => land(n),
  });
  let mine = 0, last: Slot = "push", land: (n: number) => void = () => {};
  /** Coupe la démonstration en cours, avec ses effets : ils couvrent tout l'écran, et la page peut avoir changé. */
  const stop = () => {
    document.querySelectorAll(".pfx").forEach((x) => x.remove());
    cascade.destroy();
    fx.el.replaceChildren();
    return ++mine;
  };
  window.addEventListener("hashchange", stop, { once: true });
  const at = (i: number) => word.forEach((c, k) => c.classList.toggle("selected", k === i));
  const reset = (filled = false) => {
    score.textContent = "0";
    tier(0);
    cells.get("1,5")!.querySelector(".letter")!.textContent = "";
    word.forEach((c, i) => {
      const keep = i === 1;
      c.className = `cell in-word${keep ? " locked" : ""}`;
      c.querySelector(".letter")!.textContent = keep || filled ? "COMMIT"[i] : "";
      if (!keep) c.querySelector(".mi")?.remove();
    });
    at(filled ? 5 : 0);
  };
  const type = async (me: number) => {
    reset();
    await wait(260);
    for (let i = 0; i < 6; i++) {
      if (me !== mine || !el.isConnected) return false;
      if (i === 1) continue;
      word[i].querySelector(".letter")!.textContent = "COMMIT"[i];
      decrypt(word[i].querySelector(".letter"), "COMMIT"[i]);
      sound.sfx("type");
      press("COMMIT"[i]);
      at(i === 0 ? 2 : Math.min(5, i + 1));
      await wait(135);
    }
    return me === mine;
  };
  const commit = async (me: number) => {
    sound.sfx("keyenter");
    if (last === "decor" || last === "push") sound.sfx("ok", 120);
    await wait(180);
    if (me !== mine || !el.isConnected) return;
    at(-1);
    word.forEach((c, i) => window.setTimeout(() => {
      if (me !== mine) return;
      c.classList.remove("in-word");
      c.classList.add("locked", "fx-wave");
      if (!c.querySelector(".mi")) c.append(h("span", { class: "mi", html: octicon("git-merge") }));
    }, i * 60));
    await wait(520);
    if (me !== mine || !el.isConnected) return;
    if (reducedMotion()) return void (score.textContent = "110");
    let n = 0;
    flyPoints(word, pill, 110, 1, { note: (m, d) => me === mine && sound.sfx("pt", d, m), point: (i, d) => me === mine && sound.sfx("point", d, i), land: (s) => { if (me !== mine) return; n += s; score.textContent = String(n); again(pill, "bump"); } });
  };
  /** La grille se retourne en diagonale, case par case, dans ses nouvelles couleurs. */
  const wave = () => {
    reset();
    word[0].querySelector(".letter")!.textContent = "C";
    at(2);
    if (!reducedMotion()) cells.forEach((c) => again(c, "su-flip", 900));
  };
  /** Combo : les quatre paliers l'un après l'autre. */
  const climb = async (me: number) => {
    reset();
    for (const n of [1, 2, 3, 4]) {
      await wait(n === 1 ? 250 : 750);
      if (me !== mine || !el.isConnected) return;
      tier(n);
      sound.sfx("up", 0, n);
    }
  };
  /** Le mot est trouvé et la case jaune a sa lettre ; false si l'aperçu est passé à autre chose. */
  const solved = async (me: number) => {
    reset(true);
    at(-1);
    word.forEach((c) => { c.classList.remove("in-word"); c.classList.add("locked"); });
    cells.get("1,5")!.querySelector(".letter")!.textContent = "I";
    await wait(250);
    return me === mine && el.isConnected;
  };
  /** Cascade : COMMIT merge ses trois mots croisés. */
  const chain = async (me: number) => {
    if (!(await solved(me))) return;
    let sum = 0;
    land = (n) => { if (me !== mine) return; sum += n; score.textContent = String(sum); again(pill, "bump"); };
    const links = cascade.links(COMMIT);
    // −700 : pas de pipeline à attendre ici
    cascade.play(COMMIT, links, -700);
    if (reducedMotion()) score.textContent = String(cascadePoints(links.length));
  };
  /** Merge final : les lettres jaunes tombent, l'effet, puis « merged ». */
  const finale = async (me: number) => {
    if (!(await solved(me))) return;
    if (reducedMotion()) return void (score.textContent = "2500");
    mergeFinale([word[0], word[2], cells.get("1,5")!, word[5]], pill, 2500, {
      note: (m, d) => me === mine && sound.sfx("pt", d, m),
      rise: (d) => me === mine && sound.sfx("rise", d, 1),
      hit: () => { if (me !== mine) return; sound.sfx("merge", 0, 1); score.textContent = "2500"; again(pill, "bump"); },
    });
  };
  const play = async (slot: Slot = last) => {
    const me = stop();
    last = slot;
    if (slot === "theme") return wave();
    if (slot === "decor") { if (await type(me)) await commit(me); return; }
    if (slot === "combo") return climb(me);
    if (slot === "cascade") return chain(me);
    if (slot === "merge") return finale(me);
    if (slot === "push") { reset(true); await wait(200); if (me === mine) await commit(me); return; }
    if ((await type(me)) && slot === "frappe") { sound.sfx("keyenter"); press("commit"); await wait(300); if (me === mine) reset(true); }
  };
  el.append(h("button", { class: "su-replay", type: "button", "aria-label": "Rejouer l'aperçu", onclick: () => void play(), html: `<svg width="18" height="18">${octicon("sync").replace("<svg", '<svg width="18" height="18"')}</svg>` }));
  reset();
  word[0].querySelector(".letter")!.textContent = "C";
  at(2);
  dress(el);
  return { el, play, stop, rest: (s: Slot) => (last = s) };
}

function head() {
  const n = h("b", {}, fmt(wallet()));
  const el: HTMLElement = h("a", { class: "su-wallet", href: "#/stats", "aria-label": "Points à dépenser : voir les stats" }, n, h("br", {}), "points à dépenser ›");
  /** Le solde pendant la soudure : il descend avec la jauge, rien n'est encore dépensé. */
  const preview = (spent: number) => void (n.textContent = fmt(wallet() - spent));
  const settle = () => {
    preview(0);
    again(el, "bump");
  };
  return { el: h("div", { class: "np-head" }, h("div", { class: "np-title" }, h("span", { class: "np-deck", html: CPU }), h("h1", {}, "Setup")), el), preview, settle };
}
/** #578 Le grade dont l'examen donne l'univers de cette puce. */
const examOf = (it: Item) => GRADE_DEFS[wonById(it.id)!.grade].name;

// ───────── La carte mère : huit emplacements, on y branche des puces
function pageA(): HTMLElement {
  const top = head(), scr = screen();
  let slot: Slot = "decor", pick: Item = itemOf("decor", eq("decor")), lock = false, cur: Animation | null = null, queued: (() => void) | null = null;
  let solder: Solder | null = null, told = "";
  // #702 « Par univers » : le tiroir montre les univers, la carte mère les 8 puces de celui qu'on a choisi (`view`).
  // `worldCard` : la carte d'aperçu parle de l'univers, pas d'une de ses puces.
  let byWorld = false, view: Uni | null = null, worldCard = false;
  /** Un univers choisi se porte en entier à l'essai. */
  const wear = (): typeof kit.trial => (view ? Object.fromEntries(SLOTS.map((s) => [s.id, view!])) : {});
  const show = (worlds: boolean, u: Uni | null) => {
    if (lock) { queued = () => show(worlds, u); hurry?.(); cur?.finish(); return; }
    if (worlds === byWorld && !u) return;
    sound.sfx("tab");
    scr.stop();
    const turn = worlds !== byWorld;
    byWorld = worlds;
    view = u;
    worldCard = Boolean(u);
    pick = itemOf(slot, u ?? eq(slot));
    kit.trial = wear();
    applyUni(cpu, paint);
    scr.rest(slot);
    if (!reducedMotion()) {
      if (turn) again(tray, "deal", 500);
      if (u) [...sockets, cpu].forEach((e, i) => { e.style.animationDelay = `${i * 28}ms`; again(e, "su-pop", 700); window.setTimeout(() => (e.style.animationDelay = ""), 700); });
    }
    // Le bouton est dans la carte d'aperçu : sur un petit écran, on y remonte
    if (u) window.setTimeout(() => {
      const top = card.getBoundingClientRect().top - BAR_PX;
      if (innerWidth < 900 && top < 0) window.scrollBy({ top, behavior: reducedMotion() ? "auto" : "smooth" });
    }, 140);
  };
  const tabs = trayTabs((worlds) => show(worlds, null));
  /** Toucher un emplacement : sa puce quand on regarde un univers, sinon son tiroir. */
  const touch = (s: Slot, note?: number) => {
    if (view) return void tap(itemOf(s, view));
    sound.sfx("tab", 0, note);
    byWorld = false;
    open(s);
  };
  /** Un toucher pendant la fête n'attend pas : la puce file tout de suite. */
  let hurry: (() => void) | null = null;
  const card = h("section", { class: "np-card su-side", "aria-label": "Aperçu" });
  const info = h("div", { class: "su-info" });
  card.append(h("div", { class: "np-body" }, h("div", { class: "np-cmd" }, h("span", {}, "$ npm run dev")), scr.el, info));
  /** #551 Un univers gagné n'est pas branché en entier : un bouton branche ses 8 puces d'un coup. */
  const all = h("div", { class: "su-all" });
  let plugging = false;
  const offer = (it: Item) => {
    if (plugging) return;
    const id = !byWorld && it.won && owns(it) && plugged() !== it.id ? it.id : "";
    if ((all.dataset.u ?? "") === id) return;
    all.dataset.u = id;
    all.classList.remove("go");
    const name = uniOf(it.id).name;
    all.replaceChildren(...(id ? [cmdButton({ cmd: "brancher", target: name, sub: "8 puces", label: `Brancher les 8 puces de l'univers ${name}`, run: () => void plugAll(it.id) })] : []));
  };
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "su-tr");
  const cpu = h("button", { class: "su-cpu", type: "button", onclick: () => touch("decor") }, h("span", { class: "su-uni" }));
  const sockets = SOCK.map((s, i) => h("button", { class: `notion su-s${i}`, type: "button", style: `--c: ${s.color}`, onclick: () => touch(s.id, i) }));
  const mobo = h("section", { class: "su-mobo", "aria-label": "Carte mère" }, ...sockets, cpu);
  mobo.prepend(svg);
  const tray = h("ul", { class: "su-tray" });

  /** Sur la carte mère, une puce porte le nom de son emplacement ; l'icône dit laquelle est branchée. */
  const chip = (el: HTMLElement, it: Item) => el.replaceChildren(h("span", { class: "np-die" }, art(it), h("span", { class: "np-name" }, slotOf(it.slot).label)));
  const route = (i: number, off: number) => {
    const m = mobo.getBoundingClientRect(), a = sockets[i].getBoundingClientRect(), b = cpu.getBoundingClientRect();
    if (i === 2 * SIDE) return `M${(a.left + a.right) / 2 - m.left + off} ${a.top - 7 - m.top}V${b.bottom + 7 - m.top}`;
    const left = i < SIDE, dir = left ? 1 : -1;
    const x1 = (left ? a.right + 7 : a.left - 7) - m.left, x2 = (left ? b.left - 7 : b.right + 7) - m.left;
    const y1 = a.top + a.height / 2 - m.top + off, y2 = b.top + b.height * [0.2, 0.5, 0.8][i % SIDE] - m.top + off;
    // téléphone : la troisième rangée remonte à la verticale jusqu'au processeur
    if (i % SIDE === 2 && Math.abs(x2 - x1) < 40) { const x = (x1 + x2) / 2 - off * 0.3 * dir; return `M${x1} ${y1}H${x}V${y2 - off * 0.6}H${x2}`; }
    const dy = Math.min(Math.abs(y2 - y1), Math.abs(x2 - x1) * 0.8) * Math.sign(y2 - y1);
    const mid = x1 + dir * (Math.abs(x2 - x1 - 0) - Math.abs(dy)) / 2 + (i % SIDE === 2 ? off : i % SIDE ? 0 : -off) * 0.4 * dir;
    return `M${x1} ${y1}H${mid}L${mid + dir * Math.abs(dy)} ${y1 + dy}H${x2}`;
  };
  /** Un nom plus large que sa puce (la police change d'un appareil et d'un univers à l'autre) est resserré, jamais coupé. */
  const fit = () => {
    const names = [...tray.querySelectorAll<HTMLElement>(".np-name")];
    names.forEach((n) => (n.style.transform = ""));
    const ratios = names.map((n) => n.clientWidth / n.scrollWidth);
    const bands = [...tray.querySelectorAll<HTMLElement>(".su-band > span")];
    bands.forEach((n) => (n.style.transform = ""));
    const room = bands.map((n) => (n.parentElement!.clientWidth - 4) / n.offsetWidth);
    bands.forEach((n, i) => { if (room[i] < 1) n.style.transform = `scaleX(${room[i].toFixed(3)})`; });
    names.forEach((n, i) => { if (ratios[i] < 1) n.style.transform = `scaleX(${ratios[i].toFixed(3)})`; });
  };
  const lay = () => {
    if (!mobo.clientWidth) return;
    fit();
    svg.innerHTML = SOCK.map((s, i) => `<g class="${(view ? owns(itemOf(s.id, view)) : eq(s.id) !== "git") ? "lit" : ""}" style="--c:${UNI_COLOR[view ?? eq(s.id)]}">${[-10, 0, 10].map((o) => `<path d="${route(i, o)}"/>`).join("")}</g>`).join("");
  };
  /** Une impulsion part de l'emplacement, traverse le processeur et réveille les autres. */
  const pulse = (i: number) => {
    if (reducedMotion()) return;
    const run = (k: number, back: boolean, delay: number, color: string) => {
      const p = document.createElementNS(svg.namespaceURI, "path") as SVGPathElement;
      p.setAttribute("d", route(k, 0));
      p.setAttribute("class", "pulse");
      p.style.setProperty("--c", color);
      svg.append(p);
      const L = p.getTotalLength(), fr = [{ strokeDashoffset: "26" }, { strokeDashoffset: String(-L) }];
      p.animate(back ? fr.reverse() : fr, { duration: 320, delay, easing: "ease-in", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
    };
    const c = SOCK[i].color;
    run(i, false, 60, c);
    window.setTimeout(() => { cpu.style.setProperty("--c", c); again(cpu, "hot", 700); SOCK.map((_, k) => k).filter((k) => k !== i).forEach((k) => run(k, true, 0, c)); }, 380);
  };
  // #693 Les puces devenues abordables depuis la dernière visite : l'emplacement fermé brille, puis la puce dans le tiroir
  const fresh = newChips().map((slug) => itemBySlug(slug)!);
  markChipsSeen();
  const glints = new Map<string, number>();
  const glow = (el: HTMLElement, key: string, on: boolean) => {
    el.classList.toggle("su-new", on);
    if (on && !glints.has(key)) glints.set(key, performance.now());
    // Le reflet passe à la première vue ; ensuite le contour suffit
    el.classList.toggle("glint", on && performance.now() - glints.get(key)! < GLINT_MS);
  };
  const isNew = (it: Item) => fresh.includes(it) && !owns(it) && it.price <= wallet();
  const paint = () => {
    // #552 un univers branché peut donner son look à l'avatar : la barre du haut le suit
    const look = currentLook()?.id ?? "";
    if (cpu.dataset.look !== look) {
      cpu.dataset.look = look;
      refreshBarLooks();
    }
    const mark = (el: HTMLElement, it: Item) => {
      const locked = Boolean(view) && !owns(it);
      const badge = locked ? padlock() : view ? (eq(it.slot) === it.id ? h("span", { class: "su-in", "aria-hidden": "true" }, "✓") : null) : it.id === "git" ? null : logo(it.id, "su-mark");
      markSocket(el, it, badge, locked, !it.won && it.price <= wallet());
      const state = !view ? "" : locked ? ", verrouillée" : eq(it.slot) === it.id ? ", branchée" : ", débloquée";
      el.setAttribute("aria-label", `${slotOf(it.slot).label} : ${it.name}, univers ${uniOf(it.id).name}${state}`);
      el.setAttribute("aria-pressed", String(slot === it.slot && !worldCard));
    };
    tabs.paint(byWorld);
    tray.classList.toggle("worlds", byWorld);
    const deco = itemOf("decor", view ?? eq("decor"));
    cpu.querySelector(".su-uni")!.replaceChildren(art(deco), slotOf("decor").label);
    mark(cpu, deco);
    SOCK.forEach((s, i) => {
      const it = itemOf(s.id, view ?? eq(s.id)), el = sockets[i];
      chip(el, it);
      el.classList.toggle("ok", it.id !== "git");
      mark(el, it);
    });
    const w = wallet();
    if (byWorld) tray.replaceChildren(...worldTiles(view, (u) => show(true, u), (el, u) => glow(el, u, u !== view && fresh.some((it) => it.id === u && isNew(it)))));
    else tray.replaceChildren(...trayItems(slot).map((it) => {
      const on = eq(slot) === it.id, own = owns(it);
      const need = it.won ? `verrouillée, se débloque avec l'examen ${examOf(it)}` : `verrouillée, ${fmt(it.price)} points`;
      const b = h("button", { class: `notion${on && it.id !== "git" ? " ok" : own ? "" : " off"}${on ? " eq" : ""}${pick === it ? " on" : ""}`, type: "button", style: `--c: ${slotOf(slot).color}; --u: ${UNI_COLOR[it.id]}`, "data-id": it.id, "aria-label": `${it.name}, univers ${uniOf(it.id).name}, ${it.line.toLowerCase()}, ${on ? "branchée" : own ? "débloquée" : need}`, onclick: () => tap(it) },
        band(it), h("span", { class: "np-die" }, art(it), h("span", { class: "np-name" }, it.name)), own ? null : padlock(), h("span", { class: `su-tag${own ? "" : it.won ? " exam" : it.price <= w ? " can" : ""}` }, on ? "✓" : own ? "" : it.won ? "grille d'examen" : fmt(it.price)));
      glow(b, it.slug, isNew(it));
      return h("li", {}, b);
    }));
    for (const s of SLOTS) glow(spot(itemOf(s.id, "git")), s.id, view ? isNew(itemOf(s.id, view)) : s.id !== slot && fresh.some((it) => it.slot === s.id && isNew(it)));
    card.style.setProperty("--c", slotOf(slot).color);
    tray.style.setProperty("--c", slotOf(slot).color);
    tray.setAttribute("aria-label", byWorld ? "Univers" : `Puces ${slotOf(slot).label}`);
    tell(pick);
    offer(pick);
    dress(scr.el);
    scr.el.classList.toggle("show-keys", slot === "frappe");
    scr.el.classList.toggle("show-combo", slot === "combo");
    scr.el.classList.toggle("show-cascade", slot === "cascade");
    lay();
  };
  /** Le nom et l'état, sans phrase : l'aperçu montre ce que la puce change. Le bouton n'existe que si elle est à ta portée. */
  const tell = (it: Item) => {
    const far = it.price > wallet(), on = eq(it.slot) === it.id;
    // rien ne change : on garde le bouton, sinon un nouveau dessin couperait la soudure sous le doigt
    const u = worldCard ? view : null;
    const key = [it.slot, it.id, owns(it), on, far, it === pick, u, u && ownedIn(u).length, u && toPlug(u)].join();
    if (key === told) return;
    told = key;
    solder?.cancel();
    solder = null;
    if (u) {
      const n = nPuces(ownedIn(u).length), name = uniOf(u).name;
      const run = () => void plugAll(u);
      info.replaceChildren(
        h("div", { class: "su-head", style: `--u: ${UNI_COLOR[u]}` }, logo(u), h("h2", {}, name)),
        toPlug(u) ? h("div", { class: "np-foot" }, cmdButton({ cmd: "brancher", sub: n, label: `Brancher ${n} de l'univers ${name}`, run })) : worldNote(u));
      return;
    }
    info.replaceChildren(
      h("p", { class: "su-world", style: `--u: ${UNI_COLOR[it.id]}` }, logo(it.id), uniOf(it.id).name),
      h("div", { class: "su-name" }, h("h2", {}, it.name), on ? h("span", { class: "su-on" }, "✓ branchée") : owns(it) ? h("span", { class: "su-on", style: "color: var(--muted)" }, "débloquée") : it.won ? "" : h("span", { class: `su-price${far ? " far" : ""}` }, `${fmt(it.price)} pts`)),
      it.won && !owns(it) ? h("p", { class: "su-exam" }, "Récompense : grille d'examen") : "");
    // pendant la revue des puces (`it` n'est pas la puce choisie), pas de bouton : il souderait une autre puce
    if (owns(it) || it.won || far || it !== pick) return;
    solder = solderButton({
      label: `Maintenir pour débloquer ${it.name} pour ${fmt(it.price)} points`,
      world: it.id,
      icon: padlock,
      onStart: () => { cur?.finish(); scr.stop(); },
      onProgress: (p) => top.preview(Math.round(it.price * p)),
      onPin: () => sound.sfx("type"),
      onDone: () => void buy(it),
    });
    info.append(h("div", { class: "np-foot" }, solder.el));
  };
  const open = (s: Slot) => {
    if (lock) { queued = () => open(s); hurry?.(); cur?.finish(); return; }
    const turn = s !== slot;
    slot = s;
    pick = itemOf(s, eq(s));
    kit.trial = {};
    scr.stop();
    scr.rest(s);
    applyUni(cpu, paint);
    if (turn && !reducedMotion()) again(tray, "deal", 500);
  };
  /** La puce quitte le tiroir et vole jusqu'à son emplacement. Verrouillée, elle le touche, puis revient. */
  const spot = (it: Item): HTMLElement => sockets[SOCK.findIndex((s) => s.id === it.slot)] ?? cpu;
  /** Sa puce dans le tiroir ; aucune quand il montre les univers. */
  const inTray = (it: Item) => tray.querySelector<HTMLElement>(`[data-id="${it.id}"]`);
  const fly = async (it: Item, ghosts = 0) => {
    const from = inTray(it);
    if (reducedMotion() || !from) return null;
    const a = from.getBoundingClientRect(), b = spot(it).getBoundingClientRect();
    const el = from.cloneNode(true) as HTMLElement;
    el.className = `notion su-fly ${owns(it) ? "ok" : "off"}`;
    el.querySelector(".su-tag")?.remove();
    if (owns(it)) el.querySelector(".su-lock")?.remove();
    el.querySelector<HTMLElement>(".np-die")!.style.inset = "7px 4px";
    el.style.cssText += `;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    const trail = Array.from({ length: ghosts }, (_, i) => {
      const g = el.cloneNode(true) as HTMLElement;
      g.classList.replace("su-fly", "su-ghost");
      g.style.opacity = String(0.45 / (i + 1));
      return g;
    });
    document.body.append(...trail, el);
    const end = { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${b.width / a.width}, ${b.height / a.height})` };
    const mid = { transform: `translate(${(b.left - a.left) / 2}px, ${(b.top - a.top) / 2 - 26}px) scale(1.12)`, offset: 0.5 };
    const way = { duration: 380, easing: "cubic-bezier(.5,0,.4,1)", fill: "forwards" as const };
    trail.forEach((g, i) => void g.animate([{ transform: "none" }, mid, end], { ...way, delay: 60 * (i + 1) }).finished.catch(() => 0).then(() => g.remove()));
    cur = el.animate([{ transform: "none" }, mid, end], way);
    await cur.finished.catch(() => 0);
    cur = null;
    return { el, back: () => el.animate([end, { transform: `${end.transform} translateX(-5px)`, offset: 0.12 }, { transform: `${end.transform} translateX(5px)`, offset: 0.24 }, { ...end, offset: 0.36 }, { transform: "none" }], { duration: 480, easing: "ease-in-out" }).finished.catch(() => 0).then(() => el.remove()) };
  };
  /** Elle se branche : claquement, puis l'impulsion. */
  const plug = async (it: Item, ghosts = 0) => {
    kit.trial = {};
    const before = plugged();
    const i = SOCK.findIndex((s) => s.id === it.slot), to = spot(it);
    (await fly(it, ghosts))?.el.remove();
    plugIn(it);
    kit.trial = wear();
    void requestSync(false);
    applyUni(cpu, paint);
    paint();
    if (!reducedMotion()) again(to, "plug", 400);
    sound.sfx("plug");
    vibrate(18);
    if (i >= 0) pulse(i);
    else if (!reducedMotion()) { cpu.style.setProperty("--c", "#f0b429"); again(cpu, "hot", 700); }
    const now = plugged();
    if (now && now !== before) window.setTimeout(() => boot(now), 450);
  };
  /** Verrouillée : elle touche l'emplacement (l'aperçu s'allume), puis elle est renvoyée dans le tiroir. */
  const refuse = async (it: Item) => {
    const f = await fly(it), to = spot(it);
    kit.trial = view ? wear() : { [it.slot]: it.id };
    applyUni(to, paint);
    sound.sfx("erase");
    if (!reducedMotion()) again(to, "deny", 500);
    if (!f) return;
    // le retour n'empêche pas de toucher une autre puce
    void f.back().then(() => { const l = inTray(it)?.querySelector<HTMLElement>(".su-lock"); if (l) again(l, "shake", 400); });
  };
  /** Un toucher pendant un vol n'est jamais perdu : la puce en vol arrive aussitôt, et la suivante part. */
  const tap = async (it: Item) => {
    if (lock) { queued = () => void tap(it); hurry?.(); cur?.finish(); return; }
    lock = true;
    scr.stop();
    pick = it;
    if (view) {
      worldCard = false;
      slot = it.slot;
      scr.rest(slot);
      paint();
    } else tray.querySelectorAll<HTMLElement>(".notion").forEach((b) => b.classList.toggle("on", b.dataset.id === it.id));
    tell(it);
    offer(it);
    await (owns(it) ? plug(it) : refuse(it));
    lock = false;
    if (next()) return;
    await wait(owns(it) ? 420 : 480);
    if (pick === it && !lock) void scr.play(it.slot);
  };
  const next = () => { const q = queued; queued = null; q?.(); return Boolean(q); };
  /** Les puces possédées de l'univers partent du bouton, une par emplacement ; le décor en dernier : la page change alors d'univers. */
  const plugAll = async (id: Uni) => {
    if (lock) { queued = () => void plugAll(id); hurry?.(); cur?.finish(); return; }
    lock = plugging = true;
    scr.stop();
    const btn = view ? info.querySelector<HTMLElement>(".cmd-p") : null, mine = ownedIn(id).map((it) => it.slot);
    const from = (btn ?? all).getBoundingClientRect(), x = from.left + from.width / 2, y = from.top + from.height / 2, still = reducedMotion();
    const before = Object.fromEntries(SLOTS.map((s) => [s.id, eq(s.id)]));
    plugAllIn(id); // enregistré dès l'appui : quitter pendant l'animation ne perd rien
    void requestSync(false);
    kit.trial = still ? wear() : before; // l'écran garde l'ancien setup, chaque puce le change en arrivant
    if (btn) btn.style.visibility = "hidden";
    else all.classList.add("go");
    for (const [i, s] of (still ? [] : [...SOCK, slotOf("decor")]).entries()) {
      if (!mine.includes(s.id)) continue;
      const it = itemOf(s.id, id), to = spot(it), b = to.getBoundingClientRect();
      const dx = b.left + b.width / 2 - x, dy = b.top + b.height / 2 - y;
      const el = h("span", { class: "su-flychip", "aria-hidden": "true", style: `left:${x}px;top:${y}px` }, art(it));
      document.body.append(el);
      await el.animate([{ transform: "scale(.6)", opacity: 0.4 }, { transform: `translate(${dx / 2}px, ${dy / 2}px) scale(1.7)`, opacity: 1, offset: 0.5 }, { transform: `translate(${dx}px, ${dy}px)` }], { duration: s.id === "decor" ? 320 : 210, easing: "cubic-bezier(.4,0,.5,1)", fill: "forwards" }).finished.catch(() => 0);
      el.remove();
      if (!mobo.isConnected) return; // parti ailleurs : tout est déjà enregistré
      delete kit.trial[s.id];
      again(to, "plug", 400);
      sound.sfx("plug");
      vibrate(12);
      burst(to, [s.color, "#fff3c4"]);
      if (s.id === "decor") continue;
      chip(sockets[i], it);
      sockets[i].classList.add("ok");
      dress(scr.el);
      lay();
    }
    kit.trial = wear(); // l'univers choisi reste à l'écran
    plugging = false;
    slot = "decor";
    pick = itemOf("decor", id);
    applyUni(cpu, paint);
    paint();
    if (still) sound.sfx("plug");
    else { flash(); again(mobo, "quake", 400); again(cpu, "hot", 700); vibrate([20, 40, 90]); }
    lock = false;
    if (plugged() === id) window.setTimeout(() => mobo.isConnected && boot(id), still ? 0 : 650);
    next();
  };
  /** La soudure a pris : la fête sur le bouton et l'aperçu, puis la puce file se brancher. */
  const buy = async (it: Item) => {
    const btn = solder!.el;
    solder = null; // la fête continue même si `tell` repasse
    if (!install(it)) return paint();
    lock = true;
    scr.stop();
    const b = inTray(it) ?? spot(it), still = reducedMotion();
    b.classList.add("open");
    top.settle();
    info.querySelector(".su-price")?.replaceWith(h("span", { class: "su-on" }, "✓ branchée"));
    sound.sfx("merge");
    vibrate([20, 40, 60]);
    if (!still) {
      burst(btn.querySelector("button")!, ["#3fb950", "#f0b429"]);
      const stamp = h("span", { class: "su-stamp", "aria-hidden": "true" }, "✓ SOUDÉE !");
      scr.el.append(stamp);
      window.setTimeout(() => stamp.remove(), 1100);
      again(scr.el, "soldered", 1100);
    }
    await new Promise<void>((r) => { hurry = r; window.setTimeout(r, still ? 400 : 650); });
    hurry = null;
    btn.style.visibility = "hidden";
    await plug(it, still ? 0 : 2);
    if (!still && mobo.isConnected) {
      const to = spot(it);
      burst(to, [slotOf(it.slot).color, "#fff3c4", slotOf(it.slot).color]);
      rise(to, "+ branchée");
      flash();
      again(mobo, "quake", 400);
      if (to !== cpu) again(cpu, "hot", 700);
    }
    lock = false;
    if (next()) return;
    await wait(700);
    if (pick === it && !lock) void scr.play(it.slot);
  };
  // #551 On arrive avec un univers tout juste gagné : l'aperçu montre d'abord ses cases
  const won = kit.arrival && itemOf("decor", kit.arrival);
  kit.arrival = null;
  if (won && owns(won)) pick = won;
  applyUni();
  paint();
  if (won && pick === won) {
    kit.trial = { theme: won.id, curseur: won.id, frappe: won.id };
    dress(scr.el);
    kit.trial = {};
  }
  new ResizeObserver(lay).observe(mobo);
  return h("main", { class: "home notions setup" }, top.el, h("div", { class: "np-cols" }, card, h("section", { class: "np-coll" }, mobo, tabs.el, tray)), all, nextBar(all));
}

export const setupPage = () => { kit.trial = {}; return pageA(); };
