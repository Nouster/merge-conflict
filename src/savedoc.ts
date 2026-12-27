// #405 La progression de l'appareil ↔ le document sauvegardé (#404). localStorage reste la copie de travail :
// `collect` la lit d'un bloc, `apply` y écrit une sauvegarde fusionnée. Les clés sont celles des modules qui les gèrent.
import { loadDefis, saveDefis } from "./defis";
import { parseDefis } from "./defiscore";
import { IS_DEVELOP } from "./env";
import type { HotfixState } from "./hotfixcore";
import { applyPrefs, getPrefs, setPrefs } from "./settings";
import { SAVE_SCHEMA, canonical, capPaused, parseSaveDoc, type Choices, type Latest, type SaveDoc } from "./synccore";
import { forgetSync, loadSync, lsKey, readJson, saveSync, writeJson, type StampKey } from "./syncstate";
import { storedSetup, writeStoredSetup } from "./setupkit";
import { applyExams, applyPaused, clearGridSaves, collectPaused, loadHistory, loadRefusals, saveHistory, syncPointsSeen } from "./storage";

const obj = (x: unknown): Record<string, unknown> => (x && typeof x === "object" && !Array.isArray(x) ? (x as Record<string, unknown>) : {});
const get = (name: string) => readJson<unknown>(name, null);

const rawText = (name: string): string | null => {
  try {
    return localStorage.getItem(lsKey(name));
  } catch {
    return null;
  }
};
const writeText = (name: string, value: string) => {
  try {
    localStorage.setItem(lsKey(name), value);
  } catch {
    /* navigation privée */
  }
};

const removeKey = (name: string) => {
  try {
    localStorage.removeItem(lsKey(name));
  } catch {
    /* navigation privée */
  }
};

/** La progression de cet appareil, prête à être fusionnée ou envoyée. */
export function collect(): SaveDoc {
  const { stamps, resets } = loadSync();
  const profile = obj(get("profile:v1"));
  const prefs = getPrefs();
  const help = obj(get("onboarding:v1"));
  const defis = loadDefis();
  // Un choix jamais daté (fait avant la synchro) part avec la date 0, et seulement s'il n'est pas à sa valeur par défaut
  const choice = <T>(key: StampKey, v: T, isDefault: boolean): Latest<T> | undefined => (key in stamps ? { v, at: stamps[key] } : isDefault ? undefined : { v, at: 0 });
  const name = typeof profile.name === "string" ? profile.name : "";
  const avatar = typeof profile.avatar === "string" ? profile.avatar : null;
  const look = typeof profile.look === "string" ? profile.look : "";
  const autoLook = typeof profile.autoLook === "string" ? profile.autoLook : "";
  const head = rawText("head:v1");
  const choices: Choices = {
    name: choice("name", name, !name),
    avatar: choice("avatar", avatar, !avatar),
    look: look ? choice("look", look, false) : undefined,
    autoLook: autoLook ? choice("autoLook", autoLook, false) : undefined,
    vibrations: choice("vibrations", prefs.vibrations, prefs.vibrations),
    reducedMotion: choice("reducedMotion", prefs.reducedMotion, !prefs.reducedMotion),
    hintsOff: choice("hintsOff", help.hintsOff === true, help.hintsOff !== true),
    ...(head ? { head: { v: head, at: stamps.head ?? 0 } } : {}),
  };
  const headBy = Object.fromEntries(Object.entries(obj(get("head-by:v1"))).map(([t, v]) => [t, { v, at: stamps[`head:${t}`] ?? 0 }]));
  const parsed = parseSaveDoc({
    schema: SAVE_SCHEMA,
    resets,
    grids: get("progress:v1"),
    unlocked: get("notions:v1"),
    read: get("notions-read:v1"),
    words: get("word-history:v1"),
    grade: Number(rawText("grade-seen:v2") ?? -1),
    cards: defis.cards,
    counts: defis.counts,
    cardHints: { hinted: defis.hinted, failNoted: defis.failNoted },
    hotfix: get("hotfix:v1"),
    seen: {
      tracks: get("tracks:v1"),
      tips: help.tips,
      met: help.met,
      helpRead: help.read,
      titles: get("titles-seen:v1"),
      merges: get("ngraph-merged:v1"),
      full: get("notions-full:v1"),
      stickers: get("badges-seen:v1"),
    },
    init: help.init,
    choices,
    headBy,
    history: loadHistory(),
    setup: storedSetup(),
    pending: collectPaused(),
    exams: loadRefusals(),
  });
  if (parsed.status !== "ok") throw new Error("progression illisible");
  return { ...parsed.save, pending: capPaused(parsed.save.pending) };
}

