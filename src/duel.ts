// #349 Duels par lien : la course contre le fantôme (deux pistes au-dessus de la grille), l'écran d'un lien qui
// n'ouvre rien, et « Défier un ami » à la fin d'une grille. La logique pure est dans duelcore.ts.
import { tipOnce } from "./tips";
import { screenBar } from "./appbar";
import { diffLines, duelMessage, ghostFound, ghostMysteryReached, mysteryLine, shortName, type DuelResult, type DuelStatus, type Ghost, fmtSigned, myGap, shareText, verdict } from "./duelcore";
import { reducedMotion } from "./fx";
import { button } from "./button";
import { homeTile } from "./hometile";
import { h } from "./dom";
import { sound } from "./audio";
import { octicon } from "./octicons";
import { fmtNumber, fmtTime } from "./runcore";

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
  /** Un message du jeu (les ◆) à son tour dans la bande ; un dépassement affiché passe avant. */
  note(text: string): void;
}

const DIAMOND = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6 .6 11.4 6 6 11.4.6 6z"/></svg>';

/**
 * #372 La bande fantôme : 40 px sous les pastilles score / combo, deux rails git (le pseudo de l'ami·e en violet, « toi » en
 * vert), un point par mot et un losange or (le merge final), un « ? ». Le reste est éphémère : accroche 3 s, dépassements 2 s.
 */
export function duelHud(ghost: Ghost, total: number): DuelHud {
  const name = shortName(ghost.owner);
  const rail = (cls: string, label: string, aria: string) => {
    const dots = Array.from({ length: total }, () => h("i", { class: "dot" }));
    const gem = h("i", { class: "gem", html: DIAMOND });
    const el = h("div", { class: `rail ${cls}`, role: "img", "aria-label": aria }, h("span", { class: "who" }, label), h("span", { class: "pts", "aria-hidden": "true" }, ...dots, gem));
    return { el, dots, gem };
  };
  const me = rail("me", "toi", `toi : 0 mot sur ${total}`);
  const gh = rail("ghost", name, `${name} : 0 mot sur ${total}`);
  const msg = h("p", { class: "ghost-msg", role: "status", "aria-live": "polite" });
  const help = h("p", { class: "ghost-help", id: "ghost-help", hidden: "" }, `Le fantôme est le run enregistré de @${name}, rejoué à l'identique. Un point = un mot trouvé, le losange = le merge final.`);
  const ask = h("button", { class: "ghost-ask", type: "button", "aria-label": "Qu'est-ce que le fantôme ?", "aria-controls": "ghost-help", "aria-expanded": "false" }, "?");
  const toggle = (open: boolean) => {
    help.toggleAttribute("hidden", !open);
    ask.setAttribute("aria-expanded", String(open));
  };
  ask.addEventListener("click", () => toggle(help.hasAttribute("hidden")));
  // Police à chasse fixe : les deux noms prennent la même largeur, les rails restent alignés
  const width = `--who: ${Math.min(14, Math.max(3, [...name].length))}ch`;
  const el = h("section", { class: "ghost-band", "aria-label": "Fantôme", style: width }, h("div", { class: "rails" }, gh.el, me.el), ask, msg, help);
  el.addEventListener("keydown", (e) => {
    if ((e as KeyboardEvent).key === "Escape") toggle(false);
  });

  let msgTimer = 0;
  const say = (text: string, kind: "hook" | "me" | "ghost" | "gem", ms: number) => {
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

  const state = { me: 0, ghost: 0, lead: 0 };
  const paint = (r: typeof me, found: number, who: string) => {
    r.dots.forEach((d, i) => {
      const on = i < found;
      if (on && !d.classList.contains("on")) d.classList.add("new");
      d.classList.toggle("on", on);
      if (!on) d.classList.remove("new");
    });
    r.el.setAttribute("aria-label", `${who} : ${found} mot${found > 1 ? "s" : ""} sur ${total}`);
  };
  const lead = () => {
    const next = Math.sign(state.me - state.ghost);
    if (next !== state.lead) {
      if (next > 0) say("rebase : tu passes devant", "me", 2000);
      else if (next < 0 && state.lead > 0) say(`${name} repasse devant`, "ghost", 2000);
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
      paint(gh, found, name);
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
      paint(me, found, "toi");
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
        say(`Face au fantôme de @${name} · son run rejoué à l'identique. Bats-le.`, "hook", 3000);
      }
      tick(elapsed);
      timer = window.setInterval(() => tick(elapsed), 250);
    },
    stop: () => window.clearInterval(timer),
    note(text) {
      if (!msg.classList.contains("me") && !msg.classList.contains("ghost")) say(text, "gem", 3000);
    },
  };
}

