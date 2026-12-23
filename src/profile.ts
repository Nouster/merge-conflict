// Profil du joueur : pseudo et avatar, gardés dans le navigateur (à part pour le site develop).
import { h } from "./dom";
import { pseudoRefusal } from "./pseudocore";
import BLOCKLIST from "./pseudo-blocklist.json";
import { IS_DEVELOP } from "./env";
import { sound } from "./audio";
import { muteButton } from "./mute";
import { latestVersion } from "./patchnotes";
import { getPrefs, setPrefs } from "./settings";
import { reducedMotion } from "./fx";
import { rollAt, rollFrom, type Seen } from "./seencore";
import { loadOnboarding, saveOnboarding } from "./onboarding";
import { GRIDS, THEMES } from "./config";
import { fichesOf } from "./fiche";
import { isNotionUnlocked, resetNotions } from "./notions";
import { loadProgress, resetProgress } from "./storage";
import { checksLabel } from "./checks";
import { careerCard, rankPill, resetGrade } from "./grades";
import { badgesCard, resetBadges } from "./badges";
import { resetDefis } from "./defis";
import { resetNgraph } from "./ngraph";
import { resetTitles } from "./title";
import { askNotificationPermission, resetHotfix } from "./hotfix";
import { resetWordHistory } from "./wordhistory";
import { countReset, resetsAccount, signedIn, stamp } from "./syncstate";
import { requestSync, saveRow, signOutRow } from "./saveui";

const KEY = IS_DEVELOP ? "merge-conflict:develop:profile:v1" : "merge-conflict:profile:v1";
/** #300 Valeurs vues à la dernière visite (tuiles de Stats, jauge de grade du profil). */
const SEEN_KEY = IS_DEVELOP ? "merge-conflict:develop:seen-values:v1" : "merge-conflict:seen-values:v1";

function loadSeen(): Seen | null {
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    return raw === null ? null : (JSON.parse(raw) as Seen);
  } catch {
    return null;
  }
}

function saveSeen(patch: Seen) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify({ ...loadSeen(), ...patch }));
  } catch {
    /* navigation privée */
  }
}

/** git reset --hard : plus rien de vu, rien ne défile à la prochaine visite. */
function resetSeen() {
  try {
    localStorage.removeItem(SEEN_KEY);
  } catch {
    /* navigation privée */
  }
}

export const NAME_MAX = 20;
/** Nom par défaut, comme le compte GitHub qui remplace un auteur inconnu. */
export const DEFAULT_NAME = "ghost";
export const AVATAR_SIZE = 128;

export interface Profile {
  name: string;
  avatar?: string; // data URL, 128 × 128
}

export function getProfile(): Profile {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Profile>;
    return { name: typeof v.name === "string" ? cleanName(v.name) : "", avatar: typeof v.avatar === "string" && v.avatar.startsWith("data:image/") ? v.avatar : undefined };
  } catch {
    return { name: "" };
  }
}

function save(p: Profile) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* navigation privée ou stockage plein : le profil reste pour cette visite */
  }
}

/** Espaces en trop retirés, 20 caractères au plus (un emoji compte pour un). */
export const cleanName = (s: string) => [...s.replace(/\s+/g, " ").trim()].slice(0, NAME_MAX).join("");

export const setName = (name: string) => (save({ ...getProfile(), name: cleanName(name) }), stamp("name"));
export const setAvatar = (avatar: string | undefined) => (save({ ...getProfile(), avatar }), stamp("avatar"));

/** Le pseudo affiché : celui du joueur, sinon « ghost ». */
export const playerName = () => getProfile().name || DEFAULT_NAME;

/** Le pseudo en nom de branche git : sans accents ni espaces (« Zoé Martin » → « Zoe-Martin »). */
export const branchName = () =>
  playerName()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w.-]+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "") || DEFAULT_NAME;

function hash(s: string) {
  let x = 2166136261;
  for (const ch of s) {
    x ^= ch.codePointAt(0)!;
    x = Math.imul(x, 16777619);
  }
  return x >>> 0;
}

