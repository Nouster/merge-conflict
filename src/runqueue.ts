// #347 Garde le run de la partie qui vient de finir dans la file d'envoi (dans le bundle principal : même sans
// réseau ni module en ligne, le run n'est pas perdu). L'envoi lui-même est dans online.ts (chargé à la demande).
import { COMMIT } from "./env";
import { ONLINE_KEY } from "./profile";
import { buildRun, newClientId, type Run } from "./runcore";
import { GRID_VERSION } from "./scorecore";
import { queueRun } from "./storage";
import type { Result } from "./types";

/** Le joueur a supprimé ses données en ligne : rien ne repart avant qu'il relance une fonction en ligne. */
const deleted = () => {
  try {
    return (JSON.parse(localStorage.getItem(ONLINE_KEY) ?? "{}") as { deleted?: boolean }).deleted === true;
  } catch {
    return false;
  }
};

export function queueResult(gridId: string, r: Result, duelCode?: string): Run | null {
  if (deleted()) return null;
  const run = buildRun(gridId, GRID_VERSION, r, COMMIT || "dev", newClientId(), duelCode);
  if (run) queueRun(run);
  return run;
}

/** Des runs attendent un envoi. */
export { loadRunQueue } from "./storage";
