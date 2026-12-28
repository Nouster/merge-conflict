// #493 Setup : des puces payées avec les points déjà gagnés, qui changent l'allure du jeu (jamais le score).
// Logique pure, sans navigateur (testée par scripts/lib/setup.test.mjs).

export type Slot = "decor" | "theme" | "frappe" | "combo" | "curseur" | "push" | "merge" | "cascade";
/** #551 Les univers gagnés aux examens 3, 6, 9 et 12 : ils ne s'achètent pas (#578 : visibles verrouillés avant). */
export type WonUni = "silicium" | "reseau" | "ia" | "quantique";
export type Uni = "git" | "prod" | "os98" | "zero" | "kernel" | WonUni;
/** Tous ceux qui remplacent les effets de Git. */
export type SkinUni = Exclude<Uni, "git">;

/** Un choix daté : le plus récent gagne entre deux appareils (même forme que `Latest` de synccore). */
export interface Dated<T> {
  v: T;
  at: number;
}

export interface SetupState {
  /** Puces débloquées (`<emplacement>-<univers>`) → date du déblocage. Les puces Git ne s'achètent pas. */
  owned: Record<string, number>;
  /** La puce branchée de chaque emplacement. Une valeur inconnue (jeu plus récent) est gardée telle quelle. */
  plugged: Partial<Record<Slot, Dated<string>>>;
}

export interface Item {
  id: Uni;
  slot: Slot;
  name: string;
  line: string;
  slug: string;
  /** 0 pour Git (offert) et pour les univers gagnés (jamais en vente). */
  price: number;
  /** #551 Gagnée avec un examen. */
  won: boolean;
}

/** Les prix, en un seul endroit, dans l'ordre des univers payants : Prod, Bureau 98, Zero-day, Kernel. Git est offert.
 *  Chaque univers coûte plus cher que le précédent ; la première puce demande environ 60 mots trouvés à un joueur moyen (barème v5, #633 : prix divisés par 2). */
export const SLOTS: { id: Slot; label: string; color: string; prices: [number, number, number, number] }[] = [
  { id: "decor", label: "Décor", color: "#f0b429", prices: [65536, 98304, 131072, 163840] },
  { id: "theme", label: "Grille", color: "#58a6ff", prices: [32768, 49152, 65536, 81920] },
  { id: "frappe", label: "Clavier", color: "#f0883e", prices: [32768, 49152, 65536, 81920] },
  { id: "combo", label: "Combo", color: "#ff6b3d", prices: [16384, 24576, 32768, 40960] },
  { id: "curseur", label: "Curseur", color: "#3fb950", prices: [16384, 24576, 32768, 40960] },
  { id: "push", label: "Push", color: "#a371f7", prices: [16384, 24576, 32768, 40960] },
  { id: "merge", label: "Merge", color: "#ffd866", prices: [32768, 49152, 65536, 81920] },
  { id: "cascade", label: "Cascade", color: "#d2a8ff", prices: [16384, 24576, 32768, 40960] },
];

export const UNIS: { id: Uni; name: string }[] = [
  { id: "git", name: "Git" },
  { id: "prod", name: "Prod" },
  { id: "os98", name: "Bureau 98" },
  { id: "zero", name: "Zero-day" },
  { id: "kernel", name: "Kernel" },
];

export interface Won {
  id: WonUni;
  name: string;
  /** L'examen qui le donne : son indice dans GRADE_DEFS. */
  grade: number;
  bg: string;
  c1: string;
  c2: string;
}
/** #551 Dans l'ordre des examens. */
export const WON: Won[] = [
  { id: "silicium", name: "Silicium", grade: 3, bg: "#04130f", c1: "#5dffd0", c2: "#c9a44a" },
  { id: "reseau", name: "Réseau", grade: 6, bg: "#041022", c1: "#4fd8ff", c2: "#ffd866" },
  { id: "ia", name: "IA", grade: 9, bg: "#100a1f", c1: "#c58bff", c2: "#ff6ad5" },
  { id: "quantique", name: "Quantique", grade: 12, bg: "#07060f", c1: "#3ff0d0", c2: "#ff5fa2" },
];
export const wonById = (id: string) => WON.find((u) => u.id === id);
/** L'univers que donne cet examen, s'il en donne un. */
export const wonAt = (grade: number) => WON.find((u) => u.grade === grade);

/**
 * #552 Le look affiché : le choix fait dans le profil (« none » : aucun), sinon le dernier univers branché en entier
 * (`auto`, ou celui branché en ce moment pour qui l'a branché avant les looks). Jamais un univers pas encore gagné.
 */
