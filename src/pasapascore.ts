// #214 Pas à pas : modèle « graphe git » nourri par les données de la fiche (front matter `pas_a_pas`).
// Logique pure (positions, état de chaque étape), testée par scripts/lib/pasapas.test.mjs.

export type PasCommit = { id: string; msg: string; type?: "bug" | "inverse" | "copie" | "fusion"; voie?: 0 | 1; parents?: string[] };
export type PasEtape = { legende: string; caches?: string[]; fantomes?: string[]; refs?: string[] };
export type PasMode = { nom?: string; etapes: PasEtape[] };
export type PasAPas = { commits: PasCommit[]; modes: PasMode[] };

export type NodeState = "" | "hide" | "ghost";
export type RefKind = "local" | "remote" | "ko";
export type Ref = { nom: string; kind: RefKind };
export type LaidNode = { id: string; msg: string; type: string; col: number; voie: number };
export type Edge = { from: string; to: string };

/** Colonnes dans l'ordre de la liste, voie 0 ou 1 ; parent par défaut : le commit précédent de la même voie. */
export function layout(p: PasAPas): { nodes: LaidNode[]; edges: Edge[]; voies: number } {
  const nodes: LaidNode[] = [];
  const edges: Edge[] = [];
  p.commits.forEach((c, i) => {
    const voie = c.voie ?? 0;
    nodes.push({ id: c.id, msg: c.msg, type: c.type ?? "", col: i, voie });
    const parents = c.parents ?? (() => {
      const prev = [...nodes.slice(0, -1)].reverse().find((n) => n.voie === voie);
      return prev ? [prev.id] : [];
    })();
    for (const par of parents) edges.push({ from: par, to: c.id });
  });
  return { nodes, edges, voies: nodes.some((n) => n.voie === 1) ? 2 : 1 };
}

/** « ! » devant le nom : alerte ; un nom qui commence par origin : branche distante. */
export function parseRef(r: string): { nom: string; on: string; kind: RefKind } {
  const ko = r.startsWith("!");
  const s = ko ? r.slice(1) : r;
  const at = s.lastIndexOf("@");
  const nom = s.slice(0, at);
  return { nom, on: s.slice(at + 1), kind: ko ? "ko" : nom.startsWith("origin") ? "remote" : "local" };
}

/** L'état affiché d'une étape : commits (cachés, fantômes), liens, étiquettes par commit, légende. */
export function stepView(p: PasAPas, mode: number, step: number) {
  const m = p.modes[Math.min(mode, p.modes.length - 1)];
  const e = m.etapes[Math.max(0, Math.min(step, m.etapes.length - 1))];
  const hide = new Set(e.caches ?? []);
  const ghost = new Set(e.fantomes ?? []);
  const st = (id: string): NodeState => (hide.has(id) ? "hide" : ghost.has(id) ? "ghost" : "");
  const { edges } = layout(p);
  const refs: Record<string, Ref[]> = {};
  for (const r of e.refs ?? []) {
    const { nom, on, kind } = parseRef(r);
    (refs[on] ??= []).push({ nom, kind });
  }
  return {
    legende: e.legende,
    nodes: Object.fromEntries(p.commits.map((c) => [c.id, st(c.id)])) as Record<string, NodeState>,
    edges: edges.map((ed) => {
      const a = st(ed.from), b = st(ed.to);
      return { ...ed, state: (a === "hide" || b === "hide" ? "hide" : a === "ghost" || b === "ghost" ? "ghost" : "") as NodeState };
    }),
    refs,
    count: m.etapes.length,
  };
}

/** Navigation : ▶ avance puis rejoue depuis le début ; ◀ s'arrête à la première étape. */
export const nextStep = (step: number, count: number) => (step < count - 1 ? step + 1 : 0);
export const prevStep = (step: number) => Math.max(0, step - 1);