/** Un lien de duel qui ne s'ouvre pas : le message clair, et le chemin pour continuer. */
export function duelMessageScreen(status: DuelStatus, owner: string | undefined, retry: () => void): HTMLElement {
  return h(
    "main",
    { class: "duel-msg" },
    h("h2", {}, status === "offline" ? "Serveur injoignable" : "Duel introuvable"),
    h("p", { role: "status" }, duelMessage(status, owner)),
    h("div", { class: "actions" }, status === "offline" ? button({ model: "primary", text: "réessayer", onPress: retry }).el : null, homeTile({ href: "#/" })),
  );
}

export const duelLoadingScreen = (mute: HTMLElement | null) => [screenBar("Duel", mute), h("main", { class: "duel-msg" }, h("p", { role: "status" }, "Chargement du duel…"))];

/**
 * #350 Fin du duel : `diff --duel <ami>..toi` (Score, Temps, Merge final), l'écart et le verdict.
 * Les lignes arrivent une à une ; avec le mouvement réduit, tout apparaît d'un coup.
 * Le signe + / − et le texte V / D portent le sens : la couleur ne le porte jamais seule.
 */
export function duelEnd(r: DuelResult, actions: { rematch: () => void; share: () => void }): HTMLElement {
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
  const tot = h("div", { class: "dl tot" }, h("span", { class: "s" }), h("span", {}, "Écart"), h("span", {}), h("span", { class: `b ${gap > 0 ? "up" : gap < 0 ? "down" : ""}` }, fmtSigned(gap)));
  const v = verdict(r);
  const verdictEl = h("div", { class: `verdict ${v.win === true ? "win" : v.win === false ? "lose" : "tie"}`, role: "status" }, h("span", { "aria-hidden": "true" }, v.win === true ? "✓" : v.win === false ? "✗" : "="), h("span", {}, v.text));
  const buttons = h(
    "div",
    { class: "duel-btns" },
    button({ model: "primary", text: "git revert", sub: "Revanche", onPress: actions.rematch }).el,
    button({ model: "secondary", text: "Partager", onPress: actions.share }).el,
  );
  const root = h("section", { class: "duel-end", "aria-label": `Résultat du duel contre ${who}` }, h("div", { class: "diff" }, h("div", { class: "dh" }, `diff --duel ${who}..toi`), ...lines, tot), verdictEl, buttons);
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

/** Où en est le partage : feuille de partage, copie, annulé, ou lien à recopier à la main (partage et copie refusés). */
type Shared = { how: "sent" | "copied" | "cancelled" } | { how: "manual"; link: string } | { how: "error"; message: string };

const CHALLENGE = "Je te défie sur Merge Conflict : même grille, à toi de jouer.";
/** Espace insécable avant ✓ : si le texte passe à la ligne, la coche ne reste pas seule. */
const DONE = { sent: "Défi envoyé\u00a0✓", copied: "Lien copié\u00a0✓" };

/** Crée le lien du run, puis ouvre la feuille de partage du téléphone, ou à défaut copie le lien. */
async function sendDuel(clientId: string, text: string): Promise<Shared> {
  let link: string;
  try {
    const made = await (await import("./online")).createDuel(clientId);
    if (!made) return { how: "error", message: "Ce run ne peut pas lancer de duel (il n'est pas encore arrivé sur le serveur). Réessaie dans un instant." };
    link = made.link;
  } catch {
    return { how: "error", message: "Impossible de créer le lien pour l'instant : le serveur est injoignable." };
  }
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ text, url: link });
      return { how: "sent" };
    } catch (e) {
      if ((e as Error)?.name === "AbortError") return { how: "cancelled" }; // le joueur a fermé la feuille
    }
  }
  try {
    await navigator.clipboard.writeText(link);
    return { how: "copied" };
  } catch {
    return { how: "manual", link };
  }
}

