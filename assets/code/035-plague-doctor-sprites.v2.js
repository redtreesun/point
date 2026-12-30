/* ============================================================================
 * 035-plague-doctor-sprites.v2.js — [035] 플레이그 닥터 ULTRA v2.0 코드 아트 모듈
 * 「부리 가면의 기록 — 세 번째 종소리」 (v1.0 assets/code/035-plague-doctor-sprites.js 보존 · 덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 포함: 팔레트/필터 6종(Filters: none·neon·sepia·mono·ink·crimson) · GameArt(가산 글로우 스프라이트·목판 해칭·그레인·비네트)
 *       Sky(3구역 고딕 배경 다층 패럴랙스 + 스토리 배경 6종) · GameSprites(베스퍼·코르·적 3종·보스 3인·구체·패리·궤도)
 *       GameFX(파티클·링·참격 아크·플로터·섬광) · Portraits(초상화 6인 × 감정 표정 10종)
 * 사용: <script src="../code/035-plague-doctor-sprites.v2.js"></script>
 *       → window.PlagueDoctorArtV2 · 단축 전역 GameArt / Sky / GameSprites / GameFX / Portraits / Filters
 *       예) Sky.configure(w, h, dpr); Sky.draw(ctx, 'harbor', w, h, t, dt, {px:0});
 *           Filters.set('crimson'); Filters.post(ctx, w, h);
 *           Portraits.draw(ctx, 'vesper', 'resolve', cx, cy, 1, t);
 *           GameSprites.vesper(ctx, x, y, t, {facing:1});
 * 데모: assets/demos/035-plague-doctor-v2-demo.html
 * 원본: games/035-plague-doctor-v2.html (단독 HTML · 외부 요청 0) — 같은 코드 아트를 인라인으로 담음
 * ========================================================================== */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.PlagueDoctorArtV2 = api;
  root.GameArt = api.GameArt; root.Sky = api.Sky; root.GameSprites = api.GameSprites;
  root.GameFX = api.GameFX; root.Portraits = api.Portraits; root.Filters = api.Filters;
})(typeof window !== 'undefined' ? window : globalThis, function () {
/* ============================================================================
 * 035-plague-doctor-sprites.v2.js — [035] 플레이그 닥터 ULTRA v2.0 코드 아트 모듈
 * 「부리 가면의 기록 — 세 번째 종소리」 (v1.0 assets/code/035-plague-doctor-sprites.js 보존 · 덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 포함: 팔레트/필터 6종(Filters: none·neon·sepia·mono·ink·crimson) · GameArt(가산 글로우 스프라이트·목판 해칭·그레인·비네트)
 *       Sky(3구역 고딕 배경 다층 패럴랙스: harbor 잿빛 항구 골목 · graveyard 흑사병 묘지 · church 역병의 교회
 *            + 스토리 배경 6종: harbor·graveyard·church·belfry·dawn·void)
 *       GameSprites(베스퍼·코르·역병 쥐·흑사병 구울·부푼 감염체·역병 간수장·묘지기 거인·종지기 역병주·방역 구체·패리 파동·역병 궤도)
 *       GameFX(파티클·링·참격 아크·플로터·섬광) · Portraits(초상화 6인 × 감정 표정 10종)
 * 사용: script 태그로 ../code/035-plague-doctor-sprites.v2.js 를 불러온다.
 *       → window.PlagueDoctorArtV2 · 단축 전역 GameArt / Sky / GameSprites / GameFX / Portraits / Filters
 *       예) Sky.configure(w, h, dpr); Sky.draw(ctx, 'harbor', w, h, t, dt, {px:0});
 *           Filters.set('crimson'); Filters.post(ctx, w, h);
 *           Portraits.draw(ctx, 'vesper', 'resolve', cx, cy, 1, t);
 *           GameSprites.vesper(ctx, x, y, t, {facing:1});
 * 데모: assets/demos/035-plague-doctor-v2-demo.html
 * 원본: games/035-plague-doctor-v2.html (단독 HTML · 외부 요청 0) — 같은 코드 아트를 인라인으로 담음
 * ========================================================================== */
'use strict';
const TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const irand = (a, b) => Math.floor(rand(a, b + 1));
const choice = a => a[Math.floor(Math.random() * a.length)];
const dd = (a, b, c, d) => Math.hypot(a - c, b - d);
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeInOut = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
function hexRGB(h) { if (!h || h[0] !== '#') h = '#888888'; h = h.slice(1); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function rgba(c, a) { const v = hexRGB(c); return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + a + ')'; }
function mixc(c1, c2, t) { const a = hexRGB(c1), b = hexRGB(c2); return 'rgb(' + a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',') + ')'; }
function seeded(s) { let x = (s * 9301 + 49297) % 233280; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
function el(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, TAU); }

/* ===== 팔레트 & 필터 (none | neon | sepia | mono | ink | crimson) ===== */
const PAL_BASE = { bg: '#07060d', bg2: '#130f24', shade: '#0d0a17', wood: '#1a1626', wood2: '#251e36', ink: '#efe6cf', inkDim: '#b8ab90', bone: '#e9dfc4', paper: '#e6d8b8', neon: '#39ffd0', neon2: '#17b896', violet: '#9b6bff', violet2: '#6236c9', magenta: '#ff3ea5', blood: '#c2183a', gold: '#ffd166' };
const FILTER_DEFS = {
  none: { pal: {}, post: null, label: '원본 목판' },
  neon: { pal: { bg: '#04030a', bg2: '#161042', shade: '#0a0822', wood: '#161234', wood2: '#241c52', ink: '#f2fbff', inkDim: '#a9c2e8', bone: '#eef7ff', paper: '#d9f2ff', neon: '#2bffd2', neon2: '#00e0ff', violet: '#b56bff', violet2: '#7d3bff', magenta: '#ff4fd8', blood: '#ff2e63', gold: '#ffe27a' }, post: 'neon', label: '네온' },
  sepia: { pal: { bg: '#120d07', bg2: '#271c0f', shade: '#1c140a', wood: '#2b2114', wood2: '#3b2c1a', ink: '#f4e6c8', inkDim: '#c8ae82', bone: '#f1e3c4', paper: '#ecd9b2', neon: '#f0c57c', neon2: '#c99a54', violet: '#b78b56', violet2: '#8a6338', magenta: '#d07a44', blood: '#8f3a22', gold: '#f2c76e' }, post: 'sepia', label: '세피아' },
  mono: { pal: { bg: '#050506', bg2: '#1a1a1c', shade: '#0e0e10', wood: '#1b1b1e', wood2: '#2b2b2f', ink: '#f4f4f4', inkDim: '#bdbdbd', bone: '#ececec', paper: '#e8e8e8', neon: '#ffffff', neon2: '#cfcfcf', violet: '#d8d8d8', violet2: '#9a9a9a', magenta: '#e8e8e8', blood: '#8c8c8c', gold: '#f0f0f0' }, post: 'mono', label: '흑백' },
  ink: { pal: { bg: '#100d08', bg2: '#201911', shade: '#15110b', wood: '#17120b', wood2: '#241b11', ink: '#f0e4c8', inkDim: '#c2b08a', bone: '#f5ecd4', paper: '#ece1c6', neon: '#efe3c6', neon2: '#c8b896', violet: '#d8c9a8', violet2: '#a89a7c', magenta: '#efe3c6', blood: '#4a3c2c', gold: '#e8d8b0' }, post: 'ink', label: '잉크 판화' },
  crimson: { pal: { bg: '#0c0306', bg2: '#280912', shade: '#16050a', wood: '#1e0a10', wood2: '#34131c', ink: '#ffeae4', inkDim: '#d4a49c', bone: '#f6e0d8', paper: '#f2d6ce', neon: '#ff4d5e', neon2: '#ff2e4d', violet: '#e0479a', violet2: '#a3226e', magenta: '#ff2e4d', blood: '#ff1f3d', gold: '#ffb86b' }, post: 'crimson', label: '크림슨' },
};
let curFilter = 'none';
const pal = {};
function applyPal(name) { Object.assign(pal, PAL_BASE, (FILTER_DEFS[name] || FILTER_DEFS.none).pal); }
applyPal('none');

const Filters = {
  NAMES: ['none', 'neon', 'sepia', 'mono', 'ink', 'crimson'],
  onChange: null,
  set(name) { if (!FILTER_DEFS[name]) name = 'none'; curFilter = name; applyPal(name); Sky.invalidate(); if (typeof this.onChange === 'function') this.onChange(name); return name; },
  get() { return curFilter; },
  label(n) { return (FILTER_DEFS[n || curFilter] || {}).label || ''; },
  palette() { return pal; },
  post(c, w, h) {
    const f = curFilter; if (f === 'none' || !(FILTER_DEFS[f] || {}).post) return;
    c.save();
    if (f === 'mono') {
      c.globalCompositeOperation = 'saturation'; c.fillStyle = '#808080'; c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'overlay'; c.globalAlpha = 0.16; c.fillStyle = '#808080'; c.fillRect(0, 0, w, h);
    } else if (f === 'sepia') {
      c.globalCompositeOperation = 'color'; c.globalAlpha = 0.55; c.fillStyle = '#a8783e'; c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'multiply'; c.globalAlpha = 0.32; c.fillStyle = '#f0d7a8'; c.fillRect(0, 0, w, h);
    } else if (f === 'ink') {
      c.globalCompositeOperation = 'saturation'; c.fillStyle = '#808080'; c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'multiply'; c.globalAlpha = 0.45; c.fillStyle = '#f3e6c8'; c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'overlay'; c.globalAlpha = 0.3; c.fillStyle = '#1c1c1c'; c.fillRect(0, 0, w, h);
    } else if (f === 'crimson') {
      c.globalCompositeOperation = 'color'; c.globalAlpha = 0.5; c.fillStyle = '#c8102e'; c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.07; c.fillStyle = '#ff2040'; c.fillRect(0, 0, w, h);
    } else if (f === 'neon') {
      c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.1;
      const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#00ffd0'); g.addColorStop(0.5, '#000000'); g.addColorStop(1, '#8a3cff');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    }
    c.restore();
  },
};

/* ===== GameArt — 오프스크린 가산 글로우 · 목판 해칭 · 그레인 ===== */
const GameArt = {
  _glow: {}, _fog: {}, _grain: null,
  glowSprite(col) {
    let s = this._glow[col]; if (s) return s;
    s = document.createElement('canvas'); s.width = 96; s.height = 96;
    const g = s.getContext('2d'); const gr = g.createRadialGradient(48, 48, 1, 48, 48, 47);
    gr.addColorStop(0, rgba(col, 1)); gr.addColorStop(0.32, rgba(col, 0.56)); gr.addColorStop(0.68, rgba(col, 0.15)); gr.addColorStop(1, rgba(col, 0));
    g.fillStyle = gr; g.fillRect(0, 0, 96, 96); this._glow[col] = s; return s;
  },
  drawGlow(c, x, y, r, col, a, comp) {
    if (r <= 0) return; const s = this.glowSprite(col);
    c.save(); c.globalCompositeOperation = comp || 'lighter'; c.globalAlpha = a == null ? 1 : a;
    c.drawImage(s, x - r, y - r, r * 2, r * 2); c.restore();
  },
  fogSprite(col) {
    let s = this._fog[col]; if (s) return s;
    s = document.createElement('canvas'); s.width = 128; s.height = 64;
    const g = s.getContext('2d'); const gr = g.createRadialGradient(64, 32, 2, 64, 32, 62);
    gr.addColorStop(0, rgba(col, 0.9)); gr.addColorStop(0.45, rgba(col, 0.4)); gr.addColorStop(1, rgba(col, 0));
    g.save(); g.scale(1, 0.5); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.restore();
    this._fog[col] = s; return s;
  },
  drawFog(c, x, y, rx, ry, col, a) {
    const s = this.fogSprite(col); c.save(); c.globalAlpha = a == null ? 1 : a; c.drawImage(s, x - rx, y - ry, rx * 2, ry * 2); c.restore();
  },
  /* 대각선 목판 해칭 — 사각형 안을 클리핑해 그림 */
  hatch(c, x, y, w, h, gap, col, lw) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    this.hatchLines(c, x, y, w, h, gap, col, lw, -Math.PI / 4); c.restore();
  },
  /* 주어진 사각형 안에만 임의 각도 평행선 해칭 (스스로 클립) */
  hatchLines(c, x, y, w, h, gap, col, lw, ang) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.strokeStyle = col; c.lineWidth = lw || 1; c.beginPath();
    const a = ang == null ? -Math.PI / 4 : ang, dx = Math.cos(a), dy = Math.sin(a);
    const cx = x + w / 2, cy = y + h / 2, L = Math.hypot(w, h);
    for (let d = -L; d <= L; d += gap) { const px = cx - dy * d, py = cy + dx * d; c.moveTo(px - dx * L, py - dy * L); c.lineTo(px + dx * L, py + dy * L); }
    c.stroke(); c.restore();
    c.beginPath();   // 해칭이 호출자의 현재 path 를 덮어써 남은 선분이 stroke 되지 않도록 비운다
  },
  /* 형태 안쪽에만 비스듬한 목판 명암 — pathFn 으로 실루엣을 그려 클립 */
  hatchShape(c, pathFn, gap, col, lw, ang, ox, oy, ow, oh) {
    c.save(); c.beginPath(); pathFn(c); c.clip();
    this.hatchLines(c, ox, oy, ow, oh, gap, col, lw, ang);
    c.restore();
  },
  /* 반짝임 별(4갈래) — 파티클/패리용 */
  star4(c, x, y, r, col, a) {
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a == null ? 1 : a; c.fillStyle = col; c.beginPath();
    for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * 0.32 : r, an = i * Math.PI / 4; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(an) * rr, y + Math.sin(an) * rr); }
    c.closePath(); c.fill(); c.restore();
  },
  grainTile() {
    if (this._grain) return this._grain;
    const s = document.createElement('canvas'); s.width = 96; s.height = 96; const g = s.getContext('2d'); const r = seeded(9);
    for (let i = 0; i < 420; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,' + (r() * 0.07).toFixed(3) + ')' : 'rgba(0,0,0,' + (r() * 0.12).toFixed(3) + ')'; g.fillRect(r() * 96, r() * 96, 1 + r() * 2, 1); }
    this._grain = s; return s;
  },
  grain(c, w, h, a) {
    const t = this.grainTile(); c.save(); c.globalAlpha = a == null ? 0.5 : a;
    for (let y = 0; y < h; y += 96) for (let x = 0; x < w; x += 96) c.drawImage(t, x, y);
    c.restore();
  },
  vignette(c, w, h, s) {
    const g = c.createRadialGradient(w / 2, h * 0.46, Math.min(w, h) * 0.30, w / 2, h * 0.5, Math.max(w, h) * 0.74);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,' + (s == null ? 0.72 : s) + ')');
    c.save(); c.fillStyle = g; c.fillRect(0, 0, w, h); c.restore();
  },
  /* 나뭇결·종이 섬유 같은 미세 텍스처 */
  fibers(c, w, h, col, a) {
    const r = seeded(31); c.save(); c.strokeStyle = rgba(col, a == null ? 0.05 : a); c.lineWidth = 1;
    for (let i = 0; i < 46; i++) { const x = r() * w, y = r() * h, l = 10 + r() * 40; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l * 0.5, y + (r() - 0.5) * 6, x + l, y + (r() - 0.5) * 3); c.stroke(); }
    c.restore();
  },
  /* 뾰족 고딕 아치 경로 */
  archPath(c, x, y, w, h, point) {
    const p = point == null ? 0.42 : point;
    c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + h * p);
    c.quadraticCurveTo(x + w * 0.08, y + h * 0.10, x + w / 2, y);
    c.quadraticCurveTo(x + w * 0.92, y + h * 0.10, x + w, y + h * p);
    c.lineTo(x + w, y + h); c.closePath();
  },
};

/* ============================================================================
 * Sky — 3구역 고딕 배경 다층 패럴랙스 + 스토리 배경 6종
 * ========================================================================== */
const BLEED = 22;
const VAULT = { W: 0, H: 0, dpr: 1 };
function horizonY(h) { return h * 0.68; }

/* 항구·묘지·교회 동적 앵커 (배경 빌드와 drawDynamic 공유) */
function harborLanterns(w, h) { return [{ x: w * 0.155, y: h * 0.425, r: 34 }, { x: w * 0.845, y: h * 0.405, r: 34 }, { x: w * 0.285, y: h * 0.497, r: 22 }, { x: w * 0.715, y: h * 0.503, r: 22 }]; }
function graveSpots(w, h) { return [{ x: w * 0.30, y: h * 0.71, r: 26 }, { x: w * 0.56, y: h * 0.735, r: 22 }, { x: w * 0.72, y: h * 0.70, r: 26 }, { x: w * 0.42, y: h * 0.78, r: 20 }, { x: w * 0.86, y: h * 0.76, r: 18 }]; }
function churchWindows(w, h) { return [{ x: w * 0.20, y: h * 0.115, w: w * 0.16, h: h * 0.30, c: 0 }, { x: w * 0.42, y: h * 0.085, w: w * 0.16, h: h * 0.33, c: 1 }, { x: w * 0.64, y: h * 0.115, w: w * 0.16, h: h * 0.30, c: 2 }]; }

/* ── 1구역: 잿빛 항구 골목 ── */
function harborFar(c, w, h) {
  const hz = horizonY(h);
  let g = c.createLinearGradient(0, 0, 0, hz);
  g.addColorStop(0, pal.bg); g.addColorStop(0.55, mixc(pal.bg, pal.violet2, 0.30)); g.addColorStop(1, mixc(pal.bg2, pal.violet2, 0.22));
  c.fillStyle = g; c.fillRect(-BLEED, -BLEED, w + BLEED * 2, hz + BLEED + 4);
  // 목판 하늘 해칭
  c.save(); c.strokeStyle = rgba(pal.ink, 0.06); c.lineWidth = 1;
  for (let y = 4; y < hz; y += 7) { c.beginPath(); for (let x = -BLEED; x <= w + BLEED; x += 12) { const yy = y + Math.sin(x * 0.05 + y * 0.13) * 2.2; if (x === -BLEED) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); }
  c.restore();
  // 별
  const r = seeded(77);
  for (let i = 0; i < 80; i++) { const x = r() * w, y = r() * hz * 0.72, s = r() * 1.3 + 0.35; c.fillStyle = rgba(pal.ink, 0.2 + r() * 0.55); c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); }
  // 달
  const mx = w * 0.775, my = h * 0.135, mr = Math.min(w, h) * 0.082;
  GameArt.drawGlow(c, mx, my, mr * 3.6, pal.violet, 0.20);
  GameArt.drawGlow(c, mx, my, mr * 2.0, pal.ink, 0.22);
  c.fillStyle = pal.bone; c.beginPath(); c.arc(mx, my, mr, 0, TAU); c.fill();
  c.save(); c.beginPath(); c.arc(mx, my, mr, 0, TAU); c.clip();
  c.fillStyle = rgba(pal.bg, 0.72); c.beginPath(); c.arc(mx - mr * 0.52, my - mr * 0.30, mr * 0.96, 0, TAU); c.fill();
  GameArt.hatchLines(c, mx - mr, my - mr, mr * 2, mr * 2, 5, rgba(pal.ink, 0.18), 1, -0.7);
  c.restore();
  // 구름 띠
  const rc = seeded(5);
  for (let i = 0; i < 6; i++) { const cx = w * (0.06 + i * 0.17) + rc() * 16, cy = h * (0.07 + rc() * 0.18), rw = 54 + rc() * 46, rh = 7 + rc() * 7; c.fillStyle = rgba(pal.bg2, 0.86); el(c, cx, cy, rw, rh); c.fill(); c.strokeStyle = rgba(pal.ink, 0.25); c.lineWidth = 1; c.beginPath(); c.moveTo(cx - rw * 0.8, cy + rh * 0.2); c.quadraticCurveTo(cx, cy - rh * 0.9, cx + rw * 0.8, cy + rh * 0.1); c.stroke(); }
  // 먼 항구 스카이브 — 창고·돛대·종탑
  const far = mixc(pal.bg, pal.ink, 0.10);
  c.fillStyle = far;
  let x = -10, i = 0;
  while (x < w + 10) { const bw = 20 + (i * 37 % 24), bh = 16 + (i * 53 % 38); c.fillRect(x, hz - bh, bw, bh); c.beginPath(); c.moveTo(x - 2, hz - bh); c.lineTo(x + bw / 2, hz - bh - 7 - (i % 3) * 4); c.lineTo(x + bw + 2, hz - bh); c.closePath(); c.fill(); x += bw + (i % 3) + 1; i++; }
  // 돛대와 크레인
  c.strokeStyle = far; c.lineWidth = 1.6;
  for (let k = 0; k < 5; k++) { const px = w * (0.08 + k * 0.085); c.beginPath(); c.moveTo(px, hz); c.lineTo(px, hz - 40 - (k % 2) * 18); c.moveTo(px - 9, hz - 34 - (k % 2) * 18); c.lineTo(px + 9, hz - 34 - (k % 2) * 18); c.stroke(); c.lineWidth = 1; c.beginPath(); c.moveTo(px, hz - 40 - (k % 2) * 18); c.lineTo(px + 12, hz); c.stroke(); c.lineWidth = 1.6; }
  // 종탑 (세 개의 아치 — 종 세 개)
  const tx = w * 0.33, tw = 30, th = h * 0.30;
  c.fillStyle = far; c.fillRect(tx - tw / 2, hz - th, tw, th);
  c.beginPath(); c.moveTo(tx - tw / 2 - 4, hz - th); c.lineTo(tx, hz - th - 44); c.lineTo(tx + tw / 2 + 4, hz - th); c.closePath(); c.fill();
  c.fillStyle = rgba(pal.neon, 0.55);
  for (let k = 0; k < 3; k++) { const ax = tx - 9 + k * 9; c.beginPath(); c.arc(ax, hz - th + 14, 3.2, Math.PI, 0); c.lineTo(ax + 3.2, hz - th + 22); c.lineTo(ax - 3.2, hz - th + 22); c.closePath(); c.fill(); }
  c.fillStyle = rgba(pal.ink, 0.35); c.fillRect(tx - tw / 2, hz - th + 30, tw, 2);
  // 바다 띠
  c.fillStyle = mixc(pal.bg, pal.neon2, 0.14); c.fillRect(-BLEED, hz - 2, w + BLEED * 2, 16);
  c.strokeStyle = rgba(pal.neon, 0.28); c.lineWidth = 1;
  const rs = seeded(12);
  for (let k = 0; k < 22; k++) { const sx = rs() * w, sy = hz + rs() * 10; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + 6 + rs() * 14, sy); c.stroke(); }
  // 하늘 실루엣에 목판 해칭
  c.save(); c.globalCompositeOperation = 'source-atop'; c.strokeStyle = rgba(pal.bg, 0.4); c.lineWidth = 1; c.beginPath(); for (let yy = hz - 80; yy < hz; yy += 4) { c.moveTo(-BLEED, yy); c.lineTo(w + BLEED, yy - 3); } c.stroke(); c.restore();
}

