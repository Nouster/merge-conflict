// #405 git fetch / git push de la progression : récupère la sauvegarde, la fusionne avec l'appareil, envoie le résultat.
// Chargé à la demande (import()), seulement pour un joueur connecté. Tout est rejouable : une coupure à n'importe quel
// moment laisse l'appareil intact et l'envoi repart à la prochaine occasion.
import { ensureAccount, getSave, loadOnline, pushSave, syncPseudo, type SaveReply } from "./online";
import { apply, collect, signature } from "./savedoc";
import { sentMarks } from "./savecardcore";
import { getHead } from "./storage";
import { SAVE_MAX_BYTES, SAVE_SCHEMA, mergeSaves, parseSaveDoc, sameSave, saveBytes, type SaveDoc } from "./synccore";
import { loadSync, saveSync, signedIn } from "./syncstate";

/** Ce qu'une synchro a changé : rien, ou la progression de l'appareil (l'écran est à redessiner). */
export interface SyncOutcome {
  ok: boolean;
  /** Des données venues d'un autre appareil ont été écrites ici. */
  changed: boolean;
}

let running: Promise<SyncOutcome> | null = null;
let again = false;

/**
 * Une seule synchro à la fois ; une demande pendant qu'une autre tourne en relance une à la fin.
 * `fetch` faux (fin de grille) : envoie directement, le serveur répond « behind » si un autre appareil a écrit.
 */
export function sync(fetch = true): Promise<SyncOutcome> {
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    let changed = false;
    do {
      again = false;
      const r = await once(fetch);
      changed ||= r.changed;
      if (!r.ok) return { ok: false, changed };
    } while (again);
    return { ok: true, changed };
  })().finally(() => (running = null));
  return running;
}

async function once(fetch: boolean): Promise<SyncOutcome> {
  const { uid } = loadOnline();
  if (!signedIn() || !uid) return { ok: false, changed: false };
  let changed = false;
  let checkpoint = false;

  /** Fusionne la sauvegarde du serveur dans l'appareil. Faux : ce jeu est trop ancien pour la lire. */
  const pull = (rev: number, data: unknown): boolean => {
    const parsed = parseSaveDoc(data);
    if (parsed.status === "newer") return false;
    let local = collect();
    // Premier passage avec ce compte : sa remise à zéro passée ne doit pas effacer ce que cet appareil a joué avant
    if (loadSync().uid !== uid && parsed.status === "ok") local = { ...local, resets: parsed.save.resets };
    const merged = parsed.status === "ok" ? mergeSaves(local, parsed.save) : local;
    if (!sameSave(merged, collect())) {
      apply(merged);
      changed = true;
    }
    checkpoint = parsed.status !== "ok" || !sameSave(merged, parsed.save); // le serveur garde la version d'avant
    saveSync({ uid, rev });
    if (!checkpoint) sent(rev, merged);
    return true;
  };
  const outdated = () => {
    saveSync({ outdated: true });
    return { ok: false, changed };
  };

  try {
    const st = loadSync();
    const known = st.uid === uid && st.rev > 0;
    const got: SaveReply = fetch || !known || st.outdated ? await getSave(known ? st.rev : null) : { status: "same", rev: st.rev };
    if (got.status === "ok") {
      if ((got.schema ?? 1) > SAVE_SCHEMA || !pull(got.rev, got.data)) return outdated();
    } else if (got.status === "empty") saveSync({ uid, rev: 0, sig: "", sent: {} });
    if (loadSync().outdated) saveSync({ outdated: undefined });

    // Le joueur doit exister côté serveur avant sa sauvegarde ; son pseudo suit le nom de profil fusionné
    if (changed) await syncPseudo();
    else await ensureAccount();

    for (let tries = 0; tries < 5; tries++) {
      const doc = collect();
      if (signature(doc) === loadSync().sig) return { ok: true, changed };
      const r = await pushSave(loadSync().rev, SAVE_SCHEMA, fit(doc), checkpoint);
      if (r.status === "ok") {
        sent(r.rev, doc);
        return { ok: true, changed };
      }
      if (r.status !== "behind" || (r.schema ?? 1) > SAVE_SCHEMA || !pull(r.rev, r.data)) return outdated();
    }
    return { ok: false, changed };
  } catch {
    return { ok: false, changed }; // hors ligne, serveur en panne ou session expirée : rien n'est perdu
  }
}

function sent(rev: number, doc: SaveDoc) {
  saveSync({ rev, sig: signature(doc), sent: sentMarks(doc.grids), origin: getHead() ?? undefined });
}

/** Au-delà de la limite du serveur, l'avatar reste sur l'appareil : la progression passe d'abord. */
function fit(doc: SaveDoc): SaveDoc {
  if (saveBytes(doc) <= SAVE_MAX_BYTES) return doc;
  const { avatar: _, ...choices } = doc.choices;
  return { ...doc, choices };
}
