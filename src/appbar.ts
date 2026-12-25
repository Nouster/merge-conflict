// #239 Barre du haut façon app : avatar à l'anneau du grade, menu du profil, bulle de promotion en partie.
import { h } from "./dom";
import { octicon, type Octicon } from "./octicons";
import { GRADES, gradeState } from "./grades";
import { gridTotals } from "./pointscard";
import { DEFAULT_NAME, getProfile } from "./profile";
import { lookAvatar } from "./look";
import { reducedMotion } from "./fx";
import { hasNew, openHelp } from "./help";
import { HELP_CHANGE } from "./onboarding";
import { unseenStickerCount } from "./badges";
import { openSaveSheet, requestSync, saveSlot, saveStatus } from "./saveui";

export interface MenuItem {
  /** #254 Icône Octicons 16 px (couleur du texte), jamais un caractère Unicode. */
  icon: Octicon;
  label: string;
  /** Petit texte à droite (« 5 anecdotes »). */
  right?: string;
  /** #300 Pastille dorée qui saute (« +1 ») : quelque chose de nouveau derrière l'entrée. */
  badge?: string;
  /** #300 Point doré : nouvelle entrée de git help. */
  dot?: boolean;
  /** #405 Ligne de la sauvegarde : à faire (bleu), faite (vert), en attente (or). */
  tone?: "todo" | "ok" | "late";
  run: () => void;
}

/** Grade affiché : nom, tag et couleur (« Sans grade » avant Stagiaire). */
export function gradeInfo() {
  const s = gradeState();
  const g = s.index >= 0 ? GRADES[s.index] : null;
  const next = GRADES[s.index + 1];
  const p = next ? s.progress[s.index + 1] : null;
  return {
    name: g?.name ?? "Sans grade",
    tag: s.version,
    color: g?.color ?? "#6e7681",
    /** « 7/10 notions » vers le grade suivant (ou ce qui le mesure). */
    progress: p ? p.where.replace(/^.*: /, "").replace(/^(\d+\/\d+)$/, "$1 notions") : "grade maximal",
  };
}

const name = () => getProfile().name || DEFAULT_NAME;

/** #300 Ce qui est nouveau derrière le menu : stickers pas encore vus, entrée de git help pas lue. */
function news(): string[] {
  const out: string[] = [];
  const n = unseenStickerCount();
  if (n) out.push(n > 1 ? `${n} nouveaux stickers` : "nouveau sticker");
  if (hasNew()) out.push("nouveauté dans git help");
  return out;
}

function avatarLabel() {
  const g = gradeInfo();
  const n = news();
  return `Profil de ${name()}, ${g.name} ${g.tag}${n.length ? `, ${n.join(", ")}` : ""}, ouvrir le menu`;
}

/** Le point doré de l'avatar, tenu à jour quand une entrée de git help est lue. */
function newsDot(btn: HTMLElement) {
  const dot = h("span", { class: "ab-dot", "aria-hidden": "true" });
  const paint = () => {
    dot.hidden = news().length === 0;
    btn.setAttribute("aria-label", avatarLabel());
  };
  const on = () => (btn.isConnected ? paint() : document.removeEventListener(HELP_CHANGE, on));
  document.addEventListener(HELP_CHANGE, on);
  btn.append(dot);
  paint();
}

let openMenuEl: { close: (focus?: boolean) => void } | null = null;

/** Menu du profil (role="menu"), sous le bouton. Échap ou un clic ailleurs le ferme, le focus revient au bouton. */
function openMenu(btn: HTMLElement, items: () => MenuItem[]) {
  openMenuEl?.close(false);
  const g = gradeInfo();
  const buttons = items().map((it) =>
    h(
      "button",
      { class: `ab-mi${it.tone ? ` ab-save ${it.tone}` : ""}`, type: "button", role: "menuitem", tabindex: "-1" },
      h("span", { class: "ab-ic", "aria-hidden": "true", html: octicon(it.icon) }),
      h("span", {}, it.label),
      it.badge ? h("span", { class: "ab-new" }, it.badge) : null,
      it.dot ? h("span", { class: "ab-pd", role: "img", "aria-label": "nouveau" }) : null,
      it.right ? h("span", { class: "ab-r" }, it.right) : null,
    ),
  );
  const menu = h(
    "div",
    { class: "ab-menu", role: "menu", "aria-label": `Menu de ${name()}` },
    h(
      "div",
      { class: "ab-mh", style: `--g: ${g.color}`, "aria-hidden": "true" },
      lookAvatar(40),
      h("span", {}, h("b", {}, name()), h("span", { class: "ab-rk" }, `${g.name} · ${g.tag} · ${g.progress}`)),
    ),
    ...buttons,
  );
  const close = (focus = true) => {
    menu.remove();
    document.removeEventListener("pointerdown", outside, true);
    document.removeEventListener("keydown", onKey, true);
    btn.setAttribute("aria-expanded", "false");
    btn.classList.remove("on");
    openMenuEl = null;
    if (focus) btn.focus({ preventScroll: true });
  };
  const outside = (e: Event) => {
    if (!menu.contains(e.target as Node) && !btn.contains(e.target as Node)) close(false);
  };
  const onKey = (e: KeyboardEvent) => {
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); buttons[(i + 1) % buttons.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); buttons[(i - 1 + buttons.length) % buttons.length].focus(); }
    else if (e.key === "Home") { e.preventDefault(); buttons[0].focus(); }
    else if (e.key === "End") { e.preventDefault(); buttons[buttons.length - 1].focus(); }
    else if (e.key === "Tab") close(false);
  };
  const list = items();
  buttons.forEach((b, i) =>
    b.addEventListener("click", () => {
      close(false);
      list[i].run();
    }),
  );
  // Sous le bouton, aligné à droite de l'écran
  const r = btn.getBoundingClientRect();
  menu.style.top = `${Math.round(r.bottom + 6)}px`;
  menu.style.right = `${Math.max(8, Math.round(innerWidth - r.right))}px`;
  document.body.append(menu);
  btn.setAttribute("aria-expanded", "true");
  btn.classList.add("on");
  document.addEventListener("pointerdown", outside, true);
  document.addEventListener("keydown", onKey, true);
  buttons[0]?.focus({ preventScroll: true });
  openMenuEl = { close };
}

