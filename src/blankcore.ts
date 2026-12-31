// Le trou « ___ » d'une définition : les vrais « _ » du code collés au trou restent écrits. Sans DOM.

/** Suites de 4 « _ » entre deux lettres : le côté se lit dans la vraie réponse, jamais deviné. */
export const SIDES: Record<string, "before" | "after" | "both"> = {
  aws____admin_instances: "before", // aws_ssoadmin_instances
  pthread____t: "both", // pthread_mutex_t
  pthread____lock: "both", // pthread_mutex_lock
  shared____s: "before", // shared_buffers
  PAGE____EX: "after", // PAGELATCH_EX
  pg____s: "before", // pg_locks, pg_matviews
  max____workers_per_gather: "both", // max_parallel_workers_per_gather
  x____ped: "before", // x_capped
  add____s: "before", // add_typos
  plot____diagram: "both", // plot_reliability_diagram
  num____s: "before", // num_replicas
  num____s_in_sync: "before", // num_replicas_in_sync
  bind____s: "before", // bind_tools
};

export interface Blank {
  /** Le texte avant le trou, vrais « _ » compris. */
  text: string;
  /** Faux après le dernier morceau. */
  blank: boolean;
}

const word = /[A-Za-z0-9]/;

/** Découpe un texte aux trous : chaque suite d'au moins 3 « _ » en contient un. */
export function splitBlanks(s: string): Blank[] {
  const out: Blank[] = [];
  let text = "";
  let last = 0;
  for (const m of s.matchAll(/_{3,}/g)) {
    const at = m.index, end = at + m[0].length, extra = m[0].length - 3;
    const before = word.test(s[at - 1] ?? ""), after = word.test(s[end] ?? "");
    let left = before ? extra : 0, right = extra - left;
    if (before && after) {
      const token = s.slice(0, at).match(/\w*$/)![0] + m[0] + s.slice(end).match(/^\w*/)![0];
      const side = extra > 1 ? "both" : (SIDES[token] ?? "before");
      // « both » avec un seul « _ » écrit : le code en veut un de chaque côté
      left = side === "after" ? 0 : side === "before" ? extra : Math.ceil(extra / 2);
      right = side === "before" ? 0 : side === "after" ? extra : Math.max(1, extra - left);
    }
    out.push({ text: text + s.slice(last, at) + "_".repeat(left), blank: true });
    text = "_".repeat(right);
    last = end;
  }
  out.push({ text: text + s.slice(last), blank: false });
  return out;
}