/* 영국풍 목조·회벽 가옥(튜더) — 기울어진 골목집 */
function tudorHouse(c, x, baseY, hw, hh, lean, seedN, lit) {
  const r = seeded(seedN);
  c.save(); c.translate(x, baseY); c.rotate(lean);
  // 벽
  c.fillStyle = pal.wood; c.fillRect(-hw / 2, -hh, hw, hh);
  GameArt.hatch(c, -hw / 2, -hh, hw, hh, 6, rgba(pal.ink, 0.10), 1);
  c.strokeStyle = rgba(pal.ink, 0.55); c.lineWidth = 2; c.strokeRect(-hw / 2, -hh, hw, hh);
  // 목조 골격 (수직·대각 빔)
  c.strokeStyle = rgba(pal.ink, 0.42); c.lineWidth = 2.2;
  c.beginPath();
  for (let k = 1; k < 3; k++) { c.moveTo(-hw / 2 + hw * k / 3, -hh); c.lineTo(-hw / 2 + hw * k / 3, 0); }
  c.moveTo(-hw / 2, -hh * 0.5); c.lineTo(hw / 2, -hh * 0.5);
  c.moveTo(-hw / 2, -hh); c.lineTo(0, -hh * 0.5); c.moveTo(hw / 2, -hh); c.lineTo(0, -hh * 0.5);
  c.moveTo(-hw / 2, -hh * 0.5); c.lineTo(-hw * 0.15, 0); c.moveTo(hw / 2, -hh * 0.5); c.lineTo(hw * 0.15, 0);
  c.stroke();
  // 박공 지붕
  c.fillStyle = pal.shade; c.beginPath(); c.moveTo(-hw / 2 - 7, -hh + 2); c.lineTo(0, -hh - hw * 0.42); c.lineTo(hw / 2 + 7, -hh + 2); c.closePath(); c.fill();
  c.save(); c.beginPath(); c.moveTo(-hw / 2 - 7, -hh + 2); c.lineTo(0, -hh - hw * 0.42); c.lineTo(hw / 2 + 7, -hh + 2); c.closePath(); c.clip();
  c.strokeStyle = rgba(pal.ink, 0.35); c.lineWidth = 1.2; c.beginPath();
  for (let yy = -hh - hw * 0.44; yy < -hh + 2; yy += 6) { c.moveTo(-hw, yy); c.lineTo(hw, yy); } c.stroke(); c.restore();
  c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 2; c.beginPath(); c.moveTo(-hw / 2 - 7, -hh + 2); c.lineTo(0, -hh - hw * 0.42); c.lineTo(hw / 2 + 7, -hh + 2); c.stroke();
  // 문
  c.fillStyle = pal.shade; c.fillRect(-hw * 0.12, -hh * 0.30, hw * 0.24, hh * 0.30); c.strokeStyle = rgba(pal.ink, 0.5); c.lineWidth = 1.6; c.strokeRect(-hw * 0.12, -hh * 0.30, hw * 0.24, hh * 0.30);
  // 창문 2×2
  const ww = hw * 0.24, wh = hh * 0.16;
  for (let row = 0; row < 2; row++) for (let col = 0; col < 2; col++) {
    const wx = -hw * 0.40 + col * hw * 0.56, wy = -hh * 0.86 + row * hh * 0.36;
    const on = lit && ((row * 2 + col + seedN) % 3 === 0) && r() < 0.8;
    if (on) { c.fillStyle = rgba(pal.gold, 0.82); c.fillRect(wx, wy, ww, wh); c.fillStyle = rgba(pal.neon, 0.5); c.fillRect(wx + 1, wy + 1, ww - 2, wh * 0.4); }
    else { c.fillStyle = pal.bg; c.fillRect(wx, wy, ww, wh); c.strokeStyle = rgba(pal.ink, 0.45); c.lineWidth = 1.4; c.beginPath(); c.moveTo(wx + 2, wy + 2); c.lineTo(wx + ww - 2, wy + wh - 2); c.moveTo(wx + ww - 2, wy + 2); c.lineTo(wx + 2, wy + wh - 2); c.stroke(); }
    c.strokeStyle = rgba(pal.ink, 0.55); c.lineWidth = 1.4; c.strokeRect(wx, wy, ww, wh);
    c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2); c.stroke();
  }
  c.restore();
}

function harborMid(c, w, h) {
  const gy = h * 0.705;
  const houses = [
    { x: w * 0.075, hw: 122, hh: h * 0.50, lean: -0.025, s: 3, lit: 1, side: -1 },
    { x: w * 0.205, hw: 86, hh: h * 0.385, lean: -0.035, s: 5, lit: 1, side: -1 },
    { x: w * 0.295, hw: 58, hh: h * 0.295, lean: -0.05, s: 8, lit: 0, side: -1 },
    { x: w * 0.925, hw: 118, hh: h * 0.475, lean: 0.025, s: 11, lit: 1, side: 1 },
    { x: w * 0.795, hw: 84, hh: h * 0.37, lean: 0.035, s: 13, lit: 1, side: 1 },
    { x: w * 0.705, hw: 56, hh: h * 0.29, lean: 0.05, s: 17, lit: 0, side: 1 },
  ];
  // 원근 순서: 먼 것부터
  for (const hhuse of houses.slice().sort((a, b) => a.hw - b.hw)) tudorHouse(c, hhuse.x, gy + 6 - hhuse.hw * 0.05, hhuse.hw, hhuse.hh, hhuse.lean, hhuse.s, hhuse.lit);
  // 골목 입구 간판·등롱 괄호
  for (const L of harborLanterns(w, h)) {
    c.strokeStyle = rgba(pal.ink, 0.55); c.lineWidth = 2; c.beginPath(); c.moveTo(L.x - 7, L.y - 16); c.lineTo(L.x + 7, L.y - 16); c.stroke();
    c.beginPath(); c.moveTo(L.x, L.y - 16); c.lineTo(L.x, L.y - 9); c.stroke();
    c.fillStyle = pal.shade; c.strokeStyle = rgba(pal.ink, 0.7); c.lineWidth = 1.5; c.beginPath(); c.roundRect(L.x - 5.5, L.y - 9, 11, 15, 3); c.fill(); c.stroke();
    c.fillStyle = pal.gold; c.fillRect(L.x - 3.4, L.y - 6, 6.8, 9.5);
    c.beginPath(); c.moveTo(L.x - 6, L.y - 9); c.lineTo(L.x, L.y - 13.5); c.lineTo(L.x + 6, L.y - 9); c.closePath(); c.fill(); c.stroke();
  }
  // 걸려 있는 약국 간판 (왼쪽 집) — ⚕
  c.save(); c.translate(w * 0.205, h * 0.365); c.rotate(-0.06);
  c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.65); c.lineWidth = 1.6; c.beginPath(); c.roundRect(-17, -10, 34, 20, 4); c.fill(); c.stroke();
  c.fillStyle = pal.neon; c.font = '900 14px serif'; c.textAlign = 'center'; c.fillText('⚕', 0, 5); c.textAlign = 'left'; c.restore();
  // 안개 밑바닥 색
  const g = c.createLinearGradient(0, gy - 40, 0, gy + 30); g.addColorStop(0, rgba(pal.bg2, 0)); g.addColorStop(1, rgba(pal.bg2, 0.85)); c.fillStyle = g; c.fillRect(-BLEED, gy - 40, w + BLEED * 2, 70);
}

function harborNear(c, w, h) {
  const gy = horizonY(h) + 6;
  // 젖은 석판 바닥
  let g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, mixc(pal.bg, pal.wood, 0.55)); g.addColorStop(1, mixc(pal.bg, '#000000', 0.4));
  c.fillStyle = g; c.beginPath(); c.moveTo(-BLEED, gy); c.lineTo(w + BLEED, gy); c.lineTo(w + BLEED, h + BLEED); c.lineTo(-BLEED, h + BLEED); c.closePath(); c.fill();
  // 원근 석재 줄눈
  const vx = w / 2, vy = gy - 8;
  c.strokeStyle = rgba(pal.ink, 0.10); c.lineWidth = 1; c.beginPath();
  for (let i = -14; i <= 14; i++) { c.moveTo(vx + i * 5, gy); c.lineTo(vx + i * w * 0.155, h + BLEED); }
  c.stroke();
  c.beginPath(); let yy = gy + 3, st = 4.5; while (yy < h + BLEED) { c.moveTo(-BLEED, yy); c.lineTo(w + BLEED, yy); st *= 1.24; yy += st; } c.stroke();
  // 물웅덩이 (에메랄드/보랏빛 반사)
  const puds = [[w * 0.36, h * 0.78, 38, 8], [w * 0.64, h * 0.865, 46, 10], [w * 0.46, h * 0.715, 22, 5], [w * 0.20, h * 0.90, 30, 7]];
  for (const [px, py, rx, ry] of puds) {
    const pg = c.createRadialGradient(px, py, 1, px, py, rx); pg.addColorStop(0, rgba(pal.neon, 0.30)); pg.addColorStop(0.6, rgba(pal.violet, 0.12)); pg.addColorStop(1, rgba(pal.neon, 0));
    c.save(); c.translate(px, py); c.scale(1, ry / rx); c.fillStyle = pg; c.beginPath(); c.arc(0, 0, rx, 0, TAU); c.fill(); c.restore();
    c.strokeStyle = rgba(pal.ink, 0.22); c.lineWidth = 1; el(c, px, py, rx, ry); c.stroke();
    c.strokeStyle = rgba(pal.ink, 0.16); c.beginPath(); c.moveTo(px - rx * 0.5, py - ry * 0.1); c.lineTo(px + rx * 0.2, py - ry * 0.1); c.moveTo(px - rx * 0.1, py + ry * 0.3); c.lineTo(px + rx * 0.55, py + ry * 0.3); c.stroke();
  }
  // 전경 소품 — 왼쪽 상자 더미
  c.save(); c.translate(6, h - 20);
  const crate = (x, y, bw, bh, sd) => {
    c.fillStyle = pal.wood; c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 2; c.fillRect(x, y - bh, bw, bh); c.strokeRect(x, y - bh, bw, bh);
    GameArt.hatch(c, x, y - bh, bw, bh, 7, rgba(pal.ink, 0.14), 1);
    c.strokeStyle = rgba(pal.ink, 0.4); c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y - bh); c.lineTo(x + bw, y); c.moveTo(x + bw, y - bh); c.lineTo(x, y); c.stroke();
    c.strokeStyle = rgba(pal.ink, 0.5); c.strokeRect(x + 2, y - bh + 2, bw - 4, bh - 4);
  };
  crate(-14, 0, 46, 44); crate(30, 0, 34, 34); crate(-6, -44, 34, 30);
  c.restore();
  // 오른쪽 — 통·기둥·부표
  c.save(); c.translate(w - 14, h - 6);
  c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 2; c.beginPath(); c.roundRect(-34, -50, 34, 50, 8); c.fill(); c.stroke();
  GameArt.hatch(c, -34, -50, 34, 50, 7, rgba(pal.ink, 0.14), 1);
  c.strokeStyle = rgba(pal.ink, 0.55); c.lineWidth = 2.4; c.beginPath(); c.moveTo(-34, -38); c.lineTo(0, -38); c.moveTo(-34, -14); c.lineTo(0, -14); c.stroke();
  // 석주 + 쇠사슬
  c.fillStyle = pal.shade; c.strokeStyle = rgba(pal.ink, 0.55); c.lineWidth = 2; c.fillRect(-58, -74, 16, 74); c.strokeRect(-58, -74, 16, 74); c.beginPath(); c.arc(-50, -78, 9, 0, TAU); c.fill(); c.stroke();
  c.strokeStyle = rgba(pal.ink, 0.35); c.lineWidth = 1.4; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(-50, -72); c.quadraticCurveTo(-80, -40, -66, -6); c.stroke(); c.setLineDash([]);
  c.restore();
  // 모서리 그늘
  const eg = c.createLinearGradient(0, gy, 0, gy + 60); eg.addColorStop(0, rgba(pal.bg, 0.55)); eg.addColorStop(1, rgba(pal.bg, 0)); c.fillStyle = eg; c.fillRect(-BLEED, gy, w + BLEED * 2, 70);
}

/* ── 2구역: 흑사병 묘지 ── */
function deadTree(c, x, y, len, ang, wd, depth, r) {
  if (depth <= 0 || wd < 0.6) return;
  const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
  c.strokeStyle = mixc(pal.bg, pal.ink, 0.13); c.lineWidth = wd; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(ang + 0.3) * len * 0.5, y + Math.sin(ang + 0.3) * len * 0.5, x2, y2); c.stroke();
  const n = depth > 3 ? 2 : (r() < 0.6 ? 3 : 2);
  for (let i = 0; i < n; i++) deadTree(c, x2, y2, len * (0.62 + r() * 0.16), ang + (r() - 0.5) * 1.5 + (i - (n - 1) / 2) * 0.55, wd * 0.66, depth - 1, r);
}

function graveyardFar(c, w, h) {
  const hz = horizonY(h) + 0.04 * h;
  let g = c.createLinearGradient(0, 0, 0, hz);
  g.addColorStop(0, pal.bg); g.addColorStop(0.5, mixc(pal.bg, pal.violet2, 0.26)); g.addColorStop(1, mixc(pal.bg2, pal.violet2, 0.30));
  c.fillStyle = g; c.fillRect(-BLEED, -BLEED, w + BLEED * 2, hz + BLEED + 4);
  c.save(); c.strokeStyle = rgba(pal.ink, 0.05); c.lineWidth = 1;
  for (let y = 4; y < hz; y += 7) { c.beginPath(); for (let x = -BLEED; x <= w + BLEED; x += 12) { const yy = y + Math.sin(x * 0.045 + y * 0.11) * 2.4; if (x === -BLEED) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); }
  c.restore();
  const r = seeded(211);
  for (let i = 0; i < 90; i++) { const x = r() * w, y = r() * hz * 0.70; c.fillStyle = rgba(pal.ink, 0.2 + r() * 0.55); c.beginPath(); c.arc(x, y, r() * 1.3 + 0.35, 0, TAU); c.fill(); }
  // 대형 보름달
  const mx = w * 0.50, my = h * 0.175, mr = Math.min(w, h) * 0.135;
  GameArt.drawGlow(c, mx, my, mr * 3.8, pal.violet, 0.26);
  GameArt.drawGlow(c, mx, my, mr * 2.2, pal.ink, 0.26);
  c.fillStyle = pal.bone; c.beginPath(); c.arc(mx, my, mr, 0, TAU); c.fill();
  c.save(); c.beginPath(); c.arc(mx, my, mr, 0, TAU); c.clip();
  c.fillStyle = rgba(pal.inkDim, 0.5);
  for (let i = 0; i < 7; i++) { el(c, mx + (r() - 0.5) * mr * 1.5, my + (r() - 0.5) * mr * 1.5, mr * (0.08 + r() * 0.16), mr * (0.07 + r() * 0.12)); c.fill(); }
  c.fillStyle = rgba(pal.bg, 0.55); c.beginPath(); c.arc(mx + mr * 0.55, my - mr * 0.35, mr * 0.98, 0, TAU); c.fill();
  GameArt.hatchLines(c, mx - mr, my - mr, mr * 2, mr * 2, 5, rgba(pal.ink, 0.14), 1, -0.65);
  c.restore();
  c.strokeStyle = rgba(pal.ink, 0.75); c.lineWidth = 2; c.beginPath(); c.arc(mx, my, mr, 0, TAU); c.stroke();
  // 구름
  for (let i = 0; i < 6; i++) { const cx = w * (0.02 + i * 0.19) + r() * 18, cy = h * (0.06 + r() * 0.20), rw = 56 + r() * 50, rh = 7 + r() * 8; c.fillStyle = rgba(pal.bg2, 0.88); el(c, cx, cy, rw, rh); c.fill(); }
  // 먼 언덕 + 마을 교회 실루엣
  const far = mixc(pal.bg, pal.ink, 0.09);
  c.fillStyle = far; c.beginPath(); c.moveTo(-BLEED, hz); c.quadraticCurveTo(w * 0.2, hz - 34, w * 0.42, hz - 16); c.quadraticCurveTo(w * 0.65, hz - 44, w * 0.82, hz - 15); c.quadraticCurveTo(w * 0.94, hz - 30, w + BLEED, hz - 12); c.lineTo(w + BLEED, hz + 8); c.lineTo(-BLEED, hz + 8); c.closePath(); c.fill();
  // 먼 교회 첨탑
  c.fillStyle = far; c.fillRect(w * 0.615, hz - 66, 16, 44); c.beginPath(); c.moveTo(w * 0.615 - 3, hz - 66); c.lineTo(w * 0.615 + 8, hz - 96); c.lineTo(w * 0.615 + 19, hz - 66); c.closePath(); c.fill();
  c.fillStyle = rgba(pal.neon, 0.6); c.fillRect(w * 0.615 + 6, hz - 56, 4, 6);
  // 고사목 실루엣 (왼쪽)
  deadTree(c, w * 0.10, hz + 2, 34, -Math.PI / 2 - 0.15, 6, 6, seeded(41));
  deadTree(c, w * 0.90, hz + 2, 30, -Math.PI / 2 + 0.2, 5, 5, seeded(43));
  // 철제 울타리 줄
  c.strokeStyle = mixc(pal.bg, pal.ink, 0.22); c.lineWidth = 1.6; c.beginPath();
  for (let x = -BLEED; x < w + BLEED; x += 9) { if (Math.abs(x - w * 0.5) < 26) continue; const hgt = 22 + ((x / 9 | 0) % 2) * 3; c.moveTo(x, hz + 4); c.lineTo(x, hz + 4 - hgt); c.moveTo(x - 2, hz + 4 - hgt); c.lineTo(x, hz + 4 - hgt - 4); c.lineTo(x + 2, hz + 4 - hgt); }
  c.moveTo(-BLEED, hz - 12); c.lineTo(w * 0.5 - 26, hz - 12); c.moveTo(w * 0.5 + 26, hz - 12); c.lineTo(w + BLEED, hz - 12); c.stroke();
}

function gravestone(c, x, y, s, kind, tilt, seedN) {
  c.save(); c.translate(x, y); c.rotate(tilt || 0); c.scale(s, s);
  c.fillStyle = mixc(pal.shade, pal.ink, 0.16); c.strokeStyle = rgba(pal.ink, 0.62); c.lineWidth = 2;
  if (kind === 0) { // 둥근 머리 비석
    c.beginPath(); c.moveTo(-13, 0); c.lineTo(-13, -26); c.arc(0, -26, 13, Math.PI, 0); c.lineTo(13, 0); c.closePath(); c.fill(); c.stroke();
    GameArt.hatch(c, -13, -38, 26, 38, 5, rgba(pal.ink, 0.18), 1);
    c.strokeStyle = rgba(pal.ink, 0.5); c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -32); c.lineTo(0, -14); c.moveTo(-6, -25); c.lineTo(6, -25); c.stroke();
  } else if (kind === 1) { // 십자가
    c.fillRect(-5, -40, 10, 40); c.strokeRect(-5, -40, 10, 40); c.fillRect(-15, -30, 30, 9); c.strokeRect(-15, -30, 30, 9);
    GameArt.hatch(c, -5, -40, 10, 40, 4, rgba(pal.ink, 0.18), 1);
  } else if (kind === 2) { // 오벨리스크
    c.beginPath(); c.moveTo(-10, 0); c.lineTo(-6, -44); c.lineTo(0, -54); c.lineTo(6, -44); c.lineTo(10, 0); c.closePath(); c.fill(); c.stroke();
    GameArt.hatch(c, -10, -54, 20, 54, 5, rgba(pal.ink, 0.18), 1);
  } else { // 부러진 기둥
    c.fillRect(-8, -30, 16, 30); c.strokeRect(-8, -30, 16, 30); c.beginPath(); c.moveTo(-8, -30); c.lineTo(-4, -38); c.lineTo(1, -32); c.lineTo(5, -40); c.lineTo(8, -30); c.stroke();
    GameArt.hatch(c, -8, -38, 16, 38, 4, rgba(pal.ink, 0.18), 1);
  }
  // 이끼
  c.fillStyle = rgba(pal.neon2, 0.34); el(c, -6, -3, 8, 3); c.fill(); el(c, 8, -1, 5, 2); c.fill();
  c.restore();
}

function graveyardMid(c, w, h) {
  const gy = horizonY(h) + 0.055 * h;
  // 영묘 (왼쪽)
  c.save(); c.translate(w * 0.155, gy - 10);
  c.fillStyle = mixc(pal.shade, pal.ink, 0.13); c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 2;
  c.fillRect(-40, -70, 80, 70); c.strokeRect(-40, -70, 80, 70);
  c.beginPath(); c.moveTo(-46, -70); c.lineTo(0, -100); c.lineTo(46, -70); c.closePath(); c.fill(); c.stroke();
  GameArt.hatch(c, -40, -70, 80, 70, 6, rgba(pal.ink, 0.16), 1);
  // 기둥
  c.strokeStyle = rgba(pal.ink, 0.45); c.lineWidth = 1.8; c.beginPath(); for (const cx of [-34, -16, 16, 34]) { c.moveTo(cx, -68); c.lineTo(cx, 0); } c.stroke();
  // 아치 문 (안쪽 보랏빛)
  c.fillStyle = rgba(pal.violet2, 0.55); c.beginPath(); c.moveTo(-13, 0); c.lineTo(-13, -30); c.arc(0, -30, 13, Math.PI, 0); c.lineTo(13, 0); c.closePath(); c.fill();
  c.fillStyle = pal.shade; c.fillRect(-3, -30, 6, 30);
  c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 2; c.beginPath(); c.moveTo(-13, 0); c.lineTo(-13, -30); c.arc(0, -30, 13, Math.PI, 0); c.lineTo(13, 0); c.stroke();
  c.restore();
  // 천사 석상 (오른쪽)
  c.save(); c.translate(w * 0.835, gy - 6); c.fillStyle = mixc(pal.shade, pal.ink, 0.17); c.strokeStyle = rgba(pal.ink, 0.5); c.lineWidth = 1.6;
  // 날개
  c.beginPath(); c.moveTo(-2, -78); c.quadraticCurveTo(-34, -100, -28, -46); c.quadraticCurveTo(-18, -58, -4, -56); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(2, -78); c.quadraticCurveTo(34, -100, 28, -46); c.quadraticCurveTo(18, -58, 4, -56); c.closePath(); c.fill(); c.stroke();
  // 로브
  c.beginPath(); c.moveTo(-8, -70); c.quadraticCurveTo(-16, -30, -13, 0); c.lineTo(13, 0); c.quadraticCurveTo(16, -30, 8, -70); c.closePath(); c.fill(); c.stroke();
  GameArt.hatch(c, -13, -70, 26, 70, 5, rgba(pal.ink, 0.2), 1);
  // 고개 숙인 머리
  c.beginPath(); c.arc(0, -78, 9, 0, TAU); c.fill(); c.stroke();
  c.beginPath(); c.arc(0, -79, 7, 0, Math.PI); c.fillStyle = rgba(pal.bg, 0.75); c.fill();
  // 받침대
  c.fillStyle = mixc(pal.shade, pal.ink, 0.13); c.fillRect(-18, 0, 36, 10); c.strokeRect(-18, 0, 36, 10);
  // 금 간 자국
  c.strokeStyle = rgba(pal.magenta, 0.55); c.lineWidth = 1.4; c.beginPath(); c.moveTo(6, -40); c.lineTo(2, -30); c.lineTo(8, -24); c.stroke();
  c.restore();
  // 비석 줄 — 먼 줄 → 가까운 줄
  const rows = [{ n: 6, y: gy - 34, s: 0.52 }, { n: 5, y: gy - 12, s: 0.72 }, { n: 4, y: gy + 14, s: 0.95 }];
  const r = seeded(97); let idx = 0;
  for (const row of rows) {
    for (let i = 0; i < row.n; i++) {
      const x = w * (0.08 + (i + 0.5) * (0.84 / row.n)) + (r() - 0.5) * 14;
      if (Math.abs(x - w * 0.155) < 44 && row.s < 1) continue;
      if (Math.abs(x - w * 0.835) < 34 && row.s < 1) continue;
      gravestone(c, x, row.y, row.s, (idx + i) % 4, (r() - 0.5) * 0.22, idx * 7 + i);
      idx++;
    }
    c.fillStyle = rgba(pal.bg2, 0.5); c.fillRect(-BLEED, row.y - 2, w + BLEED * 2, 10);
  }
  // 사이프러스 실루엣
  c.fillStyle = mixc(pal.bg, pal.ink, 0.07);
  for (const cx of [w * 0.045, w * 0.95]) { c.beginPath(); c.moveTo(cx, gy + 10); c.quadraticCurveTo(cx - 14, gy - 40, cx, gy - 96); c.quadraticCurveTo(cx + 14, gy - 40, cx, gy + 10); c.closePath(); c.fill(); }
}

function graveyardNear(c, w, h) {
  const gy = horizonY(h) + 0.075 * h;
  // 어두운 풀밭 언덕
  let g = c.createLinearGradient(0, gy - 20, 0, h); g.addColorStop(0, rgba(pal.bg2, 0)); g.addColorStop(0.35, mixc(pal.bg, pal.wood, 0.5)); g.addColorStop(1, mixc(pal.bg, '#000', 0.4));
  c.fillStyle = g; c.beginPath(); c.moveTo(-BLEED, gy - 10); c.quadraticCurveTo(w * 0.3, gy - 30, w * 0.55, gy - 8); c.quadraticCurveTo(w * 0.8, gy + 6, w + BLEED, gy - 14); c.lineTo(w + BLEED, h + BLEED); c.lineTo(-BLEED, h + BLEED); c.closePath(); c.fill();
  // 풀숲 해칭
  const r = seeded(303); c.strokeStyle = rgba(pal.ink, 0.14); c.lineWidth = 1.1; c.beginPath();
  for (let i = 0; i < 150; i++) { const x = r() * w, y = gy + r() * (h - gy); const l = 3 + r() * 7; c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 4, y - l); }
  c.stroke();
  // 전경 비석 — 왼쪽 모서리
  gravestone(c, w * 0.075, h - 16, 1.55, 0, -0.10, 5); gravestone(c, w * 0.17, h - 4, 1.05, 2, 0.08, 6);
  // 오른쪽 모서리 십자가
  gravestone(c, w * 0.93, h - 10, 1.45, 1, 0.09, 7);
  // 무덤 흙더미 (열린 무덤 2기)
  for (const [mx, my] of [[w * 0.36, h * 0.80], [w * 0.66, h * 0.845]]) {
    c.fillStyle = rgba(pal.bg, 0.8); el(c, mx, my, 34, 9); c.fill();
    c.strokeStyle = rgba(pal.ink, 0.3); c.lineWidth = 1.4; el(c, mx, my, 34, 9); c.stroke();
    c.fillStyle = mixc(pal.wood, pal.bg, 0.3); el(c, mx + 30, my + 3, 22, 6); c.fill();
  }
}

