// #406 Rejoindre un compte depuis cet appareil : « Fusionner avec ton compte ? », compte tout neuf.
// Chargé au retour de Google ou GitHub quand le compte n'est pas celui de l'appareil. Tant que le joueur n'a pas choisi,
// rien ne change : ni la progression, ni le compte anonyme, ni la sauvegarde.
import { h } from "./dom";
import { acceptJoin, beginSignIn, dropJoin, getJoinSave, loadJoin, type Join, type Provider } from "./online";
import { reducedMotion } from "./fx";
import { NAMES, PROVIDERS, providerButton, saveDialog, saveToast } from "./saveui";
import { collect, joining, replaceBy } from "./savedoc";
import { SAVE_SCHEMA, mergeSaves, parseSaveDoc, sameSave, type SaveDoc } from "./synccore";

const count = (s: SaveDoc) => Object.keys(s.grids).length;

/** `pulled` : des grilles du compte sont là ; `uptodate` : l'appareil avait déjà tout ; `saved` : le compte était vide, l'appareil l'alimente ; null : rien n'a changé. */
export async function join(): Promise<"pulled" | "uptodate" | "saved" | null> {
  const j = loadJoin();
  if (!j) return null;
  const stop = (text: string) => {
    dropJoin();
    saveToast(text, "late");
    return null;
  };
  let account: SaveDoc | null = null;
  let fresh = true;
  try {
    const got = await getJoinSave(j);
    if (got.status === "ok") {
      const parsed = parseSaveDoc(got.data);
      if ((got.schema ?? 1) > SAVE_SCHEMA || parsed.status === "newer") return stop("Mets le jeu à jour pour retrouver ta sauvegarde.");
      if (parsed.status === "ok") account = parsed.save;
    }
    if (!account) {
      // Compte sans sauvegarde alors que le joueur en cherchait une : il s'est peut-être trompé de compte
      if (j.existing && got.status === "empty") return (await askNew(j)) ? "saved" : null;
      await acceptJoin(j, true);
      return "saved";
    }
    const local = collect();
    const merged = mergeSaves(joining(local, account), account);
    // « Du neuf » pour le joueur : des grilles ou des déblocages que l'appareil n'avait pas
    fresh = !sameSave({ ...local, grids: merged.grids, unlocked: merged.unlocked }, local);
    // Rien d'autre sur l'appareil que ce que le compte a déjà : pas de question
    if (!count(local) || sameSave(merged, account)) await acceptJoin(j, true);
    else {
      const how = await askMerge(j, account, count(local), count(merged));
      if (!how) return null;
      // Ne garder que le compte change l'appareil, même si la fusion n'aurait rien apporté
      if (how === "account") fresh = true;
    }
  } catch {
    return stop(`Connexion à ${NAMES[j.provider]} impossible pour le moment. Rien n'a changé.`);
  }
  return count(account) ? (fresh ? "pulled" : "uptodate") : "saved";
}

/** Une question dont chaque réponse passe par le serveur : elle reste ouverte, avec la raison, si le réseau manque. */
type Answer = { label: string; cls?: string; provider?: Provider; sub?: string; wait?: string; run: () => Promise<void> };

/** Le temps que l'icône du jeu batte en vert avant que la question se ferme. */
const BEAT_MS = 500;

function ask(title: string, body: HTMLElement, answers: Answer[], icon?: HTMLElement): Promise<boolean> {
  return new Promise((resolve) => {
    let done = false;
    const out = h("p", { class: "sv-out", role: "status" });
    const cancel = h("button", { class: "sv-later", type: "button", onclick: () => dialog.close() }, "Annuler") as HTMLButtonElement;
    const busy = (on: boolean) => {
      for (const b of [...buttons, cancel]) b.disabled = on;
      if (on) dialog.dataset.busy = "1";
      else delete dialog.dataset.busy;
    };
    const buttons: HTMLButtonElement[] = answers.map((a) => {
      const b = a.provider ? providerButton(a.provider, a.label, a.sub) : (h("button", { class: `btn ${a.cls ?? ""}`, type: "button" }, a.label) as HTMLButtonElement);
      b.addEventListener("click", () => {
        busy(true);
        b.classList.add("busy");
        out.textContent = a.wait ?? "Un instant…";
        a.run().then(
          () => {
            done = true;
            if (!icon || reducedMotion()) return dialog.close();
            icon.classList.add("ok");
            setTimeout(() => dialog.close(), BEAT_MS);
          },
          () => {
            busy(false);
            b.classList.remove("busy");
            out.textContent = "Serveur injoignable : rien n'a changé. Réessaie.";
            b.focus();
          },
        );
      });
      return b;
    });
    const dialog = saveDialog(
      title,
      () => {
        if (!done) {
          dropJoin();
          saveToast("Connexion annulée. Rien n'a changé.", "late");
        }
        resolve(done);
      },
      body,
      out,
      ...buttons,
      cancel,
    );
    if (icon) {
      dialog.classList.add("sv-new");
      dialog.prepend(icon);
    }
  });
}

function askMerge(j: Join, account: SaveDoc, mine: number, after: number): Promise<"merge" | "account" | null> {
  let how: "merge" | "account" = "merge";
  const cell = (n: number, a: string, b: string, cls = "") => h("div", { class: cls }, h("b", {}, String(n)), `grille${n > 1 ? "s" : ""} ${a}`, h("br"), b);
  return ask(
    "Fusionner avec ton compte ?",
    h("div", { id: "sv-d" }, h("p", {}, "Tu as déjà joué sur cet appareil. On garde le meilleur des deux."), h("div", { class: "sv-counts" }, cell(count(account), "sur", "ton compte"), cell(mine, "sur", "cet appareil"), cell(after, "après", "la fusion", "after"))),
    [
      { label: "Fusionner", cls: "primary", run: () => acceptJoin(j, true) },
      {
        label: "Garder seulement mon compte",
        run: async () => {
          await acceptJoin(j, false);
          replaceBy(account);
          how = "account";
        },
      },
    ],
  ).then((ok) => (ok ? how : null));
}

/** « Nouveau compte » : deux e-mails différents chez Google et GitHub font deux comptes. */
function askNew(j: Join): Promise<boolean> {
  const other = PROVIDERS.find((p) => p !== j.provider);
  const keep: Answer = { provider: j.provider, label: `Continuer avec ${NAMES[j.provider]}`, sub: "garder ce nouveau compte", run: () => acceptJoin(j, true) };
  const none = `Aucune sauvegarde sur ce compte ${NAMES[j.provider]}.`;
  const icon = h("img", { class: "sv-logo", src: `${import.meta.env.BASE_URL}icons/icon.svg`, alt: "", width: "72", height: "72" });
  const say = (...more: string[]) => h("div", { id: "sv-d" }, h("p", {}, none), ...more.map((t) => h("p", {}, t)));
  if (!other) return ask("Nouveau compte", say(), [keep], icon);
  return ask(
    "Nouveau compte",
    say(`Tu as joué avec ${NAMES[other]} ?`),
    [
      {
        provider: other,
        label: `Continuer avec ${NAMES[other]}`,
        wait: `Ouverture de ${NAMES[other]}…`,
        run: async () => {
          await beginSignIn(other, true);
          dropJoin();
          await new Promise(() => {}); // la page part chez l'autre fournisseur
        },
      },
      keep,
    ],
    icon,
  );
}