/** Identicon façon GitHub : motif 5 × 5 symétrique et couleur tirés du pseudo. */
export function identicon(name: string): SVGSVGElement {
  const x = hash(name);
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "-1 -1 7 7");
  svg.setAttribute("class", "identicon");
  svg.setAttribute("aria-hidden", "true");
  const fill = `hsl(${x % 360} 62% 58%)`;
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 5; c++) {
      if (!((x >> (r * 3 + (c < 3 ? c : 4 - c))) & 1)) continue;
      const rect = document.createElementNS(ns, "rect");
      Object.entries({ x: c, y: r, width: 1.02, height: 1.02, fill }).forEach(([k, v]) => rect.setAttribute(k, String(v)));
      svg.append(rect);
    }
  return svg;
}

/** Avatar rond : l'image du joueur, sinon son identicon. */
export function avatar(size: number, p: Profile = getProfile()) {
  const box = h("span", { class: "avatar", style: `--s: ${size}px` });
  if (p.avatar) box.append(h("img", { src: p.avatar, alt: "", width: size, height: size }));
  else box.append(identicon(p.name || DEFAULT_NAME));
  return box;
}

/** Image choisie par le joueur : recadrée au centre en carré et réduite à 128 px (quelques Ko). */
export async function resizeAvatar(file: Blob): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    if (!side) throw new Error("image vide");
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = AVATAR_SIZE;
    const ctx = canvas.getContext("2d")!;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, AVATAR_SIZE, AVATAR_SIZE);
    const webp = canvas.toDataURL("image/webp", 0.85);
    return webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Pastille du header : avatar et pseudo, vers la page de profil. */
export function profileChip(opts: { mute?: boolean } = {}): HTMLElement {
  const p = getProfile();
  // #170 le grade est une pastille à côté du lien (un bouton ne peut pas être dans un lien)
  return h(
    "span",
    { class: "me-wrap" },
    opts.mute ? muteButton() : null, // #203 sur l'accueil
    h("a", { class: "me-chip", href: "#/profil", "aria-label": `Profil de ${p.name || DEFAULT_NAME}` }, avatar(28, p), h("span", { class: "me-name" }, p.name || DEFAULT_NAME)),
    rankPill(),
  );
}

/** Tant que le pseudo n'est pas choisi : le message de git quand l'auteur est inconnu. */
export function identityNotice() {
  if (getProfile().name) return null;
  return h(
    "div",
    { class: "identity", role: "note" },
    h("p", {}, h("strong", {}, "Author identity unknown"), h("br"), "*** Please tell me who you are."),
    h("a", { class: "btn primary", href: "#/profil" }, "git config user.name"),
  );
}