export function activeLook(chosen: string | undefined, auto: string | undefined, current: Uni | null, owned: readonly WonUni[]): Won | undefined {
  const id = chosen ?? auto ?? current;
  return owned.find((u) => u === id) && wonById(id!);
}

/** Les signes de l'univers Kernel : ni lettre ni chiffre, dans une case vide on les prendrait pour une réponse. */
export const SYMBOLS = "{}[]();<>=+*/&!#$%?~^:@_";

const CHIPS: Record<Slot, [string, string][]> = {
  decor: [["Circuit", "Le fond d'origine"], ["Baie", "Une baie de serveurs : un voyant par mot trouvé"], ["Fenêtres", "Des fenêtres grises et une barre de progression"], ["Hexdump", "Un mur d'octets, un de moins par mot trouvé"], ["Pluie", "Une colonne de code s'allume par mot trouvé"]],
  theme: [["Light", "Cases blanches, comme aujourd'hui"], ["Lames", "Chaque case est une lame qui s'allume"], ["Biseau", "Des cases en relief, qui s'enfoncent"], ["Chiffrée", "Des octets à déchiffrer, lettre par lettre"], ["Glyphes", "Des signes scintillent dans les cases vides"]],
  frappe: [["Membrane", "Les touches et le son d'origine"], ["Relais", "Des touches d'acier qui claquent"], ["Beige", "Le gros clavier creux du bureau"], ["Décodeur", "Trois bips par touche"], ["Phosphore", "Des touches vertes, un son de goutte"]],
  combo: [["Flamme", "La flamme d'origine"], ["Surchauffe", "Le processeur chauffe jusqu'au rouge"], ["Sablier", "Il se retourne à chaque palier"], ["Overflow", "Le compteur déborde et sature"], ["Signal", "Une colonne de code qui s'emballe"]],
  curseur: [["Bloc", "Le curseur d'origine"], ["Réplicas", "Un curseur dans chaque case du mot"], ["Barre", "Celle du traitement de texte"], ["Prompt", "Celui du terminal"], ["Traînée", "Des signes coulent sous la case active"]],
  push: [["Commits", "Les icônes Git d'origine"], ["Conteneurs", "Tes points partent en conteneurs"], ["Copie", "Tes points se copient, feuille par feuille"], ["Bits", "Tes points partent en 0 et en 1"], ["Code", "Tes points tombent en pluie de symboles"]],
  merge: [["Branches", "Les branches dorées d'origine"], ["Rollout", "Toute la baie passe au vert"], ["Réussite", "Les cartes rebondissent partout"], ["Root", "Tout l'écran est piraté"], ["Déluge", "La pluie de code emporte la grille"]],
  cascade: [["Étincelles", "Les explosions d'origine"], ["Dockers", "Les conteneurs s'empilent, puis s'écroulent"], ["Démineur", "Des mines sautent à la chaîne"], ["Virus", "La surcharge saute de case en case"], ["Éclats", "Les croisements éclatent en symboles"]],
};

/** Décor, grille, clavier, combo, curseur, push, merge, cascade : l'ordre de SLOTS. */
const WON_CHIPS: Record<WonUni, [string, string][]> = {
  silicium: [["Salle blanche", "Un cœur du processeur s'allume par mot trouvé"], ["Transistors", "Des composants à broches dorées"], ["Switch", "Un clic mécanique, une LED sous la touche"], ["Turbine", "Le ventilateur accélère et vire au rouge"], ["Sonde", "Des pointes de test encadrent ta case"], ["Électrons", "Tes points filent le long des pistes"], ["Boot", "La puce s'assemble et démarre"], ["Court-circuit", "Des arcs sautent de croisement en croisement"]],
  reseau: [["Planisphère", "Une ville se connecte par mot trouvé"], ["Nœuds", "Les cases sont les nœuds d'un réseau"], ["Modem", "Deux bips et une onde par touche"], ["Antenne", "Les barres montent, l'antenne émet"], ["Ping", "Une onde part de ta case"], ["Paquets", "Tes points partent en paquets"], ["Tour du monde", "Un ping allume la planète"], ["Broadcast", "Chaque croisement diffuse à tout le réseau"]],
  ia: [["Couches", "Une couche du modèle s'allume par mot trouvé"], ["Neurones", "Les cases sont des neurones qui s'activent"], ["Synthé", "Une note douce par touche"], ["Courbe d'erreur", "La courbe descend à chaque palier"], ["Attention", "Un anneau d'attention suit ta case"], ["Tokens", "Tes points partent en tokens"], ["Convergence", "Tout le réseau s'illumine"], ["Rétropropagation", "L'impulsion remonte d'un croisement à l'autre"]],
  quantique: [["Orbites", "Une orbite s'allume par mot trouvé"], ["Superposition", "Les cases vides hésitent entre plusieurs états"], ["Cristal", "La lettre se dédouble et tinte"], ["Atome", "Une orbite de plus à chaque palier"], ["Superposé", "Ta case est à deux endroits à la fois"], ["Photons", "Tes points se téléportent"], ["Intrication", "Toute la grille ne fait plus qu'une"], ["Réaction en chaîne", "Les particules se percutent et éclatent"]],
};