/* ── 3구역: 역병의 교회 ── */
function stainedGlass(c, x, y, w, h, ci, t0) {
  const cols = [[pal.neon, pal.violet, pal.gold, pal.neon2], [pal.violet, pal.magenta, pal.neon, pal.gold], [pal.neon, pal.gold, pal.violet, pal.neon2]][ci % 3];
  c.save(); GameArt.archPath(c, x, y, w, h); c.clip();
  // 바탕
  c.fillStyle = mixc(pal.bg, cols[0], 0.22); c.fillRect(x, y, w, h);
  const r = seeded(500 + ci * 13);
  // 모자이크 파편
  for (let i = 0; i < 46; i++) {
    const px = x + r() * w, py = y + r() * h, sz = w * (0.10 + r() * 0.16);
    c.fillStyle = rgba(cols[(i + ci) % cols.length], 0.28 + r() * 0.5);
    c.beginPath(); const n = 3 + (i % 3); for (let k = 0; k < n; k++) { const an = k / n * TAU + r() * 0.8; c[k ? 'lineTo' : 'moveTo'](px + Math.cos(an) * sz, py + Math.sin(an) * sz * 1.25); } c.closePath(); c.fill();
  }
  // 성도 실루엣 (중앙) — 부리 가면 성인
  c.fillStyle = rgba(pal.bg, 0.72); c.beginPath(); c.moveTo(x + w * 0.5, y + h * 0.30); c.quadraticCurveTo(x + w * 0.80, y + h * 0.45, x + w * 0.78, y + h); c.lineTo(x + w * 0.22, y + h); c.quadraticCurveTo(x + w * 0.20, y + h * 0.45, x + w * 0.5, y + h * 0.30); c.closePath(); c.fill();
  c.beginPath(); c.arc(x + w * 0.5, y + h * 0.26, w * 0.13, 0, TAU); c.fill();
  // 부리
  c.beginPath(); c.moveTo(x + w * 0.56, y + h * 0.24); c.lineTo(x + w * 0.78, y + h * 0.30); c.lineTo(x + w * 0.56, y + h * 0.30); c.closePath(); c.fill();
  // 성광
  c.strokeStyle = rgba(pal.gold, 0.7); c.lineWidth = 1.6; c.beginPath(); c.arc(x + w * 0.5, y + h * 0.26, w * 0.20, 0, TAU); c.stroke();
  // 납뼈대
  c.strokeStyle = rgba(pal.bg, 0.75); c.lineWidth = 1.6; c.beginPath();
  for (let k = 1; k < 4; k++) { c.moveTo(x + w * k / 4, y); c.lineTo(x + w * k / 4, y + h); }
  for (let k = 1; k < 7; k++) { c.moveTo(x, y + h * k / 7); c.lineTo(x + w, y + h * k / 7); }
  c.stroke();
  c.restore();
  // 창틀 테두리
  c.save(); c.strokeStyle = rgba(pal.ink, 0.65); c.lineWidth = 2.6; GameArt.archPath(c, x, y, w, h); c.stroke();
  c.strokeStyle = rgba(pal.ink, 0.3); c.lineWidth = 1.4; GameArt.archPath(c, x + 5, y + 6, w - 10, h - 10); c.stroke(); c.restore();
  // 창 밖으로 새어 나오는 빛
  GameArt.drawGlow(c, x + w / 2, y + h * 0.45, w * 1.5, cols[0], 0.22);
}

function churchFar(c, w, h) {
  // 대성당 뒷벽
  let g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, mixc(pal.bg, pal.violet2, 0.18)); g.addColorStop(0.5, pal.bg2); g.addColorStop(1, pal.bg);
  c.fillStyle = g; c.fillRect(-BLEED, -BLEED, w + BLEED * 2, h + BLEED * 2);
  // 석조 블록 줄눈
  c.strokeStyle = rgba(pal.ink, 0.07); c.lineWidth = 1; c.beginPath();
  for (let y = 0; y < h; y += 26) { c.moveTo(-BLEED, y); c.lineTo(w + BLEED, y); }
  for (let y = 0; y < h; y += 26) for (let x = ((y / 26) % 2) * 30 - 30; x < w + BLEED; x += 60) { c.moveTo(x, y); c.lineTo(x, y + 26); }
  c.stroke();
  GameArt.hatch(c, -BLEED, -BLEED, w + BLEED * 2, h * 0.5, 9, rgba(pal.ink, 0.045), 1);
  // 장미창 (rose window)
  const rx = w * 0.5, ry = h * 0.115, rr = Math.min(w, h) * 0.115;
  GameArt.drawGlow(c, rx, ry, rr * 2.6, pal.violet, 0.30); GameArt.drawGlow(c, rx, ry, rr * 1.6, pal.neon, 0.25);
  c.fillStyle = mixc(pal.bg2, pal.violet, 0.3); c.beginPath(); c.arc(rx, ry, rr, 0, TAU); c.fill();
  for (let i = 0; i < 12; i++) {
    const a0 = i / 12 * TAU, a1 = (i + 0.86) / 12 * TAU, col = [pal.neon, pal.violet, pal.gold, pal.magenta][i % 4];
    c.fillStyle = rgba(col, 0.42 + 0.2 * Math.sin(i * 1.7)); c.beginPath(); c.moveTo(rx, ry); c.arc(rx, ry, rr * 0.94, a0, a1); c.closePath(); c.fill();
  }
  // 중앙 원 + 납뼈대
  c.fillStyle = rgba(pal.gold, 0.8); c.beginPath(); c.arc(rx, ry, rr * 0.26, 0, TAU); c.fill();
  c.strokeStyle = rgba(pal.bg, 0.8); c.lineWidth = 2; c.beginPath(); c.arc(rx, ry, rr * 0.52, 0, TAU); c.stroke();
  c.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.moveTo(rx + Math.cos(a) * rr * 0.26, ry + Math.sin(a) * rr * 0.26); c.lineTo(rx + Math.cos(a) * rr, ry + Math.sin(a) * rr); } c.stroke();
  c.strokeStyle = rgba(pal.ink, 0.7); c.lineWidth = 3; c.beginPath(); c.arc(rx, ry, rr, 0, TAU); c.stroke();
  // 꽃장식 (trefoil)
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + Math.PI / 4; c.beginPath(); c.arc(rx + Math.cos(a) * rr * 1.10, ry + Math.sin(a) * rr * 1.10, rr * 0.13, 0, TAU); c.stroke(); }
  // 세 개의 란셋 창
  for (const wd of churchWindows(w, h)) stainedGlass(c, wd.x, wd.y, wd.w, wd.h, wd.c, 0);
}

function churchMid(c, w, h) {
  // 고딕 기둥 4개 (양옆) + 아치
  const cols = [{ x: w * 0.085, wd: 30, top: -10 }, { x: w * 0.915 - 30, wd: 30, top: -10 }, { x: w * 0.19, wd: 20, top: 40 }, { x: w * 0.81 - 20, wd: 20, top: 40 }];
  for (const cl of cols) {
    const cg = c.createLinearGradient(cl.x, 0, cl.x + cl.wd, 0); cg.addColorStop(0, mixc(pal.shade, pal.ink, 0.16)); cg.addColorStop(0.5, mixc(pal.shade, pal.ink, 0.28)); cg.addColorStop(1, mixc(pal.shade, pal.ink, 0.10));
    c.fillStyle = cg; c.fillRect(cl.x, cl.top, cl.wd, h * 0.80 - cl.top);
    c.strokeStyle = rgba(pal.ink, 0.5); c.lineWidth = 2; c.strokeRect(cl.x, cl.top, cl.wd, h * 0.80 - cl.top);
    c.strokeStyle = rgba(pal.ink, 0.22); c.lineWidth = 1.2; c.beginPath(); for (let k = 1; k < 4; k++) { c.moveTo(cl.x + cl.wd * k / 4, cl.top + 18); c.lineTo(cl.x + cl.wd * k / 4, h * 0.78); } c.stroke();
    // 주두
    c.fillStyle = mixc(pal.shade, pal.ink, 0.24); c.fillRect(cl.x - 5, cl.top + 26, cl.wd + 10, 12); c.strokeRect(cl.x - 5, cl.top + 26, cl.wd + 10, 12);
    // 기둥 머리 아치
    c.strokeStyle = rgba(pal.ink, 0.4); c.lineWidth = 2.2; c.beginPath(); c.arc(cl.x + cl.wd / 2, cl.top + 26, cl.wd * 1.5, Math.PI, 0); c.stroke();
  }
  // 제단 (중앙 뒤)
  c.save(); c.translate(w * 0.5, h * 0.50);
  c.fillStyle = mixc(pal.shade, pal.ink, 0.22); c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 2;
  c.beginPath(); c.moveTo(-76, 0); c.lineTo(-64, -22); c.lineTo(64, -22); c.lineTo(76, 0); c.closePath(); c.fill(); c.stroke();
  c.fillRect(-70, -40, 140, 18); c.strokeRect(-70, -40, 140, 18);
  GameArt.hatch(c, -70, -40, 140, 18, 5, rgba(pal.ink, 0.18), 1);
  // 제단 천 (보랏빛)
  c.fillStyle = rgba(pal.violet2, 0.7); c.fillRect(-24, -40, 48, 18);
  c.fillStyle = rgba(pal.gold, 0.85); c.beginPath(); c.moveTo(0, -40); c.lineTo(6, -28); c.lineTo(0, -20); c.lineTo(-6, -28); c.closePath(); c.fill();
  // 꺾인 종 조각들
  c.fillStyle = mixc(pal.wood2, pal.gold, 0.3); c.strokeStyle = rgba(pal.ink, 0.55); c.lineWidth = 1.6;
  for (const [bx, br, brot] of [[-48, 9, -0.5], [42, 7, 0.6], [58, 6, -0.2]]) { c.save(); c.translate(bx, -40); c.rotate(brot); c.beginPath(); c.moveTo(-br, 0); c.quadraticCurveTo(-br, -br * 1.6, 0, -br * 1.6); c.quadraticCurveTo(br, -br * 1.6, br, 0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  // 촛대 2개
  for (const cx of [-88, 88]) { c.strokeStyle = rgba(pal.ink, 0.55); c.lineWidth = 2.4; c.beginPath(); c.moveTo(cx, 0); c.lineTo(cx, -46); c.moveTo(cx - 8, -2); c.lineTo(cx + 8, -2); c.moveTo(cx - 7, -46); c.lineTo(cx + 7, -46); c.stroke(); c.fillStyle = pal.bone; c.fillRect(cx - 2.5, -60, 5, 14); }
  c.restore();
  // 신도석 (pews) 양옆
  for (let row = 0; row < 3; row++) {
    const py = h * (0.60 + row * 0.062), pw = w * (0.26 + row * 0.05), ph = 8 + row * 2.5;
    for (const sx of [-1, 1]) {
      const px = sx < 0 ? w * 0.07 + row * 4 : w * 0.93 - pw - row * 4;
      c.fillStyle = mixc(pal.wood, pal.bg, 0.2); c.strokeStyle = rgba(pal.ink, 0.4); c.lineWidth = 1.8; c.beginPath(); c.roundRect(px, py, pw, ph, 3); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(px + 4, py); c.lineTo(px + 4, py - 14 - row * 2); c.moveTo(px + pw - 4, py); c.lineTo(px + pw - 4, py - 14 - row * 2); c.stroke();
      c.strokeStyle = rgba(pal.ink, 0.3); c.lineWidth = 1.2; c.beginPath(); c.moveTo(px + 4, py - 14 - row * 2); c.lineTo(px + pw - 4, py - 14 - row * 2); c.stroke();
    }
  }
  // 바닥 대리석 격자
  const fy = h * 0.585;
  c.fillStyle = rgba(pal.bg, 0.35); c.fillRect(-BLEED, fy, w + BLEED * 2, h - fy);
  c.strokeStyle = rgba(pal.neon, 0.10); c.lineWidth = 1; c.beginPath();
  for (let i = -10; i <= 10; i++) { c.moveTo(w / 2 + i * 8, fy); c.lineTo(w / 2 + i * w * 0.16, h + BLEED); }
  for (let k = 1; k < 7; k++) { const yy = fy + (h - fy) * Math.pow(k / 7, 1.6); c.moveTo(-BLEED, yy); c.lineTo(w + BLEED, yy); }
  c.stroke();
}

function churchNear(c, w, h) {
  // 전경 대기둥 (좌·우 가장자리)
  for (const sx of [0, 1]) {
    const px = sx ? w - 34 : -8, pw = 42;
    const cg = c.createLinearGradient(px, 0, px + pw, 0); cg.addColorStop(0, mixc(pal.shade, pal.ink, 0.10)); cg.addColorStop(0.45, mixc(pal.shade, pal.ink, 0.24)); cg.addColorStop(1, mixc(pal.shade, pal.ink, 0.06));
    c.fillStyle = cg; c.fillRect(px, -BLEED, pw, h + BLEED * 2);
    GameArt.hatch(c, px, -BLEED, pw, h + BLEED * 2, 8, rgba(pal.ink, 0.12), 1);
    c.strokeStyle = rgba(pal.ink, 0.5); c.lineWidth = 2.2; c.beginPath(); c.moveTo(sx ? px : px + pw, -BLEED); c.lineTo(sx ? px : px + pw, h + BLEED); c.stroke();
    c.strokeStyle = rgba(pal.ink, 0.2); c.lineWidth = 1.2; c.beginPath(); for (let k = 1; k < 4; k++) { const lx = px + pw * k / 4; c.moveTo(lx, -BLEED); c.lineTo(lx, h + BLEED); } c.stroke();
    // 주두 장식
    c.fillStyle = mixc(pal.shade, pal.ink, 0.2); c.fillRect(px - 4, h * 0.10, pw + 8, 14); c.strokeRect(px - 4, h * 0.10, pw + 8, 14);
  }
  // 쓰러진 종 조각 (바닥)
  c.save(); c.translate(w * 0.74, h * 0.90); c.rotate(0.35);
  c.fillStyle = mixc(pal.wood2, pal.gold, 0.34); c.strokeStyle = rgba(pal.ink, 0.55); c.lineWidth = 2;
  c.beginPath(); c.moveTo(-22, 0); c.quadraticCurveTo(-20, -26, 0, -26); c.quadraticCurveTo(20, -26, 22, 0); c.closePath(); c.fill(); c.stroke();
  GameArt.hatch(c, -22, -26, 44, 26, 5, rgba(pal.ink, 0.2), 1);
  c.restore();
  // 바닥 앞쪽 그늘
  const eg = c.createLinearGradient(0, h - 70, 0, h); eg.addColorStop(0, rgba(pal.bg, 0)); eg.addColorStop(1, rgba(pal.bg, 0.78)); c.fillStyle = eg; c.fillRect(-BLEED, h - 70, w + BLEED * 2, 80);
}

const ZONE_PAINTERS = {
  harbor: { far: harborFar, mid: harborMid, near: harborNear },
  graveyard: { far: graveyardFar, mid: graveyardMid, near: graveyardNear },
  church: { far: churchFar, mid: churchMid, near: churchNear },
};

/* 스토리 전용 배경 — 종탑(belfry) · 동트는 항구(dawn) · 검은 안개(void) */
function paintBelfry(c, w, h, t) {
  // 밤하늘
  let g = c.createLinearGradient(0, 0, 0, h * 0.72); g.addColorStop(0, pal.bg); g.addColorStop(0.6, mixc(pal.bg, pal.violet2, 0.32)); g.addColorStop(1, mixc(pal.bg2, pal.violet, 0.32));
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const r = seeded(808); for (let i = 0; i < 110; i++) { const x = r() * w, y = r() * h * 0.68; c.fillStyle = rgba(pal.ink, 0.2 + r() * 0.6); c.beginPath(); c.arc(x, y, r() * 1.4 + 0.3, 0, TAU); c.fill(); }
  // 달
  const mx = w * 0.80, my = h * 0.14, mr = Math.min(w, h) * 0.075;
  GameArt.drawGlow(c, mx, my, mr * 3.4, pal.ink, 0.22);
  c.fillStyle = pal.bone; c.beginPath(); c.arc(mx, my, mr, 0, TAU); c.fill();
  c.save(); c.beginPath(); c.arc(mx, my, mr, 0, TAU); c.clip(); c.fillStyle = rgba(pal.bg, 0.72); c.beginPath(); c.arc(mx - mr * 0.5, my - mr * 0.3, mr * 0.96, 0, TAU); c.fill(); c.restore();
  // 먼 바다와 도시 불빛
  const sea = h * 0.78;
  c.fillStyle = mixc(pal.bg, pal.violet2, 0.28); c.fillRect(0, sea, w, h - sea);
  c.strokeStyle = rgba(pal.neon, 0.2); c.lineWidth = 1; c.beginPath(); for (let i = 0; i < 26; i++) { const x = r() * w, y = sea + r() * (h - sea); c.moveTo(x, y); c.lineTo(x + 8 + r() * 18, y); } c.stroke();
  // 도시 지붕 실루엣
  c.fillStyle = mixc(pal.bg, pal.ink, 0.10); let x = -6, i = 0;
  while (x < w + 10) { const bw = 16 + (i * 29 % 22), bh = 10 + (i * 41 % 26); c.fillRect(x, sea - bh, bw, bh); c.beginPath(); c.moveTo(x - 2, sea - bh); c.lineTo(x + bw / 2, sea - bh - 8); c.lineTo(x + bw + 2, sea - bh); c.closePath(); c.fill(); if (i % 3 === 0) { c.fillStyle = rgba(pal.gold, 0.85); c.fillRect(x + bw * 0.4, sea - bh + 4, 3, 4); c.fillStyle = mixc(pal.bg, pal.ink, 0.10); } x += bw + 2; i++; }
  // 안개
  GameArt.drawFog(c, w * 0.5 + Math.sin(t * 0.2) * w * 0.2, sea + 10, w * 0.7, 44, pal.neon, 0.10);
  // 종탑 구조물 (목조 아치)
  c.fillStyle = mixc(pal.shade, pal.ink, 0.12); c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 3;
  // 좌우 기둥
  c.fillRect(0, 0, w * 0.09, h); c.strokeRect(0, 0, w * 0.09, h);
  c.fillRect(w * 0.91, 0, w * 0.09, h); c.strokeRect(w * 0.91, 0, w * 0.09, h);
  GameArt.hatch(c, 0, 0, w * 0.09, h, 8, rgba(pal.ink, 0.12), 1); GameArt.hatch(c, w * 0.91, 0, w * 0.09, h, 8, rgba(pal.ink, 0.12), 1);
  // 윗들보 + 대각 보강재
  c.fillRect(0, 0, w, h * 0.085); c.strokeRect(0, 0, w, h * 0.085);
  GameArt.hatch(c, 0, 0, w, h * 0.085, 7, rgba(pal.ink, 0.14), 1);
  c.beginPath(); c.moveTo(w * 0.09, h * 0.085); c.lineTo(w * 0.24, h * 0.25); c.moveTo(w * 0.91, h * 0.085); c.lineTo(w * 0.76, h * 0.25); c.stroke();
  // 난간 (아래)
  c.fillStyle = mixc(pal.shade, pal.ink, 0.14); c.fillRect(w * 0.09, h * 0.83, w * 0.82, h * 0.035); c.strokeRect(w * 0.09, h * 0.83, w * 0.82, h * 0.035);
  c.lineWidth = 2; c.beginPath(); for (let k = 0; k <= 10; k++) { const bx = w * (0.11 + k * 0.078); c.moveTo(bx, h * 0.83); c.lineTo(bx, h * 0.74); } c.stroke();
  c.beginPath(); c.moveTo(w * 0.09, h * 0.745); c.lineTo(w * 0.91, h * 0.745); c.stroke();
  // 거대한 세 번째 종 (살짝 흔들림)
  const sw = Math.sin(t * 0.9) * 0.035, bx = w * 0.5, by = h * 0.085, bl = h * 0.30;
  c.save(); c.translate(bx, by); c.rotate(sw);
  // 고리
  c.strokeStyle = rgba(pal.ink, 0.75); c.lineWidth = 5; c.beginPath(); c.arc(0, 12, 13, 0, TAU); c.stroke();
  c.lineWidth = 3; c.fillStyle = mixc(pal.wood2, pal.gold, 0.42);
  // 종 몸체
  c.beginPath(); c.moveTo(-16, 26); c.quadraticCurveTo(-18, 60, -bl * 0.34, bl * 0.72); c.quadraticCurveTo(-bl * 0.5, bl * 1.02, -bl * 0.60, bl * 1.06); c.lineTo(bl * 0.60, bl * 1.06); c.quadraticCurveTo(bl * 0.5, bl * 1.02, bl * 0.34, bl * 0.72); c.quadraticCurveTo(18, 60, 16, 26); c.closePath(); c.fill(); c.stroke();
  // 종의 장식 띠와 해칭
  c.save(); c.clip(); GameArt.hatchLines(c, -bl, 0, bl * 2, bl * 1.1, 9, rgba(pal.bg, 0.30), 2, 1.1); c.restore();
  c.strokeStyle = rgba(pal.bg, 0.4); c.lineWidth = 3; c.beginPath(); c.moveTo(-bl * 0.34, bl * 0.72); c.quadraticCurveTo(0, bl * 0.80, bl * 0.34, bl * 0.72); c.moveTo(-bl * 0.52, bl * 0.96); c.quadraticCurveTo(0, bl * 1.04, bl * 0.52, bl * 0.96); c.stroke();
  // 금 간 틈 (에메랄드 빛)
  c.strokeStyle = pal.neon; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-8, 36); c.lineTo(-2, 62); c.lineTo(-12, 84); c.lineTo(-4, 108); c.lineTo(-10, bl * 0.70); c.stroke();
  GameArt.drawGlow(c, -8, bl * 0.42, 30, pal.neon, 0.5 * (0.7 + 0.3 * Math.sin(t * 4)));
  // 종의 혀 (추)
  c.fillStyle = mixc(pal.ink, pal.gold, 0.4); c.strokeStyle = rgba(pal.ink, 0.8); c.lineWidth = 2; c.beginPath(); c.arc(0, bl * 1.10, 12, 0, TAU); c.fill(); c.stroke();
  // 밧줄
  c.strokeStyle = rgba(pal.ink, 0.5); c.lineWidth = 3; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(0, bl * 0.2); c.lineTo(0, bl * 1.32); c.stroke(); c.setLineDash([]);
  c.restore();
  // 별빛 안개 위로 불티
  for (let i = 0; i < 14; i++) { const tt = (t * 0.12 + i * 0.071) % 1; const ex = (i * 53 % w), ey = h * (0.95 - tt * 0.6); GameArt.drawGlow(c, ex + Math.sin(t + i) * 12, ey, 5, i % 2 ? pal.neon : pal.violet, 0.5 * (1 - tt)); }
  GameArt.vignette(c, w, h, 0.6);
}

function paintDawn(c, w, h, t) {
  // 여명 그라데이션
  let g = c.createLinearGradient(0, 0, 0, h * 0.74);
  g.addColorStop(0, mixc(pal.bg, pal.violet2, 0.30)); g.addColorStop(0.42, mixc(pal.violet2, pal.magenta, 0.45)); g.addColorStop(0.78, mixc(pal.magenta, pal.gold, 0.62)); g.addColorStop(1, mixc(pal.gold, pal.bone, 0.4));
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const hz = h * 0.72;
  // 해
  const sx = w * 0.54, sy = hz - 4 + Math.sin(t * 0.5) * 2;
  GameArt.drawGlow(c, sx, sy, h * 0.46, pal.gold, 0.5);
  GameArt.drawGlow(c, sx, sy, h * 0.22, pal.bone, 0.75);
  c.fillStyle = pal.bone; c.beginPath(); c.arc(sx, sy, h * 0.062, 0, TAU); c.fill();
  // 빛살
  c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba(pal.gold, 0.16); c.lineWidth = 6;
  for (let i = 0; i < 12; i++) { const a = Math.PI + (i + 0.5) / 12 * Math.PI + Math.sin(t * 0.3) * 0.02; const L = h * (0.5 + (i % 3) * 0.12); c.beginPath(); c.moveTo(sx + Math.cos(a) * h * 0.07, sy + Math.sin(a) * h * 0.07); c.lineTo(sx + Math.cos(a) * L, sy + Math.sin(a) * L); c.stroke(); }
  c.restore();
  // 구름 띠 (금빛 테두리)
  const r = seeded(404);
  for (let i = 0; i < 5; i++) { const cx = w * (0.1 + i * 0.2) + r() * 20, cy = h * (0.20 + r() * 0.28), rw = 52 + r() * 44, rh = 8 + r() * 7; c.fillStyle = rgba(pal.violet2, 0.55); el(c, cx, cy, rw, rh); c.fill(); c.strokeStyle = rgba(pal.gold, 0.65); c.lineWidth = 1.6; c.beginPath(); c.moveTo(cx - rw * 0.8, cy + rh * 0.4); c.quadraticCurveTo(cx, cy - rh * 0.85, cx + rw * 0.8, cy + rh * 0.2); c.stroke(); }
  // 바다
  c.fillStyle = mixc(pal.violet2, pal.gold, 0.40); c.fillRect(0, hz, w, h - hz + 2);
  c.save(); c.globalCompositeOperation = 'lighter'; const sg = c.createLinearGradient(sx - 40, 0, sx + 40, 0); sg.addColorStop(0, rgba(pal.gold, 0)); sg.addColorStop(0.5, rgba(pal.bone, 0.55)); sg.addColorStop(1, rgba(pal.gold, 0)); c.fillStyle = sg; c.fillRect(sx - 40, hz, 80, h - hz); c.restore();
  // 수면 반짝임
  c.strokeStyle = rgba(pal.bone, 0.4); c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < 30; i++) { const y = hz + 4 + r() * (h - hz); const ww = 6 + r() * 22; const x0 = sx + (r() - 0.5) * (w * 0.8) * ((y - hz) / (h - hz) + 0.3); c.moveTo(x0, y); c.lineTo(x0 + ww, y); } c.stroke();
  // 도시 실루엣
  const sil = mixc(pal.bg, pal.violet2, 0.45);
  c.fillStyle = sil; let x = -6, i = 0;
  while (x < w + 12) { const bw = 18 + (i * 31 % 24), bh = 14 + (i * 47 % 34); c.fillRect(x, hz - bh, bw, bh); c.beginPath(); c.moveTo(x - 2, hz - bh); c.lineTo(x + bw / 2, hz - bh - 9); c.lineTo(x + bw + 2, hz - bh); c.closePath(); c.fill(); x += bw + 2; i++; }
  // 종탑 (이제 종은 두 개)
  const tx = w * 0.24, tw = 30, th = h * 0.30;
  c.fillStyle = sil; c.fillRect(tx - tw / 2, hz - th, tw, th); c.beginPath(); c.moveTo(tx - tw / 2 - 4, hz - th); c.lineTo(tx, hz - th - 46); c.lineTo(tx + tw / 2 + 4, hz - th); c.closePath(); c.fill();
  c.fillStyle = rgba(pal.gold, 0.9);
  for (let k = 0; k < 2; k++) { const ax = tx - 6 + k * 12; c.beginPath(); c.arc(ax, hz - th + 16, 3.4, Math.PI, 0); c.lineTo(ax + 3.4, hz - th + 24); c.lineTo(ax - 3.4, hz - th + 24); c.closePath(); c.fill(); }
  // 세 번째 종이 있던 자리엔 은잎풀 한 포기
  c.strokeStyle = rgba(pal.neon, 0.9); c.lineWidth = 1.6; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(tx + 10 + k * 2, hz - th + 26); c.quadraticCurveTo(tx + 8 + k * 4, hz - th + 14, tx + 6 + k * 5, hz - th + 8); c.stroke(); }
  // 돛대
  c.strokeStyle = sil; c.lineWidth = 2; for (let k = 0; k < 4; k++) { const px = w * (0.50 + k * 0.11); c.beginPath(); c.moveTo(px, hz + 8); c.lineTo(px, hz - 30 - (k % 2) * 14); c.stroke(); }
  // 갈매기
  c.strokeStyle = rgba(pal.ink, 0.7); c.lineWidth = 1.8; c.beginPath();
  for (let k = 0; k < 5; k++) { const gx = w * (0.12 + k * 0.17) + Math.sin(t * 0.4 + k) * 16, gy = h * (0.16 + k * 0.06) + Math.sin(t * 0.8 + k * 2) * 5, s = 5 + (k % 3) * 2; c.moveTo(gx - s, gy); c.quadraticCurveTo(gx - s * 0.4, gy - s * 0.8, gx, gy); c.quadraticCurveTo(gx + s * 0.4, gy - s * 0.8, gx + s, gy); }
  c.stroke();
  // 은빛 비 — 잦아드는 잔광
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 26; k++) { const tt = (t * 0.35 + k * 0.137) % 1; const rx = (k * 71 % w) + Math.sin(t + k) * 8, ry = tt * h; GameArt.drawGlow(c, rx, ry, 4 + (k % 3) * 2, k % 3 ? pal.neon : pal.bone, 0.5 * (1 - tt)); }
  c.restore();
  GameArt.vignette(c, w, h, 0.42);
}