/** Ferme le menu du profil s'il est ouvert (changement d'écran). */
export const closeProfileMenu = () => openMenuEl?.close(false);

function wire(btn: HTMLElement, items: () => MenuItem[]) {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (btn.getAttribute("aria-expanded") === "true") openMenuEl?.close();
    else openMenu(btn, items);
  });
}

/**
 * #272 Écrit « prefix + vX.Y.Z » : les chiffres qui ont changé depuis le dernier affichage montent en vert (0,5 s).
 * Le texte reste identique pour les lecteurs d'écran ; sans animation (mouvement réduit), rien ne bouge.
 */
function setVersion(el: Element, prefix: string, version: string) {
  const before = (el as HTMLElement).dataset.v;
  (el as HTMLElement).dataset.v = version;
  const nums = version.slice(1).split(".");
  const old = before?.slice(1).split(".");
  el.replaceChildren(h("span", { class: "ab-gn" }, prefix), "v");
  nums.forEach((d, i) => {
    if (i) el.append(".");
    const up = old && old[i] !== d && !reducedMotion();
    if (!up) return el.append(d);
    const span = h("span", { class: "dg up" }, d);
    window.setTimeout(() => span.classList.remove("up"), 900);
    el.append(span);
  });
}

/** #514 Écran de fin : la version sous l'avatar repart de celle du début de la grille (`instant`), puis passe à la nouvelle. */
export function avatarVersion(bar: Element, version: string, instant = false) {
  const tag = bar.querySelector<HTMLElement>(".ab-gt");
  if (!tag) return;
  if (instant) delete tag.dataset.v;
  setVersion(tag, "", version);
}

/** #552 L'avatar de la barre porte le look choisi ; avec un look il est un peu plus petit, pour que l'effet tienne dans la barre. */
const barAvatar = (size: number) => lookAvatar(size, undefined, 28);
/** Le look ou la photo vient de changer (profil, Setup) : la barre suit sans changer d'écran. */
export function refreshBarLooks() {
  for (const [bar, size] of [[".ab-av", 34], [".ab-me", 32]] as const)
    document.querySelectorAll(`${bar} > .lk`).forEach((el) => el.replaceWith(barAvatar(size)));
}

/** Avatar 34 px dans une cible de 48 px, anneau couleur du grade et badge de la version (v2.0.0). */
export function avatarButton(items: () => MenuItem[]): HTMLElement {
  const g = gradeInfo();
  const tag = h("span", { class: "ab-gt" });
  setVersion(tag, "", g.tag);
  const btn = h(
    "button",
    { class: "ab-av", type: "button", style: `--g: ${g.color}`, "aria-label": avatarLabel(), "aria-haspopup": "menu", "aria-expanded": "false" },
    barAvatar(34),
    tag,
  );
  newsDot(btn);
  wire(btn, items);
  return btn;
}

/** Accueil : la pastille complète (avatar, pseudo sur ordinateur, grade « Alternant·e · v2.0.0 »). */
export function profileButton(items: () => MenuItem[]): HTMLElement {
  const g = gradeInfo();
  const rank = h("span", { class: "ab-rank" });
  setVersion(rank, `${g.name} · `, g.tag);
  const btn = h(
    "button",
    { class: "ab-me", type: "button", style: `--g: ${g.color}`, "aria-label": avatarLabel(), "aria-haspopup": "menu", "aria-expanded": "false" },
    barAvatar(32),
    h("span", { class: "ab-name" }, name()),
    rank,
  );
  newsDot(btn);
  wire(btn, items);
  return btn;
}