/** Page de profil, présentée comme un ~/.gitconfig. */
export function profilePage(): HTMLElement {
  const p = getProfile();
  const avatarBox = h("div", { class: "pf-avatar" }, avatar(96, p));
  const chipName = () => document.querySelectorAll<HTMLElement>(".pf-preview-name").forEach((el) => (el.textContent = playerName()));
  const count = h("span", { class: "pf-count", "aria-live": "polite" }, `${[...p.name].length}/${NAME_MAX}`);
  const input = h("input", {
    id: "pf-name",
    class: "pf-input",
    type: "text",
    maxlength: NAME_MAX * 2, // un emoji peut compter double pour le navigateur : la limite réelle est faite à la main
    placeholder: DEFAULT_NAME,
    autocomplete: "nickname",
    spellcheck: "false",
    value: p.name,
  });
  input.addEventListener("input", () => {
    const chars = [...input.value];
    if (chars.length > NAME_MAX) input.value = chars.slice(0, NAME_MAX).join("");
    const n = [...input.value].length;
    count.textContent = `${n}/${NAME_MAX}`;
    count.classList.toggle("max", n >= NAME_MAX);
    setName(input.value);
    refreshAvatar();
    chipName();
  });
  input.addEventListener("blur", () => (input.value = getProfile().name));
  // #346 Nom changé : le pseudo en ligne suit, seulement si le joueur a déjà un compte en ligne
  input.addEventListener("change", () => {
    if (storedHandle()) void import("./online").then((m) => m.syncPseudo()).catch(() => undefined);
  });
  input.addEventListener("input", () => document.querySelectorAll(".pf-author-name").forEach((el) => (el.textContent = playerName())));

  const file = h("input", { type: "file", accept: "image/*", class: "sr-only", id: "pf-file", tabindex: -1 });
  const pick = h("button", { type: "button", class: "btn", onclick: () => file.click() });
  const remove = h("button", { type: "button", class: "btn", onclick: () => (setAvatar(undefined), refreshAvatar()) }, "Retirer");
  const note = h("span", { class: "muted small pf-note" });
  const err = h("p", { class: "pf-err", role: "alert" });
  function refreshAvatar() {
    const now = getProfile();
    avatarBox.replaceChildren(avatar(96, now));
    pick.textContent = now.avatar ? "Changer" : "Choisir une image…";
    remove.hidden = !now.avatar;
    note.textContent = now.avatar ? "" : "identicon généré";
    document.querySelectorAll(".me-chip .avatar").forEach((el) => el.replaceWith(avatar(28, now)));
    document.querySelectorAll(".pf-author .avatar").forEach((el) => el.replaceWith(avatar(18, now)));
  }
  file.addEventListener("change", async () => {
    const f = file.files?.[0];
    file.value = "";
    if (!f) return;
    err.textContent = "";
    try {
      setAvatar(await resizeAvatar(f));
    } catch {
      err.textContent = "Impossible de lire cette image : essaie un PNG, un JPEG ou un WebP.";
    }
    refreshAvatar();
  });
  refreshAvatar();

  const user = h(
    "section",
    { class: "pf-card pf-user", "aria-labelledby": "pf-user" },
    h("h2", { id: "pf-user", class: "pf-sec" }, "[user]"),
    h(
      "div",
      { class: "pf-user-row" },
      avatarBox,
      h(
        "div",
        { class: "pf-fields" },
        h("div", { class: "pf-kv" }, h("label", { class: "pf-k", for: "pf-name" }, "name ="), input, count),
        h("div", { class: "pf-kv" }, h("span", { class: "pf-k" }, "avatar ="), pick, remove, note, file),
        err,
        h("p", { class: "muted small" }, "Image recadrée en carré, réduite à 128 px, gardée sur cet appareil."),
      ),
    ),
  );
  return h(
    "main",
    { class: "home profile" },
    h("p", { class: "pf-top" }, h("span", { class: "pf-file" }, "~/.gitconfig")),
    h("div", { class: "pf-one" }, user, gradeCard(), authorCard()),
  );
}

/** #300 Carrière : la jauge du tag en cours se remplit depuis la dernière visite. */
function gradeCard() {
  const prev = loadSeen();
  return careerCard((pct) => {
    saveSeen({ grade: pct });
    return rollFrom(prev, { grade: pct }).grade.from;
  });
}

/** #300 Écran Stickers : les stickers par branche ; un nouveau se décolle à l'ouverture. */
export function stickersPage(): HTMLElement {
  return h("main", { class: "home profile" }, h("div", { class: "pf-one" }, badgesCard()));
}

/** #300 Écran Stats : git shortlog --stats, les compteurs défilent depuis la dernière visite. */
export function statsPage(): HTMLElement {
  return h("main", { class: "home profile" }, h("div", { class: "pf-one" }, statsCard(true)));
}

/** #300 Écran Réglages : son, confort, aide, notifications, danger. */
export function settingsPage(): HTMLElement {
  return h("main", { class: "home profile" }, h("div", { class: "pf-one" }, ...settingsCards(), settingsFoot()));
}

/** #421 Bas des réglages : la politique de confidentialité (page statique, lisible sans le jeu) et la version. */
function settingsFoot() {
  const version = latestVersion();
  return h("p", { class: "muted small pf-foot" }, h("a", { href: "./confidentialite.html" }, "Confidentialité"), version ? ` · ${version}` : null);
}

/** Interrupteur accessible (role="switch"). */
function toggle(label: string, hint: string, get: () => boolean, set: (on: boolean) => void, aria = label) {
  const sw = h("button", { type: "button", class: "pf-switch", role: "switch", "aria-label": aria });
  const paint = () => sw.setAttribute("aria-checked", String(get()));
  sw.addEventListener("click", () => {
    set(!get());
    paint();
  });
  paint();
  return h("div", { class: "pf-set" }, h("div", {}, label, h("small", {}, hint)), sw);
}

/**
 * #173 Notifications d'incident : coupées par défaut. Les activer demande la permission du système ;
 * refusée, l'interrupteur revient sur « non ».
 */