function paintVoid(c, w, h, t) {
  c.fillStyle = pal.bg; c.fillRect(0, 0, w, h);
  // 소용돌이치는 안개
  const cx = w * 0.5, cy = h * 0.44;
  for (let i = 0; i < 6; i++) {
    const rr = Math.min(w, h) * (0.16 + i * 0.10);
    c.save(); c.strokeStyle = rgba(i % 2 ? pal.violet : pal.neon, 0.10 + 0.04 * Math.sin(t + i)); c.lineWidth = 16 + i * 4; c.beginPath();
    for (let k = 0; k <= 40; k++) { const a = k / 40 * Math.PI * 2.2 + t * (0.14 + i * 0.03) * (i % 2 ? 1 : -1); const rad = rr * (0.7 + k / 40 * 0.5); c[k ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rad, cy + Math.sin(a) * rad * 0.72); }
    c.stroke(); c.restore();
  }
  // 빛의 균열
  GameArt.drawGlow(c, cx, cy, Math.min(w, h) * 0.36, pal.neon, 0.22 + 0.06 * Math.sin(t * 1.4));
  c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba(pal.neon, 0.55); c.lineWidth = 2;
  c.beginPath(); c.moveTo(cx - 8, cy - h * 0.22); c.lineTo(cx + 4, cy - h * 0.10); c.lineTo(cx - 6, cy - h * 0.02); c.lineTo(cx + 6, cy + h * 0.10); c.lineTo(cx - 2, cy + h * 0.22); c.stroke();
  c.strokeStyle = rgba(pal.violet, 0.5); c.beginPath(); c.moveTo(cx - w * 0.16, cy + 10); c.lineTo(cx - w * 0.05, cy + 2); c.lineTo(cx + w * 0.03, cy + 12); c.lineTo(cx + w * 0.15, cy - 2); c.stroke(); c.restore();
  // 떠다니는 재
  for (let i = 0; i < 34; i++) {
    const tt = (t * 0.1 + i * 0.071) % 1, px = (i * 97 % w) + Math.sin(t * 0.6 + i) * 14, py = h * (1.02 - tt * 1.05);
    GameArt.drawGlow(c, px, py, 3 + (i % 3), i % 4 === 0 ? pal.violet : pal.ink, 0.55 * Math.sin(tt * Math.PI));
  }
  // 아치문 실루엣
  c.fillStyle = rgba(pal.bg, 0.0);
  c.save(); c.strokeStyle = rgba(pal.ink, 0.16); c.lineWidth = 3; GameArt.archPath(c, w * 0.36, h * 0.30, w * 0.28, h * 0.44); c.stroke(); c.restore();
  GameArt.vignette(c, w, h, 0.8);
}

/* ===== Sky 객체 ===== */
const Sky = {
  W: 0, H: 0, dpr: 1, cache: {}, amb: { zone: null, list: [] },
  configure(w, h, dpr) { this.W = w; this.H = h; this.dpr = dpr || 1; },
  invalidate() { this.cache = {}; this.amb.zone = null; },
  layers(zone, w, h, dpr) {
    const key = zone + '|' + Math.round(w) + 'x' + Math.round(h) + '@' + dpr + '|' + curFilter;
    let L = this.cache[key]; if (L) return L;
    const keys = Object.keys(this.cache); if (keys.length > 9) this.cache = {};
    const P = ZONE_PAINTERS[zone] || ZONE_PAINTERS.harbor;
    const mk = fn => { const cvs = document.createElement('canvas'); cvs.width = Math.round((w + BLEED * 2) * dpr); cvs.height = Math.round((h + BLEED * 2) * dpr); const c = cvs.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.translate(BLEED, BLEED); fn(c, w, h); return cvs; };
    L = { far: mk(P.far), mid: mk(P.mid), near: mk(P.near), w, h, dpr };
    this.cache[key] = L; return L;
  },
  /* 정적 다층 패럴랙스 + 동적 레이어 */
  draw(c, zone, w, h, t, dt, o) {
    o = o || {}; const dpr = o.dpr || Math.min(2, window.devicePixelRatio || 1);
    const L = this.layers(zone, w, h, dpr);
    const px = o.px || 0, py = o.py || 0;
    const blit = (im, k) => { c.drawImage(im, -BLEED - px * k * 16, -BLEED - py * k * 10, w + BLEED * 2, h + BLEED * 2); };
    blit(L.far, 0.25); this.dynFar(c, zone, w, h, t, dt);
    blit(L.mid, 0.6); this.dynMid(c, zone, w, h, t, dt);
    blit(L.near, 1.0); this.drawDynamic(c, zone, w, h, t, dt, o);
  },
  dynFar(c, zone, w, h, t, dt) {
    if (zone === 'harbor') {
      GameArt.drawFog(c, ((t * 6) % (w * 1.5)) - w * 0.25, h * 0.66, w * 0.55, h * 0.07, pal.inkDim, 0.07);
      GameArt.drawFog(c, w - ((t * 4 + 80) % (w * 1.5)) + w * 0.25, h * 0.655, w * 0.6, h * 0.075, pal.violet, 0.08);
    } else if (zone === 'graveyard') {
      GameArt.drawFog(c, w * 0.5, h * 0.185, w * 0.5, h * 0.12, pal.inkDim, 0.10 + 0.03 * Math.sin(t * 0.5));
    } else if (zone === 'church') {
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.9);
      GameArt.drawGlow(c, w * 0.5, h * 0.115, Math.min(w, h) * 0.42, pal.violet, 0.16 + 0.06 * pulse);
      GameArt.drawGlow(c, w * 0.5, h * 0.115, Math.min(w, h) * 0.2, pal.neon, 0.14 + 0.06 * pulse);
    }
  },
  dynMid(c, zone, w, h, t, dt) {
    if (zone === 'harbor') {
      for (let i = 0; i < 3; i++) GameArt.drawFog(c, ((t * (10 + i * 5) + i * w * 0.5) % (w * 1.8)) - w * 0.4, h * (0.60 + i * 0.035), w * (0.7 - i * 0.1), h * 0.08, i % 2 ? pal.neon : pal.violet, 0.06);
      for (const Lt of harborLanterns(w, h)) {
        const fl = 0.62 + Math.sin(t * 7.3 + Lt.x) * 0.14 + Math.sin(t * 13.1 + Lt.y) * 0.09;
        GameArt.drawGlow(c, Lt.x, Lt.y, Lt.r * 2.6, pal.neon, 0.34 * fl);
        GameArt.drawGlow(c, Lt.x, Lt.y, Lt.r, pal.gold, 0.42 * fl);
      }
    } else if (zone === 'graveyard') {
      for (let i = 0; i < 3; i++) GameArt.drawFog(c, ((t * (7 + i * 4) + i * w * 0.45) % (w * 1.8)) - w * 0.4, h * (0.645 + i * 0.04), w * (0.72 - i * 0.1), h * 0.075, i % 2 ? pal.violet : pal.inkDim, 0.09);
      // 무덤마다 오르는 보랏빛 독기
      for (let i = 0; i < graveSpots(w, h).length; i++) {
        const gs = graveSpots(w, h)[i]; const pu = 0.5 + 0.5 * Math.sin(t * 1.3 + i * 1.9);
        GameArt.drawGlow(c, gs.x + Math.sin(t * 0.8 + i) * 4, gs.y - 6 - pu * 8, gs.r * (1 + pu * 0.35), pal.violet, 0.30 + 0.16 * pu);
        GameArt.drawGlow(c, gs.x, gs.y - 4, gs.r * 0.5, pal.magenta, 0.14 * pu);
      }
    } else if (zone === 'church') {
      // 스테인드글라스 성광 빛줄기
      c.save(); c.globalCompositeOperation = 'lighter';
      const wins = churchWindows(w, h);
      for (let i = 0; i < wins.length; i++) {
        const wd = wins[i]; const fl = 0.12 + 0.05 * Math.sin(t * 1.7 + i * 2.1);
        const col = [pal.neon, pal.violet, pal.gold][i % 3];
        c.fillStyle = rgba(col, fl);
        c.beginPath(); c.moveTo(wd.x + 4, wd.y + 8); c.lineTo(wd.x + wd.w - 4, wd.y + 8); c.lineTo(wd.x + wd.w + w * 0.20, h * 0.78); c.lineTo(wd.x + w * 0.02, h * 0.78); c.closePath(); c.fill();
        c.fillStyle = rgba(col, fl * 0.8);
        c.beginPath(); c.moveTo(wd.x + wd.w * 0.35, wd.y + 20); c.lineTo(wd.x + wd.w * 0.65, wd.y + 20); c.lineTo(wd.x + wd.w * 0.75 + w * 0.20, h * 0.78); c.lineTo(wd.x + wd.w * 0.25 + w * 0.04, h * 0.78); c.closePath(); c.fill();
        GameArt.drawGlow(c, wd.x + wd.w / 2, wd.y + wd.h * 0.4, wd.w * 1.9, col, 0.2 + 0.08 * Math.sin(t * 1.3 + i));
      }
      // 제단 촛불
      for (const cx of [w * 0.5 - 88, w * 0.5 + 88]) { const fl = 0.7 + 0.3 * Math.sin(t * 9 + cx); GameArt.drawGlow(c, cx, h * 0.50 - 64, 26, pal.gold, 0.55 * fl); c.fillStyle = pal.bone; el(c, cx, h * 0.50 - 65, 2.2, 4.4 + fl); c.fill(); }
      c.restore();
    }
  },
  /* 맨 앞 동적 레이어 — 불티·빗줄기·반딧불·먼지 */
  drawDynamic(c, zone, w, h, t, dt, o) {
    const A = this.amb;
    if (A.zone !== zone || A.w !== w) {
      A.zone = zone; A.w = w; A.list = [];
      const n = zone === 'harbor' ? 26 : zone === 'graveyard' ? 22 : 30;
      for (let i = 0; i < n; i++) A.list.push({ x: Math.random() * w, y: Math.random() * h, vx: rand(-8, 8), vy: rand(-26, -10), r: rand(1.2, 3.2), ph: rand(0, TAU), kind: i % 3 });
      A.rain = []; for (let i = 0; i < 34; i++) A.rain.push({ x: Math.random() * w, y: Math.random() * h, l: rand(8, 18), v: rand(210, 320) });
    }
    const dtc = Math.min(0.05, dt || 0.016);
    if (zone === 'harbor') {
      // 불티 (에메랄드/금빛, 위로 상승)
      for (const p of A.list) { p.x += (p.vx + Math.sin(t * 0.8 + p.ph) * 10) * dtc; p.y += p.vy * dtc; if (p.y < -10) { p.y = h + 8; p.x = Math.random() * w; } if (p.x < 0 || p.x > w) p.x = Math.random() * w; GameArt.drawGlow(c, p.x, p.y, p.r * 2.6, p.kind === 0 ? pal.gold : pal.neon, 0.5 + 0.3 * Math.sin(t * 3 + p.ph)); }
      // 가는 빗줄기
      c.save(); c.strokeStyle = rgba(pal.ink, 0.12); c.lineWidth = 1; c.beginPath();
      for (const r of A.rain) { r.y += r.v * dtc; r.x -= 26 * dtc; if (r.y > h) { r.y = -10; r.x = Math.random() * w * 1.1; } c.moveTo(r.x, r.y); c.lineTo(r.x + 3, r.y - r.l); }
      c.stroke(); c.restore();
      // 맨 앞 안개
      GameArt.drawFog(c, ((t * 16) % (w * 1.7)) - w * 0.35, h * 0.93, w * 0.6, h * 0.07, pal.inkDim, 0.07);
    } else if (zone === 'graveyard') {
      // 보랏빛 반딧불
      for (const p of A.list) { p.x += Math.sin(t * 0.6 + p.ph) * 14 * dtc + p.vx * 0.4 * dtc; p.y += (p.vy * 0.35 + Math.cos(t * 0.7 + p.ph) * 6) * dtc; if (p.y < h * 0.45) p.y = h * 0.95; if (p.x < 0) p.x = w; if (p.x > w) p.x = 0; const bl = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.2 + p.ph)); GameArt.drawGlow(c, p.x, p.y, p.r * 3.2, p.kind === 0 ? pal.violet : pal.neon, 0.5 * bl); }
      GameArt.drawFog(c, ((t * 12) % (w * 1.7)) - w * 0.35, h * 0.955, w * 0.62, h * 0.06, pal.violet, 0.08);
    } else {
      // 교회 먼지·향 연기·촛불 불티
      for (const p of A.list) { p.x += (p.vx * 0.5 + Math.sin(t * 0.5 + p.ph) * 8) * dtc; p.y += p.vy * 0.45 * dtc; if (p.y < 0) { p.y = h; p.x = Math.random() * w; } if (p.x < 0 || p.x > w) p.x = Math.random() * w; GameArt.drawGlow(c, p.x, p.y, p.r * 2.4, p.kind === 0 ? pal.gold : (p.kind === 1 ? pal.neon : pal.violet), 0.34 + 0.26 * Math.sin(t * 2 + p.ph)); }
      GameArt.drawFog(c, ((t * 9) % (w * 1.6)) - w * 0.3, h * 0.94, w * 0.5, h * 0.05, pal.violet, 0.07);
    }
  },
  /* 스토리 배경 6종 */
  paintStory(c, bg, w, h, t, dt) {
    if (bg === 'harbor' || bg === 'graveyard' || bg === 'church') { this.draw(c, bg, w, h, t, dt, { px: 0, py: 0 }); return; }
    if (bg === 'belfry') return paintBelfry(c, w, h, t);
    if (bg === 'dawn') return paintDawn(c, w, h, t);
    return paintVoid(c, w, h, t);
  },
};

/* ============================================================================
 * GameSprites — 베스퍼(부리 가면·망토 물리) · 코르(금이 간 등불) · 역병 적/보스 3인 · 구체 · 패리 · 궤도
 * ========================================================================== */
const ENEMY_R = { rat: 10, ghoul: 14, bloat: 17, warden: 24, gravedigger: 28, bellringer: 26 };

function cloakPath(c, pts, t) {
  const n = pts.length, L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    const nx = -dy, ny = dx, wd = 12.5 * (1 - i / (n - 1) * 0.78);
    L.push({ x: pts[i].x + nx * wd, y: pts[i].y + ny * wd });
    R.push({ x: pts[i].x - nx * wd, y: pts[i].y - ny * wd });
  }
  c.beginPath(); c.moveTo(L[0].x, L[0].y);
  for (let i = 1; i < n; i++) c.lineTo(L[i].x, L[i].y);
  const eL = L[n - 1], eR = R[n - 1], mxx = (eL.x + eR.x) / 2, myy = (eL.y + eR.y) / 2;
  c.lineTo(mxx + Math.sin(t * 9) * 2.4, myy + 5);
  c.lineTo(eR.x, eR.y);
  for (let i = n - 2; i >= 0; i--) c.lineTo(R[i].x, R[i].y);
  c.closePath();
}

