// #585 Cherry-pick et courant doré, univers par univers : le code de la maquette validée. Chaque effet est une fonction du temps (ms).
const TAU = Math.PI * 2, cl = (x) => Math.max(0, Math.min(1, x)), sg = (t, a, b) => cl((t - a) / (b - a)), lp = (a, b, k) => a + (b - a) * k;
const io = (k) => k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2, out = (k) => 1 - (1 - k) ** 3, back = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
const rnd = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const GOLD = '#ffd866', HOT = '#fff3c4', DEEP = '#f0b429', MONO = 'ui-monospace,SFMono-Regular,Menlo,monospace';
/** Un trajet : longueur et position à k (0..1). */
const route = (pts) => {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = L[L.length - 1];
  const at = (k) => { const d = cl(k) * len; let i = 1; while (i < pts.length - 1 && L[i] < d) i++; const q = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), a = pts[i - 1], b = pts[i]; return { x: lp(a[0], b[0], q), y: lp(a[1], b[1], q), a: Math.atan2(b[1] - a[1], b[0] - a[0]) }; };
  return { len, at, pts };
};
const bez = (a, b, c, d, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map((j) => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * d[j]); });

export function makeFx(c, S, pic) {
  // pic(case) : la tuile de la case (lettre offerte ou lettre dorée), dessinée par depfx.ts
  // S : src, dst, gold (cases), mc (bouton merge final), wrap, top (haut de la zone de grille)
  const z = S.src.width, mid = (b) => [b.x + b.width / 2, b.y + b.height / 2];
  const [sx, sy] = mid(S.src), [dx, dy] = mid(S.dst), [gx, gy] = mid(S.gold), [mx, my] = mid(S.mc), u = z / 45;
  const glow = (col, b) => { c.shadowColor = col; c.shadowBlur = b * u * 2; }, dull = () => { c.shadowBlur = 0; };
  const save = (f) => { c.save(); f(); c.restore(); };
  const tile = (b, x, y, o = {}) => save(() => { c.globalAlpha = o.a ?? 1; c.translate(x, y); c.rotate(o.r ?? 0); c.scale(o.s ?? 1, o.sy ?? o.s ?? 1); if (o.g) { c.save(); glow(o.g, 9); c.fillStyle = o.g; c.beginPath(); c.roundRect(-z / 2 + 1, -z / 2 + 1, z - 2, z - 2, S.rr * z); c.fill(); c.restore(); } c.beginPath(); c.roundRect(-z / 2, -z / 2, z, z, S.rr * z); c.clip(); c.drawImage(pic(b), -z / 2, -z / 2, z, z); });
  const line = (pts, w, col, a = 1) => save(() => { c.globalAlpha = a; c.lineWidth = w; c.strokeStyle = col; c.lineJoin = c.lineCap = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); });
  const part = (r, a, b, n = 90) => Array.from({ length: n + 1 }, (_, i) => { const p = r.at(lp(a, b, i / n)); return [p.x, p.y]; });
  const dot = (x, y, r, col, a = 1) => save(() => { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); });
  const ring = (x, y, r, w, col, a = 1) => save(() => { c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.stroke(); });
  const text = (s, x, y, px, col, o = {}) => save(() => { c.globalAlpha = o.a ?? 1; c.font = `700 ${px}px ${MONO}`; c.textAlign = o.al ?? 'center'; c.textBaseline = 'middle'; if (o.g) glow(o.g, 6); c.fillStyle = col; c.fillText(s, x, y); });
  const box = (x, y, w, h, r, fill, st, lw = 2) => save(() => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw; c.stroke(); } });
  const f = Math.max(12, 14 * u);
  const label = (t, col, bg = '#0d1117', ink = '#e6edf3', r = 6) => { const a = Math.min(sg(t, 100, 260), 1 - sg(t, 1250, 1450)); if (a <= 0) return; const s = 'git cherry-pick', w = f * 0.6 * s.length + 16; save(() => { c.globalAlpha = a; box(sx - w / 2, sy - z * 1.25, w, f + 10, r, bg, col, 1.5); text(s, sx, sy - z * 1.25 + f / 2 + 5.5, f, ink, { a }); }); };
  const pulse = (b, t, col, r = 4) => { const k = sg(t, 0, 420); if (k > 0 && k < 1) save(() => { c.globalAlpha = Math.sin(k * Math.PI); glow(col, 12); const e = 4 * Math.sin(k * Math.PI); box(b.x - e, b.y - e, z + 2 * e, z + 2 * e, r, null, col, 3); }); };
  /** La lettre offerte dans sa case : sa tuile, cerclée d'or. */
  const landed = (t, at, o = {}) => { const k = sg(t, at, at + 260); if (k <= 0) return; const s = o.plain ? 1 : back(k) * 1; save(() => { tile(S.src, dx, dy, { s: Math.max(0.01, s) }); const q = 1 - sg(t, at + 200, at + 1100) * 0.45; c.globalAlpha = q; glow(DEEP, 8); box(dx - z / 2, dy - z / 2, z, z, o.r ?? 4, null, GOLD, 2.5); }); };
  const plus = (t, at) => { const k = sg(t, at + 60, at + 1100); if (k > 0 && k < 1) { const a = Math.min(1, k * 8, (1 - k) * 4), w = f * 5.6; save(() => { c.globalAlpha = a; box(dx - w / 2, dy - z * 1.25 - 8 * out(k), w, f + 10, 6, '#0d1117', GOLD, 1.5); text('+1 lettre', dx, dy - z * 1.25 - 8 * out(k) + f / 2 + 5.5, f, GOLD, { a }); }); } };
  const spray = (x, y, t, at, cols, n = 12, d = 1.8, sq = true) => { const k = sg(t, at, at + 650); if (k <= 0 || k >= 1) return; for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(i), r = out(k) * z * d * (0.6 + 0.6 * rnd(i + 9)), e = z * 0.12 * (1 - k); save(() => { c.globalAlpha = 1 - k; c.fillStyle = cols[i % cols.length]; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; if (sq) c.fillRect(px - e / 2, py - e / 2, e, e); else { c.beginPath(); c.arc(px, py, e / 1.6, 0, TAU); c.fill(); } }); } };
  const hit = (t, at) => { const k = sg(t, at, at + 1000); if (k <= 0 || k >= 1) return; const b = S.mc, e = 3 + 5 * Math.sin(cl(k * 2) * Math.PI); save(() => { c.globalAlpha = 1 - k * k; glow(DEEP, 16 / Math.max(u, 0.6)); box(b.x - e, b.y - e, b.width + 2 * e, b.height + 2 * e, S.sq ? 0 : 24, null, GOLD, 3.5); box(b.x, b.y, b.width, b.height, S.sq ? 0 : 20, `rgba(255,216,102,${0.55 * (1 - k)})`); }); };
  const cell = (t) => pulse(S.gold, t, DEEP, S.rr * z);
  // le bord que suit l'or : par la gauche puis au-dessus de la grille (ordinateur), par la droite (téléphone)
  const edge = S.phone ? [[gx, gy], [gx, gy + z * 1.55], [S.wrap.x + S.wrap.width - 9, gy + z * 1.55], [S.wrap.x + S.wrap.width - 9, my], [mx + S.mc.width / 2 - 4, my]] : [[gx, gy], [S.wrap.x + 52, gy], [S.wrap.x + 52, S.wrap.y + 9], [mx, S.wrap.y + 9], [mx, my + 14]];
  const E = route(edge);
  const wind = S.phone ? route(bez([gx, gy], [gx + 40, gy + 190], [mx + 110, gy + 60], [mx, my - 12])) : route(bez([gx, gy], [gx - 170, gy - 250], [mx - 330, gy - 60], [mx, my + 14]));
  const sideX = Math.min(S.wrap.x + S.wrap.width * 0.86, S.wrap.x + S.wrap.width - 50);

  const cherry = {
    git(t) { pulse(S.src, t, '#a371f7'); label(t, '#a371f7'); const k = io(sg(t, 350, 1450)); if (k > 0 && k < 1) { const x = lp(sx, dx, k) - Math.sin(k * Math.PI) * z * 3.6, y = lp(sy, dy, k) - Math.sin(k * Math.PI) * z * 1.2; tile(S.src, x, y, { r: k * TAU, s: 1 + 0.35 * Math.sin(k * Math.PI), g: DEEP }); } landed(t, 1450); spray(dx, dy, t, 1450, ['#a371f7', DEEP, '#3fb950', '#ffd58a']); plus(t, 1450); },
    // Prod : un pont roulant soulève la lettre et la descend au bout d'un câble
    prod(t) {
      const a = Math.min(sg(t, 0, 200), 1 - sg(t, 1950, 2200)), top = Math.max(S.top + 12, sy - z * 2.1), x0 = S.wrap.x + 34 * u, x1 = S.wrap.x + S.wrap.width - 34 * u;
      const up = io(sg(t, 420, 700)), mv = io(sg(t, 700, 1050)), dn = io(sg(t, 1050, 1600)), rl = sg(t, 1650, 1900);
      const far = dx + z * 2.4, tx = t < 420 ? lp(x1 - 30, sx, out(sg(t, 40, 380))) : lp(sx, dx, mv) + Math.sin(mv * Math.PI) * (far - dx) * 0.9;
      const hookY = t < 420 ? lp(top + 14, sy - z * 0.62, sg(t, 250, 400)) : t < 1050 ? lp(sy - z * 0.62, top + z * 0.75, up) : lp(top + z * 0.75, dy - z * 0.62, dn), hy = rl > 0 ? lp(dy - z * 0.62, top + 14, io(rl)) : hookY;
      const sw = t > 700 && t < 1650 ? Math.sin((t - 700) / 105) * 0.16 * (1 - sg(t, 900, 1600)) : 0;
      save(() => { c.globalAlpha = a; c.beginPath(); c.rect(x0, top - 7 * u, x1 - x0, 14 * u); c.fillStyle = '#fbbf24'; c.fill(); c.clip(); c.strokeStyle = '#0a1220'; c.lineWidth = 7 * u; for (let x = x0 - 20; x < x1 + 20; x += 19 * u) { c.beginPath(); c.moveTo(x, top + 10); c.lineTo(x + 14, top - 10); c.stroke(); } });
      save(() => { c.globalAlpha = a; box(tx - 17 * u, top - 11 * u, 34 * u, 22 * u, 4, '#e3eefc', '#0a1220'); c.translate(tx, top + 8); c.rotate(sw); const L = hy - top - 8; line([[0, 0], [0, L]], 2.5, '#e3eefc', a); line([[-7 * u, L], [7 * u, L]], 5, '#fbbf24', a); if (t >= 420 && t < 1600) { line([[0, L], [-z * 0.42, L + z * 0.18]], 2, '#e3eefc'); line([[0, L], [z * 0.42, L + z * 0.18]], 2, '#e3eefc'); tile(S.src, 0, L + z * 0.62, { g: '#38bdf8' }); } });
      label(t, '#38bdf8'); pulse(S.src, t, '#38bdf8'); landed(t, 1600, { plain: true });
      const k = sg(t, 1600, 2000); if (k > 0 && k < 1) for (const d of [-1, 1]) for (let i = 0; i < 4; i++) dot(dx + d * (z * 0.5 + out(k) * z * (0.3 + i * 0.28)), dy + z * 0.5 - i * 3 * k, z * 0.13 * (1 - k * 0.4), '#93abc9', 0.8 * (1 - k)); plus(t, 1600);
    },
    // Bureau 98 : le curseur attrape la lettre et la dépose ; le bureau rame et laisse des copies derrière
    os98(t) {
      const P = route([[sx, sy], [sx + z * 1.3, sy + z * 1.6], [sx + z * 3.1, sy + z * 3.6], [sx + z * 2.5, sy + z * 5.9], [dx, dy]]), k = io(sg(t, 480, 1500)), g = sg(t, 480, 500), fade = 1 - sg(t, 1650, 2000);
      if (g > 0) for (let i = 1; i <= 13; i++) { const q = i / 14; if (k > q) { const p = P.at(q); tile(S.src, p.x, p.y, { a: fade }); save(() => { c.globalAlpha = fade; box(p.x - z / 2, p.y - z / 2, z, z, 0, null, '#000', 1); }); } }
      const p = t < 480 ? { x: lp(sx + z * 4, sx, out(sg(t, 60, 400))), y: lp(sy + z * 3, sy, out(sg(t, 60, 400))) } : P.at(k);
      if (g > 0 && t < 1560) { tile(S.src, p.x, p.y); save(() => { c.setLineDash([3, 3]); box(p.x - z / 2 - 3, p.y - z / 2 - 3, z + 6, z + 6, 0, null, '#000080', 2); }); }
      landed(t, 1560, { plain: true, r: 0 }); label(t, '#808080', '#ffffe1', '#000', 0);
      const a = Math.min(sg(t, 40, 120), 1 - sg(t, 2100, 2300)), e = z / 45 * 1.5; save(() => { c.globalAlpha = a; c.translate(p.x + 4, p.y + 4); c.scale(Math.max(e, 1.1), Math.max(e, 1.1)); const q = new Path2D('M0 0V17L4 13.4 6.6 19.4 9.2 18.2 6.7 12.4H12Z'); c.fillStyle = '#fff'; c.fill(q); c.strokeStyle = '#000'; c.lineWidth = 1.2; c.stroke(q); if (g > 0 && t < 1560) { c.fillStyle = '#fff'; c.fillRect(11, 15, 9, 9); c.strokeRect(11, 15, 9, 9); c.beginPath(); c.moveTo(15.5, 17); c.lineTo(15.5, 22); c.moveTo(13, 19.5); c.lineTo(18, 19.5); c.stroke(); } });
      plus(t, 1560);
    },
    // Zero-day : la lettre est exfiltrée, elle saute d'un point à l'autre en se corrompant
    zero(t) {
      const H = [[sx, sy], [sx + z * 2.6, sy + z * 1.4], [sx - z * 1.7, sy + z * 3], [sx + z * 3.4, sy + z * 4.7], [sx - z * 0.6, sy + z * 6.3], [dx, dy]], st = 185, i = Math.min(5, Math.floor((t - 380) / st)), q = ((t - 380) % st) / st;
      pulse(S.src, t, '#ff4fa0', 0);
      const tear = (x, y, f0, seed, a = 1) => { const n = 7, h = z / n; for (let j = 0; j < n; j++) { const o = (rnd(seed + j) - 0.5) * z * 1.5 * f0; for (const [d, col] of [[-5 * f0, '#ff4fa0'], [5 * f0, '#3df0ff'], [0, null]]) save(() => { c.globalAlpha = a * (col ? 0.75 : 1); if (col) { c.fillStyle = col; c.fillRect(x - z / 2 + o + d * u * 2, y - z / 2 + j * h, z, h); } else { const im = pic(S.src), K = im.width / z; c.drawImage(im, 0, j * h * K, im.width, h * K, x - z / 2 + o, y - z / 2 + j * h, z, h + 0.4); }; }); } };
      for (let j = 1; j <= 5; j++) { const age = t - 380 - j * st; if (age > 0 && age < 520) { const [ax, ay] = H[j - 1], [bx, by] = H[j]; save(() => { c.setLineDash([2, 6]); line([[ax, ay], [bx, by]], 2, '#ff4fa0', 1 - age / 520); }); for (let m = 0; m < 9; m++) save(() => { c.globalAlpha = 1 - age / 520; c.fillStyle = ['#ff4fa0', '#c6ff3d', '#3a3a3a'][m % 3]; const w = z * (0.12 + 0.4 * rnd(m + j * 7)); c.fillRect(ax + (rnd(m * 3 + j) - 0.5) * z * 1.3, ay + (rnd(m * 5 + j) - 0.5) * z * 1.1, w, z * 0.1); }); } }
      if (i >= 0 && i < 5) tear(H[i][0], H[i][1], q < 0.3 ? 0.9 - q * 3 : q > 0.75 ? (q - 0.75) * 3.4 : 0.04, i * 31 + Math.floor(t / 45));
      const L = 380 + 5 * st, k = sg(t, L, L + 260); if (k > 0 && k < 1) tear(dx, dy, 1 - k, 77 + Math.floor(t / 45)); label(t, '#ff4fa0', '#0b0b0b', '#c6ff3d', 0); landed(t, L + 250, { plain: true, r: 0 }); plus(t, L + 200);
    },
    // Kernel : la commande se tape, puis la lettre tombe en tête d'une pluie de code
    kernel(t) {
      const s = `$ cp ${S.letter} ${S.ref}`, n = Math.floor(sg(t, 80, 560) * s.length), a = 1 - sg(t, 1500, 1700), w = f * 0.62 * (s.length + 1.5) + 14;
      save(() => { c.globalAlpha = a * sg(t, 0, 80); box(sx - z / 2, sy - z * 1.25, w, f + 12, 0, '#010804', '#00ff7b', 1.5); text(s.slice(0, n) + (t % 300 < 170 ? '█' : ''), sx - z / 2 + 7, sy - z * 1.25 + f / 2 + 6.5, f, '#5dffa0', { al: 'left', a }); });
      pulse(S.src, t, '#00ff7b', 0);
      const rows = 8, k = sg(t, 600, 1450), hy = Math.floor(k * rows * 2) / 2 * (dy - sy) / rows + sy, xs = lp(sx, dx, k > 0.52 ? 1 : 0), SY = '{}$;<>=()[]#&%*';
      if (k > 0 && t < 2000) for (let r = 0; r < 15; r++) for (const lane of [-1, 0, 1]) { const y = hy - (r + 1) * z * 0.5 - (lane ? z * (1 + rnd(lane + 5)) : 0), al = (1 - r / 15) * (lane ? 0.5 : 1) * (1 - sg(t, 1500, 2000)); if (y > sy - z * 0.2) { save(() => { c.globalAlpha = al * 0.7; c.fillStyle = '#010804'; if (!lane) c.fillRect((y > sy + (dy - sy) * 0.52 ? dx : sx) - z * 0.2, y - z * 0.25, z * 0.4, z * 0.5); }); text(SY[Math.floor(rnd(r * 7 + lane * 3 + Math.floor(t / 90)) * SY.length)], (y > sy + (dy - sy) * 0.52 ? dx : sx) + lane * z * 0.42, y, z * 0.42, r < 2 ? '#e8fff0' : '#00ff7b', { a: al, g: '#00ff7b' }); } }
      if (k > 0 && k < 1) tile(S.src, xs, hy, { g: '#00ff7b', s: 1.06 });
      if (t > 1450 && t < 1620) { save(() => { glow('#00ff7b', 10); c.fillStyle = '#5dffa0'; c.fillRect(dx - z / 2, dy - z / 2, z, z); }); } landed(t, 1600, { plain: true, r: 0 }); plus(t, 1600);
    },
    // Silicium : la lettre devient des bits, qui filent sur un bus et la reconstruisent ligne par ligne
    silicium(t) {
      const N = 8, h = z / N, bx = sx - z * 2.05, P = route([[sx, sy + z * 0.5], [sx, sy + z * 0.72], [sx - z * 0.4, sy + z * 1.5], [bx, sy + z * 1.5 + (sx - z * 0.4 - bx)], [bx, dy - z * 1.6 - (dx - bx) * 0.55], [bx + (dx - bx) * 0.72, dy - z * 0.95], [dx, dy - z * 0.5]]), a = Math.min(sg(t, 150, 400), 1 - sg(t, 1750, 2050));
      for (const o of [-1, 0, 1]) { const pts = part(P, 0, 1, 70).map(([x, y]) => [x + o * 7 * u, y]); line(pts, 5 * u, '#04130f', a * 0.8); line(pts, 2, o ? '#2b7a62' : '#c9a44a', a); }
      pulse(S.src, t, '#5dffd0');
      const sweep = sg(t, 300, 950); if (sweep > 0 && sweep < 1) save(() => { glow('#5dffd0', 10); c.fillStyle = '#d6fff2'; c.fillRect(sx - z / 2 - 4, sy - z / 2 + sweep * z - 2, z + 8, 4); });
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const s0 = 320 + j * 75 + i * 9, k = sg(t, s0, s0 + 640); if (k > 0 && k < 1) { const p = P.at(k * k * (3 - 2 * k)), o = (i % 3 - 1) * 7 * u, e = h * 0.95; save(() => { glow('#5dffd0', 5); c.fillStyle = (i * j + j) % 3 ? '#5dffd0' : '#ffe9a8'; c.fillRect(p.x + o - e / 2, p.y - e / 2, e, e); }); } }
      const b = sg(t, 960, 1620), R = Math.floor(b * N); if (b > 0 && b < 1) { save(() => { { const im = pic(S.src), K = im.width / z; c.drawImage(im, 0, (z - R * h) * K, im.width, R * h * K + 0.01, dx - z / 2, dy + z / 2 - R * h, z, R * h + 0.01); }; glow('#5dffd0', 8); c.fillStyle = '#d6fff2'; c.fillRect(dx - z / 2, dy + z / 2 - R * h - 2, z, 3); }); }
      label(t, '#5dffd0', '#04130f'); landed(t, 1620, { plain: true }); plus(t, 1620);
    },
    // Réseau : la lettre part vers un satellite, qui la renvoie dans sa case
    reseau(t) {
      const qx = sideX, qy = S.phone ? (sy + dy) / 2 - z * 1.2 : sy - z * 1.2, a = Math.min(sg(t, 60, 300), 1 - sg(t, 1750, 2050)), dr = lp(26, 0, sg(t, 0, 2000));
      const beam = (x0, y0, x1, y1, k0, k1) => { for (let i = 0; i < 7; i++) { const k = ((t / 620 + i / 7) % 1), al = k > k0 && k < k1 ? Math.sin(k * Math.PI) : 0, an = Math.atan2(y1 - y0, x1 - x0); if (al) save(() => { c.globalAlpha = al * 0.9; c.strokeStyle = '#4fd8ff'; c.lineWidth = 2.5; glow('#4fd8ff', 4); c.beginPath(); c.arc(lp(x0, x1, k) - Math.cos(an) * z * 0.6, lp(y0, y1, k) - Math.sin(an) * z * 0.6, z * 0.6, an - 0.62, an + 0.62); c.stroke(); }); } };
      const up = io(sg(t, 380, 900)), dn = io(sg(t, 1040, 1560)); if (t > 300 && t < 950) beam(sx, sy, qx, qy, 0, 1); if (t > 1000 && t < 1600) beam(qx, qy, dx, dy, 0, 1);
      if (up > 0 && up < 1) tile(S.src, lp(sx, qx, up), lp(sy, qy, up), { s: 1 - 0.55 * up, g: '#4fd8ff' }); if (dn > 0 && dn < 1) tile(S.src, lp(qx, dx, dn), lp(qy, dy, dn), { s: 0.45 + 0.55 * dn, g: '#4fd8ff' });
      const v = Math.max(1, u) * (S.phone ? 0.62 : 1); save(() => { c.globalAlpha = a; c.translate(qx + dr, qy - dr * 0.3); c.rotate(-0.45); c.scale(v, v); glow('#4fd8ff', 6); for (const d of [-1, 1]) { c.fillStyle = '#245b9c'; c.strokeStyle = '#4fd8ff'; c.lineWidth = 2; c.beginPath(); c.rect(d > 0 ? 18 : -58, -13, 40, 26); c.fill(); c.stroke(); for (const l of [10, 20, 30]) { c.beginPath(); c.moveTo((d > 0 ? 18 : -58) + l, -13); c.lineTo((d > 0 ? 18 : -58) + l, 13); c.stroke(); } } c.fillStyle = '#e3f6ff'; c.beginPath(); c.roundRect(-14, -17, 28, 34, 5); c.fill(); c.strokeStyle = '#ffd866'; c.lineWidth = 3; c.beginPath(); c.arc(0, 27, 11, Math.PI, 0); c.stroke(); });
      const k = sg(t, 900, 1250); if (k > 0 && k < 1) for (const o of [0, 0.3]) ring(qx, qy, z * (0.7 + 2 * cl(k - o)), 3, '#ffd866', 1 - k);
      const l = sg(t, 1560, 2100); if (l > 0 && l < 1) for (const o of [0, 0.22, 0.44]) if (l > o) ring(dx, dy, z * (0.5 + 2.2 * (l - o)), 2.5, '#4fd8ff', 1 - l);
      pulse(S.src, t, '#4fd8ff', z); label(t, '#4fd8ff', '#041022'); landed(t, 1560, { r: z }); plus(t, 1560);
    },
    // IA : tout le mot regarde la case, la lettre sort du bruit avec sa probabilité
    ia(t) {
      const W = S.letters.map((_, i) => i === S.hi ? 1 : [0.25, 0.4, 0.5, 0.2, 0.3][i % 5]), mean = (W.length - 1) * 0.44, a = 1 - sg(t, 1650, 1950);
      W.forEach((w, i) => { const [x0, y0] = S.letters[i], P = route(bez([x0, y0 + z * 0.4], [x0 + (i - mean) * z * 0.9, y0 + z * 3.4], [dx + (i - mean) * z * 1.5, dy - z * 3.2], [dx, dy - z * 0.45])), k = io(sg(t, 250 + i * 60, 900 + i * 60)); if (k <= 0) return; save(() => { glow('#c58bff', 5 * w); line(part(P, 0, k, 50), 1.5 + 6 * w * u, i === S.hi ? '#ff6ad5' : '#c58bff', a * (0.35 + 0.6 * w)); }); if (t < 1650) for (let j = 0; j < 4; j++) { const q = (t / 700 + j / 4 + i * 0.13) % 1; if (q < k) { const p = P.at(q); dot(p.x, p.y, (1.6 + 3.2 * w) * u, '#fff', a * Math.sin(q * Math.PI)); } } const g = sg(t, 150, 400) * a; ring(x0, y0, z * 0.52, 1 + 4 * w, i === S.hi ? '#ff6ad5' : '#c58bff', g * (0.3 + 0.7 * w)); });
      const d = sg(t, 850, 1600); if (d > 0 && d < 1) { save(() => { c.beginPath(); c.arc(dx, dy, z / 2, 0, TAU); c.clip(); tile(S.src, dx, dy, { a: d * d }); const n = 9, e = z / n; for (let i = 0; i < n * n; i++) if (rnd(i + Math.floor(t / 60) * 13) > d * 0.95) { c.globalAlpha = 1 - d * 0.6; c.fillStyle = ['#ff6ad5', '#8ab4ff', '#1d1338', '#f4eaff', '#5a4396'][Math.floor(rnd(i * 3 + Math.floor(t / 60)) * 5)]; c.fillRect(dx - z / 2 + (i % n) * e, dy - z / 2 + Math.floor(i / n) * e, e + 0.5, e + 0.5); } }); }
      if (d > 0 && t < 1700) { const p = Math.round(97 * Math.min(1, d * 1.15)), w = f * 5; box(dx + z * 0.75, dy - f / 2 - 6, w, f + 12, 6, '#100a1f', '#ff6ad5', 1.5); text(`${S.letter} ${p} %`, dx + z * 0.75 + w / 2, dy + 0.5, f, '#f4eaff'); }
      label(t, '#c58bff', '#100a1f'); landed(t, 1600, { r: z, plain: true }); plus(t, 1700);
    },
    // Quantique : la lettre part en deux copies à la fois, qui se croisent puis n'en font plus qu'une
    quantique(t) {
      pulse(S.src, t, '#3ff0d0', 10); const k = io(sg(t, 380, 1550)), A = (q) => Math.sin(q * Math.PI * 3) * z * 2.1 * Math.sin(Math.min(1, q * 1.15) * Math.PI) ** 0.6, pos = (q, d) => [lp(sx, dx, q) + d * A(q), lp(sy, dy, q)];
      const fd = 1 - sg(t, 1550, 1900); if (k > 0 && fd > 0) for (const d of [-1, 1]) for (let i = 0; i < 70; i++) { const q = i / 70; if (q < k && q > k - 0.75) { const [x, y] = pos(q, d); dot(x, y, (1.4 + 1.6 * (1 - (k - q))) * Math.max(u, 0.7), d > 0 ? '#3ff0d0' : '#ff5fa2', fd * (1 - (k - q) / 0.75)); } }
      if (k > 0 && k < 1) for (const d of [-1, 1]) { const [x, y] = pos(k, d), fl = 0.5 + 0.22 * Math.sin(t / 45 + d); for (const o of [-1, 1]) tile(S.src, x + o * 4 * u, y, { a: fl * 0.45 }); tile(S.src, x, y, { a: fl, g: d > 0 ? '#3ff0d0' : '#ff5fa2' }); }
      const m = sg(t, 1550, 1950); if (m > 0 && m < 1) { ring(dx, dy, z * (2.6 - 2 * out(m)), 3, '#3ff0d0', 1 - m); ring(dx, dy, z * (0.6 + 2.2 * out(m)), 3, '#ff5fa2', 1 - m); dot(dx, dy, z * 0.9 * (1 - m), '#fff', 0.9 * (1 - m)); }
      label(t, '#3ff0d0', '#07060f'); landed(t, 1550, { r: 10 }); plus(t, 1550);
    },
  };

  const gold = {
    git(t) { cell(t); const k = sg(t, 300, 1500) ** 1.6, a = 1 - sg(t, 1700, 2300); if (k > 0) { save(() => { glow(DEEP, 6); line(part(E, 0, k, 160), 7 * Math.max(u, 0.7), DEEP, a); }); line(part(E, 0, k, 160), 2, HOT, a); if (k < 1) { const p = E.at(k); save(() => { glow(DEEP, 12); dot(p.x, p.y, 10 * Math.max(u, 0.7), '#fff'); }); } } hit(t, 1500); spray(mx, my, t, 1500, [GOLD, DEEP, HOT]); },
    // Prod : une courbe de monitoring bat jusqu'au bouton
    prod(t) {
      cell(t); const k = sg(t, 300, 1550), a = 1 - sg(t, 1750, 2300); if (k <= 0) return; const n = 340, h = 20 * Math.max(u, 0.72), beat = 118 * Math.max(u, 0.72), sh = (d) => { const q = (d % beat) / beat; return q < 0.5 ? 0 : q < 0.56 ? -0.25 : q < 0.62 ? 1 : q < 0.69 ? -0.75 : q < 0.75 ? 0.3 : 0; };
      const pts = []; for (let i = 0; i <= n * k; i++) { const p = E.at(i / n), o = sh(i / n * E.len) * h * (i / n > 0.97 ? 0 : 1); pts.push([p.x + Math.sin(p.a) * o, p.y - Math.cos(p.a) * o]); }
      save(() => { glow(DEEP, 6); line(pts, 6 * Math.max(u, 0.7), '#0a1220', a * 0.7); line(pts, 3.5, GOLD, a); }); const p = pts[pts.length - 1]; if (k < 1) { save(() => { glow(DEEP, 14); dot(p[0], p[1], 7, '#fff'); }); ring(p[0], p[1], 8 + (t % 260) / 14, 2, GOLD, 1 - (t % 260) / 260); } hit(t, 1550);
      const q = sg(t, 1550, 2200); if (q > 0 && q < 1) for (const o of [0, 0.25]) if (q > o) save(() => { const e = (q - o) * 34; c.globalAlpha = 1 - q; box(S.mc.x - e, S.mc.y - e * 0.7, S.mc.width + 2 * e, S.mc.height + 1.4 * e, 24, null, '#34d399', 2.5); });
    },
    // Bureau 98 : l'or avance par gros blocs, avec sa fenêtre de copie
    os98(t) {
      cell(t); const e = 15 * Math.max(u, 0.72), g = e * 1.28, N = Math.floor(E.len / g), n = Math.floor(sg(t, 300, 1600) * N), a = 1 - sg(t, 1750, 2050);
      for (let i = 1; i < n; i++) { const p = E.at(i / N); save(() => { c.globalAlpha = a; c.fillStyle = '#000080'; c.fillRect(p.x - e / 2 - 2, p.y - e / 2 - 2, e + 4, e + 4); c.fillStyle = i === n - 1 ? '#fff' : '#ffd23f'; c.fillRect(p.x - e / 2, p.y - e / 2, e, e); }); }
      const w = S.phone ? 218 : 300, h = S.phone ? 96 : 112, x = S.phone ? S.wrap.x + S.wrap.width / 2 - w / 2 : S.wrap.x + S.wrap.width * 0.47, y = S.phone ? gy + z * 3 : gy + z * 2.6, o = Math.min(sg(t, 200, 201), 1 - sg(t, 1900, 1901)); if (!o) return hit(t, 1600);
      save(() => { c.fillStyle = '#c0c0c0'; c.fillRect(x, y, w, h); c.fillStyle = '#fff'; c.fillRect(x, y, w, 2); c.fillRect(x, y, 2, h); c.fillStyle = '#000'; c.fillRect(x, y + h - 2, w, 2); c.fillRect(x + w - 2, y, 2, h); const G = c.createLinearGradient(x, 0, x + w, 0); G.addColorStop(0, '#000080'); G.addColorStop(1, '#1084d0'); c.fillStyle = G; c.fillRect(x + 4, y + 4, w - 8, 22); c.textBaseline = 'middle'; c.font = '700 13px Tahoma,Arial,sans-serif'; c.fillStyle = '#fff'; c.fillText('Copie en cours…', x + 10, y + 15.5); c.fillStyle = '#000'; c.font = '13px Tahoma,Arial,sans-serif'; c.fillText(`« ${S.goldLetter} » vers « merge final »`, x + 12, y + 44);
        const by = y + 60, bw = w - 24; c.fillStyle = '#808080'; c.fillRect(x + 12, by, bw, 24); c.fillStyle = '#fff'; c.fillRect(x + 13, by + 1, bw - 1, 23); const B = Math.floor((bw - 6) / 13); for (let i = 0; i < Math.floor(n / N * B); i++) { c.fillStyle = '#e0a800'; c.fillRect(x + 16 + i * 13, by + 4, 10, 17); } }); hit(t, 1600);
    },
    // Zero-day : un viseur saute de nœud en nœud et verrouille le bouton
    zero(t) {
      cell(t); const M = 7, st = 165, pts = [[gx, gy]]; for (let i = 1; i < M; i++) { const q = i / M, x = lp(gx, mx, q), y = lp(gy, my, q); pts.push([x + (i % 2 ? 1 : -1) * z * (1.1 + rnd(i)), y + (i % 2 ? 1 : -1) * z * (S.phone ? 0.4 : 1.2)]); } pts.push([mx, my]);
      const i = Math.floor((t - 260) / st), a = 1 - sg(t, 1850, 2250); if (i < 0) return;
      const ret = (x, y, w, h, col, al) => save(() => { c.globalAlpha = al; c.strokeStyle = col; c.lineWidth = 3; glow(col, 6); const q = Math.min(w, h) * 0.32; for (const [p, r] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.moveTo(x + p * w / 2 - p * q, y + r * h / 2); c.lineTo(x + p * w / 2, y + r * h / 2); c.lineTo(x + p * w / 2, y + r * h / 2 - r * q); c.stroke(); } });
      for (let j = 0; j < Math.min(i, M); j++) { save(() => { c.setLineDash([7, 6]); line([j ? pts[j] : [lp(gx, pts[1][0], z * 0.75 / Math.hypot(pts[1][0] - gx, pts[1][1] - gy)), lp(gy, pts[1][1], z * 0.75 / Math.hypot(pts[1][0] - gx, pts[1][1] - gy))], pts[j + 1]], 2.5, GOLD, a); }); if (j) { ret(pts[j][0], pts[j][1], z * 0.5, z * 0.5, DEEP, a * 0.8); text('0x' + ['4D', '65', '72', '67', '65', '21'][j - 1], pts[j][0] + z * 0.95, pts[j][1] + z * 0.1, f, GOLD, { a }); } }
      if (i < M) { const q = cl(((t - 260) % st) / st / 0.6), p = pts[i + 1] ?? pts[M], b = pts[i], e = lp(2.6, 0.7, out(q)); ret(lp(b[0], p[0], out(q)), lp(b[1], p[1], out(q)), z * e, z * e, '#fff', 1); }
      const L = 260 + M * st, k = sg(t, L, L + 260); if (k > 0) { const e = lp(70, 8, out(k)); ret(mx, my, S.mc.width + e, S.mc.height + e, k < 1 ? '#fff' : GOLD, a); if (k === 1) { const ty = S.phone ? S.mc.y - 24 : S.mc.y + S.mc.height + 24; box(mx - f * 4, ty - f / 2 - 5, f * 8, f + 10, 0, `rgba(11,11,11,${a})`); text('root obtenu', mx, ty + 0.5, f, '#c6ff3d', { a }); } } hit(t, L + 120);
    },
    // Kernel : un flux de signes dorés
    kernel(t) {
      cell(t); const k = sg(t, 300, 1500), px = 27 * Math.max(u, 0.75), g = px * 0.62, N = Math.floor(E.len / g), head = k * (N + 26), SY = ['{', '}', '$', ';', '<', '>', '=', '(', ')', '#'];
      if (t < 2100) for (let i = 1; i < N; i++) { const age = head - i; if (age < 0) continue; const al = Math.max(0, 1 - age / 46) * (1 - sg(t, 1700, 2100)); if (al <= 0) continue; const p = E.at(i / N), j = Math.sin(i * 1.3 + t / 90) * 3 * u; text(SY[(i * 7 + Math.floor(t / 110)) % 10], p.x + Math.sin(p.a) * (j + (i % 2 ? 1 : -1) * 8 * u), p.y + Math.cos(p.a) * (j + (i % 2 ? 1 : -1) * 8 * u), px, age < 4 ? '#fff' : age < 24 ? GOLD : DEEP, { a: al, g: DEEP }); } const at = 300 + 1200 * N / (N + 26); hit(t, at); const q = sg(t, at, at + 700); if (q > 0 && q < 1) for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; text(SY[i], mx + Math.cos(a) * z * 2.2 * out(q), my + Math.sin(a) * z * 1.3 * out(q), px, GOLD, { a: 1 - q }); }
    },
    // Silicium : une goutte d'or en fusion coule et laisse sa soudure
    silicium(t) {
      const m = Math.max(u, 0.72); cell(t); const X = mx - gx, Y = my - gy, n5 = 5, q0 = [[gx, gy]]; for (let i = 0; i < n5; i++) { const x = gx + X * i / n5, y = gy + Y * i / n5, dX = X / n5, dY = Y / n5, d = Math.min(Math.abs(dX), Math.abs(dY)) * 0.8; q0.push([x + (Math.abs(dX) > Math.abs(dY) ? dX - d : 0), y + (Math.abs(dY) >= Math.abs(dX) ? Math.sign(dY) * (Math.abs(dY) - d) : 0)]); q0.push([x + dX, y + dY]); }
      const P = route(q0), k = io(sg(t, 300, 1600)), a = 1 - sg(t, 1850, 2400); if (k <= 0) return; const n = 120;
      for (let i = 1; i <= n * k; i++) { const p0 = P.at((i - 1) / n), p1 = P.at(i / n), heat = cl(1 - (k - i / n) / 0.35); line([[p0.x, p0.y], [p1.x, p1.y]], (7 + 2.2 * Math.sin(i * 0.95) + 5 * heat) * m, heat > 0.6 ? '#ffb347' : heat > 0.15 ? '#ff8a3d' : '#c9a44a', a); }
      line(part(P, 0, k, 120).map(([x, y]) => [x - 1, y - 2 * m]), 1.8 * m, '#fff6d8', a * 0.8);
      let L = 0; for (let i = 1; i < q0.length - 1; i++) { L += Math.hypot(q0[i][0] - q0[i - 1][0], q0[i][1] - q0[i - 1][1]); const on = k - L / P.len; if (on > 0) { const h = cl(1 - on / 0.35), r = (11 + 6 * Math.exp(-on * 30)) * m, [x, y] = q0[i]; save(() => { glow('#ff8a3d', 10 * h); dot(x, y, r, h > 0.15 ? '#ff9a3d' : '#c9a44a', a); }); dot(x - r * 0.3, y - r * 0.35, r * 0.32, '#fff6d8', a); } }
      if (k < 1) { const p = P.at(k), st = 1 + 0.5 * Math.sin(k * Math.PI); save(() => { glow('#ff8a3d', 20); c.translate(p.x, p.y); c.rotate(p.a); c.scale(st, 1 / Math.sqrt(st)); dot(0, 0, 19 * m, '#ffb347'); dull(); dot(3, -3, 12 * m, '#fff6d8'); }); for (let i = 0; i < 12; i++) { const q = (t / 420 + i / 12) % 1, w = P.at(k - q * 0.05), an = -Math.PI / 2 + (rnd(i) - 0.5) * 2.6; dot(w.x + Math.cos(an) * q * 60 * m, w.y + Math.sin(an) * q * 60 * m + q * q * 44 * m, 3.4 * (1 - q), '#ffd866', 1 - q); } }
      hit(t, 1600); const q = sg(t, 1600, 2200); if (q > 0 && q < 1) for (let i = 0; i < 16; i++) { const an = -Math.PI / 2 + (i / 15 - 0.5) * 2.9, r = z * 2.4 * out(q) * (0.5 + rnd(i) * 0.7); dot(mx + Math.cos(an) * r, my + Math.sin(an) * r + q * q * z * 1.5, 4.5 * m * (1 - q), i % 2 ? '#ff8a3d' : GOLD, 1 - q); }
    },
    // Réseau : des impulsions de lumière dans une fibre
    reseau(t) {
      const m = Math.max(u, 0.72); cell(t); const a = Math.min(sg(t, 150, 420), 1 - sg(t, 1750, 2250)), dr = sg(t, 150, 650); line(part(wind, 0, dr), 10 * m, '#0a2147', a); line(part(wind, 0, dr), 3 * m, '#7a6a35', a);
      for (let i = 1; i < 6; i++) { const q = i / 6, p = wind.at(q); if (dr < q) continue; let w = 0; for (let j = 0; j < 4; j++) w = Math.max(w, 1 - Math.abs(t - (600 + j * 170 + q * 520)) / 130); box(p.x - 7 * m, p.y - 7 * m, 14 * m, 14 * m, 7 * m, w > 0 ? HOT : '#0a2147', GOLD, 2); if (w > 0) ring(p.x, p.y, (8 + 16 * w) * m, 2, GOLD, a * w); }
      for (let j = 0; j < 4; j++) { const k = sg(t, 600 + j * 170, 1120 + j * 170); if (k > 0 && k < 1) { const tail = Math.max(0, k - 0.17); save(() => { glow(DEEP, 9); line(part(wind, tail, k, 24), 9 * m, GOLD); line(part(wind, lp(tail, k, 0.5), k, 14), 4.5 * m, '#fff'); }); } const q = sg(t, 1120 + j * 170, 1420 + j * 170); if (q > 0 && q < 1) ring(mx, my, z * (0.6 + 1.8 * q), 2.5, GOLD, 1 - q); } hit(t, 1630);
    },
    // IA : l'or traverse un réseau de neurones, couche par couche
    ia(t) {
      const m = Math.max(u, 0.72); cell(t); const C = [1, 4, 6, 6, 4, 1], end = S.phone ? [mx, my - 16] : [mx, my + 16], an = Math.atan2(end[1] - gy, end[0] - gx), sp = S.phone ? 34 : 62, a = 1 - sg(t, 1750, 2250), st = 215;
      const node = (l, i) => { const q = l / 5, o = (i - (C[l] - 1) / 2) * sp; return [lp(gx, end[0], q) - Math.sin(an) * o, lp(gy, end[1], q) + Math.cos(an) * o]; };
      for (let l = 0; l < 5; l++) { const k = sg(t, 280 + l * st, 280 + (l + 1) * st); if (k <= 0) continue; for (let i = 0; i < C[l]; i++) for (let j = 0; j < C[l + 1]; j++) { const [x0, y0] = node(l, i), [x1, y1] = node(l + 1, j), w = rnd(l * 40 + i * 7 + j); line([[x0, y0], [lp(x0, x1, k), lp(y0, y1, k)]], (0.8 + 2.6 * w * w) * m, w > 0.72 ? HOT : DEEP, a * (0.25 + 0.65 * w)); if (k < 1 && w > 0.35) dot(lp(x0, x1, k), lp(y0, y1, k), 3.5 * m, '#fff', a); } }
      for (let l = 1; l < 5; l++) { const k = sg(t, 280 + l * st - 40, 280 + l * st + 200); if (k > 0) for (let i = 0; i < C[l]; i++) { const [x, y] = node(l, i), on = rnd(l * 9 + i * 5) > 0.3; save(() => { if (on) glow(DEEP, 9); dot(x, y, (9 + 5 * Math.sin(k * Math.PI)) * m, on ? GOLD : '#5a4396', a); }); ring(x, y, 9 * m, 2, on ? HOT : '#b3a0d6', a); } } hit(t, 280 + 5 * st);
    },
    // Quantique : l'or prend tous les chemins à la fois, un seul reste quand il arrive
    quantique(t) {
      const m = Math.max(u, 0.72); cell(t); const N = 11, k = io(sg(t, 280, 1250)), cz = sg(t, 1300, 1420), a = 1 - sg(t, 1800, 2300), end = [mx, my + (S.phone ? -12 : 12)], dd = Math.hypot(end[0] - gx, end[1] - gy), hw = S.phone ? 175 : 330, nx = -(end[1] - gy) / dd * hw, ny = (end[0] - gx) / dd * hw; if (k <= 0) return;
      for (let i = 0; i < N; i++) { const s = (i / (N - 1) - 0.5) * 2, keep = i === 3, W = route(bez([gx, gy], [lp(gx, end[0], 0.28) + s * nx, lp(gy, end[1], 0.28) + s * ny], [lp(gx, end[0], 0.72) + s * nx, lp(gy, end[1], 0.72) + s * ny], end, 40)), al = keep ? 1 : 1 - cz; if (al <= 0) continue; const M = 54; for (let j = 1; j < M * k; j++) { const p = W.at(j / M); dot(p.x, p.y, (2.5 + 1.3 * Math.sin(j * 0.9 - t / 70 + i)) * m, i % 3 ? GOLD : HOT, a * al * (0.6 + 0.3 * Math.sin(t / 60 + i * 2 + j * 0.2))); } if (k < 1) { const p = W.at(k); save(() => { glow(DEEP, 8); dot(p.x, p.y, 8 * m, HOT, 0.65 + 0.35 * Math.sin(t / 40 + i * 2)); }); } if (keep && cz > 0) save(() => { glow(DEEP, 10); line(part(W, 0, 1, 60), (2 + 7 * (1 - sg(t, 1420, 1900))) * m, HOT, a * cz); }); }
      const q = sg(t, 1300, 1700); if (q > 0 && q < 1) { ring(mx, my, z * 3 * (1 - out(q)) + 8, 3, HOT, 1 - q); dot(mx, my, z * 0.8 * (1 - q), '#fff', 0.8 * (1 - q)); } hit(t, 1420);
    },
  };
  const wrap = (f) => (t) => { f(t); if (t > 420) tile(S.gold, gx, gy); };
  return { cherry, gold: Object.fromEntries(Object.entries(gold).map(([n, f]) => [n, wrap(f)])) };
}
