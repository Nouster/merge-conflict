// Combo du Setup : ce qui remplace la flamme dans la pastille du combo. Les paliers t1 à t4 sont ceux de la flamme.
import type { Uni } from "./setupcore";

const G = "{;}$/#";
const BODY: Record<Uni, string> = {
  git: `<path fill="#ff8a3d" d="M12 1.5c1.8 4.2 6.8 7.6 6.8 14.2A6.8 6.8 0 0 1 5.2 15.7c0-3.6 1.8-5.6 3.3-8 .4 2.2 1.2 3.4 2.4 4.2C11 8.4 10.600 5 12 1.500z"/><path fill="#fff3b0" d="M12 11c.9 2.200 3.500 3.900 3.500 7.200a3.500 3.500 0 0 1-7 0c0-2 1-3.100 1.800-4.300.2 1.100.6 1.700 1.200 2.100-.1-1.600-.2-3.300.5-5z"/>`,
  prod: `<path d="M8 4a4 4 0 0 1 8 0v13.500a6.500 6.500 0 1 1-8 0z" fill="#0d1726" stroke="#93abc9" stroke-width="1.500"/><circle class="tc" cx="12" cy="22.500" r="4.500"/><rect class="tc tf" x="10" y="4" width="4" height="17" rx="2"/>`,
  os98: `<path d="M4 2h16M4 28h16" stroke="#000" stroke-width="3.500"/><path d="M6 4h12c0 6-4.500 8-4.500 11s4.500 5 4.500 11H6c0-6 4.500-8 4.500-11S6 10 6 4z" fill="#fff" stroke="#000" stroke-width="1.300"/><path class="sand" d="M8.500 25c.5-4 3-4 3.500-6.500.5 2.500 3 2.500 3.500 6.500zM8.500 8h7L12 13z" fill="#000080"/>`,
  zero: [0, 1, 2, 3].map((i) => `<rect class="lv l${i + 1}" x="${1.5 + i * 5.500}" y="${20 - i * 5.500}" width="4.200" height="${8 + i * 5.500}" fill="${i === 3 ? "#ff4fa0" : "#c6ff3d"}"/>`).join(""),
  kernel: [0, 1, 2, 3, 4, 5].map((i) => `<text class="lv l${[4, 3, 3, 2, 2, 1][i]}" x="${i % 2 ? 18 : 6}" y="${9 + (i >> 1) * 10}" text-anchor="middle" font-family="monospace" font-weight="800" font-size="12.500" fill="${i > 3 ? "#eafff0" : "#00e05a"}">${G[i]}</text>`).join(""),
  silicium: `<g class="fan-c"><circle cx="12" cy="16" r="10.500" fill="none" stroke="currentColor" stroke-width="1.700"/><g class="fan">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a} 12 16)" d="M12 16Q19 13.500 19 20z" fill="currentColor"/>`).join("")}</g></g><circle cx="12" cy="16" r="2" fill="#04130f"/>`,
  reseau: [0, 1, 2, 3].map((i) => `<rect class="lv l${i + 1}" x="${1.5 + i * 5.500}" y="${23 - i * 4.500}" width="4.200" height="${5 + i * 4.500}" fill="#4fd8ff"/>`).join("") + [4, 7.5].map((r, i) => `<path class="wv w${i}" d="M${6 - r * 0.7} ${12 - r * 0.7}A${r} ${r} 0 0 1 ${6 + r * 0.7} ${12 - r * 0.7}" fill="none" stroke="#ffd866" stroke-width="1.700"/>`).join(""),
  ia: `<path d="M2 4v22h20" fill="none" stroke="#5a4396" stroke-width="1.700"/><path class="ls" pathLength="1" d="M3 6L7 9L9.500 15L12.500 13.500L15 20L18 21L20 24L22 24.500" fill="none" stroke="#ff6ad5" stroke-width="1.900" stroke-linejoin="round"/>${[[8, 11.5], [12.5, 13.5], [16.5, 20.5], [22, 24.5]].map(([x, y], i) => `<circle class="pt p${i + 1}" cx="${x}" cy="${y}" r="2.200" fill="#fff"/>`).join("")}`,
  quantique: `<circle class="nu" cx="12" cy="15" r="2.700" fill="#ff5fa2"/>` + [0, 45, 90, 135].map((a, i) => `<g class="lv l${i + 1}" transform="rotate(${a} 12 15)"><ellipse cx="12" cy="15" rx="11" ry="4" fill="none" stroke="#7d6bc4" stroke-width="1.100"/><circle class="el" r="1.900" fill="#3ff0d0"/></g>`).join(""),
};
/** Une icône de combo : dans la pastille, le CSS l'anime par palier ; sur une puce du Setup, elle est pleine et fixe. */
export const comboArt = (id: Uni) => `<svg class="cb cb-${id}" viewBox="0 0 24 30">${BODY[id]}</svg>`;

const FLAME =
  '<svg class="fl-svg" viewBox="0 0 24 30"><defs><linearGradient id="mc-flg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3d14"/><stop offset=".55" stop-color="#ff8a1d"/><stop offset="1" stop-color="#ffd24a"/></linearGradient></defs>' +
  '<path class="fl-out" fill="url(#mc-flg)" d="M12 1.5c1.8 4.2 6.8 7.6 6.8 14.2A6.8 6.8 0 0 1 5.2 15.7c0-3.6 1.8-5.6 3.3-8 .4 2.2 1.2 3.4 2.4 4.2C11 8.4 10.6 5 12 1.5z"/>' +
  '<path class="fl-in" d="M12 11c.9 2.2 3.5 3.9 3.5 7.2a3.5 3.5 0 0 1-7 0c0-2 1-3.1 1.8-4.3.2 1.1.6 1.7 1.2 2.1-.1-1.6-.2-3.3.5-5z"/></svg>';
const SPARKS = '<i class="sp"></i>'.repeat(3);
/** L'icône de la pastille : la flamme et ses étincelles, et une variante par univers ; le CSS montre celle qui est branchée. */
export const comboIcon = () => FLAME + (["prod", "os98", "zero", "kernel", "silicium", "reseau", "ia", "quantique"] as const).map((u) => comboArt(u)).join("") + SPARKS;