const GameSprites = {
  /* 망토 체인 물리 — neck(0) 에서 뒤로 끌리는 5점 체인. cl = {pts:[{x,y}...]} */
  updateCloak(cl, x, y, vx, vy, dt, facing) {
    const N = 5, len = 7.2, rootX = x - facing * 3, rootY = y - 25;
    if (!cl.pts || cl.pts.length !== N) { cl.pts = []; for (let i = 0; i < N; i++) cl.pts.push({ x: rootX - facing * i * len, y: rootY + i * 1.5 }); }
    cl.pts[0].x = rootX; cl.pts[0].y = rootY;
    const k = Math.min(1, dt * 16);
    for (let i = 1; i < N; i++) {
      const a = cl.pts[i], b = cl.pts[i - 1];
      let dx = a.x - b.x, dy = a.y - b.y; const L = Math.hypot(dx, dy) || 1;
      // 목표: 이전 점에서 len 만큼 뒤 + 이동 반대 방향 바람 + 살짝 아래로
      const tx = b.x + dx / L * len - vx * 0.022 - facing * 1.3 * (i / N), ty = b.y + dy / L * len - vy * 0.012 + 14 * dt * i;
      a.x += (tx - a.x) * k; a.y += (ty - a.y) * k;
      // 길이 고정
      const ex = a.x - b.x, ey = a.y - b.y, eL = Math.hypot(ex, ey) || 1;
      a.x = b.x + ex / eL * len; a.y = b.y + ey / eL * len;
    }
    return cl;
  },

  /* 베스퍼 — 견습 의원 · 부리 가면 · 검은 망토(물리) · 에메랄드 렌즈 */
  vesper(c, x, y, t, o) {
    o = o || {}; const k = o.scale || 1, f = o.facing || 1;
    c.save(); c.translate(x, y); c.scale(k, k);
    if (!o.noShadow) { c.fillStyle = 'rgba(0,0,0,.46)'; el(c, 0, 1, 15, 4.4); c.fill(); }
    const bob = o.moving ? Math.sin(t * 11) * 1.5 : Math.sin(t * 3.1) * 0.8;
    // ---- 망토 (물리 체인 또는 데모용 기본 흔들림) ----
    let pts;
    if (o.cloak && o.cloak.pts) pts = o.cloak.pts.map(p => ({ x: (p.x - x) / k, y: (p.y - y) / k }));
    else { pts = []; for (let i = 0; i < 5; i++) pts.push({ x: -f * (3 + i * 7.2), y: -25 + i * 1.6 + Math.sin(t * 4 + i * 0.8) * (1 + i * 0.9) }); }
    c.save();
    cloakPath(c, pts, t);
    c.fillStyle = pal.wood; c.fill();
    c.save(); c.clip(); GameArt.hatchLines(c, -70, -70, 140, 110, 4.2, rgba(pal.ink, 0.22), 1, -Math.PI / 4 + 0.35); c.restore();
    cloakPath(c, pts, t); c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 1.7; c.stroke();
    c.restore();
    c.translate(0, bob);
    // ---- 다리·장화 ----
    c.fillStyle = pal.shade; c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 1.4;
    c.beginPath(); c.roundRect(-7, -10, 6, 11, 2); c.fill(); c.stroke(); c.beginPath(); c.roundRect(1, -10, 6, 11, 2); c.fill(); c.stroke();
    // ---- 롱코트 몸통 ----
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.88); c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(-8, -25); c.lineTo(8, -25); c.lineTo(10, -6); c.lineTo(-10, -6); c.closePath(); c.fill();
    c.save(); c.clip(); GameArt.hatchLines(c, -12, -27, 24, 22, 3.6, rgba(pal.ink, 0.2), 1, -0.7); c.restore();
    c.strokeStyle = rgba(pal.ink, 0.85); c.beginPath(); c.moveTo(-8, -25); c.lineTo(8, -25); c.lineTo(10, -6); c.lineTo(-10, -6); c.closePath(); c.stroke();
    // 단추(황동) · 벨트
    c.fillStyle = pal.gold; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(f * 2, -22 + i * 5, 1.1, 0, TAU); c.fill(); }
    c.strokeStyle = rgba(pal.ink, 0.7); c.lineWidth = 1.6; c.beginPath(); c.moveTo(-9, -11); c.lineTo(9, -11); c.stroke();
    // 약병 (허리춤 — 에메랄드 발광)
    c.fillStyle = pal.neon; c.beginPath(); c.roundRect(-11, -14, 4, 5.5, 1.4); c.fill(); GameArt.drawGlow(c, -9, -11, 9, pal.neon, 0.6 + 0.2 * Math.sin(t * 5));
    // ---- 머리 (고깔 후드 + 챙모자 + 부리 가면) ----
    c.save(); c.translate(0, -27);
    // 후드
    c.fillStyle = pal.wood; c.strokeStyle = rgba(pal.ink, 0.88); c.lineWidth = 1.8;
    c.beginPath(); c.arc(0, -4, 9.6, 0, TAU); c.fill(); c.stroke();
    // 부리 가면 — facing 방향으로 길게
    c.save(); c.scale(f, 1);
    c.fillStyle = pal.bone; c.strokeStyle = rgba(pal.ink, 0.92); c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-2, -9); c.quadraticCurveTo(10, -10.5, 21, -1.5); c.quadraticCurveTo(11, -1, 3, 3.5); c.quadraticCurveTo(-2, 3, -3, -3); c.closePath(); c.fill(); c.stroke();
    // 부리 아래 해칭
    c.save(); c.clip(); GameArt.hatchLines(c, -4, -10, 28, 16, 2.6, rgba(pal.ink, 0.3), 1, 0.5); c.restore();
    // 부리 끝 살짝 들린 콧등
    c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 1.2; c.beginPath(); c.moveTo(2, -5); c.quadraticCurveTo(11, -6, 19, -1.8); c.stroke();
    // 렌즈 (에메랄드)
    c.fillStyle = pal.neon; c.beginPath(); c.arc(2.4, -4.2, 3.1, 0, TAU); c.fill();
    c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 1.3; c.stroke();
    GameArt.drawGlow(c, 2.4, -4.2, 11, pal.neon, 0.85);
    // 렌즈 테 (황동)
    c.strokeStyle = pal.gold; c.lineWidth = 1.4; c.beginPath(); c.arc(2.4, -4.2, 4.2, -1.1, 1.1); c.stroke();
    // 가죽 끈
    c.strokeStyle = rgba(pal.ink, 0.55); c.lineWidth = 1.2; c.beginPath(); c.moveTo(-3, -6); c.lineTo(-9, -8); c.stroke();
    c.restore();
    // 챙모자
    c.fillStyle = pal.shade; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 1.8;
    c.beginPath(); c.ellipse(0, -10, 17, 4.6, 0, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-7.5, -10); c.quadraticCurveTo(-8, -22, 0, -23); c.quadraticCurveTo(8, -22, 7.5, -10); c.closePath(); c.fill(); c.stroke();
    // 모자 띠 (에메랄드)
    c.strokeStyle = pal.neon; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-7, -13); c.quadraticCurveTo(0, -12, 7, -13); c.stroke();
    // 깃털 장식 (보랏빛)
    c.strokeStyle = pal.violet; c.lineWidth = 2; c.beginPath(); c.moveTo(-8, -14); c.quadraticCurveTo(-17, -22, -14, -29); c.stroke();
    c.restore();
    // 패리 시 잔광
    if (o.parry > 0) { GameArt.drawGlow(c, 0, -16, 30, pal.neon, 0.35 * Math.min(1, o.parry * 2)); }
    c.restore();
  },

  /* 코르 — 금이 간 등불을 문 까마귀 (등불이 궤적으로 따라온다) */
  kor(c, x, y, t, o) {
    o = o || {}; const k = o.scale || 1, f = o.facing || 1, cr = o.crack == null ? 1 : o.crack;
    c.save(); c.translate(x, y); c.scale(f * k, k);
    const flap = Math.sin(t * 11 + (o.ph || 0));
    // 꼬리 깃
    c.strokeStyle = rgba(pal.ink, 0.8); c.lineWidth = 2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-7, 1); c.lineTo(-19, -3 + flap * 2); c.moveTo(-7, 3); c.lineTo(-18, 4 + flap * 1.5); c.moveTo(-7, 4); c.lineTo(-16, 9 + flap); c.stroke();
    // 먼 쪽 날개
    c.save(); c.translate(-1, -3); c.rotate(-0.5 - flap * 0.6);
    c.fillStyle = pal.wood; c.strokeStyle = rgba(pal.ink, 0.8); c.lineWidth = 1.5; el(c, -8, 0, 11, 4.6); c.fill(); c.stroke(); c.restore();
    // 몸통
    c.fillStyle = mixc(pal.bg, pal.violet2, 0.4); c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 1.6; el(c, 0, 0, 10.5, 7.6); c.fill(); c.stroke();
    c.save(); el(c, 0, 0, 10.5, 7.6); c.clip(); GameArt.hatchLines(c, -12, -9, 24, 18, 3, rgba(pal.ink, 0.28), 1, 0.6); c.restore();
    // 가까운 날개
    c.save(); c.translate(0, -1); c.rotate(0.15 + flap * 0.55);
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 1.5; el(c, -3, -2, 12.5, 4.8); c.fill(); c.stroke();
    c.strokeStyle = rgba(pal.ink, 0.45); c.lineWidth = 1; c.beginPath(); for (let i = 0; i < 3; i++) { c.moveTo(-2 - i * 4, -5); c.lineTo(-4 - i * 4, 0); } c.stroke(); c.restore();
    // 머리
    c.fillStyle = mixc(pal.bg, pal.violet2, 0.4); c.beginPath(); c.arc(8.5, -5.5, 5.8, 0, TAU); c.fill(); c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 1.6; c.stroke();
    // 부리 (위·아래)
    c.fillStyle = pal.bone; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(12.5, -7); c.lineTo(22.5, -4.4); c.lineTo(12.5, -2.8); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(12.5, -3.4); c.lineTo(20.5, -2.6); c.lineTo(12.5, -1); c.closePath(); c.fill(); c.stroke();
    // 눈
    c.fillStyle = pal.neon; c.beginPath(); c.arc(10.2, -6.4, 1.7, 0, TAU); c.fill(); GameArt.drawGlow(c, 10.2, -6.4, 8, pal.neon, 0.8);
    // 사슬 + 등불
    const lx = 20 + Math.sin(t * 2.2) * 1.2, ly = 5 + Math.cos(t * 2.6) * 1.2;
    c.strokeStyle = rgba(pal.ink, 0.7); c.lineWidth = 1.4; c.beginPath(); c.moveTo(21, -3); c.lineTo(lx, ly - 8); c.stroke();
    c.save(); c.translate(lx, ly);
    const fl = 0.75 + 0.25 * Math.sin(t * 9 + 1.3);
    GameArt.drawGlow(c, 0, 0, 26 * fl, pal.neon, 0.7);
    GameArt.drawGlow(c, 0, 0, 12, pal.gold, 0.55 * fl);
    c.fillStyle = pal.shade; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 1.4;
    c.beginPath(); c.roundRect(-5, -6.5, 10, 13, 2.4); c.fill(); c.stroke();
    c.fillStyle = pal.neon; c.beginPath(); c.roundRect(-3.6, -5, 7.2, 10, 1.6); c.fill();
    c.fillStyle = pal.bone; el(c, 0, 0.4, 1.9, 3.4 + fl * 0.7); c.fill();
    c.beginPath(); c.moveTo(-6, -6.5); c.lineTo(0, -10.5); c.lineTo(6, -6.5); c.closePath(); c.fillStyle = pal.shade; c.fill(); c.stroke();
    c.beginPath(); c.arc(0, -11.4, 1.8, 0, TAU); c.stroke();
    // 금 간 유리
    if (cr > 0) {
      c.strokeStyle = rgba(pal.shade, 0.85); c.lineWidth = 1;
      c.beginPath(); c.moveTo(-2.4, -5); c.lineTo(0.4, -1.4); c.lineTo(-1.6, 1.6); c.moveTo(3.2, -2); c.lineTo(0.4, -1.4); c.lineTo(2.2, 3.4); c.stroke();
    }
    c.restore(); c.restore();
  },

  /* 역병 적·보스 */
  enemy(c, type, x, y, t, o) {
    o = o || {}; const f = o.facing || 1;
    c.save(); c.translate(x, y);
    const fn = this['e_' + type]; if (fn) fn.call(this, c, t, o, f);
    c.restore();
    if (o.hit > 0) GameArt.drawGlow(c, x, y - (ENEMY_R[type] || 14) * 0.4, (ENEMY_R[type] || 14) * 1.7, '#ffffff', 0.5 * Math.min(1, o.hit * 6));
  },

  e_rat(c, t, o, f) {
    c.save(); c.scale(f, 1);
    c.fillStyle = 'rgba(0,0,0,.45)'; el(c, 0, 6.5, 13, 3.6); c.fill();
    const sc = Math.sin(t * 15);
    // 꼬리 (채찍)
    c.strokeStyle = rgba(pal.magenta, 0.85); c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(-10, -1); c.quadraticCurveTo(-21, -6 + sc * 3, -18, -13 + sc * 2); c.stroke();
    // 다리
    c.strokeStyle = rgba(pal.ink, 0.75); c.lineWidth = 1.6; c.beginPath();
    for (const [lx, ph] of [[-6, 0], [-2, 1.6], [4, 0.6], [7, 2.2]]) { c.moveTo(lx, -1); c.lineTo(lx + Math.sin(t * 15 + ph) * 2.6, 6.5); }
    c.stroke();
    // 몸통
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.88); c.lineWidth = 1.8; el(c, 0, -2, 12, 7); c.fill();
    c.save(); el(c, 0, -2, 12, 7); c.clip(); GameArt.hatchLines(c, -13, -10, 26, 15, 3.4, rgba(pal.ink, 0.26), 1, -0.6); c.restore();
    el(c, 0, -2, 12, 7); c.stroke();
    // 등 가시 털
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.7); c.lineWidth = 1.2; c.beginPath();
    for (let i = 0; i < 5; i++) { const bx = -9 + i * 4; c.moveTo(bx, -7.5); c.lineTo(bx + 2, -12.5 - (i % 2) * 2.2); c.lineTo(bx + 3.2, -7.5); }
    c.fill(); c.stroke();
    // 머리
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.88); c.lineWidth = 1.8; c.beginPath(); c.arc(10, -4, 5.6, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.arc(7, -9.2, 2.7, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(14, -5.2); c.lineTo(20.5, -3); c.lineTo(14, -0.8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = pal.bone; c.beginPath(); c.moveTo(15, -2); c.lineTo(16.6, 0.8); c.lineTo(17.8, -2); c.closePath(); c.fill();
    c.fillStyle = pal.violet; c.beginPath(); c.arc(12, -5.6, 2, 0, TAU); c.fill(); GameArt.drawGlow(c, 12, -5.6, 9, pal.violet, 0.85);
    // 역병 불티 (벼룩)
    GameArt.drawGlow(c, -4 + Math.sin(t * 6) * 4, -14 + Math.cos(t * 5) * 3, 5, pal.neon, 0.4);
    c.restore();
  },

  e_ghoul(c, t, o, f) {
    c.save(); c.scale(f, 1);
    c.fillStyle = 'rgba(0,0,0,.45)'; el(c, 0, 18, 13, 4); c.fill();
    c.translate(0, Math.sin(t * 5) * 1.2 + (o.st === 'windup' ? -2 : 0));
    // 누더기 로브
    c.beginPath(); c.moveTo(-10, -8); c.quadraticCurveTo(-16, 4, -13, 18); c.lineTo(-8, 15); c.lineTo(-4, 19); c.lineTo(1, 15); c.lineTo(6, 19); c.lineTo(10, 15); c.lineTo(13, 18); c.quadraticCurveTo(15, 4, 10, -8); c.closePath();
    c.fillStyle = pal.wood2; c.fill(); c.save(); c.clip(); GameArt.hatchLines(c, -18, -10, 36, 32, 4, rgba(pal.ink, 0.24), 1, -0.7); c.restore();
    c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 1.9; c.stroke();
    // 갈비뼈
    c.strokeStyle = rgba(pal.bone, 0.55); c.lineWidth = 1.3; c.beginPath(); for (let i = 0; i < 3; i++) { c.moveTo(-5, -4 + i * 4); c.quadraticCurveTo(0, -2 + i * 4, 5, -4 + i * 4); } c.stroke();
    // 앞으로 뻗은 긴 팔 + 손톱
    const reach = o.st === 'windup' ? 6 : 0;
    c.strokeStyle = rgba(pal.bone, 0.92); c.lineWidth = 3.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(6, -4); c.quadraticCurveTo(13, 0, 16 + reach + Math.sin(t * 4) * 2, 7 - reach * 0.4); c.stroke();
    c.lineWidth = 1.6; c.beginPath(); for (let i = -1; i <= 1; i++) { c.moveTo(16 + reach, 7 - reach * 0.4); c.lineTo(19 + reach + i * 2, 11 - reach * 0.4 + i * 2); } c.stroke();
    // 두건 머리
    c.fillStyle = pal.wood; c.beginPath(); c.moveTo(-9, -8); c.quadraticCurveTo(-11, -24, 0, -26); c.quadraticCurveTo(11, -24, 10, -8); c.quadraticCurveTo(0, -4, -9, -8); c.closePath(); c.fill(); c.stroke();
    // 얼굴 어둠 + 보랏빛 두 눈
    c.fillStyle = pal.shade; el(c, 0, -15, 6.4, 7.6); c.fill();
    const blink = 0.75 + 0.25 * Math.sin(t * 6 + 1);
    c.fillStyle = pal.violet; c.beginPath(); c.arc(-2.5, -16, 1.9, 0, TAU); c.arc(2.7, -16, 1.9, 0, TAU); c.fill(); GameArt.drawGlow(c, 0, -16, 12, pal.violet, 0.75 * blink);
    // 벌린 턱
    c.strokeStyle = rgba(pal.bone, 0.9); c.lineWidth = 1.4; c.beginPath(); c.moveTo(-2.4, -11); c.lineTo(0, -8.6); c.lineTo(2.4, -11); c.stroke();
    c.restore();
  },

  e_bloat(c, t, o, f) {
    c.save(); c.scale(f, 1);
    c.fillStyle = 'rgba(0,0,0,.45)'; el(c, 0, 20, 18, 5); c.fill();
    const br = 1 + Math.sin(t * 3.2) * 0.045; c.save(); c.scale(br, 2 - br);
    // 짧은 팔다리
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.8); c.lineWidth = 1.6;
    c.beginPath(); c.roundRect(-13, 12, 7, 10, 3); c.fill(); c.stroke(); c.beginPath(); c.roundRect(6, 12, 7, 10, 3); c.fill(); c.stroke();
    // 몸통 구
    const g = c.createRadialGradient(-6, -9, 2, 0, 0, 22); g.addColorStop(0, mixc(pal.gold, pal.wood2, 0.45)); g.addColorStop(0.55, mixc(pal.wood2, pal.inkDim, 0.2)); g.addColorStop(1, pal.wood);
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, 17, 0, TAU); c.fill();
    c.save(); c.arc(0, 0, 17, 0, TAU); c.clip(); GameArt.hatchLines(c, -18, -18, 36, 36, 4.4, rgba(pal.ink, 0.26), 1.1, 0.8); c.restore();
    c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 2.2; c.beginPath(); c.arc(0, 0, 17, 0, TAU); c.stroke();
    // 역병 농포 (보랏빛 발광)
    const pus = [[-7, -8, 5], [5, -4, 4], [9, -11, 3], [-11, 4, 3.5], [2, 8, 4], [-2, -14, 2.6], [11, 6, 2.6]];
    for (let i = 0; i < pus.length; i++) {
      const [px, py, pr] = pus[i], pu = 0.6 + 0.4 * Math.sin(t * 2.4 + i * 1.3);
      GameArt.drawGlow(c, px, py, pr * 3.4, pal.violet, 0.5 * pu);
      c.fillStyle = mixc(pal.violet, pal.bone, 0.25); c.beginPath(); c.arc(px, py, pr * (0.8 + 0.2 * pu), 0, TAU); c.fill();
      c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 1.2; c.stroke();
      c.fillStyle = rgba(pal.bone, 0.8); c.beginPath(); c.arc(px - pr * 0.25, py - pr * 0.3, pr * 0.22, 0, TAU); c.fill();
    }
    // 꿰맨 입
    c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 1.8; c.beginPath(); c.moveTo(-6, 5); c.lineTo(6, 5); c.stroke();
    c.lineWidth = 1.2; c.beginPath(); for (let i = -2; i <= 2; i++) { c.moveTo(i * 2.4, 2.4); c.lineTo(i * 2.4, 7.6); } c.stroke();
    c.restore(); c.restore();
  },

  e_warden(c, t, o, f) {
    c.save(); c.scale(f, 1);
    c.fillStyle = 'rgba(0,0,0,.5)'; el(c, 0, 3, 31, 8); c.fill();
    c.translate(0, Math.sin(t * 3) * 1.8 + (o.enrage ? 2 : 0));
    // 등 뒤 등불 새장 (보랏빛 역병 불)
    c.save(); c.translate(-27, -54); c.rotate(-0.2 + Math.sin(t * 2.2) * 0.08);
    c.strokeStyle = rgba(pal.ink, 0.75); c.lineWidth = 2; c.fillStyle = rgba(pal.bg, 0.7); c.beginPath(); c.roundRect(-7.5, -12, 15, 21, 3); c.fill(); c.stroke();
    c.lineWidth = 1.2; c.beginPath(); for (let i = -1; i <= 1; i++) { c.moveTo(i * 3.6, -12); c.lineTo(i * 3.6, 9); } c.moveTo(-7.5, -1); c.lineTo(7.5, -1); c.stroke();
    const fl = 0.7 + 0.3 * Math.sin(t * 8);
    GameArt.drawGlow(c, 0, -2, 24 * fl, pal.violet, 0.8); c.fillStyle = pal.magenta; el(c, 0, -1, 3.2, 5 + fl); c.fill();
    c.beginPath(); c.arc(0, -14, 2.4, 0, TAU); c.stroke();
    c.restore();
    // 다리 그리브
    c.fillStyle = pal.wood; c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 2.2;
    c.beginPath(); c.roundRect(-15, -24, 12, 24, 3); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(3, -24, 12, 24, 3); c.fill(); c.stroke();
    c.strokeStyle = rgba(pal.ink, 0.5); c.lineWidth = 1.2; c.beginPath(); c.moveTo(-15, -14); c.lineTo(-3, -14); c.moveTo(3, -14); c.lineTo(15, -14); c.stroke();
    // 몸통 철갑
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 2.2; c.beginPath(); c.moveTo(-21, -64); c.lineTo(21, -64); c.lineTo(18, -20); c.lineTo(-18, -20); c.closePath(); c.fill();
    c.save(); c.clip(); GameArt.hatchLines(c, -22, -66, 44, 48, 5, rgba(pal.ink, 0.22), 1.2, -0.75); c.restore();
    c.strokeStyle = rgba(pal.ink, 0.9); c.beginPath(); c.moveTo(-21, -64); c.lineTo(21, -64); c.lineTo(18, -20); c.lineTo(-18, -20); c.closePath(); c.stroke();
    // 누더기 타바드 + 역병 십자
    c.fillStyle = pal.shade; c.strokeStyle = rgba(pal.ink, 0.8); c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(-11, -60); c.lineTo(11, -60); c.lineTo(13, -9); c.lineTo(8, -14); c.lineTo(3, -7); c.lineTo(-2, -13); c.lineTo(-8, -7); c.lineTo(-13, -12); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = rgba(pal.neon, 0.8); c.lineWidth = 3; c.beginPath(); c.moveTo(0, -48); c.lineTo(0, -31); c.moveTo(-7, -40); c.lineTo(7, -40); c.stroke();
    // 견갑 (가시)
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.92); c.lineWidth = 2.2;
    for (const sx of [-1, 1]) {
      c.beginPath(); c.moveTo(sx * 13, -64); c.quadraticCurveTo(sx * 33, -69, sx * 31, -49); c.quadraticCurveTo(sx * 22, -56, sx * 13, -51); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(sx * 22, -63); c.lineTo(sx * 30, -77); c.lineTo(sx * 30, -59); c.closePath(); c.fill(); c.stroke();
    }
    // 철망 부리 투구
    c.save(); c.translate(1, -70);
    c.fillStyle = pal.wood; c.strokeStyle = rgba(pal.ink, 0.92); c.lineWidth = 2.2; c.beginPath(); c.arc(0, 0, 11.5, 0, TAU); c.fill(); c.stroke();
    c.save(); c.arc(0, 0, 11.5, 0, TAU); c.clip(); GameArt.hatchLines(c, -12, -12, 24, 24, 3.6, rgba(pal.ink, 0.3), 1, 0.7); c.restore();
    c.fillStyle = pal.wood2; c.beginPath(); c.moveTo(5, -6); c.quadraticCurveTo(25, -2, 28, 5); c.quadraticCurveTo(15, 5, 5, 5); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = rgba(pal.ink, 0.65); c.lineWidth = 1.2; c.beginPath(); c.moveTo(9, -2.4); c.lineTo(23, 2.4); c.moveTo(8, 1.4); c.lineTo(21, 4.6); c.stroke();
    c.fillStyle = pal.violet; c.fillRect(0, -3.4, 8, 3.2); GameArt.drawGlow(c, 5, -1.8, 15, pal.violet, 0.9);
    c.strokeStyle = rgba(pal.ink, 0.5); c.lineWidth = 1.2; c.beginPath(); c.arc(-2, -6, 12, Math.PI * 1.08, Math.PI * 1.75); c.stroke();
    c.restore();
    // 팔 + 사슬 갈고리
    c.save(); c.translate(17, -57); c.rotate(0.45 + Math.sin(t * 2.4) * 0.28);
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 2; c.beginPath(); c.roundRect(0, -6, 20, 12, 4); c.fill(); c.stroke();
    c.strokeStyle = rgba(pal.ink, 0.8); c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 4; i++) { el(c, 24 + i * 7, 0, 4, 2.7, 0); c.stroke(); }
    c.strokeStyle = pal.bone; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(52, 0); c.quadraticCurveTo(63, 4, 61, 14); c.quadraticCurveTo(57, 19, 52, 14); c.stroke();
    GameArt.drawGlow(c, 58, 8, 10, pal.violet, 0.35 * (0.6 + 0.4 * Math.sin(t * 5)));
    c.restore();
    // 격노하면 붉은 안개
    if (o.enrage) GameArt.drawGlow(c, 0, -44, 62, pal.magenta, 0.14 + 0.06 * Math.sin(t * 6));
    c.restore();
  },

  e_gravedigger(c, t, o, f) {
    c.save(); c.scale(f, 1);
    c.fillStyle = 'rgba(0,0,0,.52)'; el(c, 0, 5, 42, 10); c.fill();
    c.translate(0, Math.sin(t * 2.2) * 1.6);
    // 다리 그루터기
    c.fillStyle = pal.shade; c.strokeStyle = rgba(pal.ink, 0.8); c.lineWidth = 2.4;
    c.beginPath(); c.roundRect(-24, -28, 18, 28, 5); c.fill(); c.stroke(); c.beginPath(); c.roundRect(6, -28, 18, 28, 5); c.fill(); c.stroke();
    // 바위 몸통
    const bg = c.createLinearGradient(0, -92, 0, -20); bg.addColorStop(0, mixc(pal.wood2, pal.ink, 0.2)); bg.addColorStop(1, pal.wood);
    c.fillStyle = bg; c.strokeStyle = rgba(pal.ink, 0.92); c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(-27, -86); c.quadraticCurveTo(-36, -60, -26, -26); c.lineTo(26, -26); c.quadraticCurveTo(36, -60, 27, -86); c.quadraticCurveTo(0, -96, -27, -86); c.closePath(); c.fill();
    c.save(); c.clip(); GameArt.hatchLines(c, -36, -96, 72, 72, 6, rgba(pal.ink, 0.24), 1.3, -0.8); c.restore();
    c.strokeStyle = rgba(pal.ink, 0.92); c.beginPath(); c.moveTo(-27, -86); c.quadraticCurveTo(-36, -60, -26, -26); c.lineTo(26, -26); c.quadraticCurveTo(36, -60, 27, -86); c.quadraticCurveTo(0, -96, -27, -86); c.closePath(); c.stroke();
    // 이끼 · 균열
    c.fillStyle = rgba(pal.neon2, 0.28); el(c, -14, -34, 14, 5, -0.2); c.fill(); el(c, 16, -72, 10, 4, 0.3); c.fill(); el(c, 10, -30, 9, 4, 0.1); c.fill();
    c.strokeStyle = rgba(pal.bg, 0.55); c.lineWidth = 1.6; c.beginPath(); c.moveTo(-8, -80); c.lineTo(-2, -66); c.lineTo(-9, -54); c.moveTo(14, -62); c.lineTo(20, -48); c.stroke();
    // 쇠사슬 두르개
    c.strokeStyle = rgba(pal.ink, 0.55); c.lineWidth = 2.2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(-28, -66); c.quadraticCurveTo(0, -54, 28, -66); c.moveTo(-28, -54); c.quadraticCurveTo(0, -44, 28, -54); c.stroke(); c.setLineDash([]);
    // 어깨 바위
    c.fillStyle = mixc(pal.wood2, pal.ink, 0.16); c.strokeStyle = rgba(pal.ink, 0.92); c.lineWidth = 2.4;
    c.beginPath(); c.arc(-27, -84, 16, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.arc(27, -84, 16, 0, TAU); c.fill(); c.stroke();
    c.save(); c.arc(-27, -84, 16, 0, TAU); c.clip(); GameArt.hatchLines(c, -44, -100, 34, 32, 5, rgba(pal.ink, 0.26), 1.1, -0.8); c.restore();
    // 작은 머리 + 회색 수염
    c.fillStyle = mixc(pal.bone, pal.inkDim, 0.45); c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 2; c.beginPath(); c.arc(0, -92, 8.6, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = mixc(pal.ink, pal.inkDim, 0.5); c.beginPath(); c.moveTo(-8, -90); c.quadraticCurveTo(-9, -68, 0, -62); c.quadraticCurveTo(9, -68, 8, -90); c.quadraticCurveTo(0, -84, -8, -90); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = pal.violet; c.beginPath(); c.arc(-3.2, -94, 1.7, 0, TAU); c.arc(3.2, -94, 1.7, 0, TAU); c.fill(); GameArt.drawGlow(c, 0, -94, 12, pal.violet, 0.8);
    // 왼팔 — 비석 방패
    c.save(); c.translate(-30, -72);
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 2.2; c.beginPath(); c.roundRect(-8, 0, 13, 40, 5); c.fill(); c.stroke();
    c.translate(-12, 30); c.rotate(-0.1 + Math.sin(t * 2) * 0.03);
    c.fillStyle = mixc(pal.shade, pal.ink, 0.22); c.strokeStyle = rgba(pal.ink, 0.92); c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(-16, 0); c.lineTo(-16, -24); c.arc(0, -24, 16, Math.PI, 0); c.lineTo(16, 0); c.closePath(); c.fill();
    c.save(); c.clip(); GameArt.hatchLines(c, -17, -40, 34, 42, 5, rgba(pal.ink, 0.28), 1.2, -0.7); c.restore();
    c.strokeStyle = rgba(pal.ink, 0.92); c.beginPath(); c.moveTo(-16, 0); c.lineTo(-16, -24); c.arc(0, -24, 16, Math.PI, 0); c.lineTo(16, 0); c.closePath(); c.stroke();
    c.strokeStyle = rgba(pal.ink, 0.7); c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -36); c.lineTo(0, -12); c.moveTo(-8, -26); c.lineTo(8, -26); c.stroke();
    c.restore();
    // 오른팔 + 삽
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 2.2; c.beginPath(); c.roundRect(25, -74, 13, 44, 5); c.fill(); c.stroke();
    c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, -86); c.lineTo(44, 0); c.stroke();
    c.fillStyle = mixc(pal.inkDim, pal.ink, 0.4); c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 2; c.beginPath(); c.moveTo(36, -4); c.lineTo(52, -4); c.lineTo(48, 14); c.lineTo(40, 14); c.closePath(); c.fill(); c.stroke();
    if (o.enrage) GameArt.drawGlow(c, 0, -55, 74, pal.magenta, 0.13 + 0.05 * Math.sin(t * 5));
    c.restore();
  },

  e_bellringer(c, t, o, f) {
    c.save(); c.scale(f, 1);
    c.fillStyle = 'rgba(0,0,0,.5)'; el(c, 0, 4, 29, 7); c.fill();
    const sw = Math.sin(t * 2.1), bob = Math.abs(sw) * 2.5;
    c.translate(0, -bob);
    // 로브
    c.beginPath(); c.moveTo(-14, -74); c.quadraticCurveTo(-23, -30, -25, 3); c.lineTo(-16, -2); c.lineTo(-10, 4); c.lineTo(-4, -2); c.lineTo(2, 5); c.lineTo(8, -2); c.lineTo(15, 4); c.lineTo(25, 3); c.quadraticCurveTo(23, -30, 14, -74); c.closePath();
    c.fillStyle = pal.wood; c.fill(); c.save(); c.clip(); GameArt.hatchLines(c, -28, -76, 56, 82, 5.4, rgba(pal.ink, 0.22), 1.2, -0.75); c.restore();
    c.strokeStyle = rgba(pal.ink, 0.88); c.lineWidth = 2.2; c.stroke();
    // 밧줄 소매 덩굴 + 해골 손
    for (const sx of [-1, 1]) {
      c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(sx * 15, -54); c.bezierCurveTo(sx * 31, -44, sx * 27 + sw * 5, -18, sx * 33 + sw * 4, 3); c.stroke();
      c.beginPath(); c.moveTo(sx * 17, -50); c.bezierCurveTo(sx * 26, -36, sx * 21 + sw * 4, -14, sx * 24 + sw * 3, 5); c.stroke();
      c.fillStyle = pal.bone; c.strokeStyle = rgba(pal.ink, 0.8); c.lineWidth = 1.4; c.beginPath(); c.arc(sx * 26 + sw * 2, -38, 4.2, 0, TAU); c.fill(); c.stroke();
      c.beginPath(); for (let k = -1; k <= 1; k++) { c.moveTo(sx * 26 + sw * 2 + k * 2, -35); c.lineTo(sx * 26 + sw * 2 + k * 2.4, -30); } c.stroke();
    }
    // 후드
    c.fillStyle = pal.wood2; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(-13, -72); c.quadraticCurveTo(-15, -97, 0, -102); c.quadraticCurveTo(16, -97, 14, -72); c.quadraticCurveTo(0, -64, -13, -72); c.closePath(); c.fill(); c.stroke();
    // 후드 속 어둠 + 보랏빛 두 눈
    c.fillStyle = pal.shade; el(c, 0, -83, 8.6, 10.4); c.fill();
    const bl = 0.7 + 0.3 * Math.sin(t * 5 + 0.6);
    c.fillStyle = pal.violet; c.beginPath(); c.arc(-3.3, -84, 2.1, 0, TAU); c.arc(3.5, -84, 2.1, 0, TAU); c.fill(); GameArt.drawGlow(c, 0, -84, 17, pal.violet, 0.8 * bl);
    // 목에 건 거대한 종
    c.save(); c.translate(0, -56); c.rotate(sw * 0.24);
    c.strokeStyle = rgba(pal.ink, 0.7); c.lineWidth = 2.4; c.beginPath(); c.arc(0, -14, 10, 0.15, Math.PI - 0.15); c.stroke();
    c.fillStyle = mixc(pal.wood2, pal.gold, 0.45); c.strokeStyle = rgba(pal.ink, 0.92); c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(-7, -12); c.quadraticCurveTo(-9, 2, -16.5, 17); c.lineTo(16.5, 17); c.quadraticCurveTo(9, 2, 7, -12); c.closePath(); c.fill();
    c.save(); c.clip(); GameArt.hatchLines(c, -18, -14, 36, 34, 4, rgba(pal.bg, 0.34), 1.4, 1.0); c.restore();
    c.strokeStyle = rgba(pal.ink, 0.92); c.beginPath(); c.moveTo(-7, -12); c.quadraticCurveTo(-9, 2, -16.5, 17); c.lineTo(16.5, 17); c.quadraticCurveTo(9, 2, 7, -12); c.closePath(); c.stroke();
    c.strokeStyle = rgba(pal.bg, 0.45); c.lineWidth = 1.8; c.beginPath(); c.moveTo(-12, 8); c.quadraticCurveTo(0, 13, 12, 8); c.stroke();
    // 금 간 틈 (에메랄드)
    c.strokeStyle = pal.neon; c.lineWidth = 1.9; c.beginPath(); c.moveTo(-3, -9); c.lineTo(2, 0); c.lineTo(-4, 8); c.lineTo(1, 16); c.stroke();
    GameArt.drawGlow(c, 0, 4, 22, pal.neon, 0.45 + 0.3 * Math.sin(t * 3));
    // 종의 혀
    c.fillStyle = pal.bone; c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 1.4; c.beginPath(); c.arc(0, 19, 4.2, 0, TAU); c.fill(); c.stroke();
    c.restore();
    if (o.enrage) GameArt.drawGlow(c, 0, -48, 66, pal.magenta, 0.13 + 0.05 * Math.sin(t * 5));
    c.restore();
  },

  /* 방역 구체 — 회전하는 룬 링 + 십자 문양 */
  orb(c, x, y, t, o) {
    o = o || {}; const r = o.r || 6.5, back = o.back;
    GameArt.drawGlow(c, x, y, r * 3.6, pal.neon, 0.5 + 0.16 * Math.sin(t * 12));
    c.save(); c.translate(x, y); c.rotate(t * 3.2);
    c.strokeStyle = rgba(back ? pal.bone : pal.neon, 0.85); c.lineWidth = 1.6; c.setLineDash([3, 4]); c.beginPath(); c.arc(0, 0, r + 3.6, 0, TAU); c.stroke(); c.setLineDash([]);
    c.fillStyle = back ? pal.bone : pal.neon; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
    c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 1.4; c.stroke();
    c.fillStyle = back ? pal.neon2 : pal.shade; c.beginPath(); c.rect(-r * 0.55, -r * 0.17, r * 1.1, r * 0.34); c.rect(-r * 0.17, -r * 0.55, r * 0.34, r * 1.1); c.fill();
    c.restore();
    GameArt.star4(c, x, y, r * 2.3, pal.bone, 0.45 + 0.3 * Math.sin(t * 9));
  },

  /* 패리 반사 파동 */
  parryWave(c, x, y, r, t, a) {
    a = a == null ? 1 : a; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a;
    for (let i = 0; i < 3; i++) {
      c.strokeStyle = i === 1 ? pal.violet : pal.neon; c.lineWidth = 2.4 - i * 0.5;
      c.beginPath(); c.arc(x, y, r - i * 4.5, t * 5 + i * 0.9, t * 5 + i * 0.9 + 2.2); c.stroke();
    }
    c.restore();
    GameArt.drawGlow(c, x, y, r * 1.25, pal.neon, 0.28 * a);
  },

  /* 역병 궤도 (적 투사체) — kind: spore | hook | tomb */
  shot(c, kind, x, y, t, o) {
    o = o || {}; const ref = o.reflected;
    const col = ref ? pal.neon : (kind === 'spore' ? pal.violet : kind === 'tomb' ? pal.inkDim : pal.violet);
    GameArt.drawGlow(c, x, y, 15, col, 0.62);
    c.save(); c.translate(x, y);
    if (kind === 'spore') {
      c.rotate(t * 4); c.fillStyle = ref ? pal.neon : pal.violet; c.beginPath(); c.arc(0, 0, 5, 0, TAU); c.fill();
      c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 1.4; c.stroke();
      c.fillStyle = pal.bone; for (let k = 0; k < 4; k++) { const a = k * TAU / 4 + t * 2; c.beginPath(); c.arc(Math.cos(a) * 6.8, Math.sin(a) * 6.8, 1.6, 0, TAU); c.fill(); }
    } else if (kind === 'hook') {
      c.rotate(Math.atan2(o.vy || 0, o.vx || 1));
      c.strokeStyle = ref ? pal.neon : pal.bone; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-10, 0); c.lineTo(2, 0); c.quadraticCurveTo(11, 0, 9, 7); c.quadraticCurveTo(6, 11, 2, 8); c.stroke();
      c.strokeStyle = rgba(pal.ink, 0.6); c.lineWidth = 1.4; for (let k = 0; k < 3; k++) { el(c, -11 - k * 5, 0, 2.6, 1.8); c.stroke(); }
    } else {
      c.rotate(t * 5); c.fillStyle = ref ? pal.neon : pal.inkDim; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-5, 7); c.lineTo(-5, -3); c.arc(0, -3, 5, Math.PI, 0); c.lineTo(5, 7); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = rgba(pal.shade, 0.7); c.beginPath(); c.moveTo(0, -6); c.lineTo(0, 3); c.moveTo(-3, -2); c.lineTo(3, -2); c.stroke();
    }
    c.restore();
  },
};