/** Ce qu'il reste à dire sous le bouton : une erreur, ou le lien quand il faut le recopier à la main. */
function showShared(r: Shared, out: HTMLElement): void {
  if (r.how === "manual") out.replaceChildren("Copie ce lien pour ton ami : ", h("a", { href: r.link, class: "duel-link" }, r.link));
  else out.textContent = r.how === "error" ? r.message : "";
}

/** « Revanche » : le lien est partagé ou copié, une courte phrase confirme. */
export async function shareDuel(clientId: string, out: HTMLElement): Promise<void> {
  out.textContent = "Création du lien…";
  const r = await sendDuel(clientId, CHALLENGE);
  if (r.how === "sent" || r.how === "copied") {
    out.textContent = DONE[r.how];
    tipOnce("defi-envoi", () => out);
  } else showShared(r, out);
}

const span = (cls: string, ...children: (Node | string)[]) => h("span", { class: cls }, ...children);
/** Étincelle et pixels de l'impact : décoratifs, placés par les variables CSS. */
const SPARKS = ["spark", "spark q", "spark q"];
const PIXELS = [[-26, -20], [-8, -28], [16, -24], [28, -4], [20, 22], [-2, 28], [-24, 18]];
/** L'étincelle touche le rond de l'ami·e : il devient un check CI en cours. */
const IMPACT_MS = 570;

/**
 * #511 Le bouton « Défier un ami » (écran de fin et classement vide) : le pipeline du duel, ton check ✓ relié à celui de
 * l'ami·e, « ? » tant que le défi n'est pas parti. L'erreur ou le lien à recopier s'affichent dans `out`.
 */
export function duelButton(o: { clientId: string; score: number; out: HTMLElement; text?: string }): HTMLButtonElement {
  const label = span("lab", "Défier un ami");
  label.setAttribute("aria-live", "polite");
  const icon = span("disc");
  icon.innerHTML = octicon("git-compare");
  const sparks = SPARKS.map((cls, k) => h("span", { class: cls, style: `--k:${k}` }));
  const pixels = PIXELS.map(([x, y]) => h("span", { class: "px", style: `--x:${x}px;--y:${y}px` }));
  const pipeline = span("pl", span("job ok", "✓"), span("wire", h("i", {})), span("job fr", "?"), ...sparks, ...pixels);
  icon.setAttribute("aria-hidden", "true");
  pipeline.setAttribute("aria-hidden", "true");
  const btn = h("button", { class: "duel-btn", type: "button" }, icon, span("tx", label, span("sub", `${fmtNumber(o.score)} à battre`)), pipeline) as HTMLButtonElement;
  btn.addEventListener("click", () => void challenge(btn, label, o));
  return btn;
}

/** Tape, partage le run, puis l'étincelle file vers l'ami·e. Annulé ou refusé : le bouton reste comme avant. */
async function challenge(btn: HTMLElement, label: HTMLElement, o: { clientId: string; out: HTMLElement; text?: string }): Promise<void> {
  if (btn.getAttribute("aria-busy") === "true") return;
  btn.setAttribute("aria-busy", "true");
  o.out.textContent = "";
  sound.sfx("type");
  try {
    const r = await sendDuel(o.clientId, o.text ?? CHALLENGE);
    if (r.how !== "sent" && r.how !== "copied") return showShared(r, o.out);
    if (!btn.isConnected) return;
    if (reducedMotion()) sound.sfx("ok", 0, 1);
    else {
      btn.classList.remove("sent");
      label.textContent = "Défier un ami";
      btn.classList.add("go");
      sound.sfx("pipe", 120);
      sound.sfx("pipe", 260);
      sound.sfx("ok", 270, 1); // le « ding » (+300 ms) tombe à l'impact
      await new Promise((done) => window.setTimeout(done, IMPACT_MS));
    }
    btn.classList.remove("go");
    btn.classList.add("sent");
    label.replaceChildren(span("in", DONE[r.how]));
    if (btn.isConnected) tipOnce("defi-envoi", () => btn);
  } finally {
    btn.removeAttribute("aria-busy");
  }
}