/** Écrit une sauvegarde fusionnée sur l'appareil. Volume, notifications et branches pliées ne bougent pas. */
export function apply(doc: SaveDoc) {
  const before = loadSync();
  if (doc.resets > before.resets) clearGridSaves(); // remise à zéro faite ailleurs : une grille entamée n'a plus de sens
  // Les grilles arrivées d'un autre appareil sont déjà jouées : l'accueil ne rejoue pas leur animation
  const local = obj(get("progress:v1"));
  const seen = obj(get("home-seen:v1"));
  const homeSeen = Object.fromEntries(Object.entries(doc.grids).flatMap(([id, g]) => (canonical(local[id]) === canonical(g) ? (seen[id] ? [[id, seen[id]]] : []) : [[id, g]])));
  writeJson("home-seen:v1", homeSeen);
  applyPaused(doc.pending);
  applyExams(doc.exams, doc.grade);
  syncPointsSeen(doc.grids);
  saveHistory(doc.history);
  writeStoredSetup(doc.setup);
  writeJson("progress:v1", doc.grids);
  writeJson("notions:v1", doc.unlocked);
  writeJson("notions-read:v1", doc.read);
  writeJson("word-history:v1", doc.words);
  writeText("grade-seen:v2", String(doc.grade));
  saveDefis(parseDefis({ cards: doc.cards, counts: doc.counts, me: loadDefis().me, ...doc.cardHints })); // l'appareil garde son identifiant
  if (doc.hotfix) writeJson("hotfix:v1", doc.hotfix satisfies HotfixState);
  writeJson("tracks:v1", doc.seen.tracks);
  writeJson("titles-seen:v1", doc.seen.titles);
  writeJson("ngraph-merged:v1", doc.seen.merges);
  writeJson("notions-full:v1", doc.seen.full);
  writeJson("badges-seen:v1", doc.seen.stickers);

  const c = doc.choices;
  const profile = obj(get("profile:v1"));
  writeJson("profile:v1", { ...profile, look: c.look?.v, autoLook: c.autoLook?.v, ...(c.name ? { name: c.name.v } : {}), ...(c.avatar ? { avatar: c.avatar.v ?? undefined } : {}) });
  setPrefs({ ...(c.vibrations ? { vibrations: c.vibrations.v } : {}), ...(c.reducedMotion ? { reducedMotion: c.reducedMotion.v } : {}) });
  applyPrefs();
  const help = obj(get("onboarding:v1"));
  writeJson("onboarding:v1", { ...help, ...(doc.init ? { init: doc.init } : {}), tips: doc.seen.tips, met: doc.seen.met, read: doc.seen.helpRead, ...(c.hintsOff ? { hintsOff: c.hintsOff.v } : {}) });
  if (c.head) writeText("head:v1", c.head.v);
  else removeKey("head:v1"); // remise à zéro faite ailleurs
  writeJson("head-by:v1", Object.fromEntries(Object.entries(doc.headBy).map(([t, h]) => [t, h.v])));

  const stamps: Record<string, number> = {};
  for (const [k, v] of Object.entries(c)) if (v && v.at) stamps[k] = v.at;
  for (const [t, h] of Object.entries(doc.headBy)) if (h.at) stamps[`head:${t}`] = h.at;
  saveSync({ resets: doc.resets, stamps });
}

/** #406 L'appareil avant sa première fusion avec un compte : il en prend le compteur de remises à zéro et le nom. */
export const joining = (local: SaveDoc, account: SaveDoc): SaveDoc => ({
  ...local,
  resets: account.resets,
  choices: { ...local.choices, ...(account.choices.name ? { name: account.choices.name } : {}) },
});

/** #406 « Garder seulement mon compte » : la progression de l'appareil laisse la place à celle du compte. */
export function replaceBy(doc: SaveDoc) {
  clearGridSaves();
  // #684 les compteurs partent avec l'identifiant de l'appareil : il en prend un nouveau, ses prochaines réponses comptent toutes
  for (const name of ["defis:v1", "defis:v2", "profile:v1", "hotfix:v1", "home-seen:v1", "head-shown:v1", "folds:v1"]) removeKey(name);
  apply(doc);
  forgetSync();
}

/** #406 Déconnexion : l'appareil repart de zéro. Le volume et les patch notes déjà lues restent les siens. */
export function wipeDevice() {
  const keep = ["sound:v1", "patchnotes-seen:v1"].map(lsKey);
  const prefix = lsKey("");
  for (const k of Object.keys(localStorage)) if (k.startsWith(prefix) && !(!IS_DEVELOP && k.startsWith(`${prefix}develop:`)) && !keep.includes(k)) localStorage.removeItem(k);
}

/** Empreinte courte d'un document : change dès que quelque chose est à envoyer. */
export function signature(doc: SaveDoc): string {
  const text = canonical(doc);
  let a = 2166136261, b = 5381;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 16777619);
    b = (Math.imul(b, 33) + c) | 0;
  }
  return `${text.length}.${(a >>> 0).toString(36)}.${(b >>> 0).toString(36)}`;
}
