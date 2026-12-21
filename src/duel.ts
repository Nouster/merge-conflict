// #349 Duels par lien : la course contre le fantôme (deux pistes au-dessus de la grille), l'écran d'un lien qui
// n'ouvre rien, et « Défier un ami » à la fin d'une grille. La logique pure est dans duelcore.ts.
import { screenBar } from "./appbar";
import { diffLines, duelMessage, GHOST_DOTS, ghostDots, ghostFound, ghostMysteryReached, mysteryLine, shortName, type DuelResult, type DuelStatus, type DuelSummary, type Ghost, fmtSigned, headToHead, myGap, shareText, verdict } from "./duelcore";
import { reducedMotion } from "./fx";
import { h } from "./dom";
import { fmtTime } from "./runcore";

/** Ce que le jeu branche sur une partie contre un fantôme. */
export interface DuelHud {
  el: HTMLElement;
  /** Mots trouvés par le joueur. */
  me(found: number): void;
  /** Le joueur a trouvé le merge final. */
  mystery(): void;
  /** Lance le fantôme ; `elapsed` donne le temps de jeu (ms). */
  start(elapsed: () => number): void;
  stop(): void;
}

const DIAMOND = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6 .6 11.4 6 6 11.4.6 6z"/></svg>';

/**
 * #372 La bande fantôme : 40 px sous les pastilles score / combo, deux rails git (le fantôme `rq` en violet, `HEAD` toi en
 * vert), 4 points de mots et un losange or (le merge final), un « ? ». Le reste est éphémère : accroche 3 s, dépassements 2 s.
 */
export function duelHud(ghost: Ghost, total: number): DuelHud {
  const name = shortName(ghost.owner);
  const tag = name.slice(0, 2).toLowerCase();
  const rail = (cls: string, label: string, aria: string) => {
    const dots = Array.from({ length: GHOST_DOTS }, () => h("i", { class: "dot" }));
    const gem = h("i", { class: "gem", html: DIAMOND });
    const el = h("div", { class: `rail ${cls}`, role: "img", "aria-label": aria }, h("span", { class: "who" }, label), h("span", { class: "pts", "aria-hidden": "true" }, ...dots, gem));
    return { el, dots, gem };
  };
  const me = rail("me", "HEAD", `toi : 0 mot sur ${total}`);
  const gh = rail("ghost", tag, `${name} : 0 mot sur ${total}`);
  const msg = h("p", { class: "ghost-msg", role: "status", "aria-live": "polite" });
  const help = h("p", { class: "ghost-help", id: "ghost-help", hidden: "" }, `Le fantôme est le run enregistré de @${name}, rejoué à l'identique. Un point = un quart des mots trouvés, le losange = le merge final.`);
  const ask = h("button", { class: "ghost-ask", type: "button", "aria-label": "Qu'est-ce que le fantôme ?", "aria-controls": "ghost-help", "aria-expanded": "false" }, "?");
  const toggle = (open: boolean) => {
    help.toggleAttribute("hidden", !open);
    ask.setAttribute("aria-expanded", String(open));
  };
  ask.addEventListener("click", () => toggle(help.hasAttribute("hidden")));
  const el = h("section", { class: "ghost-band", "aria-label": "Fantôme" }, h("div", { class: "rails" }, gh.el, me.el), ask, msg, help);
  el.addEventListener("keydown", (e) => {
    if ((e as KeyboardEvent).key === "Escape") toggle(false);
  });

  let msgTimer = 0;
  const say = (text: string, kind: "intro" | "me" | "ghost" | "gem", ms: number) => {
    window.clearTimeout(msgTimer);
    el.classList.remove("flash-me", "flash-ghost");
    msg.className = `ghost-msg show ${kind}`;
    msg.textContent = text;
    if (kind === "me" || kind === "ghost") {
      void el.offsetWidth;
      el.classList.add(`flash-${kind}`);
    }
    msgTimer = window.setTimeout(() => {
      msg.className = "ghost-msg";
      msg.textContent = "";
      el.classList.remove("flash-me", "flash-ghost");
    }, ms);
  };

  const state = { me: 0, ghost: 0, lead: 0, dots: { me: 0, ghost: 0 } };
  const paint = (r: typeof me, key: "me" | "ghost", found: number, who: string) => {
    const lit = ghostDots(found, total);
    r.dots.forEach((d, i) => {
      const on = i < lit;
      if (on && !d.classList.contains("on") && state.dots[key] !== lit) d.classList.add("new");
      d.classList.toggle("on", on);
      if (!on) d.classList.remove("new");
    });
    state.dots[key] = lit;
    r.el.setAttribute("aria-label", `${who} : ${found} mot${found > 1 ? "s" : ""} sur ${total}`);
  };
  const lead = () => {
    const next = Math.sign(state.me - state.ghost);
    if (next !== state.lead) {
      if (next > 0) say("rebase : tu passes devant", "me", 2000);
      else if (next < 0 && state.lead > 0) say(`${tag} repasse devant`, "ghost", 2000);
      state.lead = next;
    }
  };

  let timer = 0;
  let announced = false;
  let started = false;
  const tick = (elapsed: () => number) => {
    const t = elapsed();
    const found = ghostFound(ghost, t);
    if (found !== state.ghost) {
      state.ghost = found;
      paint(gh, "ghost", found, name);
      lead();
    }
    if (!announced && ghostMysteryReached(ghost, t)) {
      announced = true;
      gh.gem.classList.add("on");
      say(mysteryLine(ghost, fmtTime(ghost.mysteryMs ?? 0)), "gem", 3000);
    }
  };
  let clock: () => number = () => 0;
  return {
    el,
    me(found) {
      state.me = found;
      paint(me, "me", found, "toi");
      lead();
    },
    mystery() {
      me.gem.classList.add("on");
      say(`merge final trouvé (${fmtTime(clock())})`, "gem", 3000);
    },
    start(elapsed) {
      clock = elapsed;
      window.clearInterval(timer);
      if (!started) {
        started = true;
        say(`Face au fantôme de @${name} · son run rejoué à l'identique. Bats-le.`, "intro", 3000);
      }
      tick(elapsed);
      timer = window.setInterval(() => tick(elapsed), 250);
    },
    stop: () => window.clearInterval(timer),
  };
}

