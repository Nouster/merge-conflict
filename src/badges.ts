// #272 Stickers de branche sur le profil, et « encore K grilles » dans le détail d'un niveau.
import { THEMES, gridsOf } from "./config";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { badgeKey, earnedTiers, nextBadge, TIERS } from "./badgecore";
import { unseenStickers } from "./seencore";
import { loadProgress } from "./storage";

const SEEN_KEY = IS_DEVELOP ? "merge-conflict:develop:badges-seen:v1" : "merge-conflict:badges-seen:v1";

/** L'emblème de chaque branche, sur le sticker. */
const EMBLEM: Record<string, string> = { poo: "{ }", git: "⎇", sql: "⛁", tests: "✓", patterns: "◇", devops: "∞", web: "</>", securite: "§", iac: "▤" };

/** Grilles restantes par niveau d'une branche (un niveau sans grille n'existe pas). */
export function remainingByLevel(theme: string, progress = loadProgress()): number[] {
  const out: number[] = [];
  for (let level = 1; level <= 3; level++) {
    const ids = gridsOf(theme, level).map((g) => g.id);
    if (ids.length) out.push(ids.filter((id) => !progress[id]).length);
  }
  return out;
}

const openThemes = () => THEMES.filter((t) => t.available && remainingByLevel(t.id).length);

function seen(): Set<string> | null {
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    return raw === null ? null : new Set(JSON.parse(raw) as string[]);
  } catch {
    return null;
  }
}

function writeSeen(keys: string[]) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify(keys));
  } catch {
    /* navigation privée */
  }
}

/** Clés des stickers gagnés (« poo:contrib »). */
function earnedKeys(progress = loadProgress()): string[] {
  return openThemes().flatMap((t) => earnedTiers(remainingByLevel(t.id, progress)).map((i) => badgeKey(t.id, i)));
}

/** #300 Stickers gagnés pas encore vus : « +1 » sur Stickers dans le menu de l'avatar. */
export const unseenStickerCount = () => unseenStickers(seen() && [...seen()!], earnedKeys()).length;

/** #300 Au démarrage, la première fois : les stickers déjà gagnés comptent comme vus (pas de « +5 » d'un coup). */
export function ensureStickersSeen() {
  if (seen() === null) writeSeen(earnedKeys());
}

/** git reset --hard : les badges repartent de zéro (les prochains seront nouveaux). */
export function resetBadges() {
  writeSeen([]);
}

/** « ◉ Badge Reviewer de POO : encore 2 grilles », ou rien quand tous les badges de la branche sont gagnés. */
export function nextBadgeLine(theme: string): HTMLElement | null {
  const t = THEMES.find((x) => x.id === theme);
  const nb = nextBadge(remainingByLevel(theme));
  if (!t || !nb) return null;
  return h(
    "p",
    { class: "muted small gg-d-badge" },
    "◉ Badge ",
    h("b", { style: `color: ${t.color}` }, TIERS[nb.tier].name),
    ` de ${t.short} : encore ${nb.left} grille${nb.left > 1 ? "s" : ""}`,
  );
}

/** Écran Stickers (#300, avant sur le profil) : « STICKERS DE BRANCHE · n/12 », trois stickers par branche (rond, hexagone, écusson doré). */
export function badgesCard(): HTMLElement {
  const themes = openThemes();
  const progress = loadProgress();
  const earned = themes.map((t) => ({ t, tiers: earnedTiers(remainingByLevel(t.id, progress)) }));
  const keys = earned.flatMap((e) => e.tiers.map((i) => badgeKey(e.t.id, i)));
  const before = seen();
  // première visite avec les badges : ceux déjà gagnés ne « pèlent » pas tous d'un coup
  const fresh = new Set(unseenStickers(before && [...before], keys));
  writeSeen(keys);
  const total = themes.length * TIERS.length;
  return h(
    "section",
    { class: "pf-card pf-badges", "aria-labelledby": "pf-badges" },
    h("h2", { id: "pf-badges", class: "pf-sec" }, `STICKERS DE BRANCHE · ${keys.length}/${total}`),
    ...earned.map(({ t, tiers }) =>
      h(
        "div",
        { class: "srow" },
        h("span", { class: "sbr", style: `color: ${t.color}` }, t.branch),
        ...TIERS.map((tier, i) => {
          const on = tiers.includes(i);
          const isNew = fresh.has(badgeKey(t.id, i));
          return h(
            "span",
            {
              class: `stw t${i + 1}${on ? "" : " off"}${isNew ? " nw" : ""}`,
              style: `--c: ${t.color}; --r: ${[-7, 5, -3][i]}deg`,
              role: "img",
              "aria-label": `${tier.name} · ${t.branch}${on ? "" : " (verrouillé)"}`,
              title: `${tier.name} · ${t.branch}`,
            },
            h("span", { class: "sk" }, h("span", { class: "se" }, EMBLEM[t.id] ?? "⎇"), h("span", { class: "sc" }, tier.short), h("span", { class: "sm2" }, "merged")),
            isNew ? h("i", {}, "nouveau") : null,
          );
        }),
      ),
    ),
    h("p", { class: "muted small" }, "Rond : un niveau mergé · hexagone : deux niveaux · écusson doré : toute la branche."),
  );
}
