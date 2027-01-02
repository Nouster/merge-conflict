// #214 #475 Test des notions : l'état enregistré. Il se joue seulement dans le pipeline de la page Notions ; les fiches se lisent.
import { IS_DEVELOP } from "./env";
import { vibrate } from "./fx";
import { answer, cardKey, emptyDefis, parseDefis, release, statusOf, takeBonus, type AnswerResult, type DefisState } from "./defiscore";

const PREFIX = IS_DEVELOP ? "merge-conflict:develop:" : "merge-conflict:";
const KEY = `${PREFIX}defis:v2`;
/** #684 État d'avant les compteurs, lu tant que le nouveau n'existe pas. Une autre clé : un onglet resté sur l'ancien jeu n'efface pas les compteurs. */
const OLD_KEY = `${PREFIX}defis:v1`;

function newDevice(): string {
  try {
    return crypto.randomUUID().slice(0, 13);
  } catch {
    return Math.random().toString(36).slice(2, 15); // contexte non sécurisé
  }
}

export function loadDefis(): DefisState {
  try {
    return parseDefis(JSON.parse(localStorage.getItem(KEY) ?? localStorage.getItem(OLD_KEY) ?? "null"));
  } catch {
    return emptyDefis();
  }
}

export function saveDefis(s: DefisState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
    localStorage.removeItem(OLD_KEY);
  } catch {
    /* navigation privée */
  }
}

/** L'état avec l'identifiant de cet appareil, avant de compter. */
const mine = (): DefisState => {
  const s = loadDefis();
  return s.me ? s : { ...s, me: newDevice() };
};

/** git reset --hard : les fiches redeviennent à tester, les compteurs et l'identifiant de l'appareil disparaissent. */
export function resetDefis() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(OLD_KEY);
  } catch {
    /* navigation privée */
  }
}

/** Fin de grille : les fiches ratées ne montrent plus ↻. */
export function releaseDefis() {
  saveDefis(release(loadDefis()));
}

/** #505 ◆ encore en réserve, pour les grilles suivantes. */
export const reservedTokens = () => loadDefis().bonus;

/** Début ou reprise d'une grille (hors examen) : les ◆ gagnées s'ajoutent à ses debugs, `room` au plus ; #497 le reste attend en réserve. */
export function takeBonusTokens(room: number): number {
  const { state, bonus } = takeBonus(mine(), room);
  if (bonus) saveDefis(state);
  return bonus;
}

export const defiStatus = (theme: string, mot: string) => statusOf(loadDefis(), cardKey(theme, mot));

/** Une réponse au QCM : enregistrée tout de suite, avec sa vibration (le son est joué par la page). */
export function answerDefi(theme: string, mot: string, ok: boolean, flash: boolean): AnswerResult {
  const r = answer(mine(), cardKey(theme, mot), ok, flash);
  saveDefis(r.state);
  vibrate(ok ? 25 : [40, 30, 40]);
  return r;
}
