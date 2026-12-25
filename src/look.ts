// #551 Le look de l'avatar : l'effet animé gagné avec un univers, dessiné derrière la photo.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { avatar } from "./profile";
import type { Won } from "./setupcore";
import { currentLook } from "./setupkit";

const SIZE = 240, C = SIZE / 2;
/** Une image du look à l'instant `T` (s), l'avatar au centre. */
function draw(g: CanvasRenderingContext2D, u: Won, T: number) {
  const { c1, c2 } = u;
  const ring = (r: number, color: string | CanvasGradient, a = 0, b = 7) => { g.strokeStyle = color; g.beginPath(); g.arc(C, C, r, a, b); g.stroke(); };
  const dot = (a: number, r: number, s: number, color: string) => { g.fillStyle = color; g.beginPath(); g.arc(C + Math.cos(a) * r, C + Math.sin(a) * r, Math.max(0, s), 0, 7); g.fill(); };
  const line = (x: number, y: number, x2: number, y2: number) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); };
  g.clearRect(0, 0, SIZE, SIZE);
  g.lineWidth = 5;
  g.lineCap = "round";
  g.shadowColor = c1;
  g.shadowBlur = 22;
  if (u.id === "silicium") {
    ring(78, c2);
    g.strokeRect(34, 34, 172, 172);
    for (let k = -2; k <= 2; k++) { const o = C + k * 30; line(o, 34, o, 14); line(o, 206, o, 226); line(34, o, 14, o); line(206, o, 226, o); }
    ring(78, c1, T * 3, T * 3 + 1.6);
    for (let k = 0; k < 4; k++) dot(T * 2 + k * 1.57, 98, 6, c1);
  } else if (u.id === "reseau") {
    ring(80, c1);
    g.lineWidth = 2;
    for (let k = 0; k < 3; k++) {
      g.strokeStyle = "#4fd8ff99";
      g.beginPath();
      g.ellipse(C, C, 104, 34 + k * 8, k * 1.05 + T * 0.4, 0, 7);
      g.stroke();
      dot(T * (1.4 + k * 0.4) + k * 2, 104 - k * 4, 6, k ? c1 : c2);
    }
  } else if (u.id === "ia") {
    const cone = g.createConicGradient(T * 1.6, C, C);
    ["#ff6ad5", "#8c7bff", "#43e0ff", "#ff6ad5"].forEach((color, j) => cone.addColorStop(j / 3, color));
    g.lineWidth = 14;
    ring(88, cone);
    for (let j = 0; j < 14; j++) dot(j * 0.449 - T, 104 + Math.sin(T * 3 + j) * 7, 4, "#fff");
  } else {
    ring(78, c1);
    for (let k = 0; k < 60; k++) { const w = Math.sin(T * 2.4 + k * 0.7); dot(k * 0.105 + T * 0.5 * (k % 2 ? 1 : -1), 92 + w * 14, 3 + w, k % 2 ? c1 : c2); }
  }
  g.shadowBlur = 0;
  // Un trou et un filet sombre : l'effet ne passe jamais sur le visage et ressort quelle que soit la photo
  g.globalCompositeOperation = "destination-out";
  g.fillStyle = "#000";
  g.beginPath();
  g.arc(C, C, 72, 0, 7);
  g.fill();
  g.globalCompositeOperation = "source-over";
  g.lineWidth = 5;
  ring(73, "#0d1117");
}

/** Le look seul, à poser autour d'un avatar de 60 % de sa taille ; fixe avec les animations réduites. */
export function lookCanvas(u: Won): HTMLCanvasElement {
  const cv = h("canvas", { width: String(SIZE), height: String(SIZE), "aria-hidden": "true" }) as HTMLCanvasElement, g = cv.getContext("2d")!;
  draw(g, u, 0.6);
  let last = 0;
  if (!reducedMotion()) requestAnimationFrame(function loop(t) {
    if (!cv.isConnected) return;
    // 30 images par seconde suffisent : le look de la barre tourne aussi pendant toute la partie
    if (t - last >= 30) draw(g, u, (last = t) / 1000);
    requestAnimationFrame(loop);
  });
  return cv;
}

/** #552 L'avatar et son look (par défaut celui du joueur ; `null` : aucun). Sans look, l'avatar garde son cadre habituel. */
export function lookAvatar(size: number, u: Won | null = currentLook() ?? null, worn = size): HTMLElement {
  const box = h("span", { class: u ? "lk has" : "lk", "data-look": u?.id ?? "", style: `--lm: ${Math.round(size * 0.35)}px` }, avatar(u ? worn : size));
  if (u) box.append(lookCanvas(u));
  return box;
}
