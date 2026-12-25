// #551 Le décor des univers gagnés : un fond, et une rangée où un élément s'allume par mot trouvé. Du SVG en texte, sans navigateur.
import type { WonUni } from "./setupcore.ts";

/** Une suite de nombres entre 0 et 1, toujours la même. */
const dice = () => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const W = 800, H = 900;

const BACK: Record<WonUni, () => string> = {
  silicium: () => {
    const r = dice(), snap = (v: number) => Math.round(v / 14) * 14;
    return Array.from({ length: 60 }, (_, i) => {
      const x = snap(r() * W), y = snap(r() * H), x2 = snap(x + r() * 180 - 90), d = snap(r() * 80 - 40), y3 = snap(y + d + r() * 120 - 60);
      const color = i % 5 ? "#1f8a68" : "#c9a44a";
      return `<path d="M${x} ${y}H${x2}L${x2 + Math.abs(d)} ${y + d}V${y3}" stroke="${color}"/><circle cx="${x2}" cy="${y}" r="3" fill="${color}"/>`;
    }).join("");
  },
  reseau: () => {
    let land = "";
    for (let y = 10; y < H; y += 11) for (let x = 6; x < W; x += 11) if (Math.sin(x / 61) + Math.sin(y / 43) + Math.sin((x + y) / 97) > 0.7) land += `M${x} ${y}h3`;
    const r = dice();
    const cables = Array.from({ length: 9 }, () => { const a = r() * W, b = r() * W, y = H * (0.2 + 0.8 * r()); return `M${a | 0} ${y | 0}Q${((a + b) / 2) | 0} ${(y - 60 - r() * 140) | 0} ${b | 0} ${(y + r() * 120 - 60) | 0}`; }).join("");
    return `<path d="${land}" stroke="#3b82c4" stroke-width="3"/><path d="${cables}" stroke="#4fd8ff" opacity=".6"/>`;
  },
  ia: () => {
    const cols = [0.04, 0.2, 0.8, 0.96].map((x) => Array.from({ length: 7 }, (_, i) => [x * W, H * (0.08 + i * 0.14)]));
    const links = cols.slice(0, 3).flatMap((c, k) => c.flatMap(([x, y]) => cols[k + 1].map(([a, b]) => `M${x} ${y}L${a} ${b}`))).join("");
    return `<path d="${links}" stroke="#8c7bff" opacity=".35"/>${cols.flat().map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#c58bff"/>`).join("")}`;
  },
  quantique: () => {
    const r = dice();
    const orbits = Array.from({ length: 7 }, (_, i) => `<ellipse cx="400" cy="450" rx="390" ry="${90 + i * 8}" transform="rotate(${i * 25.7} 400 450)" stroke="${i % 2 ? "#b98cff" : "#3ff0d0"}" opacity=".5"/>`).join("");
    return orbits + Array.from({ length: 120 }, () => `<circle cx="${(r() * W) | 0}" cy="${(r() * H) | 0}" r="1" fill="#beaaff" opacity="${(0.2 + r() * 0.8).toFixed(2)}"/>`).join("");
  },
};
export const wonBack = (id: WonUni) => `<svg class="uw-back" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" fill="none">${BACK[id]()}</svg>`;

/** Un élément de la rangée, dans une case de 40 × 44 ; `i` > 0 est relié au précédent. */
const PART: Record<WonUni, (i: number) => string> = {
  silicium: (i) => `${i ? '<path d="M-6 22H6"/>' : ""}<path d="M12 12V6M20 12V6M28 12V6M12 32v6M20 32v6M28 32v6"/><rect x="6" y="12" width="28" height="20" rx="1.500"/><rect class="fill" x="12" y="17" width="16" height="10"/>`,
  reseau: (i) => `${i ? '<path d="M-20 24Q0 2 20 24"/>' : ""}<circle class="fill" cx="20" cy="24" r="5"/><circle class="wave" cx="20" cy="24" r="10"/>`,
  ia: (i) => `${i ? `<path stroke-width="1" d="${[8, 22, 36].flatMap((a) => [8, 22, 36].map((b) => `M-20 ${a}L20 ${b}`)).join("")}"/>` : ""}${[8, 22, 36].map((y) => `<circle class="fill" cx="20" cy="${y}" r="4.500"/>`).join("")}`,
  quantique: (i) => `<g transform="rotate(${(i * 29) % 180} 20 22)"><ellipse cx="20" cy="22" rx="18" ry="7.500"/><circle class="fill spin" r="3"/></g><circle class="fill" cx="20" cy="22" r="3.500"/>`,
};
export const wonRow = (id: WonUni, total: number) =>
  `<svg class="uw-row" viewBox="0 0 ${40 * total} 44" style="max-width:${40 * total}px">${Array.from({ length: total }, (_, i) => `<g transform="translate(${40 * i} 0)"><g class="uw-i" style="--i:${i}">${PART[id](i)}</g></g>`).join("")}</svg>`;