/* ============================================================================
 * GameFX — 파티클 · 링 · 참격 아크 · 플로터 · 섬광 · 셰이크/히트스톱
 * ========================================================================== */
const GameFX = {
  parts: [], rings: [], texts: [], arcs: [], flash: 0, flashCol: '#ffffff', shake: 0, hitstop: 0,
  reset() { this.parts.length = 0; this.rings.length = 0; this.texts.length = 0; this.arcs.length = 0; this.flash = 0; this.shake = 0; this.hitstop = 0; },
  burst(x, y, col, n, spd, size) {
    n = n || 8; spd = spd || 150;
    for (let i = 0; i < n; i++) { const a = rand(0, TAU), s = rand(spd * 0.25, spd); this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(0.3, 0.7), max: 0.7, col, size: size || rand(1.6, 3.4) }); }
  },
  embers(x, y, col, n) { n = n || 4; for (let i = 0; i < n; i++) this.parts.push({ x: x + rand(-8, 8), y: y + rand(-6, 6), vx: rand(-16, 16), vy: rand(-46, -18), life: rand(0.5, 1.0), max: 1.0, col, size: rand(1.2, 2.4) }); },
  ring(x, y, r0, r1, col, life, lw) { this.rings.push({ x, y, r0, r1, col, life: life || 0.4, max: life || 0.4, lw: lw || 2.4 }); },
  arc(x, y, r, a0, a1, col, life, lw) { this.arcs.push({ x, y, r, a0, a1, col, life: life || 0.25, max: life || 0.25, lw: lw || 3 }); },
  text(x, y, str, col, size) { this.texts.push({ x, y, str, col: col || pal.ink, size: size || 13, life: 0.95, max: 0.95 }); },
  flashScreen(col, a) { this.flashCol = col; this.flash = a == null ? 0.5 : a; },
  shakeCam(n) { this.shake = Math.max(this.shake, n); },
  hit(n) { this.hitstop = Math.max(this.hitstop, n); },
  update(dt) {
    for (const p of this.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= Math.pow(0.12, dt); p.vy = p.vy * Math.pow(0.12, dt) + 22 * dt; p.life -= dt; }
    this.parts = this.parts.filter(p => p.life > 0);
    for (const r of this.rings) r.life -= dt; this.rings = this.rings.filter(r => r.life > 0);
    for (const a of this.arcs) a.life -= dt; this.arcs = this.arcs.filter(a => a.life > 0);
    for (const t of this.texts) { t.y -= 34 * dt; t.life -= dt; } this.texts = this.texts.filter(t => t.life > 0);
    this.shake = Math.max(0, this.shake - dt * 36);
    this.flash = Math.max(0, this.flash - dt * 2.6);
    this.hitstop = Math.max(0, this.hitstop - dt);
  },
  draw(c) {
    // 참격 아크
    c.save(); c.globalCompositeOperation = 'lighter';
    for (const a of this.arcs) {
      const k = a.life / a.max; c.globalAlpha = k; c.strokeStyle = a.col; c.lineWidth = a.lw * (0.5 + k); c.lineCap = 'round';
      c.beginPath(); c.arc(a.x, a.y, a.r * (1.25 - k * 0.35), a.a0, a.a1); c.stroke();
    }
    // 링
    for (const r of this.rings) {
      const k = 1 - r.life / r.max; const rr = lerp(r.r0, r.r1, easeOut(k));
      c.globalAlpha = Math.max(0, r.life / r.max); c.strokeStyle = r.col; c.lineWidth = r.lw * (1 - k * 0.6);
      c.beginPath(); c.arc(r.x, r.y, rr, 0, TAU); c.stroke();
    }
    // 파티클 (가산 글로우)
    for (const p of this.parts) { const k = Math.max(0, p.life / p.max); c.globalAlpha = k; this._glowDot(c, p.x, p.y, p.size * 3.2, p.col, k); }
    c.restore();
    // 플로터
    c.save(); c.textAlign = 'center'; c.font = '900 13px "Malgun Gothic",sans-serif';
    for (const t of this.texts) {
      const k = Math.min(1, t.life * 1.6); c.globalAlpha = k;
      c.font = '900 ' + t.size + 'px "Malgun Gothic",sans-serif';
      c.lineWidth = 3; c.strokeStyle = 'rgba(5,4,10,.85)'; c.strokeText(t.str, t.x, t.y);
      c.fillStyle = t.col; c.fillText(t.str, t.x, t.y);
    }
    c.restore();
    if (this.flash > 0) { c.save(); c.globalAlpha = Math.min(0.8, this.flash); c.fillStyle = this.flashCol; c.fillRect(0, 0, 9999, 9999); c.restore(); }
  },
  _glowDot(c, x, y, r, col, a) { GameArt.drawGlow(c, x, y, r, col, a, 'lighter'); },
};

/* ============================================================================
 * Portraits — 초상화 6인 × 감정 표정 10종
 * 목판화 해칭 × 산성 네온 림라이트 · 벡터 드로잉 (외부 이미지 0)
 * 베스퍼 · 코르 · 한나 발코르 · 올든 · 마테우스 · 아르카디우스
 * 좌표계: 얼굴 중심 (0,0), 머리 폭 ±52 · 어깨 y≈170 · 아래는 잘린다
 * ========================================================================== */
const PL = '#100c18';
const SKIN = { vesper: '#f0e2cf', hanna: '#e0c9ad', olden: '#d6bd9c', matheus: '#dccfbe', archadius: '#eadcc6' };

/* 뒤 광휘 — 사선 빛살 + 원형 후광 */
function phalo(c, col, t, r) {
  GameArt.drawGlow(c, 0, -34, r || 186, col, 0.30 + 0.05 * Math.sin(t * 1.3));
  c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba(col, 0.16); c.lineWidth = 2.4; c.lineCap = 'round';
  for (let i = 0; i < 34; i++) { const a = i / 34 * TAU + t * 0.035; const r0 = 126 + (i % 3) * 8, r1 = r0 + 20 + (i % 2) * 12; c.beginPath(); c.moveTo(Math.cos(a) * r0, -34 + Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, -34 + Math.sin(a) * r1); c.stroke(); }
  c.restore();
  c.save(); c.strokeStyle = rgba(pal.ink, 0.14); c.lineWidth = 3; c.beginPath(); c.arc(0, -34, 122, Math.PI * 0.14, Math.PI * 0.86); c.stroke(); c.restore();
}

/* 표준 인간형 눈 */
function pEye(c, emo, cx, cy, sx, w, h, iris, glow) {
  c.save();
  if (emo === 'smile') {
    c.strokeStyle = PL; c.lineWidth = 4.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx - w, cy + 3); c.quadraticCurveTo(cx, cy - h * 1.2, cx + w, cy + 3); c.stroke();
  } else if (emo === 'cry') {
    c.strokeStyle = PL; c.lineWidth = 4.4; c.lineCap = 'round';
    c.beginPath();
    if (sx < 0) { c.moveTo(cx - w, cy - h * 0.6); c.lineTo(cx + w * 0.55, cy + 1); c.lineTo(cx - w, cy + h * 0.6); }
    else { c.moveTo(cx + w, cy - h * 0.6); c.lineTo(cx - w * 0.55, cy + 1); c.lineTo(cx + w, cy + h * 0.6); }
    c.stroke();
    c.strokeStyle = 'rgba(120,200,255,.55)'; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy + 2, w * 0.8, 0.4, Math.PI - 0.4); c.stroke();
  } else {
    const wide = emo === 'shock' || emo === 'fear';
    const eh = wide ? h * 1.32 : (emo === 'resolve' || emo === 'angry') ? h * 0.78 : emo === 'sad' ? h * 0.82 : emo === 'corrupt' ? h * 0.88 : emo === 'smug' ? h * 0.8 : h;
    const ew = wide ? w * 1.08 : w;
    c.fillStyle = '#f8f2e6'; el(c, cx, cy, ew, eh); c.fill();
    // 위 눈꺼풀 그림자
    c.save(); c.beginPath(); c.ellipse(cx, cy, ew, eh, 0, 0, TAU); c.clip();
    c.fillStyle = 'rgba(40,26,22,.22)'; c.fillRect(cx - ew, cy - eh * 1.4, ew * 2, eh * 0.8); c.restore();
    const look = emo === 'smug' ? -sx * 2 : (emo === 'sad' ? -sx * 1 : 0);
    const iy = emo === 'sad' ? cy + eh * 0.2 : cy;
    const ir = Math.min(ew * 0.60, eh * 0.74) * (wide ? 0.52 : 1);
    if (emo === 'corrupt') GameArt.drawGlow(c, cx, cy, ew * 3.0, glow, 0.9);
    c.fillStyle = emo === 'corrupt' ? glow : iris; c.beginPath(); c.arc(cx + look, iy, ir, 0, TAU); c.fill();
    c.fillStyle = emo === 'corrupt' ? '#fff8d8' : '#140d12'; c.beginPath(); c.arc(cx + look, iy, ir * 0.5, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.arc(cx + look - ir * 0.36, iy - ir * 0.42, ir * 0.28, 0, TAU); c.fill();
    c.strokeStyle = PL; c.lineWidth = 3.4; c.lineCap = 'round';
    if (emo === 'angry') {
      c.beginPath(); c.moveTo(cx - sx * ew * 1.02, cy - eh * 0.08); c.lineTo(cx + sx * ew * 1.02, cy - eh * 0.9); c.stroke();
      c.beginPath(); c.moveTo(cx - sx * ew * 0.9, cy + eh * 0.6); c.quadraticCurveTo(cx, cy + eh * 1.1, cx + sx * ew * 0.9, cy + eh * 0.55); c.stroke();
    } else if (emo === 'resolve') {
      c.beginPath(); c.moveTo(cx - sx * ew * 1.02, cy - eh * 0.66); c.lineTo(cx + sx * ew * 1.02, cy - eh * 0.44); c.stroke();
    } else if (emo === 'smug') {
      c.beginPath(); c.moveTo(cx - ew * 1.06, cy - eh * 0.1); c.lineTo(cx + ew * 1.06, cy - eh * 0.1); c.stroke();
    } else if (emo === 'sad') {
      c.beginPath(); c.moveTo(cx - sx * ew * 1.0, cy - eh * 0.62); c.lineTo(cx + sx * ew * 1.0, cy - eh * 0.34); c.stroke();
    } else if (emo === 'fear') {
      c.beginPath(); c.arc(cx, cy + eh * 0.16, ew, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    } else if (emo === 'corrupt') {
      c.beginPath(); c.moveTo(cx - sx * ew * 1.02, cy - eh * 0.28); c.lineTo(cx + sx * ew * 1.02, cy - eh * 0.72); c.stroke();
    } else {
      c.beginPath(); c.arc(cx, cy - eh * 0.06, ew, Math.PI * 1.04, Math.PI * 1.96); c.stroke();
    }
    // 아랫눈꺼풀
    c.strokeStyle = 'rgba(30,20,26,.34)'; c.lineWidth = 1.8; c.beginPath(); c.arc(cx, cy, eh * 0.98, Math.PI * 0.18, Math.PI * 0.82); c.stroke();
  }
  c.restore();
}
function pBrow(c, emo, cx, cy, sx, w, h, brow, bw) {
  const y = cy - h - 12;
  c.save(); c.strokeStyle = brow; c.lineWidth = bw || 5.4; c.lineCap = 'round';
  let inner = y, outer = y, lift = 0;
  if (emo === 'resolve') { inner = y + 5; outer = y - 4; }
  else if (emo === 'angry') { inner = y + 11; outer = y - 7; }
  else if (emo === 'sad' || emo === 'cry') { inner = y - 8; outer = y + 5; }
  else if (emo === 'fear') { inner = y - 7; outer = y - 5; lift = -5; }
  else if (emo === 'shock') { lift = -9; }
  else if (emo === 'corrupt') { inner = y + 7; outer = y - 4; }
  else if (emo === 'smug') { if (sx > 0) lift = -8; }
  c.beginPath(); c.moveTo(cx - sx * w, outer); c.quadraticCurveTo(cx, Math.min(outer, inner) - 4 + lift, cx + sx * w, inner); c.stroke();
  c.restore();
}
function pMouth(c, emo, x, y, mw, lip, teeth) {
  lip = lip || '#7a3a34'; teeth = teeth || '#fff6e6';
  c.save(); c.strokeStyle = lip; c.fillStyle = lip; c.lineWidth = 3.6; c.lineCap = 'round'; c.lineJoin = 'round';
  switch (emo) {
    case 'smile': c.beginPath(); c.moveTo(x - mw * 0.9, y - 1); c.quadraticCurveTo(x, y + mw * 0.76, x + mw * 0.9, y - 1); c.stroke(); break;
    case 'smug': c.beginPath(); c.moveTo(x - mw * 0.82, y + 2); c.quadraticCurveTo(x + mw * 0.2, y + mw * 0.44, x + mw, y - mw * 0.44); c.stroke(); break;
    case 'shock': case 'fear': {
      c.fillStyle = '#3a1418'; c.beginPath(); c.ellipse(x, y + 4, mw * (emo === 'fear' ? 0.56 : 0.46), mw * (emo === 'fear' ? 0.46 : 0.64), 0, 0, TAU); c.fill();
      c.fillStyle = '#160810'; c.beginPath(); c.ellipse(x, y + 5, mw * 0.3, mw * 0.38, 0, 0, TAU); c.fill();
      c.strokeStyle = teeth; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x - mw * 0.4, y + 1); c.lineTo(x + mw * 0.4, y + 1); c.stroke(); break;
    }
    case 'sad': c.beginPath(); c.moveTo(x - mw * 0.72, y + 5); c.quadraticCurveTo(x, y - mw * 0.3, x + mw * 0.72, y + 5); c.stroke(); break;
    case 'cry': c.fillStyle = '#3e1418'; c.beginPath(); c.ellipse(x, y + 5, mw * 0.68, mw * 0.86, 0, 0, TAU); c.fill(); c.fillStyle = '#d98a88'; c.beginPath(); c.ellipse(x, y + mw * 0.46, mw * 0.36, mw * 0.2, 0, 0, TAU); c.fill(); break;
    case 'angry':
      c.fillStyle = teeth; c.strokeStyle = lip; c.lineWidth = 2.8; c.beginPath(); c.roundRect(x - mw * 0.92, y - 5, mw * 1.84, mw * 0.8, 4); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x - mw * 0.92, y + mw * 0.07); c.lineTo(x + mw * 0.92, y + mw * 0.07); c.stroke();
      for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(x + i * mw * 0.48, y - 5); c.lineTo(x + i * mw * 0.48, y - 5 + mw * 0.8); c.stroke(); }
      break;
    case 'corrupt':
      c.beginPath(); c.moveTo(x - mw, y + 3); c.quadraticCurveTo(x - mw * 0.2, y + mw * 0.82, x + mw, y - 2); c.quadraticCurveTo(x, y + mw * 0.24, x - mw, y + 3); c.closePath(); c.fillStyle = '#240a16'; c.fill();
      c.fillStyle = teeth; c.beginPath(); c.moveTo(x - mw * 0.52, y + 4); c.lineTo(x - mw * 0.12, y + 3); c.lineTo(x - mw * 0.32, y + mw * 0.36); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(x + mw * 0.52, y + 3); c.lineTo(x + mw * 0.16, y + 2.4); c.lineTo(x + mw * 0.36, y + mw * 0.34); c.closePath(); c.fill(); break;
    case 'resolve': c.beginPath(); c.moveTo(x - mw * 0.74, y + 2); c.lineTo(x + mw * 0.74, y + 2); c.stroke(); break;
    default: c.beginPath(); c.moveTo(x - mw * 0.56, y); c.quadraticCurveTo(x, y + mw * 0.24, x + mw * 0.56, y); c.stroke();
  }
  c.restore();
}
function pExtras(c, emo, ex, ey, gap, h) {
  if (emo === 'cry') {
    for (const sx of [-1, 1]) {
      const cx = ex + sx * gap / 2, g = c.createLinearGradient(0, ey + h * 0.5, 0, ey + h * 3.6);
      g.addColorStop(0, 'rgba(150,220,255,.95)'); g.addColorStop(1, 'rgba(150,220,255,0)');
      c.save(); c.fillStyle = g; c.beginPath(); c.moveTo(cx - 3.6, ey + h * 0.55); c.lineTo(cx + 3.6, ey + h * 0.55); c.lineTo(cx + 6, ey + h * 3.6); c.lineTo(cx - 6, ey + h * 3.6); c.closePath(); c.fill(); c.restore();
    }
  }
  if (emo === 'smile') { c.save(); c.fillStyle = 'rgba(255,120,105,.24)'; for (const sx of [-1, 1]) { el(c, ex + sx * gap * 1.0, ey + h + 9, 12, 6.5); c.fill(); } c.restore(); }
  if (emo === 'shock' || emo === 'fear') {
    c.save(); c.fillStyle = 'rgba(180,230,255,.92)'; const cx = ex + gap * 0.95, cy = ey - h * 2.4;
    c.beginPath(); c.moveTo(cx, cy - 9); c.quadraticCurveTo(cx + 6, cy + 1, cx, cy + 6); c.quadraticCurveTo(cx - 6, cy + 1, cx, cy - 9); c.fill(); c.restore();
  }
  if (emo === 'angry') { c.save(); c.strokeStyle = 'rgba(255,62,165,.85)'; c.lineWidth = 2.8; c.lineCap = 'round'; const ax = ex + gap * 1.2, ay = ey - h * 2.7; c.beginPath(); c.moveTo(ax - 8, ay - 8); c.lineTo(ax, ay); c.lineTo(ax + 8, ay - 8); c.stroke(); c.strokeStyle = 'rgba(255,62,165,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(ax + 12, ay + 2); c.lineTo(ax + 18, ay + 8); c.stroke(); c.restore(); }
  if (emo === 'sad') { c.save(); c.strokeStyle = 'rgba(130,180,255,.6)'; c.lineWidth = 2.6; c.lineCap = 'round'; const cx = ex + gap / 2, cy = ey + h * 1.6; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx - 1.5, cy + 11); c.stroke(); c.restore(); }
}
function pFace(c, emo, o) {
  o = o || {};
  const ex = o.ex || 0, ey = o.ey || 0, gap = o.gap || 46, w = o.w || 13, h = o.h || 10.5,
    iris = o.iris || '#5a3a1c', brow = o.brow || '#3a2418', mouthY = o.mouthY || 34, mw = o.mw || 12;
  if (emo === 'corrupt') { c.save(); c.fillStyle = 'rgba(16,10,42,.34)'; el(c, ex, ey - 4, gap * 1.15, h * 2.6); c.fill(); c.restore(); }
  for (const sx of [-1, 1]) pEye(c, emo, ex + sx * gap / 2, ey, sx, w, h, iris, o.glow || pal.neon);
  if (!o.noBrow) for (const sx of [-1, 1]) pBrow(c, emo, ex + sx * gap / 2, ey, sx, w + 3, h, brow, o.browW);
  pExtras(c, emo, ex, ey, gap, h);
  pMouth(c, emo, ex, mouthY, mw, o.lip, o.teeth);
}

