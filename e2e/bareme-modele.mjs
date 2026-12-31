// #497 #633 Modèle du barème (v5), écrit à part du jeu (src/game.ts) : chaque événement d'une partie, avec un barème en paramètre.
// e2e/bareme.spec.ts joue de vraies parties et compare le score du jeu à celui du modèle, au point près.
import { readFileSync, readdirSync } from "node:fs";
const D = new URL("../src/grids/", import.meta.url).pathname;
export const pop = (x) => { let c = 0; for (; x; x &= x - 1) c++; return c; };

/** Barème v4 (BAREME-V4.md, validé le 24/12/2026). */
export const V4 = {
  base: [0, 50, 80, 110], lettre: 10, combo: [1, 1, 1.5, 2, 2.5, 3],
  liens: [0, 20, 60, 120, 200, 300, 420], cascadeCombo: true,
  mergeBase: 2500, mergeTot: 1500, mergeFaux: 200, erreur: [0, 0, 100, 100],
  jeton: 200, serie: 200, depart: [0, 3, 2, 1], excedentPoints: false,
  serieMots: 2,
};

/** #633 Barème v5 (points/v5/BAREME-V5.md, validé le 26/12/2026) : chaque mot vaut deux fois moins, le merge final garde sa valeur. */
export const V5 = {
  ...V4, base: [0, 25, 50, 75], lettre: 5, liens: [0, 10, 30, 60, 100, 150, 210], erreur: [0, 0, 50, 50],
  jeton: 100, serie: 100, serieMots: 4,
};

/** #732 Merge final deviné au prorata des lettres manquantes, 1 000 pour la grille terminée. */
export const V6 = { ...V5, mergeDevine: 3000, livraison: 1000 };

/** Base d'un mot : un nombre, ou un par niveau. */
export const baseDe = (S, G) => (Array.isArray(S.base) ? S.base[G.niv] : S.base);

