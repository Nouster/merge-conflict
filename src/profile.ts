// Profil du joueur : pseudo et avatar, gardés dans le navigateur (à part pour le site develop).
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { sound } from "./audio";
import { getPrefs, setPrefs } from "./settings";

const KEY = IS_DEVELOP ? "merge-conflict:develop:profile:v1" : "merge-conflict:profile:v1";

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

export const setName = (name: string) => save({ ...getProfile(), name: cleanName(name) });
export const setAvatar = (avatar: string | undefined) => save({ ...getProfile(), avatar });

/** Le pseudo affiché : celui du joueur, sinon « ghost ». */
export const playerName = () => getProfile().name || DEFAULT_NAME;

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
export function profileChip() {
  const p = getProfile();
  return h("a", { class: "me-chip", href: "#/profil", "aria-label": `Profil de ${p.name || DEFAULT_NAME}` }, avatar(28, p), h("span", { class: "me-name" }, p.name || DEFAULT_NAME));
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
    h("p", { class: "pf-top" }, h("a", { class: "back", href: "#/" }, "← Accueil"), h("span", { class: "pf-file" }, "~/.gitconfig")),
    h("div", { class: "pf-grid" }, h("div", { class: "pf-col" }, user), h("div", { class: "pf-col" }, settingsCard())),
  );
}

/** Interrupteur accessible (role="switch"). */
function toggle(label: string, hint: string, get: () => boolean, set: (on: boolean) => void) {
  const sw = h("button", { type: "button", class: "pf-switch", role: "switch", "aria-label": label });
  const paint = () => sw.setAttribute("aria-checked", String(get()));
  sw.addEventListener("click", () => {
    set(!get());
    paint();
  });
  paint();
  return h("div", { class: "pf-set" }, h("div", {}, label, h("small", {}, hint)), sw);
}

/** [core] : son, vibrations, animations réduites. */
function settingsCard() {
  return h(
    "section",
    { class: "pf-card pf-core", "aria-labelledby": "pf-core" },
    h("h2", { id: "pf-core", class: "pf-sec" }, "[core]"),
    toggle("Ambiance", "Musique lo-fi pendant la partie", () => sound.settings.ambiance, (on) => sound.set({ ambiance: on, asked: true })),
    toggle("Effets sonores", "Frappe, commits, merge…", () => sound.settings.effets, (on) => sound.set({ effets: on, asked: true })),
    toggle("Vibrations", "Sur les téléphones qui les gèrent", () => getPrefs().vibrations, (on) => setPrefs({ vibrations: on })),
    toggle("Animations réduites", "Moins d'effets à l'écran", () => getPrefs().reducedMotion, (on) => setPrefs({ reducedMotion: on })),
  );
}