function notificationsRow() {
  const row = toggle("Incidents en prod", "Être prévenu·e quand un hotfix tombe", () => getPrefs().notifications, (on) => {
    setPrefs({ notifications: on });
    if (!on) return;
    void askNotificationPermission().then((ok) => {
      if (ok) return;
      setPrefs({ notifications: false });
      row.querySelector(".pf-switch")?.setAttribute("aria-checked", "false");
    });
  }, "Notifications d'incident");
  return row;
}

const card = (id: string, title: string, ...rows: (HTMLElement | null)[]) =>
  h("section", { class: `pf-card pf-${id}`, "aria-labelledby": `pf-${id}` }, h("h2", { id: `pf-${id}`, class: "pf-sec" }, title), ...rows);

/** #300 Réglages : [son], [confort], [aide], [notifications], [danger]. */
function settingsCards() {
  return [
    card(
      "son",
      "[son]",
      toggle("Ambiance", "Musique lo-fi pendant la partie", () => sound.settings.ambiance, (on) => sound.set({ ambiance: on, asked: true })),
      toggle("Effets sonores", "Frappe, commits, merge…", () => sound.settings.effets, (on) => sound.set({ effets: on, asked: true })),
    ),
    card(
      "confort",
      "[confort]",
      toggle("Vibrations", "Sur les téléphones qui les gèrent", () => getPrefs().vibrations, (on) => setPrefs({ vibrations: on })),
      toggle("Animations réduites", "Moins d'effets à l'écran", () => getPrefs().reducedMotion, (on) => setPrefs({ reducedMotion: on })),
    ),
    // #300 venu de git help (git config advice.hints)
    card("aide", "[aide]", toggle("Bulles d'aide en partie", "Une bulle hint: la première fois qu'une mécanique arrive", () => !loadOnboarding().hintsOff, (on) => saveOnboarding({ hintsOff: !on }))),
    card("notifications", "[notifications]", notificationsRow()),
    onlineCard(),
    h("section", { class: "pf-card pf-danger-card", "aria-labelledby": "pf-danger" }, h("h2", { id: "pf-danger", class: "pf-sec" }, "[danger]"), resetRow()),
  ];
}

export interface Stats {
  grids: number;
  gridsTotal: number;
  stars: number;
  starsTotal: number;
  notions: number;
  notionsTotal: number;
  best: number;
  branches: { id: string; branch: string; color: string; levels: { level: number; title: string; stars: number; done: boolean }[] }[];
}

/** Statistiques du joueur, tirées de la progression et des notions gardées sur l'appareil. */
export function playerStats(): Stats {
  const progress = loadProgress();
  const open = THEMES.filter((t) => t.available);
  const notions = open.flatMap((t) => fichesOf(t.id).map((f) => isNotionUnlocked(t.id, f.mot)));
  const played = GRIDS.map((g) => progress[g.id]).filter(Boolean);
  return {
    grids: played.length,
    gridsTotal: GRIDS.length,
    stars: played.reduce((n, p) => n + p.stars, 0),
    starsTotal: GRIDS.length * 3,
    notions: notions.filter(Boolean).length,
    notionsTotal: notions.length,
    best: played.reduce((n, p) => Math.max(n, p.best), 0),
    branches: open.map((t) => ({
      id: t.id,
      branch: t.branch,
      color: t.color,
      levels: GRIDS.filter((g) => g.theme === t.id)
        .sort((a, b) => a.level - b.level)
        .map((g) => ({ level: g.level, title: g.title, stars: progress[g.id]?.stars ?? 0, done: Boolean(progress[g.id]) })),
    })),
  };
}