/** Un lien de duel qui ne s'ouvre pas : le message clair, et le chemin pour continuer. */
export function duelMessageScreen(status: DuelStatus, owner: string | undefined, retry: () => void): HTMLElement {
  return h(
    "main",
    { class: "duel-msg" },
    h("h2", {}, "Duel introuvable"),
    h("p", { role: "status" }, duelMessage(status, owner)),
    h("div", { class: "actions" }, status === "offline" ? h("button", { class: "btn primary", type: "button", onclick: retry }, "Réessayer") : null, h("a", { class: status === "offline" ? "btn" : "btn primary", href: "#/" }, "Accueil")),
  );
}

export const duelLoadingScreen = (mute: HTMLElement | null) => [screenBar("Duel", mute), h("main", { class: "duel-msg" }, h("p", { role: "status" }, "Chargement du duel…"))];

/**
 * #350 Fin du duel : `diff --duel <ami>..toi` (Score, Temps, Merge final), l'écart A − B, le verdict, le face-à-face
 * avec cet ami·e et ton bilan. Les lignes arrivent une à une ; avec le mouvement réduit, tout apparaît d'un coup.
 * Le signe + / − et le texte V / D portent le sens : la couleur ne le porte jamais seule.
 */
export function duelEnd(r: DuelResult, summary: DuelSummary | null, actions: { rematch: () => void; share: () => void }): HTMLElement {
  const who = shortName(r.owner);
  const lines = diffLines(r).map((l) =>
    h(
      "div",
      { class: `dl ${l.sign === "+" ? "add" : l.sign === "=" ? "same" : "del"}` },
      h("span", { class: "s", "aria-hidden": "true" }, l.sign === "=" ? " " : l.sign),
      h("span", {}, l.label),
      h("span", { class: "a" }, l.a),
      h("span", { class: "b" }, l.b),
      h("span", { class: "sr-only" }, l.sign === "+" ? " (mieux que " + who + ")" : l.sign === "=" ? " (pareil)" : " (moins bien que " + who + ")"),
    ),
  );
  const gap = myGap(r);
  const tot = h("div", { class: "dl tot" }, h("span", { class: "s" }), h("span", {}, "Écart A − B"), h("span", {}), h("span", { class: `b ${gap > 0 ? "up" : gap < 0 ? "down" : ""}` }, fmtSigned(gap)));
  const v = verdict(r);
  const verdictEl = h("div", { class: `verdict ${v.win === true ? "win" : v.win === false ? "lose" : "tie"}`, role: "status" }, h("span", { "aria-hidden": "true" }, v.win === true ? "✓" : v.win === false ? "✗" : "="), h("span", {}, v.text));
  const record = summary
    ? h(
        "p",
        { class: "duel-rec" },
        ...(summary.vs ? ["Contre ", h("b", {}, shortName(summary.vs.pseudo)), " : ", h("b", {}, headToHead(summary.vs)), ". "] : []),
        `Bilan des duels : ${summary.wins} V · ${summary.losses} D · écart ${fmtSigned(summary.gap)}`,
      )
    : null;
  const buttons = h(
    "div",
    { class: "duel-btns" },
    h("button", { class: "btn primary", type: "button", onclick: actions.rematch }, "Revanche"),
    h("button", { class: "btn", type: "button", onclick: actions.share }, "Partager"),
  );
  const root = h("section", { class: "duel-end", "aria-label": `Résultat du duel contre ${who}` }, h("div", { class: "diff" }, h("div", { class: "dh" }, `diff --duel ${who}..toi`), ...lines, tot), verdictEl, record, buttons);
  const steps: HTMLElement[] = [...lines, tot, verdictEl];
  if (reducedMotion()) steps.forEach((e) => e.classList.add("sh"));
  else steps.forEach((e, i) => window.setTimeout(() => e.classList.add("sh"), 250 + i * 320 + (i === steps.length - 1 ? 30 : 0)));
  return root;
}

