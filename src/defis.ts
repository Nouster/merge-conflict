// #214 #475 Test des notions : l'état enregistré. Il se joue seulement dans le pipeline de la page Notions ; les fiches se lisent.
import { IS_DEVELOP } from "./env";
import { notionId } from "./fiches";
import { vibrate } from "./fx";
import { answer, canAnswer, cardKey, emptyDefis, parseDefis, release, statusOf, takeBonus, type AnswerResult, type DefisState } from "./defiscore";

const KEY = IS_DEVELOP ? "merge-conflict:develop:defis:v1" : "merge-conflict:defis:v1";

export function loadDefis(): DefisState {
  try {
    return parseDefis(JSON.parse(localStorage.getItem(KEY) ?? "null"));
  } catch {
    return emptyDefis();
  }
}

function saveDefis(s: DefisState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* navigation privée */
  }
}

/** git reset --hard : les fiches redeviennent à tester. */
export function resetDefis() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* navigation privée */
  }
}

/** Fin de grille : les fiches ratées reviennent. */
export function releaseDefis() {
  saveDefis(release(loadDefis()));
}

/** #505 ◆ encore en réserve, pour les grilles suivantes. */
export const reservedTokens = () => loadDefis().bonus;

/** Début ou reprise d'une grille (hors Hotfix) : les ◆ gagnées s'ajoutent à ses jetons, `room` au plus ; #497 le reste attend en réserve. */
export function takeBonusTokens(room: number): number {
  const { state, bonus } = takeBonus(loadDefis(), room);
  if (bonus) saveDefis(state);
  return bonus;
}

/** #526 La clé d'une fiche : la même dans toutes les langues. */
export const defiKey = (theme: string, mot: string) => cardKey(theme, notionId(theme, mot));

export const defiStatus = (theme: string, mot: string) => statusOf(loadDefis(), defiKey(theme, mot));

/** Une réponse au QCM : enregistrée tout de suite, avec sa vibration (le son est joué par la page). `null` si la notion ne peut plus être testée. */
export function answerDefi(theme: string, mot: string, ok: boolean, flash: boolean): AnswerResult | null {
  const key = defiKey(theme, mot);
  const before = loadDefis();
  if (!canAnswer(before, key)) return null;
  const r = answer(before, key, ok, flash);
  saveDefis(r.state);
  vibrate(ok ? 25 : [40, 30, 40]);
  return r;
}