export function charge() {
  return readdirSync(D).filter((f) => f.endsWith(".json")).sort().map((f) => {
    const g = JSON.parse(readFileSync(D + f)); const n = g.words.length;
    const cases = g.words.map((w) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`)));
    // un lien par case partagée, comme linksOf() ; deux mots ne se croisent jamais deux fois
    const adj = cases.map((a, i) => cases.reduce((m, b, j) => (i !== j && a.some((k) => b.includes(k)) ? m | (1 << j) : m), 0));
    return { id: g.id, theme: g.theme, niv: g.level, g, n, cases, adj, lettres: g.words.map((w) => w.answer.length), total: new Set(cases.flat()).size, croisements: adj.reduce((s, a) => s + pop(a), 0) / 2 };
  });
}

/** Une partie en cours : appeler les événements dans l'ordre, puis fin(). */
export function partie(G, S, banque = 0) {
  const dispo = S.depart[G.niv] + banque, main = Math.min(5, dispo);
  const p = { score: S.excedentPoints ? (dispo - main) * S.jeton : 0, streak: 0, serie: 0, jetons: main, donne: false, fait: 0, revele: new Set(), offert: new Set(),
    src: { mots: 0, cascade: 0, merge: 0, serie: 0, jetons: 0, malus: 0 }, gainMaxMot: 0, bonusMerge: 0 };
  p.src.jetons += p.score;
  const mult = () => S.combo[Math.min(p.streak, S.combo.length - 1)];
  const add = (k, v) => { p.score = Math.max(0, p.score + v); p.src[k] += v; }; // jamais sous 0
  p.mult = mult;
  // #671 Le ◆ de la grille au 5e mot d'affilée (100 points si la main est pleine), à la place de la récompense du 8e ; puis tous les 4 mots
  const serie = () => {
    const n = p.streak, k = S.combo.length - 1;
    if (n < k) return 0;
    if (!p.donne) { p.donne = true; p.debut = p.serie; if (p.jetons < 5) { p.jetons++; return 0; } }
    else if ((n - k + 1) % S.serieMots || (n === k + S.serieMots - 1 && p.debut === p.serie)) return 0;
    add("serie", S.serie); return S.serie;
  };
  p.mot = (i) => {
    const b = baseDe(S, G) + S.lettre * G.lettres[i]; let gain = 0;
    p.streak++; // #671 une aide ne casse plus le combo
    gain = G.cases[i].some((c) => p.revele.has(c)) ? Math.round(b / 2) : Math.round(b * mult());
    add("mots", gain);
    gain += serie();
    const l = S.liens[Math.min(6, pop(G.adj[i] & p.fait))] * (S.cascadeCombo ? mult() : 1);
    add("cascade", Math.round(l)); gain += Math.round(l);
    p.fait |= 1 << i; p.gainMaxMot = Math.max(p.gainMaxMot, gain); return gain;
  };
  p.faux = () => { p.streak = 0; p.serie++; add("malus", -S.erreur[G.niv]); };
  p.lettre = (c) => { p.jetons--; p.revele.add(c); };
  p.motRevele = (i) => { p.jetons -= 2; p.streak++; serie(); for (const c of G.cases[i]) if (!p.verrou(c)) p.revele.add(c); p.fait |= 1 << i; };
  p.linter = () => { p.jetons--; };
  const acquise = (c) => p.revele.has(c) || G.cases.some((k, i) => p.fait & (1 << i) && k.includes(c));
  // #585 une lettre offerte verrouille sa case (ni joker ni frappe), sans compter contre le bonus du merge final
  p.verrou = (c) => p.offert.has(c) || acquise(c);
  p.vide = () => { const t = [...new Set(G.cases.flat())]; return t.filter((c) => !acquise(c)).length / G.total; };
  p.manque = () => G.g.mystery.cells.filter(([r, c]) => !acquise(`${r},${c}`)).length / G.g.mystery.cells.length;
  p.merge = () => { p.bonusMerge = S.mergeDevine ? Math.round(S.mergeDevine * p.manque()) : S.mergeBase + Math.round(S.mergeTot * p.vide()); add("merge", p.bonusMerge); };
  p.mergeRate = () => add("malus", -S.mergeFaux);
  p.fin = () => { add("merge", S.livraison ?? 0); add("jetons", p.jetons * S.jeton); p.score = Math.max(0, p.score); return p; };
  return p;
}

/** Meilleur (ou pire) ordre sans erreur : programmation dynamique exacte sur tous les ordres. */
export function meilleur(G, S, sens = 1, seulementCascade = false) {
  const { n, adj } = G, N = 1 << n, B = new Float64Array(N).fill(-Infinity), de = new Int8Array(N); B[0] = 0;
  const b = G.lettres.map((l) => baseDe(S, G) + S.lettre * l);
  const pc = new Uint8Array(N); for (let m = 1; m < N; m++) pc[m] = pc[m >> 1] + (m & 1);
  for (let m = 0; m < N; m++) {
    const x = S.combo[Math.min(pc[m] + 1, 5)];
    for (let i = 0; i < n; i++) if (!(m & (1 << i))) {
      const l = Math.round(S.liens[Math.min(6, pc[adj[i] & m])] * (S.cascadeCombo ? x : 1));
      const v = B[m] + sens * ((seulementCascade ? 0 : Math.round(b[i] * x)) + l), q = m | (1 << i);
      if (v > B[q]) { B[q] = v; de[q] = i; }
    }
  }
  const ordre = []; for (let m = N - 1; m; m ^= 1 << de[m]) ordre.unshift(de[m]);
  return { pts: sens * B[N - 1], ordre };
}
/** Partie parfaite : merge final à vide, meilleur ordre, aucun jeton dépensé, `banque` ◆ des Notions. */
export function parfait(G, S, banque = 0) { const p = partie(G, S, banque); p.merge(); for (const i of meilleur(G, S).ordre) p.mot(i); return p.fin(); }
export const alea = (g) => () => { g |= 0; g = (g + 0x6d2b79f5) | 0; let t = Math.imul(g ^ (g >>> 15), 1 | g); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const melange = (n, r) => { const o = [...Array(n).keys()]; for (let i = n - 1; i; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