/* 어깨 실루엣 (망토·코트) */
function shoulders(c, fill, edge, hatchCol, wide) {
  const wd = wide || 132;
  c.beginPath(); c.moveTo(-wd, 210); c.quadraticCurveTo(-wd * 0.94, 96, -62, 62); c.lineTo(62, 62); c.quadraticCurveTo(wd * 0.94, 96, wd, 210); c.closePath();
  c.fillStyle = fill; c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, -wd, 56, wd * 2, 158, 8.5, hatchCol, 1.4, -0.82); c.restore();
  c.beginPath(); c.moveTo(-wd, 210); c.quadraticCurveTo(-wd * 0.94, 96, -62, 62); c.lineTo(62, 62); c.quadraticCurveTo(wd * 0.94, 96, wd, 210); c.closePath();
  c.strokeStyle = edge; c.lineWidth = 3.2; c.stroke();
}
/* 머리 형태 */
function headPath(c, hw, top, chin) {
  c.beginPath();
  c.moveTo(-hw, -26);
  c.bezierCurveTo(-hw, top, -hw * 0.52, top - 12, 0, top - 12);
  c.bezierCurveTo(hw * 0.52, top - 12, hw, top, hw, -26);
  c.bezierCurveTo(hw, chin - 24, hw * 0.44, chin + 10, 0, chin + 16);
  c.bezierCurveTo(-hw * 0.44, chin + 10, -hw, chin - 24, -hw, -26);
  c.closePath();
}
function headFill(c, skinCol, tame) {
  const g = c.createLinearGradient(-46, -80, 46, 60); g.addColorStop(0, mixc(skinCol, '#ffffff', 0.16)); g.addColorStop(0.55, skinCol); g.addColorStop(1, mixc(skinCol, '#6a4a3a', 0.30));
  c.fillStyle = g; c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, 6, -86, 52, 150, tame ? 7 : 6, 'rgba(70,44,38,.17)', 1.5, -0.66); c.restore();
  c.strokeStyle = PL; c.lineWidth = 3.4; c.stroke();
}
function rimLight(c, col, a) {
  c.save(); c.strokeStyle = rgba(col, a == null ? 0.5 : a); c.lineWidth = 2.2; c.beginPath();
  c.ellipse(6, -14, 46, 62, 0, -1.32, 0.5); c.stroke(); c.restore();
}
function nose(c, x, y, len) {
  c.save(); c.strokeStyle = 'rgba(24,14,20,.5)'; c.lineWidth = 2.4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 1, y - 12); c.quadraticCurveTo(x + 7, y + (len || 12), x + 1, y + (len || 12) + 4); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x + 1, y - 8); c.lineTo(x + 4, y + 4); c.stroke();
  c.restore();
}

/* ── 1) 베스퍼 ─────────────────────────────────────────────── */
function bustVesper(c, emo, t) {
  c.save(); c.rotate(Math.sin(t * 0.55) * 0.012);
  phalo(c, pal.neon, t, 182);
  // 망토 + 어깨
  shoulders(c, pal.wood, rgba(pal.ink, 0.8), 'rgba(239,230,207,.16)', 136);
  // 멘틀 깃 (목 둘레)
  c.fillStyle = mixc(pal.inkDim, pal.ink, 0.35); c.strokeStyle = PL; c.lineWidth = 2;
  for (let i = -3; i <= 3; i++) { const fx = i * 17; c.beginPath(); c.ellipse(fx, 70 + Math.abs(i) * 2, 11, 15, i * 0.12, 0, TAU); c.fill(); c.stroke(); }
  // 목
  c.fillStyle = SKIN.vesper; c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-18, 14); c.lineTo(-20, 68); c.quadraticCurveTo(0, 82, 20, 68); c.lineTo(18, 14); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.fillStyle = 'rgba(90,60,50,.22)'; c.fillRect(-22, 14, 44, 26); c.restore();
  // 코트 여밈 · 단추
  c.strokeStyle = 'rgba(239,230,207,.22)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-46, 92); c.lineTo(-30, 190); c.moveTo(46, 92); c.lineTo(30, 190); c.stroke();
  c.fillStyle = pal.gold; for (const [bx, by] of [[-62, 132], [62, 132], [-68, 168], [68, 168]]) { c.beginPath(); c.arc(bx, by, 4.4, 0, TAU); c.fill(); c.strokeStyle = PL; c.lineWidth = 1.8; c.stroke(); }
  // 가슴의 부리 가면 (에메랄드 렌즈)
  c.save(); c.translate(-2, 126); c.rotate(-0.03);
  const mg = c.createLinearGradient(-24, -16, 24, 24); mg.addColorStop(0, mixc(pal.bone, '#ffffff', 0.25)); mg.addColorStop(1, mixc(pal.bone, pal.wood2, 0.35));
  c.fillStyle = mg; c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-22, -14); c.quadraticCurveTo(0, -20, 20, -13); c.quadraticCurveTo(27, 6, 48, 19); c.quadraticCurveTo(20, 25, 4, 19); c.quadraticCurveTo(-20, 24, -25, 4); c.closePath(); c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, -26, -20, 76, 48, 5, 'rgba(20,14,26,.24)', 1.4, 0.5); c.restore(); c.stroke();
  GameArt.drawGlow(c, -5, -3, 22, pal.neon, 0.75);
  c.fillStyle = pal.neon; c.beginPath(); c.arc(-5, -3, 5.6, 0, TAU); c.fill(); c.strokeStyle = PL; c.lineWidth = 2.2; c.stroke();
  c.strokeStyle = pal.gold; c.lineWidth = 2.6; c.beginPath(); c.arc(-5, -3, 7.8, -1.15, 1.15); c.stroke();
  c.strokeStyle = 'rgba(20,14,26,.4)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(8, -8); c.quadraticCurveTo(16, -6, 34, 4); c.stroke();
  c.restore();
  // 목 스카프 (민트)
  c.fillStyle = mixc(pal.neon, pal.wood2, 0.25); c.strokeStyle = PL; c.lineWidth = 2.8;
  c.beginPath(); c.moveTo(-30, 60); c.quadraticCurveTo(0, 80, 30, 58); c.quadraticCurveTo(26, 76, 0, 86); c.quadraticCurveTo(-26, 78, -30, 60); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(24, 68); c.quadraticCurveTo(40, 92, 30, 112); c.quadraticCurveTo(18, 96, 16, 74); c.closePath(); c.fill(); c.stroke();
  // 머리
  headPath(c, 47, -84, 40); headFill(c, SKIN.vesper, true);
  // 앞머리
  c.fillStyle = '#5a2c22'; c.strokeStyle = PL; c.lineWidth = 2.8;
  c.beginPath(); c.moveTo(-48, -30); c.bezierCurveTo(-54, -84, -22, -100, 0, -100); c.bezierCurveTo(24, -100, 54, -82, 48, -30);
  c.bezierCurveTo(42, -52, 30, -62, 18, -56); c.bezierCurveTo(6, -68, -8, -66, -18, -54); c.bezierCurveTo(-30, -62, -42, -50, -48, -30); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(20,12,26,.4)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-26, -86); c.quadraticCurveTo(-36, -66, -42, -44); c.moveTo(4, -92); c.quadraticCurveTo(24, -74, 34, -50); c.stroke();
  // 옆머리 (귀 앞)
  c.fillStyle = '#5a2c22'; c.beginPath(); c.moveTo(-48, -34); c.quadraticCurveTo(-54, 4, -40, 24); c.quadraticCurveTo(-36, 0, -38, -30); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(48, -34); c.quadraticCurveTo(54, 4, 40, 24); c.quadraticCurveTo(36, 0, 38, -30); c.closePath(); c.fill(); c.stroke();
  // 눈 · 코 · 입
  rimLight(c, pal.neon, 0.42);
  nose(c, 2, -8, 14);
  pFace(c, emo, { ex: 0, ey: -20, gap: 46, w: 13, h: 10.5, iris: '#1fb894', glow: pal.neon, brow: '#452418', browW: 5, mouthY: 24, mw: 11, lip: '#8a4238' });
  // 볼 터치 (젊은 얼굴)
  c.save(); c.fillStyle = 'rgba(255,124,110,.13)'; el(c, -25, 6, 12, 7); c.fill(); el(c, 25, 6, 12, 7); c.fill(); c.restore();
  // 챙모자
  c.fillStyle = '#15111f'; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 3.2;
  c.beginPath(); c.ellipse(0, -92, 100, 21, -0.05, 0, TAU); c.fill();
  c.save(); c.beginPath(); c.ellipse(0, -92, 100, 21, -0.05, 0, TAU); c.clip(); GameArt.hatchLines(c, -102, -116, 204, 48, 6, 'rgba(239,230,207,.20)', 1.4, -0.45); c.restore();
  c.beginPath(); c.ellipse(0, -92, 100, 21, -0.05, 0, TAU); c.stroke();
  c.fillStyle = '#191324'; c.beginPath(); c.moveTo(-46, -96); c.quadraticCurveTo(-50, -158, 0, -166); c.quadraticCurveTo(50, -158, 46, -96); c.quadraticCurveTo(0, -82, -46, -96); c.closePath(); c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, -50, -170, 100, 82, 7, 'rgba(239,230,207,.16)', 1.4, -0.7); c.restore();
  c.stroke();
  // 모자 띠 + 버클 + 깃털
  c.strokeStyle = pal.neon; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(-45, -104); c.quadraticCurveTo(0, -92, 45, -104); c.stroke();
  c.fillStyle = pal.gold; c.strokeStyle = PL; c.lineWidth = 2.4; c.beginPath(); c.roundRect(-10, -116, 20, 19, 3); c.fill(); c.stroke(); c.fillStyle = pal.neon; c.beginPath(); c.roundRect(-4.5, -110, 9, 8, 2); c.fill();
  c.strokeStyle = pal.violet; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(32, -112); c.quadraticCurveTo(84, -144, 104, -186); c.stroke();
  c.strokeStyle = 'rgba(239,230,207,.55)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(58, -136); c.lineTo(72, -164); c.moveTo(76, -150); c.lineTo(92, -162); c.stroke();
  c.restore();
}

/* ── 2) 코르 ───────────────────────────────────────────────── */
function bustKor(c, emo, t) {
  phalo(c, pal.gold, t, 176);
  c.save(); c.translate(0, Math.sin(t * 2.1) * 3);
  // 몸통 깃
  c.beginPath(); c.moveTo(-118, 210); c.quadraticCurveTo(-112, 74, -46, 44); c.lineTo(46, 44); c.quadraticCurveTo(112, 74, 118, 210); c.closePath();
  const bg = c.createLinearGradient(0, 40, 0, 210); bg.addColorStop(0, mixc(pal.violet2, pal.bg, 0.35)); bg.addColorStop(1, mixc(pal.bg, pal.violet2, 0.5));
  c.fillStyle = bg; c.fill();
  c.save(); c.clip();
  c.strokeStyle = 'rgba(16,10,26,.55)'; c.lineWidth = 2.2;
  for (let row = 0; row < 7; row++) for (let k = -4; k <= 4; k++) { const fx = k * 26 + (row % 2) * 13, fy = 66 + row * 26; c.beginPath(); c.arc(fx, fy, 14, 0.2, Math.PI - 0.2); c.stroke(); }
  GameArt.hatchLines(c, -120, 40, 240, 180, 9, 'rgba(239,230,207,.10)', 1.4, -0.7);
  c.restore();
  c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 3; c.stroke();
  // 목 깃 털 (ruff)
  c.fillStyle = mixc(pal.bg, pal.violet2, 0.45); c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 2.2;
  for (let i = -4; i <= 4; i++) { const fx = i * 15, fy = 46 + Math.abs(i) * 4; c.beginPath(); c.ellipse(fx, fy, 10, 16, i * 0.16, 0, TAU); c.fill(); c.stroke(); }
  // 머리
  const hg = c.createRadialGradient(-14, -22, 4, 0, 0, 70); hg.addColorStop(0, mixc(pal.violet2, pal.bg, 0.15)); hg.addColorStop(1, mixc(pal.bg, pal.violet2, 0.55));
  c.fillStyle = hg; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 3.4;
  c.beginPath(); c.arc(0, -8, 62, 0, TAU); c.fill();
  c.save(); c.beginPath(); c.arc(0, -8, 62, 0, TAU); c.clip();
  GameArt.hatchLines(c, -64, -72, 128, 84, 8, 'rgba(239,230,207,.10)', 1.4, -0.62);
  c.restore();
  c.stroke();
  // 얼굴 깃판 (부리 주변 밝은 깃)
  c.fillStyle = mixc(pal.violet2, pal.bg, 0.25); c.strokeStyle = rgba(pal.ink, 0.7); c.lineWidth = 2;
  c.beginPath(); c.ellipse(20, 6, 26, 22, 0.2, 0, TAU); c.fill(); c.stroke();
  // 눈 (노란 홍채)
  const eyeX = 16, eyeY = -20;
  if (emo === 'cry') {
    c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 4.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(eyeX - 15, eyeY + 3); c.lineTo(eyeX + 13, eyeY + 1); c.lineTo(eyeX - 15, eyeY - 7); c.stroke();
  } else {
    const wide = emo === 'shock' || emo === 'fear';
    const eh = wide ? 19 : (emo === 'resolve' || emo === 'angry') ? 11 : emo === 'smug' ? 11 : 14;
    c.fillStyle = emo === 'corrupt' ? pal.violet : '#ffd166'; el(c, eyeX, eyeY, 15, eh); c.fill();
    c.strokeStyle = PL; c.lineWidth = 3.4; c.stroke();
    c.fillStyle = emo === 'corrupt' ? '#fff8d8' : '#100c14'; c.beginPath(); c.arc(eyeX + (emo === 'smug' ? 4 : 0), eyeY + (emo === 'sad' ? 3 : 0), wide ? 4 : 6.4, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.arc(eyeX - 4, eyeY - 5, 2.8, 0, TAU); c.fill();
    if (emo === 'corrupt') GameArt.drawGlow(c, eyeX, eyeY, 36, pal.violet, 0.9);
    // 눈꺼풀 깃 (감정별)
    const lidK = emo === 'smug' ? 0.62 : (emo === 'calm' || emo === 'resolve') ? 0.34 : emo === 'angry' ? 0.46 : emo === 'sad' ? 0.28 : 0.12;
    c.fillStyle = mixc(pal.bg, pal.violet2, 0.5); c.beginPath(); c.ellipse(eyeX, eyeY - eh * (1 - lidK) - 2, 17, eh * lidK + 2, 0, 0, TAU); c.fill();
    c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 2.8; c.beginPath(); c.moveTo(eyeX - 16, eyeY - eh * (1 - lidK) - 2); c.lineTo(eyeX + 16, eyeY - eh * (1 - lidK) + 1); c.stroke();
  }
  if (emo === 'cry') { c.save(); c.fillStyle = 'rgba(170,230,255,.9)'; c.beginPath(); c.ellipse(eyeX - 3, eyeY + 30, 4.4, 8, 0, 0, TAU); c.fill(); c.restore(); }
  // 머리깃 (3가닥 — 금이 간 왕관처럼)
  c.fillStyle = mixc(pal.bg, pal.violet2, 0.42); c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 2.6;
  for (let i = 0; i < 3; i++) {
    const a = -1.95 + i * 0.34;
    c.beginPath(); c.moveTo(Math.cos(a) * 52 - 14, Math.sin(a) * 52 - 34);
    c.quadraticCurveTo(Math.cos(a) * 76 - 16, Math.sin(a) * 76 - 56, Math.cos(a) * 88 - 12, Math.sin(a) * 88 - 46);
    c.quadraticCurveTo(Math.cos(a) * 66 - 6, Math.sin(a) * 66 - 40, Math.cos(a + 0.16) * 54 - 6, Math.sin(a + 0.16) * 54 - 26);
    c.closePath(); c.fill(); c.stroke();
  }
  // 부리 (아래 → 위)
  const open = { smile: 0.30, angry: 0.34, shock: 0.30, fear: 0.24, cry: 0.22, corrupt: 0.26, smug: 0.16, resolve: 0.07, sad: 0.07, calm: 0.04 }[emo] || 0.06;
  c.save(); c.translate(34, 10); c.rotate(open * 0.8);
  c.fillStyle = mixc(pal.bone, pal.wood2, 0.42); c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-6, -8); c.quadraticCurveTo(50, -2, 72, 8); c.quadraticCurveTo(42, 22, -4, 12); c.closePath(); c.fill(); c.stroke();
  c.restore();
  const bk = c.createLinearGradient(30, -26, 130, 10); bk.addColorStop(0, mixc(pal.bone, '#ffffff', 0.3)); bk.addColorStop(0.6, pal.bone); bk.addColorStop(1, mixc(pal.bone, pal.wood2, 0.3));
  c.fillStyle = bk; c.strokeStyle = PL; c.lineWidth = 3.2;
  c.beginPath(); c.moveTo(30, -26); c.quadraticCurveTo(100, -26, 128, 4); c.quadraticCurveTo(92, 12, 34, 10); c.closePath(); c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, 26, -30, 106, 46, 5.5, 'rgba(20,14,26,.24)', 1.4, 0.32); c.restore(); c.stroke();
  c.fillStyle = PL; c.beginPath(); c.arc(46, -14, 2.4, 0, TAU); c.fill();
  if (open > 0.2) { c.fillStyle = '#fff6e6'; c.beginPath(); for (let k = 0; k < 4; k++) { c.moveTo(48 + k * 14, 8); c.lineTo(52 + k * 14, 16); c.lineTo(57 + k * 14, 8); } c.fill(); c.fillStyle = '#3a1018'; c.beginPath(); c.moveTo(50, 8); c.quadraticCurveTo(90, 18, 104, 8); c.quadraticCurveTo(80, 12, 50, 8); c.fill(); }
  // 사슬 + 금 간 등불
  const lx = 96 + Math.sin(t * 1.7) * 4, ly = 122 + Math.cos(t * 2.0) * 4;
  c.strokeStyle = rgba(pal.ink, 0.8); c.lineWidth = 3.4; c.setLineDash([7, 5]); c.beginPath(); c.moveTo(112, 8); c.quadraticCurveTo(108, 62, lx, ly - 36); c.stroke(); c.setLineDash([]);
  c.save(); c.translate(lx, ly);
  const flameCol = emo === 'corrupt' ? pal.violet : pal.neon;
  const fl = 0.7 + 0.3 * Math.sin(t * 8);
  GameArt.drawGlow(c, 0, 0, 96 * fl, flameCol, 0.5); GameArt.drawGlow(c, 0, 0, 46, pal.gold, 0.45 * fl);
  c.fillStyle = pal.shade; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 3.2;
  c.beginPath(); c.roundRect(-26, -32, 52, 64, 9); c.fill(); c.stroke();
  c.fillStyle = mixc(flameCol, pal.bg, 0.42); c.beginPath(); c.roundRect(-18, -25, 36, 50, 6); c.fill();
  c.fillStyle = pal.bone; el(c, 0, 3, 8.5, 16 + fl * 2); c.fill(); c.fillStyle = pal.gold; el(c, 0, 7, 4.6, 9.5); c.fill();
  c.strokeStyle = 'rgba(20,12,26,.85)'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-11, -24); c.lineTo(4, -6); c.lineTo(-8, 8); c.lineTo(5, 24); c.moveTo(15, -9); c.lineTo(4, -6); c.lineTo(12, 15); c.stroke();
  c.fillStyle = pal.shade; c.strokeStyle = rgba(pal.ink, 0.9); c.lineWidth = 3; c.beginPath(); c.moveTo(-29, -32); c.lineTo(0, -52); c.lineTo(29, -32); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(0, -57, 8.5, 0, TAU); c.stroke();
  c.restore();
  c.restore();
}

