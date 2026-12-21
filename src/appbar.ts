// #239 Barre du haut façon app : avatar à l'anneau du grade, menu du profil, bulle de promotion en partie.
import { h } from "./dom";
import { octicon, type Octicon } from "./octicons";
import { GRADES, gradeState } from "./grades";
import { avatar, DEFAULT_NAME, getProfile, playerStats } from "./profile";
import { reducedMotion } from "./fx";
import { hasNew, openHelp } from "./help";
import { HELP_CHANGE } from "./onboarding";
import { unseenStickerCount } from "./badges";
import { latestVersion } from "./patchnotes";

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
      { class: "ab-mi", type: "button", role: "menuitem", tabindex: "-1" },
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
      avatar(40),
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
  el.textContent = prefix;
  el.append("v");
  nums.forEach((d, i) => {
    if (i) el.append(".");
    const up = old && old[i] !== d && !reducedMotion();
    if (!up) return el.append(d);
    const span = h("span", { class: "dg up" }, d);
    window.setTimeout(() => span.classList.remove("up"), 900);
    el.append(span);
  });
}

/** Avatar 34 px dans une cible de 48 px, anneau couleur du grade et badge de la version (v2.0.0). */
export function avatarButton(items: () => MenuItem[]): HTMLElement {
  const g = gradeInfo();
  const tag = h("span", { class: "ab-gt" });
  setVersion(tag, "", g.tag);
  const btn = h(
    "button",
    { class: "ab-av", type: "button", style: `--g: ${g.color}`, "aria-label": avatarLabel(), "aria-haspopup": "menu", "aria-expanded": "false" },
    avatar(34),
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
    avatar(32),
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
export function promoBubble(gradeName: string, gradeTag: string, color: string): boolean {
  const btn = [...document.querySelectorAll<HTMLElement>(".game .ab-av")].find((b) => b.isConnected && b.getClientRects().length);
  if (!btn) return false;
  repaint(true);
  document.querySelector(".ab-bub")?.remove();
  const r = btn.getBoundingClientRect();
  const bub = h(
    "div",
    { class: "ab-bub", role: "status", style: `--g: ${color}; top: ${Math.round(r.bottom + 8)}px; right: ${Math.max(8, Math.round(innerWidth - r.right))}px` },
    "⬆ Promu ",
    h("b", {}, `${gradeName} · ${gradeTag}`),
  );
  document.body.append(bub);
  window.setTimeout(() => bub.remove(), 4000);
  return true;
}

/** #300 Entrée git help du menu : ouvre la fenêtre git help (avec git init --replay), point doré si nouveau. */
export const helpItem = (): MenuItem => ({ icon: "question", label: "git help", dot: hasNew(), run: () => openHelp(document.querySelector<HTMLElement>(".ab-av, .ab-me") ?? undefined) });

/** #366 Rang général affiché à droite de « Classement » (« 12e ») : gardé en mémoire, rafraîchi à l'ouverture du menu si le joueur a déjà un compte en ligne. */
let rank = 0;
const rankText = () => {
  void refreshRank();
  return rank ? `${rank}${rank === 1 ? "er" : "e"}` : undefined;
};
async function refreshRank() {
  try {
    const online = await import("./online");
    if (!online.onlineHandle()) return;
    const me = (await online.fetchScope(null, "score")).find((r) => r.isMe);
    if (!me) return;
    rank = me.rank;
    const t = `${rank}${rank === 1 ? "er" : "e"}`;
    for (const b of document.querySelectorAll<HTMLElement>(".ab-menu .ab-mi")) {
      if (b.textContent?.startsWith("Classement") && !b.querySelector(".ab-r")) b.append(h("span", { class: "ab-r" }, t));
      else if (b.textContent?.startsWith("Classement")) b.querySelector(".ab-r")!.textContent = t;
    }
  } catch {
    /* hors ligne : pas de rang */
  }
}
/** #366 Ouvre le classement sur l'onglet Général (Duels est à un tap). */
function openGeneralRanking() {
  void Promise.all([import("./leaderboard"), import("./config")]).then(([m, c]) => m.openLeaderboard(c.ALL_GRIDS[0], { scope: "overall" }));
}

/** #300 Menu de l'avatar hors partie : chaque entrée mène à un écran court. */
export function homeMenu(): MenuItem[] {
  const st = unseenStickerCount();
  const s = playerStats();
  const v = latestVersion();
  return [
    { icon: "person", label: "Mon profil", run: () => (location.hash = "#/profil") },
    { icon: "tag", label: "Stickers", badge: st ? `+${st}` : undefined, run: () => (location.hash = "#/stickers") },
    { icon: "graph", label: "Stats", right: `${s.grids}/${s.gridsTotal}`, run: () => (location.hash = "#/stats") },
    { icon: "bar-chart", label: "Classement", right: rankText(), run: openGeneralRanking },
    { icon: "book", label: "Notions", run: () => (location.hash = "#/notions") },
    helpItem(),
    { icon: "gear", label: "Réglages", run: () => (location.hash = "#/reglages") },
    { icon: "note", label: "Patch notes", right: v, run: () => (location.hash = "#/patch-notes") },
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
    capsule(mute, profileButton(homeMenu)),
  );
}

/** #304 Capsule de la barre du haut : son | profil. Deux boutons séparés ; la capsule n'est qu'un décor. */
export function capsule(mute: HTMLElement | null, profile: HTMLElement): HTMLElement {
  return h("div", { class: "ab-cap" }, mute, mute ? h("span", { class: "ab-sep", "aria-hidden": "true" }) : null, profile);
}

/** Autres écrans (Notions, profil, patch notes) : ‹ vers l'accueil, titre, son, avatar. */
export function screenBar(title: string, mute: HTMLElement | null = null): HTMLElement {
  return h(
    "header",
    { class: "appnav" },
    h("a", { class: "back nav-b", href: "#/", "aria-label": "Retour à l'accueil" }, "‹"),
    h("div", { class: "nav-ttl" }, h("span", { class: "nav-t" }, title)),
    capsule(mute, avatarButton(homeMenu)),
  );
}
