// #463 Circuit discret autour de la grille (logique pure, testée à part).
export const ZONES = 8;

export type Shape = "curves" | "tables" | "chips" | "contours";
export const shapeOf = (theme: string): Shape => (theme === "sql" || theme === "tests" ? "tables" : theme === "data" ? "contours" : ["devops", "iac", "securite", "spring"].includes(theme) ? "chips" : "curves");

/** Zones allumées : au moins une dès le premier mot, les 8 seulement quand la grille est finie. */
export function litZones(solved: number, total: number): number {
  if (solved <= 0 || total <= 0) return 0;
  return solved >= total ? ZONES : Math.min(ZONES - 1, Math.ceil((solved * ZONES) / total));
}

const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
const n = (v: number) => Math.round(v * 10) / 10;
const circle = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
const rect = (x: number, y: number, w: number, h: number) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;

/** Courbes de niveau d'une fonction d'erreur, et la descente qui rejoint le minimum (branche ML/Data). */
function contourPath(i: number): string {
  let d = "";
  const ph = rnd(i * 7) * 6.283;
  const sq = 0.62 + rnd(i * 3 + 1) * 0.2;
  const tilt = rnd(i + 40) * 3.14;
  const pt = (r: number, a: number) => {
    const k = r * (1 + 0.13 * Math.sin(2 * a + ph) + 0.07 * Math.sin(3 * a + ph * 2) * (r / 60));
    const x = Math.cos(a) * k;
    const y = Math.sin(a) * k * sq;
    return [x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt)];
  };
  for (const r of [16, 32, 50, 70, 92]) {
    for (let k = 0; k <= 36; k++) {
      const [x, y] = pt(r, (k / 36) * 6.283);
      d += `${k ? "L" : "M"}${n(x)} ${n(y)}`;
    }
    d += "Z";
  }
  const a0 = rnd(i * 13 + 5) * 6.283;
  const steps = [92, 64, 41, 23, 9, 0].map((r, k) => pt(r, a0 + (k % 2 ? 0.42 : -0.3) * (r / 60)));
  steps.forEach(([x, y], k) => (d += `${k ? "L" : "M"}${n(x)} ${n(y)}`));
  steps.slice(0, -1).forEach(([x, y]) => (d += circle(x, y, 3)));
  return d + circle(0, 0, 5.5);
}

/** Tracé SVG de la zone `i`, centré sur (0, 0) : un nœud et quatre pistes, ou des courbes de niveau. */
export function zonePath(shape: Shape, i: number): string {
  if (shape === "contours") return contourPath(i);
  let d = "";
  for (let j = 0; j < 4; j++) {
    const a = rnd(i * 17 + j * 2) * 6.283;
    let x = 0;
    let y = 0;
    d += "M0 0";
    for (let q = 0; q < 3; q++) {
      const dir = Math.round((a + (rnd(i * 5 + j * 3 + q) - 0.5) * 2.6) / (Math.PI / 4)) * (Math.PI / 4);
      const len = 22 * (1 + Math.floor(rnd(i + j * 11 + q * 7) * 4));
      const nx = x + Math.cos(dir) * len;
      const ny = y + Math.sin(dir) * len;
      if (shape === "curves") d += `C${n(x)} ${n((y + ny) / 2)} ${n(nx)} ${n((y + ny) / 2)} ${n(nx)} ${n(ny)}`;
      else if (shape === "tables") d += `L${n(nx)} ${n(y)}L${n(nx)} ${n(ny)}`;
      else d += `L${n(nx)} ${n(ny)}`;
      x = nx;
      y = ny;
    }
    d += shape === "tables" ? `${rect(x - 9, y - 7, 18, 14)}M${n(x - 9)} ${n(y - 2)}h18` : circle(x, y, shape === "curves" ? 5 : 3.5);
  }
  if (shape === "curves") return d + circle(0, 0, 9.6);
  d += rect(-12, -12, 24, 24);
  return d + (shape === "chips" ? rect(-4.8, -4.8, 9.6, 9.6) : "M-12 -4h24M-12 4h24");
}