/* ── 3) 한나 발코르 ────────────────────────────────────────── */
function bustHanna(c, emo, t) {
  phalo(c, pal.violet, t, 180);
  shoulders(c, mixc(pal.wood2, pal.inkDim, 0.2), rgba(pal.ink, 0.85), 'rgba(239,230,207,.14)', 140);
  // 에폴렛
  for (const sx of [-1, 1]) {
    c.fillStyle = mixc(pal.wood2, pal.gold, 0.38); c.strokeStyle = PL; c.lineWidth = 2.6;
    c.beginPath(); c.roundRect(sx > 0 ? 50 : -104, 68, 54, 17, 5); c.fill(); c.stroke();
    c.fillStyle = pal.gold; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc((sx > 0 ? 58 : -96) + k * 11, 76, 2.6, 0, TAU); c.fill(); }
    // 황금 술
    c.strokeStyle = rgba(pal.gold, 0.8); c.lineWidth = 2; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo((sx > 0 ? 54 : -100) + k * 10, 85); c.lineTo((sx > 0 ? 52 : -102) + k * 10, 96); c.stroke(); }
  }
  // 높은 칼라
  c.fillStyle = mixc(pal.wood2, pal.inkDim, 0.16); c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-48, 66); c.lineTo(-38, 4); c.lineTo(-6, 44); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(48, 66); c.lineTo(38, 4); c.lineTo(6, 44); c.closePath(); c.fill(); c.stroke();
  // 코트 토글
  c.strokeStyle = pal.gold; c.lineWidth = 4.4; c.lineCap = 'round';
  for (const yy of [92, 122, 152]) { c.beginPath(); c.moveTo(-26, yy); c.lineTo(24, yy); c.stroke(); c.fillStyle = PL; c.beginPath(); c.arc(-27, yy, 5, 0, TAU); c.arc(25, yy, 5, 0, TAU); c.fill(); }
  // 검역 휘장
  c.save(); c.translate(74, 140);
  c.fillStyle = pal.shade; c.strokeStyle = pal.gold; c.lineWidth = 3.6; c.beginPath(); c.arc(0, 0, 25, 0, TAU); c.fill(); c.stroke();
  c.strokeStyle = pal.gold; c.lineWidth = 3.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -14); c.lineTo(0, 12); c.moveTo(-8, -6); c.lineTo(8, -6); c.moveTo(-11, 4); c.quadraticCurveTo(0, 18, 11, 4); c.stroke();
  c.restore();
  // 목
  c.fillStyle = SKIN.hanna; c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-19, 8); c.lineTo(-21, 64); c.quadraticCurveTo(0, 78, 21, 64); c.lineTo(19, 8); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.fillStyle = 'rgba(90,60,50,.24)'; c.fillRect(-22, 8, 44, 30); c.restore();
  // 머리
  headPath(c, 49, -86, 38); headFill(c, SKIN.hanna, true);
  // 뒤로 묶은 짧은 머리
  c.fillStyle = '#241f2c'; c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-52, -20); c.bezierCurveTo(-64, -96, -18, -110, 0, -108); c.bezierCurveTo(20, -110, 64, -94, 52, -20);
  c.bezierCurveTo(50, -60, 34, -78, 16, -80); c.bezierCurveTo(-4, -84, -40, -70, -52, -20); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(239,230,207,.18)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-40, -84); c.quadraticCurveTo(-8, -100, 26, -88); c.stroke();
  // 관자 흰머리 한 가닥
  c.strokeStyle = '#cfc9d2'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-34, -88); c.quadraticCurveTo(-48, -62, -44, -30); c.stroke();
  // 흉터
  c.strokeStyle = 'rgba(186,96,96,.8)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(19, -56); c.lineTo(33, -38); c.moveTo(27, -50); c.lineTo(39, -44); c.stroke();
  rimLight(c, pal.violet, 0.42);
  nose(c, 1, -8, 13);
  pFace(c, emo, { ex: 0, ey: -22, gap: 47, w: 13, h: 9.5, iris: '#5b7a99', glow: pal.violet, brow: '#221c26', browW: 5.4, mouthY: 22, mw: 11, lip: '#7a3a3a' });
  // 입꼬리 주름
  c.strokeStyle = 'rgba(24,14,20,.3)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-18, 26); c.lineTo(-22, 32); c.moveTo(18, 26); c.lineTo(22, 32); c.stroke();
  if (emo === 'corrupt') { GameArt.drawGlow(c, 0, -22, 96, pal.violet, 0.2); c.strokeStyle = rgba(pal.violet, 0.85); c.lineWidth = 2.4; c.beginPath(); c.moveTo(-32, -48); c.lineTo(-22, -30); c.lineTo(-30, -12); c.moveTo(30, -62); c.lineTo(22, -46); c.stroke(); }
  c.restore();
}

/* ── 4) 올든 ───────────────────────────────────────────────── */
function bustOlden(c, emo, t) {
  phalo(c, pal.violet, t, 172);
  shoulders(c, mixc(pal.wood2, '#3a2a18', 0.55), rgba(pal.ink, 0.85), 'rgba(239,230,207,.12)', 146);
  // 밧줄 멜빵
  c.strokeStyle = rgba(pal.inkDim, 0.7); c.lineWidth = 7; c.setLineDash([10, 7]); c.beginPath(); c.moveTo(-76, 74); c.lineTo(-34, 210); c.moveTo(76, 74); c.lineTo(34, 210); c.stroke(); c.setLineDash([]);
  // 삽 자루 (오른쪽 어깨 뒤)
  c.save(); c.strokeStyle = mixc(pal.wood, pal.inkDim, 0.35); c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(84, 44); c.lineTo(118, 210); c.stroke();
  c.strokeStyle = 'rgba(239,230,207,.2)'; c.lineWidth = 2; c.beginPath(); c.moveTo(86, 46); c.lineTo(120, 208); c.stroke(); c.restore();
  // 두건
  c.fillStyle = mixc(pal.wood2, '#3a2a18', 0.4); c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 3;
  c.beginPath(); c.moveTo(-64, 210); c.quadraticCurveTo(-92, 90, -54, 10); c.quadraticCurveTo(0, -18, 54, 10); c.quadraticCurveTo(92, 90, 64, 210); c.closePath(); c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, -96, -20, 192, 234, 9, 'rgba(239,230,207,.12)', 1.4, -0.75); c.restore(); c.stroke();
  // 목
  c.fillStyle = SKIN.olden; c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-22, 6); c.lineTo(-24, 62); c.quadraticCurveTo(0, 76, 24, 62); c.lineTo(22, 6); c.closePath(); c.fill(); c.stroke();
  // 머리
  headPath(c, 50, -84, 34); headFill(c, SKIN.olden, false);
  // 이마 주름
  c.strokeStyle = 'rgba(24,14,20,.32)'; c.lineWidth = 2.2; c.beginPath();
  c.moveTo(-28, -62); c.quadraticCurveTo(0, -68, 28, -62); c.moveTo(-22, -52); c.quadraticCurveTo(0, -57, 22, -52); c.stroke();
  // 옆 흰머리
  c.fillStyle = '#cbc3b6'; c.strokeStyle = PL; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(-50, -34); c.quadraticCurveTo(-62, -78, -26, -94); c.quadraticCurveTo(-42, -62, -44, -30); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(50, -34); c.quadraticCurveTo(62, -78, 26, -94); c.quadraticCurveTo(42, -62, 44, -30); c.closePath(); c.fill(); c.stroke();
  // 흙 먼지
  c.fillStyle = 'rgba(96,74,52,.32)'; el(c, -30, -4, 13, 6, 0.4); c.fill(); el(c, 24, 10, 9, 4.5, -0.3); c.fill();
  // 콧수염 + 수염 (입보다 먼저 — 얼굴 위에 얹힌다)
  c.fillStyle = '#cbc3b6'; c.strokeStyle = PL; c.lineWidth = 2.8;
  c.beginPath(); c.moveTo(-52, 24); c.quadraticCurveTo(-60, 96, -16, 150); c.quadraticCurveTo(0, 160, 16, 150); c.quadraticCurveTo(60, 96, 52, 24);
  c.quadraticCurveTo(26, 44, 0, 46); c.quadraticCurveTo(-26, 44, -52, 24); c.closePath(); c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, -62, 20, 124, 142, 6, 'rgba(20,14,26,.22)', 1.5, 1.05); c.restore(); c.stroke();
  // 눈썹 (흰색) + 눈
  rimLight(c, pal.violet, 0.36);
  for (const sx of [-1, 1]) pEye(c, emo, sx * 24, -22, sx, 12, 8.6, '#7a5230', pal.violet);
  c.strokeStyle = '#cbc3b6'; c.lineWidth = 9; c.lineCap = 'round';
  for (const sx of [-1, 1]) {
    const by = (emo === 'sad' || emo === 'cry') ? -46 : (emo === 'shock' || emo === 'fear') ? -54 : (emo === 'angry') ? -34 : -44;
    c.beginPath(); c.moveTo(sx * 38, by + (emo === 'angry' ? 6 : 0)); c.quadraticCurveTo(sx * 24, by - 8, sx * 10, by + ((emo === 'sad' || emo === 'cry') ? 4 : (emo === 'angry' ? 9 : 0))); c.stroke();
  }
  pExtras(c, emo, 0, -22, 48, 8.6);
  // 코 (매부리)
  c.fillStyle = mixc(SKIN.olden, '#a9805c', 0.35); c.strokeStyle = PL; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(-2, -16); c.quadraticCurveTo(11, -2, 6, 8); c.quadraticCurveTo(2, 13, -5, 9); c.stroke();
  c.strokeStyle = 'rgba(24,14,20,.3)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-30, 6); c.lineTo(-18, 10); c.moveTo(30, 6); c.lineTo(18, 10); c.stroke();
  // 콧수염
  c.fillStyle = '#d6cfc2'; c.strokeStyle = PL; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(-12, 16); c.quadraticCurveTo(-48, 20, -54, 40); c.quadraticCurveTo(-32, 32, -14, 26); c.quadraticCurveTo(0, 22, 0, 14); c.quadraticCurveTo(0, 22, 14, 26); c.quadraticCurveTo(32, 32, 54, 40); c.quadraticCurveTo(48, 20, 12, 16); c.closePath(); c.fill(); c.stroke();
  // 입
  pMouth(c, emo, 0, 40, 11, '#6a3a34', '#fff6e6');
  if (emo === 'corrupt') { GameArt.drawGlow(c, 0, -22, 88, pal.violet, 0.22); c.strokeStyle = rgba(pal.violet, 0.8); c.lineWidth = 2.4; c.beginPath(); c.moveTo(-32, -58); c.lineTo(-24, -40); c.lineTo(-32, -26); c.stroke(); }
  c.restore();
}

/* ── 5) 마테우스 ───────────────────────────────────────────── */
function bustMatheus(c, emo, t) {
  phalo(c, pal.violet, t, 176);
  shoulders(c, mixc(pal.wood, pal.shade, 0.4), rgba(pal.ink, 0.85), 'rgba(239,230,207,.12)', 134);
  // 수도복 후드 (어깨 위로)
  c.fillStyle = mixc(pal.wood2, pal.shade, 0.3); c.strokeStyle = rgba(pal.ink, 0.85); c.lineWidth = 3;
  c.beginPath(); c.moveTo(-70, 210); c.quadraticCurveTo(-94, 96, -58, 6); c.quadraticCurveTo(-30, -26, 0, -32); c.quadraticCurveTo(30, -26, 58, 6); c.quadraticCurveTo(94, 96, 70, 210); c.closePath(); c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, -96, -34, 192, 246, 9, 'rgba(239,230,207,.12)', 1.4, -0.78); c.restore(); c.stroke();
  // 밧줄 허리끈
  c.strokeStyle = rgba(pal.inkDim, 0.68); c.lineWidth = 6.4; c.setLineDash([10, 7]); c.beginPath(); c.moveTo(-64, 150); c.quadraticCurveTo(0, 168, 64, 150); c.stroke(); c.setLineDash([]);
  // 목
  c.fillStyle = SKIN.matheus; c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-17, 6); c.lineTo(-19, 62); c.quadraticCurveTo(0, 74, 19, 62); c.lineTo(17, 6); c.closePath(); c.fill(); c.stroke();
  // 머리 (여윈)
  headPath(c, 44, -86, 36); headFill(c, SKIN.matheus, true);
  // 볼 꺼짐
  c.strokeStyle = 'rgba(24,14,20,.28)'; c.lineWidth = 2; c.beginPath();
  for (let i = 0; i < 3; i++) { c.moveTo(-34 + i * 3, 4 + i * 5); c.lineTo(-21 + i * 3, 0 + i * 5); c.moveTo(34 - i * 3, 4 + i * 5); c.lineTo(21 - i * 3, 0 + i * 5); } c.stroke();
  // 이마 주름
  c.beginPath(); c.moveTo(-26, -62); c.quadraticCurveTo(0, -68, 26, -62); c.moveTo(-19, -52); c.quadraticCurveTo(0, -57, 19, -52); c.stroke();
  // 흰머리 (얇게)
  c.fillStyle = '#e6e2da'; c.strokeStyle = PL; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(-46, -32); c.quadraticCurveTo(-56, -78, -22, -92); c.quadraticCurveTo(-38, -60, -40, -28); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(46, -32); c.quadraticCurveTo(56, -78, 22, -92); c.quadraticCurveTo(38, -60, 40, -28); c.closePath(); c.fill(); c.stroke();
  rimLight(c, pal.violet, 0.34);
  nose(c, 1, -10, 14);
  pFace(c, emo, { ex: 0, ey: -22, gap: 45, w: 12, h: 8.6, iris: '#cfd6e0', glow: pal.violet, brow: '#e6e2da', browW: 5.6, mouthY: 20, mw: 9.5, lip: '#6a3a3a' });
  // 긴 흰 수염
  c.fillStyle = '#e9e5dd'; c.strokeStyle = PL; c.lineWidth = 2.8;
  c.beginPath(); c.moveTo(-34, 18); c.quadraticCurveTo(-30, 96, 0, 158); c.quadraticCurveTo(30, 96, 34, 18); c.quadraticCurveTo(16, 38, 0, 40); c.quadraticCurveTo(-16, 38, -34, 18); c.closePath(); c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, -36, 14, 72, 148, 6, 'rgba(20,14,26,.2)', 1.4, 1.03); c.restore(); c.stroke();
  // 콧수염
  c.fillStyle = '#e9e5dd'; c.beginPath(); c.moveTo(-14, 16); c.quadraticCurveTo(-40, 22, -44, 38); c.quadraticCurveTo(-26, 30, -8, 24); c.quadraticCurveTo(0, 20, 0, 14); c.quadraticCurveTo(0, 20, 8, 24); c.quadraticCurveTo(26, 30, 44, 38); c.quadraticCurveTo(40, 22, 14, 16); c.closePath(); c.fill(); c.stroke();
  pMouth(c, emo, 0, 34, 9, '#6a3a3a', '#fff6e6');
  // 목의 청동 종
  c.save(); c.translate(0, 146); c.rotate(Math.sin(t * 1.5) * 0.06);
  c.strokeStyle = rgba(pal.ink, 0.75); c.lineWidth = 3; c.beginPath(); c.arc(0, -28, 20, 0.28, Math.PI - 0.28); c.stroke();
  const bz = c.createLinearGradient(-26, -16, 26, 20); bz.addColorStop(0, mixc(pal.wood2, pal.gold, 0.65)); bz.addColorStop(1, mixc(pal.wood2, pal.gold, 0.32));
  c.fillStyle = bz; c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-13, -16); c.quadraticCurveTo(-16, 2, -26, 20); c.lineTo(26, 20); c.quadraticCurveTo(16, 2, 13, -16); c.closePath(); c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, -28, -18, 56, 40, 5, 'rgba(20,14,26,.26)', 1.4, 1.0); c.restore(); c.stroke();
  c.strokeStyle = pal.neon; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-4, -12); c.lineTo(3, -1); c.lineTo(-5, 9); c.lineTo(2, 18); c.stroke();
  GameArt.drawGlow(c, 0, 4, 26, pal.neon, 0.42 + 0.18 * Math.sin(t * 3));
  c.fillStyle = pal.bone; c.beginPath(); c.arc(0, 22, 5.4, 0, TAU); c.fill(); c.strokeStyle = PL; c.lineWidth = 2.2; c.stroke();
  c.restore();
  if (emo === 'corrupt') GameArt.drawGlow(c, 0, -22, 88, pal.violet, 0.22);
  c.restore();
}

/* ── 6) 아르카디우스 ──────────────────────────────────────── */
function bustArchadius(c, emo, t) {
  GameArt.drawGlow(c, 0, -34, 190, pal.gold, 0.26 + 0.05 * Math.sin(t * 1.1));
  GameArt.drawGlow(c, 0, -24, 136, pal.violet, 0.2);
  c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba(pal.gold, 0.2); c.lineWidth = 2.4; c.lineCap = 'round';
  for (let i = 0; i < 40; i++) { const a = i / 40 * TAU + t * 0.03; const r0 = 128 + (i % 3) * 8, r1 = r0 + 22 + (i % 2) * 14; c.beginPath(); c.moveTo(Math.cos(a) * r0, -34 + Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, -34 + Math.sin(a) * r1); c.stroke(); }
  c.restore();
  // 흰 황금 롱코트
  shoulders(c, mixc(pal.bone, pal.wood2, 0.6), rgba(pal.ink, 0.88), 'rgba(239,230,207,.16)', 142);
  // 스톨
  c.fillStyle = mixc(pal.wood2, pal.gold, 0.44); c.strokeStyle = PL; c.lineWidth = 2.8;
  c.beginPath(); c.moveTo(-32, 66); c.lineTo(-42, 210); c.lineTo(-6, 210); c.lineTo(0, 104); c.lineTo(6, 210); c.lineTo(42, 210); c.lineTo(32, 66); c.closePath(); c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, -44, 60, 88, 154, 5.6, 'rgba(20,14,26,.22)', 1.3, 1.0); c.restore(); c.stroke();
  // 역병 십자 문장
  c.strokeStyle = pal.shade; c.lineWidth = 5.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 126); c.lineTo(0, 156); c.moveTo(-14, 141); c.lineTo(14, 141); c.stroke();
  // 어깨 브로치
  for (const sx of [-1, 1]) {
    c.fillStyle = pal.gold; c.strokeStyle = PL; c.lineWidth = 2.4; c.beginPath(); c.arc(sx * 56, 96, 11, 0, TAU); c.fill(); c.stroke();
    GameArt.drawGlow(c, sx * 56, 96, 24, pal.neon, 0.5); c.fillStyle = pal.neon; c.beginPath(); c.arc(sx * 56, 96, 5, 0, TAU); c.fill();
  }
  // 목
  c.fillStyle = SKIN.archadius; c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-18, 8); c.lineTo(-20, 62); c.quadraticCurveTo(0, 76, 20, 62); c.lineTo(18, 8); c.closePath(); c.fill(); c.stroke();
  // 머리
  headPath(c, 46, -86, 40); headFill(c, SKIN.archadius, true);
  // 은발 (뒤로 쓸어 넘김)
  c.fillStyle = '#d3d4de'; c.strokeStyle = PL; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-50, -28); c.bezierCurveTo(-64, -96, -20, -112, 0, -112); c.bezierCurveTo(20, -112, 64, -96, 50, -28);
  c.bezierCurveTo(46, -70, 26, -86, 0, -88); c.bezierCurveTo(-26, -86, -46, -68, -50, -28); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(20,14,26,.32)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-34, -92); c.quadraticCurveTo(-6, -104, 30, -92); c.moveTo(-20, -100); c.quadraticCurveTo(6, -108, 24, -100); c.stroke();
  // 앞으로 흘러내린 은발 한 가닥
  c.strokeStyle = '#dfe0e8'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, -84); c.quadraticCurveTo(-52, -50, -46, -18); c.stroke();
  // 입 (가면 아래)
  pMouth(c, emo, 0, 34, 10, '#7a3f3a', '#fff6e6');
  // 턱 그림자
  c.strokeStyle = 'rgba(24,14,20,.32)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-16, 48); c.quadraticCurveTo(0, 54, 16, 48); c.stroke();
  // 황금 부리 가면 — 얼굴 위를 덮는다
  const gm = c.createLinearGradient(-54, -70, 54, 40);
  gm.addColorStop(0, mixc(pal.gold, '#fffbe8', 0.55)); gm.addColorStop(0.45, pal.gold); gm.addColorStop(1, mixc(pal.gold, pal.wood2, 0.42));
  c.fillStyle = gm; c.strokeStyle = PL; c.lineWidth = 3.2;
  c.beginPath();
  c.moveTo(-52, -34); c.quadraticCurveTo(-58, -56, -30, -64); c.quadraticCurveTo(0, -70, 30, -64); c.quadraticCurveTo(58, -56, 52, -34);
  c.quadraticCurveTo(46, -6, 24, 2); c.quadraticCurveTo(28, 34, 8, 54); c.quadraticCurveTo(2, 30, -4, 6);
  c.quadraticCurveTo(-26, 0, -38, -14); c.quadraticCurveTo(-50, -22, -52, -34); c.closePath(); c.fill();
  c.save(); c.clip(); GameArt.hatchLines(c, -56, -72, 114, 128, 5.4, 'rgba(20,14,26,.22)', 1.3, 0.55); c.restore(); c.stroke();
  // 가면 장식선
  c.strokeStyle = 'rgba(20,14,26,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-46, -42); c.quadraticCurveTo(0, -54, 46, -42); c.moveTo(-2, -62); c.quadraticCurveTo(4, -26, 9, 48); c.stroke();
  // 콧등 장식 못
  c.fillStyle = pal.shade; for (const d of [[-30, -46], [30, -46], [-18, -30], [18, -30]]) { c.beginPath(); c.arc(d[0], d[1], 2, 0, TAU); c.fill(); }
  // 렌즈
  const lensCol = emo === 'corrupt' ? pal.violet : emo === 'angry' ? pal.magenta : (emo === 'smug' || emo === 'smile') ? pal.gold : pal.neon;
  const lensH = (emo === 'shock' || emo === 'fear') ? 8.4 : emo === 'angry' ? 4.4 : emo === 'smug' ? 5 : 6.4;
  for (const sx of [-1, 1]) {
    c.save(); c.translate(sx * 23, -34); c.rotate(sx * (emo === 'angry' ? 0.34 : emo === 'smug' ? -0.22 : 0));
    GameArt.drawGlow(c, 0, 0, 30, lensCol, 0.85);
    c.fillStyle = lensCol; c.beginPath(); c.ellipse(0, 0, 11.5, lensH, 0, 0, TAU); c.fill();
    c.strokeStyle = PL; c.lineWidth = 2.4; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(-3, -lensH * 0.3, 3.2, lensH * 0.36, 0, 0, TAU); c.fill();
    c.restore();
    // 렌즈 테 (황동 고리)
    c.strokeStyle = mixc(pal.gold, pal.wood2, 0.2); c.lineWidth = 2.8; c.beginPath(); c.ellipse(sx * 23, -34, 14, lensH + 3, 0, 0, TAU); c.stroke();
  }
  if (emo === 'cry') { c.save(); c.fillStyle = 'rgba(170,230,255,.9)'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 23, -16, 3.6, 9, 0, 0, TAU); c.fill(); } c.restore(); }
  if (emo === 'corrupt') { GameArt.drawGlow(c, 0, -22, 104, pal.violet, 0.26); c.strokeStyle = rgba(pal.violet, 0.9); c.lineWidth = 2.4; c.beginPath(); c.moveTo(-34, -56); c.lineTo(-24, -40); c.lineTo(-32, -26); c.moveTo(34, -60); c.lineTo(26, -44); c.stroke(); }
  c.restore();
}

const Portraits = {
  EMOS: ['calm', 'resolve', 'smile', 'shock', 'sad', 'cry', 'angry', 'fear', 'corrupt', 'smug'],
  list: ['vesper', 'kor', 'hanna', 'olden', 'matheus', 'archadius'],
  NAMES: { vesper: '베스퍼', kor: '코르', hanna: '한나 발코르', olden: '올든', matheus: '마테우스', archadius: '아르카디우스' },
  FUNCS: { vesper: bustVesper, kor: bustKor, hanna: bustHanna, olden: bustOlden, matheus: bustMatheus, archadius: bustArchadius },
  draw(c, who, emo, cx, cy, scale, t) {
    const fn = this.FUNCS[who]; if (!fn) return;
    if (this.EMOS.indexOf(emo) < 0) emo = 'calm';
    c.save(); c.translate(cx, cy); c.scale(scale || 1, scale || 1);
    fn(c, emo, t || 0);
    c.restore();
  },
};

return { VERSION: 'v2.0', Filters: Filters, GameArt: GameArt, Sky: Sky, GameSprites: GameSprites, GameFX: GameFX, Portraits: Portraits, ENEMY_R: ENEMY_R, pal: pal, PAL_BASE: PAL_BASE, FILTER_DEFS: FILTER_DEFS, applyPal: applyPal };
});