export const ITEMS: Item[] = SLOTS.flatMap((s, k) => [
  ...UNIS.map((u, i) => ({ id: u.id, slot: s.id, name: CHIPS[s.id][i][0], line: CHIPS[s.id][i][1], slug: `${s.id}-${u.id}`, price: i ? s.prices[i - 1] : 0, won: false })),
  ...WON.map((u) => ({ id: u.id, slot: s.id, name: WON_CHIPS[u.id][k][0], line: WON_CHIPS[u.id][k][1], slug: `${s.id}-${u.id}`, price: 0, won: true })),
]);
/** Les puces de la boutique ; celles des univers gagnés ne comptent pas dans les compteurs. */
const SHOP = ITEMS.filter((i) => !i.won);
export const CHIP_COUNT = SHOP.length;

export const itemOf = (slot: Slot, id: string): Item => ITEMS.find((i) => i.slot === slot && i.id === id) ?? ITEMS.find((i) => i.slot === slot && i.id === "git")!;
export const itemBySlug = (slug: string) => ITEMS.find((i) => i.slug === slug);
export const itemsOf = (s: Slot) => SHOP.filter((i) => i.slot === s);
export const slotOf = (s: Slot) => SLOTS.find((x) => x.id === s)!;
/** #702 La couleur de chaque univers dans le Setup ; jamais seule : le nom ou le logo est toujours à côté. */
export const UNI_COLOR: Record<Uni, string> = { git: "#ff7a33", prod: "#38bdf8", os98: "#c0c0c0", zero: "#c6ff3d", kernel: "#00e05a", silicium: "#5dffd0", reseau: "#4fd8ff", ia: "#c58bff", quantique: "#ff8fbd" };
/** Tous les univers : ceux de la boutique, puis ceux des examens. */
export const ALL_UNIS: Uni[] = [...UNIS, ...WON].map((u) => u.id);
export const uniOf = (id: Uni): { id: Uni; name: string } => [...UNIS, ...WON].find((u) => u.id === id)!;

export const emptySetup = (): SetupState => ({ owned: {}, plugged: {} });

export const owns = (s: SetupState, it: Item) => (it.price === 0 && !it.won) || Object.hasOwn(s.owned, it.slug);

/** Le tiroir d'un emplacement : les puces gagnées d'abord (la dernière en tête), la boutique, puis celles qu'un examen reste à donner (#578). */
export function trayOf(s: SetupState, slot: Slot): Item[] {
  const exam = ITEMS.filter((i) => i.won && i.slot === slot);
  return [...exam.filter((i) => owns(s, i)).reverse(), ...itemsOf(slot), ...exam.filter((i) => !owns(s, i))];
}

/** #551 Les puces des univers gagnés avec ce grade. Elles se déduisent du grade : rien à enregistrer, et les joueurs déjà gradés les ont d'office. */
export const wonSlugs = (grade: number) => ITEMS.filter((i) => i.won && wonById(i.id)!.grade <= grade).map((i) => i.slug);

/** #702 Les puces d'un univers que le joueur possède, dans l'ordre des emplacements. */
export const ownedIn = (s: SetupState, id: Uni): Item[] => SLOTS.map((x) => itemOf(x.id, id)).filter((it) => owns(s, it));

/** Branche d'un coup toutes les puces possédées d'un univers, les autres emplacements ne bougent pas ; null s'il n'y en a aucune. */
export function plugWorld(s: SetupState, id: Uni, at: number): SetupState | null {
  const mine = ownedIn(s, id);
  return mine.length ? mine.reduce((n, it) => plug(n, it, at) ?? n, s) : null;
}

/** Points dépensés : seulement les puces connues (une puce d'un jeu plus récent ne coûte rien ici). */
export const spent = (s: SetupState) => ITEMS.filter((i) => i.price && Object.hasOwn(s.owned, i.slug)).reduce((n, i) => n + i.price, 0);

/** Points à dépenser : le total gagné moins les puces débloquées, jamais sous 0 (deux appareils hors ligne). */
export const balance = (total: number, s: SetupState) => Math.max(0, total - spent(s));