/** « Partager » : le résultat, par la feuille de partage du téléphone ou le presse-papiers. */
export async function shareResult(r: DuelResult, out: HTMLElement): Promise<void> {
  const text = shareText(r);
  try {
    if (typeof navigator.share === "function") await navigator.share({ text });
    else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      out.textContent = "Résultat copié.";
    } else out.textContent = text;
  } catch {
    /* partage annulé */
  }
}

/**
 * « Défier un ami » : crée le lien du run, puis le partage (feuille de partage du téléphone) ou le copie.
 * Le lien reste affiché pour pouvoir le recopier à la main.
 */
export async function shareDuel(clientId: string, out: HTMLElement): Promise<void> {
  out.textContent = "Création du lien…";
  try {
    const made = await (await import("./online")).createDuel(clientId);
    if (!made) {
      out.textContent = "Ce run ne peut pas lancer de duel (il n'est pas encore arrivé sur le serveur). Réessaie dans un instant.";
      return;
    }
    const text = "Je te défie sur Merge Conflict : même grille, à toi de jouer.";
    let done = false;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ text, url: made.link });
        done = true;
      } catch {
        /* partage annulé : le lien reste affiché */
      }
    }
    if (!done && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(made.link);
        done = true;
      } catch {
        /* presse-papiers refusé */
      }
    }
    out.replaceChildren(done && !navigator.share ? "Lien copié · valable 7 jours · " : "Lien valable 7 jours : ", h("a", { href: made.link, class: "duel-link" }, made.link));
  } catch {
    out.textContent = "Impossible de créer le lien pour l'instant : le serveur est injoignable.";
  }
}
