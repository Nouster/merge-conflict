// #593 Compteur anonyme « tutoriel → première grille » : le serveur ne garde que des totaux par jour,
// sans compte ni identifiant. Rien ne part si le navigateur demande à ne pas être suivi.
import { IS_DEVELOP } from "./env";
import { loadOnboarding } from "./onboarding";
import { PROJECTS } from "./onlineprojects";
import { loadProgress } from "./storage";

const { url, key } = IS_DEVELOP ? PROJECTS.develop : PROJECTS.prod;
/** Présent tant que le tutoriel est fini et qu'aucune grille n'a été lancée. */
const PENDING = IS_DEVELOP ? "merge-conflict:develop:funnel:v1" : "merge-conflict:funnel:v1";
/** Le tutoriel vient d'être fini sur cette page (perdu au rechargement). */
let sameVisit = false;

export const optedOut = () => {
  const n = navigator as Navigator & { globalPrivacyControl?: boolean };
  return n.globalPrivacyControl === true || n.doNotTrack === "1";
};

/** Un envoi sans suite : hors ligne ou serveur en panne, le point est perdu. */
export function send(fn: string, body: object) {
  // Comme online.ts : aucune requête vers le vrai serveur depuis un navigateur piloté par les tests
  if (navigator.webdriver && !(window as { __MC_ONLINE__?: boolean }).__MC_ONLINE__) return;
  void fetch(`${url}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => undefined);
}

const count = (step: "init_done" | "grid_same_visit" | "grid_later") => send("count_step", { p_step: step });

/** À appeler quand git init est fini, avant de l'enregistrer : nouveaux joueurs seulement, jamais un --replay. */
export function countInitDone() {
  if (optedOut() || loadOnboarding().init === "done" || Object.keys(loadProgress()).length > 0) return;
  try {
    localStorage.setItem(PENDING, "1");
  } catch {
    return; // navigation privée : la suite ne pourrait pas être suivie
  }
  sameVisit = true;
  count("init_done");
}

/** À appeler quand une grille est lancée : ne compte que la première après git init. */
export function countFirstGrid() {
  try {
    if (!localStorage.getItem(PENDING)) return;
    localStorage.removeItem(PENDING);
  } catch {
    return;
  }
  if (!optedOut()) count(sameVisit ? "grid_same_visit" : "grid_later");
}
