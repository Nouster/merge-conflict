// #406 Rejoindre un compte depuis cet appareil : « Fusionner avec ton compte ? », compte tout neuf, puis `$ git pull`.
// Chargé au retour de Google ou GitHub quand le compte n'est pas celui de l'appareil. Tant que le joueur n'a pas choisi,
// rien ne change : ni la progression, ni le compte anonyme, ni la sauvegarde.
import { ALL_GRIDS, THEMES } from "./config";
import { h } from "./dom";
import { acceptJoin, beginSignIn, dropJoin, getJoinSave, loadJoin, type Join } from "./online";
import { gridsText, pullRows } from "./savecardcore";
import { NAMES, PROVIDERS, saveDialog, saveToast } from "./saveui";
import { collect, joining, replaceBy } from "./savedoc";
import { getHead, loadProgress } from "./storage";
import { SAVE_SCHEMA, mergeSaves, parseSaveDoc, sameSave, type SaveDoc } from "./synccore";

const count = (s: SaveDoc) => Object.keys(s.grids).length;

/** `pulled` : des grilles du compte sont là ; `saved` : le compte était vide, l'appareil l'alimente ; null : rien n'a changé. */
export async function join(): Promise<"pulled" | "saved" | null> {
  const j = loadJoin();
  if (!j) return null;
  const stop = (text: string) => {
    dropJoin();
    saveToast(text, "late");
    return null;
  };
  let account: SaveDoc | null = null;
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
    // Rien d'autre sur l'appareil que ce que le compte a déjà : pas de question
    if (!count(local) || sameSave(merged, account)) await acceptJoin(j, true);
    else if (!(await askMerge(j, account, count(local), count(merged)))) return null;
  } catch {
    return stop(`Connexion à ${NAMES[j.provider]} impossible pour le moment. Rien n'a changé.`);
  }
  return count(account) ? "pulled" : "saved";
}

/** Une question dont chaque réponse passe par le serveur : elle reste ouverte, avec la raison, si le réseau manque. */
function ask(title: string, body: HTMLElement, answers: { label: string; cls?: string; run: () => Promise<void> }[]): Promise<boolean> {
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
      const b = h("button", { class: `btn ${a.cls ?? ""}`, type: "button" }, a.label) as HTMLButtonElement;
      b.addEventListener("click", () => {
        busy(true);
        out.textContent = "Un instant…";
        a.run().then(
          () => {
            done = true;
            dialog.close();
          },
          () => {
            busy(false);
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
  });
}

function askMerge(j: Join, account: SaveDoc, mine: number, after: number): Promise<boolean> {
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
        },
      },
    ],
  );
}

/** « Nouveau compte » : deux e-mails différents chez Google et GitHub font deux comptes. */
function askNew(j: Join): Promise<boolean> {
  const other = PROVIDERS.find((p) => p !== j.provider);
  const keep = { label: "Garder ce nouveau compte", run: () => acceptJoin(j, true) };
  const none = `Ce compte ${NAMES[j.provider]} n'a pas encore de sauvegarde.`;
  const say = (text: string) => h("div", { id: "sv-d" }, h("p", {}, text));
  if (!other) return ask("Nouveau compte", say(none), [keep]);
  return ask("Nouveau compte", say(`${none} Si tu as joué avec ${NAMES[other]}, essaie plutôt ${NAMES[other]}.`), [
    {
      label: `Continuer avec ${NAMES[other]}`,
      cls: "primary",
      run: async () => {
        await beginSignIn(other, true);
        dropJoin();
        await new Promise(() => {}); // la page part chez l'autre fournisseur
      },
    },
    keep,
  ]);
}

/** `$ git pull` : un point par grille, branche par branche, puis de quoi reprendre là où le joueur en était. */
export function showPull() {
  const ids = Object.keys(loadProgress());
  if (!ids.length) return;
  const themeOf = new Map(ALL_GRIDS.map((g) => [g.id, g.theme]));
  const rows = pullRows(THEMES.map((t) => t.id), ids, (id) => themeOf.get(id)).map(({ branch, delays }) => {
    const t = THEMES.find((x) => x.id === branch)!;
    return h("div", { class: "sv-pull", style: `--c: ${t.color}` }, h("span", { class: "sv-br" }, `feature/${t.id}`), h("span", { class: "sv-pops" }, ...delays.map((d) => h("i", { style: `--d: ${d}s` }))));
  });
  const head = ALL_GRIDS.find((g) => g.id === getHead());
  const t = head && THEMES.find((x) => x.id === head.theme);
  const k = head?.grid ?? 1;
  const dialog = saveDialog(
    "Progression récupérée",
    () => {},
    h("p", { class: "sv-cmd" }, h("span", {}, "$"), " git pull"),
    h("div", { class: "sv-pulls", "aria-hidden": "true" }, ...rows),
    h("p", { id: "sv-d", class: "sv-got", role: "status" }, h("b", {}, `${gridsText(ids.length)} récupérée${ids.length > 1 ? "s" : ""}.`), " Pour une fois, aucun conflit."),
    head && t ? h("a", { class: "btn primary", href: `#/${head.theme}/${head.level}${k > 1 ? `/${k}` : ""}`, onclick: () => dialog.close() }, `Reprendre · ${t.short ?? t.id}, grille ${k} →`) : null,
    h("button", { class: "sv-later", type: "button", onclick: () => dialog.close() }, "Voir mes branches"),
  );
}
