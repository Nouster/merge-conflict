// Le profil gardé sur l'appareil (pseudo, avatar, look), sans écran : lu aussi par le Setup (#552).
import { IS_DEVELOP } from "./env";
import { stamp } from "./syncstate";

const KEY = IS_DEVELOP ? "merge-conflict:develop:profile:v1" : "merge-conflict:profile:v1";
export const NAME_MAX = 20;

export interface Profile {
  name: string;
  avatar?: string; // data URL, 128 × 128
  /** #552 Look choisi dans le profil (« none » : aucun) ; absent tant que le joueur n'a pas choisi. */
  look?: string;
  /** #552 Dernier univers gagné branché en entier : le look de qui n'a pas choisi. */
  autoLook?: string;
}

export function getProfile(): Profile {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Profile>;
    const text = (x: unknown) => (typeof x === "string" ? x : undefined);
    return { name: cleanName(text(v.name) ?? ""), avatar: text(v.avatar)?.startsWith("data:image/") ? v.avatar : undefined, look: text(v.look), autoLook: text(v.autoLook) };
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

export const setLook = (look: string) => (save({ ...getProfile(), look }), stamp("look"));
export const setAutoLook = (autoLook: string) => (save({ ...getProfile(), autoLook }), stamp("autoLook"));
/** git reset --hard : les univers se reverrouillent, leurs looks partent avec. */
export const clearLooks = () => save({ ...getProfile(), look: undefined, autoLook: undefined });