/** Repeint les avatars de la barre (nouveau grade) et fait briller leur anneau deux fois. */
function repaint(glow: boolean) {
  const g = gradeInfo();
  for (const b of document.querySelectorAll<HTMLElement>(".ab-av, .ab-me")) {
    b.style.setProperty("--g", g.color);
    b.setAttribute("aria-label", avatarLabel());
    b.querySelector<HTMLElement>(".ab-dot")?.toggleAttribute("hidden", news().length === 0);
    const t = b.querySelector(".ab-gt");
    if (t) setVersion(t, "", g.tag);
    const rk = b.querySelector(".ab-rank");
    if (rk) setVersion(rk, `${g.name} · `, g.tag);
    if (glow) {
      b.classList.remove("glow");
      void b.offsetWidth;
      b.classList.add("glow");
      window.setTimeout(() => b.classList.remove("glow"), reducedMotion() ? 4000 : 3300);
    }
  }
}

/**
 * Promotion pendant une partie : l'anneau brille deux fois et une bulle sous l'avatar montre
 * « ⬆ Promu Alternant·e · v2.0.0 » pendant 4 s. Renvoie false s'il n'y a pas d'avatar à l'écran.
 */
export function promoBubble(gradeName: string, gradeTag: string, color: string, lead = "⬆ Promu "): boolean {
  const btn = [...document.querySelectorAll<HTMLElement>(".game .ab-av")].find((b) => b.isConnected && b.getClientRects().length);
  if (!btn) return false;
  repaint(true);
  document.querySelector(".ab-bub")?.remove();
  const r = btn.getBoundingClientRect();
  const bub = h(
    "div",
    { class: "ab-bub", role: "status", style: `--g: ${color}; top: ${Math.round(r.bottom + 8)}px; right: ${Math.max(8, Math.round(innerWidth - r.right))}px` },
    lead,
    h("b", {}, `${gradeName} · ${gradeTag}`),
  );
  document.body.append(bub);
  window.setTimeout(() => bub.remove(), 4000);
  return true;
}

/** #300 Entrée git help du menu : ouvre la fenêtre git help (avec git init --replay), point doré si nouveau. */
export const helpItem = (): MenuItem => ({ icon: "question", label: "git help", dot: hasNew(), run: () => openHelp(document.querySelector<HTMLElement>(".ab-av, .ab-me") ?? undefined) });

/** #405 Première ligne du menu : proposer la sauvegarde, dire qu'elle est faite, ou ce qui attend. */
function saveItem(): MenuItem {
  const st = saveStatus();
  return { icon: "cloud", label: st.label, right: st.right, tone: st.tone, run: () => (st.tone === "todo" ? openSaveSheet() : requestSync()) };
}

/** #370 Ouvre le classement face-à-face (un seul écran, sans onglets). */
function openRanking() {
  void import("./leaderboard").then((m) => m.openLeaderboard());
}

/** #300 Menu de l'avatar hors partie : chaque entrée mène à un écran court. */
export function homeMenu(): MenuItem[] {
  const st = unseenStickerCount();
  const s = gridTotals();
  return [
    saveItem(),
    { icon: "person", label: "Mon profil", run: () => (location.hash = "#/profil") },
    { icon: "tag", label: "Stickers", badge: st ? `+${st}` : undefined, run: () => (location.hash = "#/stickers") },
    { icon: "graph", label: "Stats", right: `${s.done}/${s.all}`, run: () => (location.hash = "#/stats") },
    { icon: "bar-chart", label: "Classement", run: openRanking },
    helpItem(),
    { icon: "gear", label: "Réglages", run: () => (location.hash = "#/reglages") },
  ];
}

/** Repeint les avatars après une promotion (anneau, badge, libellé), avec ou sans lueur. */
export const refreshAvatars = (glow = false) => repaint(glow);

/** Barre de l'accueil : son et pastille du profil, alignés à droite (#300 git help passe dans le menu). */
export function homeBar(mute: HTMLElement, pill?: HTMLElement): HTMLElement {
  return h(
    "header",
    { class: "appnav" },
    h("span", { class: "sp" }),
    pill ?? null,
    saveSlot(),
    capsule(mute, profileButton(homeMenu)),
  );
}

/** #304 Capsule de la barre du haut : son | profil. Deux boutons séparés ; la capsule n'est qu'un décor. */
export function capsule(mute: HTMLElement | null, profile: HTMLElement): HTMLElement {
  return h("div", { class: "ab-cap" }, mute, mute ? h("span", { class: "ab-sep", "aria-hidden": "true" }) : null, profile);
}

/** Autres écrans (Notions, profil, patch notes) : ‹ vers l'accueil, titre, son, avatar. */
export function screenBar(title: string | (Node | string)[], mute: HTMLElement | null = null, back = "#/", sub?: string): HTMLElement {
  return h(
    "header",
    { class: "appnav" },
    h("a", { class: "back nav-b", href: back, "aria-label": back === "#/" ? "Retour à l'accueil" : "Retour" }, "‹"),
    h("div", { class: "nav-ttl" }, h("span", { class: "nav-t" }, ...[title].flat()), sub ? h("span", { class: "nav-s" }, sub) : null),
    saveSlot(),
    capsule(mute, avatarButton(homeMenu)),
  );
}