/** git shortlog --stats : chiffres clés et une case par niveau, plus verte avec les checks. */
function statsCard(roll = false) {
  const s = playerStats();
  const now = { grids: s.grids, stars: s.stars, notions: s.notions };
  const from = rollFrom(roll ? loadSeen() : null, now);
  if (roll) saveSeen(now);
  const tile = (value: string, label: string, cls: string) => h("div", { class: `pf-tile ${cls}` }, h("strong", {}, value), h("span", {}, label));
  // #300 « 9/18 » : le nombre défile depuis la dernière visite (1,2 s) ; le texte final est posé tout de suite pour les lecteurs d'écran
  const rolling = (k: keyof typeof now, total: number, label: string, cls: string) => {
    const el = tile(`${now[k]}/${total}`, label, cls);
    const { from: a, to: b } = from[k];
    if (a === b || reducedMotion()) return el;
    const strong = el.querySelector("strong")!;
    strong.setAttribute("aria-label", `${b}/${total}`);
    const num = h("span", { class: "roll", "aria-hidden": "true" }, String(a));
    strong.replaceChildren(num, h("span", { "aria-hidden": "true" }, `/${total}`));
    const t0 = performance.now();
    const step = (t: number) => {
      const k2 = (t - t0) / 1200;
      num.textContent = String(rollAt(a, b, k2));
      if (k2 < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    return el;
  };
  return h(
    "section",
    { class: "pf-card pf-stats", "aria-labelledby": "pf-stats" },
    h("h2", { id: "pf-stats", class: "pf-sec" }, "git shortlog --stats"),
    h(
      "div",
      { class: "pf-tiles" },
      rolling("grids", s.gridsTotal, "grilles terminées", "t-grids"),
      rolling("stars", s.starsTotal, "checks", "t-stars"),
      rolling("notions", s.notionsTotal, "notions débloquées", "t-notions"),
      tile(s.best.toLocaleString("fr-FR"), "meilleur score", "t-best"),
      roll ? tile("—", "série de la grille du jour", "t-soon") : null,
    ),
    h(
      "div",
      { class: "pf-contrib" },
      ...s.branches.map((b) =>
        h(
          "div",
          { class: "pf-crow", "data-theme": b.id },
          h("span", { class: "pf-cname" }, h("i", { style: `background: ${b.color}` }), b.branch),
          ...b.levels.map((l) =>
            h("span", {
              class: `pf-sq s${l.stars}${l.done ? " done" : ""}`,
              title: `Niveau ${l.level} · ${l.title} : ${l.done ? checksLabel(l.stars) : "pas encore joué"}`,
              "aria-label": `${b.branch} niveau ${l.level} : ${l.done ? checksLabel(l.stars) : "pas encore joué"}`,
              role: "img",
            }),
          ),
        ),
      ),
    ),
    h("p", { class: "muted small" }, "Une case par niveau, plus verte avec les checks, comme les contributions GitHub."),
  );
}

// develop : v2 depuis #401, le compte v1 appartenait au projet Supabase de production
export const ONLINE_KEY = IS_DEVELOP ? "merge-conflict:develop:online:v2" : "merge-conflict:online:v1";

/** pseudo#tag gardé sur l'appareil, sans charger le client en ligne. */
function storedHandle(): string | null {
  try {
    const s = JSON.parse(localStorage.getItem(ONLINE_KEY) ?? "{}") as { pseudo?: string; tag?: string };
    return s.pseudo && s.tag ? `${s.pseudo}#${s.tag}` : null;
  } catch {
    return null;
  }
}

/**
 * #346 Réglages · données en ligne : pseudo#tag (compte anonyme créé sans rien demander),
 * et « Supprimer mes données en ligne » avec confirmation (alertdialog).
 */
function onlineCard() {
  const value = h("span", { class: "pf-online-handle", "aria-live": "polite" }, storedHandle() ?? "…");
  // #356 Nom refusé en ligne : le joueur reste ghost, on lui dit pourquoi (message court)
  const name = getProfile().name;
  const refusal = name ? pseudoRefusal(name, BLOCKLIST) : null;
  const why = refusal
    ? h(
        "p",
        { class: "pf-online-why" },
        "Ce nom ne peut pas être utilisé en ligne : tu apparais en ghost. ",
        h("a", { href: "#/profil" }, "Changer de nom"),
      )
    : null;
  const out = h("p", { class: "pf-online-out", role: "status" });
  const del = h("button", { type: "button", class: "btn pf-online-del" }, "Supprimer mes données en ligne");
  const online = () => import("./online");
  void online()
    .then((m) => m.ensureAccount())
    .then((hd) => (value.textContent = hd ?? "—"))
    .catch(() => (value.textContent = storedHandle() ?? "hors ligne"));

  let dialog: HTMLElement | null = null;
  const close = () => {
    dialog?.remove();
    dialog = null;
    del.focus();
  };
  del.addEventListener("click", () => {
    if (dialog) return;
    const cancel = h("button", { type: "button", class: "btn", onclick: close }, "Annuler");
    const confirm = h("button", { type: "button", class: "btn pf-online-go" }, "Supprimer");
    confirm.addEventListener("click", () => {
      confirm.setAttribute("disabled", "");
      void online()
        .then((m) => m.deleteOnlineData())
        .then(() => {
          value.textContent = "—";
          out.textContent = "Données en ligne supprimées. Ta progression locale reste.";
          out.classList.remove("ko");
        })
        .catch(async (e) => {
          const expired = e instanceof (await online()).SessionExpired;
          out.textContent = expired
            ? "Session expirée : rien n'a été supprimé. Reconnecte-toi, puis recommence."
            : "Serveur injoignable : rien n'a été supprimé. Réessaie plus tard.";
          out.classList.add("ko");
        })
        .finally(close);
    });
    dialog = h(
      "div",
      { class: "pf-online-confirm", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "pf-del-t", "aria-describedby": "pf-del-d" },
      h("strong", { id: "pf-del-t" }, "Supprimer tes données en ligne\u00a0?"),
      h("p", { id: "pf-del-d" }, `Ton pseudo, tes runs, tes duels${signedIn() ? " et ta sauvegarde" : ""} seront effacés du serveur. Ta progression locale reste.`),
      h("div", { class: "pf-reset-btns" }, cancel, confirm),
    );
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    del.after(dialog);
    cancel.focus();
  });

  return card(
    "online",
    "[données en ligne]",
    saveRow(),
    signOutRow(),
    h("div", { class: "pf-set" }, h("div", {}, "Pseudo", h("small", {}, "Ton nom de profil, suivi d'un numéro tiré au sort")), value),
    why,
    h("div", { class: "pf-online-danger" }, del, h("small", {}, "Efface tes données en ligne. Ta progression locale reste."), out),
  );
}

/** git reset --hard : efface la progression après confirmation, garde le profil et les réglages. */
function resetRow() {
  const btn = h("button", { type: "button", class: "btn pf-reset" }, "git reset --hard");
  const cancel = h("button", { type: "button", class: "btn", hidden: true }, "Annuler");
  const out = h("p", { class: "pf-reset-out", role: "status" });
  let armed = false;
  const paint = () => {
    btn.textContent = armed ? (resetsAccount() ? "Confirmer : tout effacer sur tous tes appareils" : "Confirmer : tout effacer") : "git reset --hard";
    btn.classList.toggle("armed", armed);
    cancel.hidden = !armed;
  };
  btn.addEventListener("click", () => {
    if (!armed) {
      armed = true;
      out.textContent = "";
      paint();
      return;
    }
    resetProgress();
    resetNotions();
    resetGrade();
    resetBadges();
    resetHotfix();
    resetWordHistory();
    resetDefis();
    resetNgraph();
    resetTitles();
    resetSeen();
    countReset(); // #405 remise à zéro sur tous les appareils
    void requestSync(false);
    armed = false;
    paint();
    out.textContent = "HEAD is now at 0000000 Initial commit · progression effacée.";
  });
  cancel.addEventListener("click", () => {
    armed = false;
    paint();
  });
  return h(
    "div",
    { class: "pf-set pf-danger" },
    h("div", {}, "Réinitialiser la progression", h("small", {}, `Records, checks et notions${resetsAccount() ? ", sur tous tes appareils" : ""}. Ton profil et tes réglages restent.`)),
    h("div", { class: "pf-reset-btns" }, cancel, btn),
    out,
  );
}

/** git log --author : aperçu d'un commit signé du pseudo du joueur. */
function authorCard() {
  return h(
    "section",
    { class: "pf-card pf-log", "aria-labelledby": "pf-log" },
    h("h2", { id: "pf-log", class: "pf-sec" }, "git log --author"),
    h(
      "div",
      { class: "pf-logbox" },
      h("div", { class: "pf-hash" }, "commit a1b2c3d"),
      h("div", { class: "pf-author" }, "Author: ", avatar(18), h("span", { class: "pf-author-name" }, playerName())),
      h("div", { class: "pf-msg" }, "feat(poo): HERITAGE"),
    ),
    h("p", { class: "muted small" }, "Dans le git log de chaque partie, tes commits sont signés de ton pseudo."),
  );
}