/** La puce branchée d'un emplacement ; inconnue ou pas débloquée, c'est celle de Git. */
export function pluggedOf(s: SetupState, slot: Slot): Uni {
  const v = s.plugged[slot]?.v;
  const it = ITEMS.find((i) => i.slot === slot && i.id === v);
  return it && owns(s, it) ? it.id : "git";
}

export const pluggedAll = (s: SetupState): Record<Slot, Uni> => Object.fromEntries(SLOTS.map((x) => [x.id, pluggedOf(s, x.id)])) as Record<Slot, Uni>;

/** L'univers dont toutes les puces (une par emplacement) sont branchées, sinon null. */
export function complete(eq: Record<Slot, Uni>): Uni | null {
  const u = eq.decor;
  return SLOTS.every((x) => eq[x.id] === u) ? u : null;
}

/** Les puces verrouillées à portée. */
export const affordable = (total: number, s: SetupState): string[] => SHOP.filter((i) => !owns(s, i) && i.price <= balance(total, s)).map((i) => i.slug);
/** #693 Les puces devenues abordables depuis la dernière visite du Setup ; première fois (`seen` null) : rien n'est nouveau. */
export const newlyAffordable = (now: string[], seen: readonly string[] | null) => (seen ? now.filter((slug) => !seen.includes(slug)) : []);

/** Débloque une puce ; refusé (null) si elle l'est déjà ou si les points manquent. */
export function unlock(s: SetupState, it: Item, total: number, at: number): SetupState | null {
  if (it.won || owns(s, it) || it.price > balance(total, s)) return null;
  return { ...s, owned: { ...s.owned, [it.slug]: at } };
}

/** Branche une puce ; refusé (null) si elle est encore verrouillée. */
export function plug(s: SetupState, it: Item, at: number): SetupState | null {
  if (!owns(s, it)) return null;
  const prev = s.plugged[it.slot]?.at ?? 0;
  return { ...s, plugged: { ...s.plugged, [it.slot]: { v: it.id, at: Math.max(at, prev + 1) } } };
}

const newer = (a: Dated<string>, b: Dated<string>) => (a.at !== b.at ? (a.at > b.at ? a : b) : a.v >= b.v ? a : b);

/** Deux appareils : toutes les puces débloquées (la date la plus ancienne), la puce branchée la plus récente. */
export function mergeSetup(a: SetupState, b: SetupState): SetupState {
  const owned: Record<string, number> = {};
  for (const k of [...new Set([...Object.keys(a.owned), ...Object.keys(b.owned)])].sort())
    owned[k] = Math.min(a.owned[k] ?? Infinity, b.owned[k] ?? Infinity);
  const plugged: Partial<Record<Slot, Dated<string>>> = {};
  for (const x of SLOTS) {
    const pa = a.plugged[x.id], pb = b.plugged[x.id];
    const v = pa && pb ? newer(pa, pb) : (pa ?? pb);
    if (v) plugged[x.id] = v;
  }
  return { owned, plugged };
}

const nat = (x: unknown) => (typeof x === "number" && Number.isFinite(x) && x > 0 ? Math.floor(x) : 0);
const obj = (x: unknown): Record<string, unknown> => (x && typeof x === "object" && !Array.isArray(x) ? (x as Record<string, unknown>) : {});
const SLUG = /^[a-z0-9-]{1,40}$/;

/** Relit un setup (appareil ou serveur). Une puce inconnue est gardée : un jeu plus récent la connaît. */
export function parseSetup(raw: unknown): SetupState {
  const r = obj(raw);
  const owned: Record<string, number> = {};
  for (const [k, v] of Object.entries(obj(r.owned)).sort(([a], [b]) => (a < b ? -1 : 1))) if (SLUG.test(k)) owned[k] = nat(v);
  const plugged: Partial<Record<Slot, Dated<string>>> = {};
  const p = obj(r.plugged);
  for (const x of SLOTS) {
    const d = obj(p[x.id]);
    if (typeof d.v === "string" && SLUG.test(d.v)) plugged[x.id] = { v: d.v, at: nat(d.at) };
  }
  return { owned, plugged };
}

/** Les puces débloquées, de la plus récente à la plus ancienne (lignes grises de l'historique des points). */
export const unlockLines = (s: SetupState) =>
  ITEMS.filter((i) => i.price && Object.hasOwn(s.owned, i.slug))
    .map((it) => ({ it, at: s.owned[it.slug] }))
    .sort((a, b) => b.at - a.at || (a.it.slug < b.it.slug ? -1 : 1));
