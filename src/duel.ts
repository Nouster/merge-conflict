// #349 Duels par lien : la course contre le fantôme (deux pistes au-dessus de la grille), l'écran d'un lien qui
// n'ouvre rien, et « Défier un ami » à la fin d'une grille. La logique pure est dans duelcore.ts.
import { screenBar } from "./appbar";
import { duelMessage, ghostFound, ghostMark, ghostMysteryReached, laneFill, mysteryLine, shortName, type DuelResult, type DuelStatus, type Ghost } from "./duelcore";
import { h } from "./dom";
import { fmtNumber, fmtTime } from "./runcore";

const GHOST_ICON =
  '<svg class="gh" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 1a5 5 0 0 0-5 5v8l2-1.5L6.5 14 8 12.5 9.5 14l1.5-1.5L13 14V6a5 5 0 0 0-5-5Zm-2 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/></svg>';

/** Ce que le jeu branche sur une partie contre un fantôme. */
export interface DuelHud {
  el: HTMLElement;
  /** Mots trouvés par le joueur. */
  me(found: number): void;
  /** Lance le fantôme ; `elapsed` donne le temps de jeu (ms). */
  start(elapsed: () => number): void;
  stop(): void;
}

/** La carte d'en-tête et les deux pistes : « toi » (remplie en vert) et le fantôme (hachuré gris). */
export function duelHud(ghost: Ghost, total: number): DuelHud {
  const name = shortName(ghost.owner);
  const lane = (cls: string, label: Node | string, aria: string) => {
    const fill = h("div", { class: "fill" });
    const cnt = h("span", { class: "cnt" }, `0/${total}`);
    const track = h("div", { class: "track" }, fill);
    const el = h("div", { class: `lane ${cls}`, role: "img", "aria-label": aria }, h("span", { class: "who" }, label), track, cnt);
    return { el, fill, cnt, track };
  };
  const me = lane("me", "toi", `toi : 0 mot sur ${total}`);
  const gh = lane("ghost", h("span", { html: GHOST_ICON }), `${name} : 0 mot sur ${total}`);
  gh.el.querySelector(".who")!.append(name.slice(0, 2));
  const mark = h("span", { class: "mark" });
  const markAt = ghostMark(ghost, total);
  if (markAt !== null) mark.style.left = `${markAt * 100}%`;
  gh.track.append(mark);
  const pop = h("p", { class: "ghostpop", role: "status", "aria-live": "polite" });
  const el = h(
    "section",
    { class: "duel-hud", "aria-label": "Duel" },
    h("p", { class: "duel-card" }, h("b", {}, `@${name}`), " te propose un duel · Review request"),
    h("p", { class: "duel-sub" }, "Son run est figé. Même grille, à toi de jouer."),
    h("div", { class: "race" }, me.el, gh.el),
    pop,
  );

  const paint = (l: typeof me, found: number, who: string) => {
    l.fill.style.width = `${laneFill(found, total) * 100}%`;
    l.cnt.textContent = `${found}/${total}`;
    l.el.setAttribute("aria-label", `${who} : ${found} mot${found > 1 ? "s" : ""} sur ${total}`);
  };
  let timer = 0;
  let shown = -1;
  let announced = false;
  const tick = (elapsed: () => number) => {
    const t = elapsed();
    const found = ghostFound(ghost, t);
    if (found !== shown) {
      shown = found;
      paint(gh, found, name);
    }
    if (!announced && ghostMysteryReached(ghost, t)) {
      announced = true;
      mark.classList.add("on");
      pop.textContent = mysteryLine(ghost, fmtTime(ghost.mysteryMs ?? 0));
      pop.classList.remove("show");
      void pop.offsetWidth;
      pop.classList.add("show");
      window.setTimeout(() => pop.classList.remove("show"), 3000);
    }
  };
  return {
    el,
    me: (found) => paint(me, found, "toi"),
    start(elapsed) {
      window.clearInterval(timer);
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

/** Une phrase sur l'issue du duel, du point de vue du joueur (l'écran de fin complet vient avec le ticket suivant). */
export function duelLine(r: DuelResult): string {
  const who = shortName(r.owner);
  const gap = -r.diff; // diff = A − B ; vu de B (toi) l'écart est l'inverse
  const sign = gap > 0 ? "+" : gap < 0 ? "−" : "";
  const tail = `écart ${sign}${fmtNumber(Math.abs(gap))}`;
  if (r.winner === "guest") return `Approved · victoire contre ${who} · ${tail}`;
  if (r.winner === "owner") return `Changes requested · défaite contre ${who} · ${tail}`;
  return `Égalité contre ${who} · ${tail}`;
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
