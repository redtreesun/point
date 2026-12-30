/*!
 * UltraStyleMixer v1.0 — redtreesun/point 공용 화풍·질감 교차 합성 엔진
 * ---------------------------------------------------------------------
 * 단일 색보정 필터가 아니라, 서로 다른 질감 레이어 2~3개를 순서와
 * 강도를 바꿔가며 겹치는 믹서다. 새 질감은 registerLayer()로 끼운다.
 *
 * 내장 9레이어 (family가 다를수록 이질적 조합):
 *   paper : watercolor(수채) · hanji(한지) · ink-wash(수묵)
 *   print : halftone(하프톤) · woodcut(목판화)
 *   screen: film-grain(필름 그레인) · crt(스캔라인) · chromatic(색수차)
 *   light : stained-glass(스테인드글라스 빛줄기)
 *
 * 사용법:
 *   const mixer = UltraStyleMixer.create();
 *   mixer.setLayers([
 *     { id: 'ink-wash', intensity: 0.7 },
 *     { id: 'hanji',    intensity: 0.55 },
 *     { id: 'crt',      intensity: 0.35 },
 *   ]);
 *   // 풀 파이프라인 (chromatic 같은 소스 변형 레이어 포함, 권장)
 *   mixer.render(ctx, w, h, t, (c) => drawMyScene(c, w, h, t));
 *   // 오버레이만 빠르게 (이미 그린 화면 위에 얹기)
 *   mixer.apply(ctx, w, h, t);
 *
 * 확장:
 *   UltraStyleMixer.registerLayer({
 *     id: 'my-fx', label: '내 질감', family: 'custom',
 *     blend: 'overlay', defaultIntensity: 0.5,
 *     draw(ctx, w, h, intensity, t, env) { ... }
 *   });
 *   // env: { source, mixer, rng(seed), cache(key,w,h,maker), tile(...) }
 *
 * 성능 규칙: shadowBlur 사용 0회. 패턴·노이즈·블롭은 오프스크린
 * 캔버스에 한 번 그려 캐시하고 재사용한다. DPR은 호출 쪽 책임(<=2 권장).
 * 외부 요청 0. 브라우저 전역 + CommonJS 양쪽 지원(스모크 테스트용).
 */
(function (global) {
  'use strict';

  var VERSION = '1.0.0';

  /* ---------------- 유틸 ---------------- */
  function clamp01(v) { v = +v; return v < 0 ? 0 : v > 1 ? 1 : (isFinite(v) ? v : 0); }
  function mulberry32(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  var canvasFactory = null; // 테스트/특수 환경 주입용
  function makeCanvas(w, h) {
    var c;
    if (canvasFactory) c = canvasFactory(w, h);
    else if (typeof document !== 'undefined' && document.createElement) c = document.createElement('canvas');
    else if (typeof OffscreenCanvas !== 'undefined') c = new OffscreenCanvas(w, h);
    else throw new Error('UltraStyleMixer: canvas를 만들 수 없습니다. setCanvasFactory()로 주입하세요.');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }

  /* ---------------- 레이어 레지스트리 ---------------- */
  var registry = Object.create(null);
  var registryOrder = [];

  function registerLayer(def, opts) {
    if (!def || typeof def.id !== 'string' || !def.id) throw new Error('registerLayer: id(문자열)가 필요합니다.');
    if (typeof def.draw !== 'function') throw new Error('registerLayer(' + def.id + '): draw(ctx,w,h,intensity,t,env) 함수가 필요합니다.');
    if (registry[def.id] && !(opts && opts.overwrite)) {
      throw new Error('registerLayer: 이미 등록된 id "' + def.id + '" (덮으려면 {overwrite:true})');
    }
    var layer = {
      id: def.id,
      label: def.label || def.id,
      desc: def.desc || '',
      family: def.family || 'custom',
      blend: def.blend || 'source-over',
      defaultIntensity: clamp01(def.defaultIntensity == null ? 0.55 : def.defaultIntensity),
      needsSource: !!def.needsSource,   // true면 render()에서 소스 스냅샷을 env.source로 받음
      animated: !!def.animated,         // t에 따라 변하는 레이어 표시용
      draw: def.draw
    };
    if (!registry[def.id]) registryOrder.push(def.id);
    registry[def.id] = layer;
    return layer;
  }
  function unregisterLayer(id) {
    if (!registry[id]) return false;
    delete registry[id];
    registryOrder = registryOrder.filter(function (x) { return x !== id; });
    return true;
  }
  function listLayers() {
    return registryOrder.map(function (id) {
      var l = registry[id];
      return { id: l.id, label: l.label, desc: l.desc, family: l.family, blend: l.blend,
               defaultIntensity: l.defaultIntensity, needsSource: l.needsSource, animated: l.animated };
    });
  }

  /* ---------------- 캐시 헬퍼 (env로 레이어에 전달) ---------------- */
  // mixer 인스턴스마다 캐시를 따로 들고, 크기 버킷이 바뀌면 자연히 새로 만든다.
  function makeEnv(mixer, source) {
    return {
      source: source || null,
      mixer: mixer,
      rng: function (seed) { return mulberry32(typeof seed === 'string' ? hashStr(seed) : (seed >>> 0)); },
      clamp01: clamp01,
      // key로 오프스크린 캔버스를 한 번만 그려 재사용. maker(ctx,w,h)
      cache: function (key, w, h, maker) {
        var k = key + '@' + Math.round(w) + 'x' + Math.round(h);
        var hit = mixer._cache[k];
        if (hit) { mixer._cacheHits++; return hit; }
        var c = makeCanvas(w, h);
        maker(c.getContext('2d'), c.width, c.height);
        mixer._cache[k] = c;
        mixer._cacheMisses++;
        return c;
      },
      // 작은 타일을 패턴으로 화면 전체에 채우기 (패턴 실패 시 타일 반복 폴백)
      fillTile: function (ctx, tile, w, h, ox, oy) {
        ox = ox || 0; oy = oy || 0;
        var pat = null;
        try { pat = ctx.createPattern(tile, 'repeat'); } catch (e) { pat = null; }
        if (pat) {
          ctx.save();
          ctx.translate(ox % tile.width, oy % tile.height);
          ctx.fillStyle = pat;
          ctx.fillRect(-tile.width, -tile.height, w + tile.width * 2, h + tile.height * 2);
          ctx.restore();
        } else {
          for (var y = -tile.height; y < h + tile.height; y += tile.height)
            for (var x = -tile.width; x < w + tile.width; x += tile.width)
              ctx.drawImage(tile, x + (ox % tile.width), y + (oy % tile.height));
        }
      },
      vignette: function (ctx, w, h, strength, color) {
        var r = Math.max(w, h) * 0.72;
        var g = ctx.createRadialGradient(w / 2, h / 2, r * 0.45, w / 2, h / 2, r);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(1, color || ('rgba(20,12,6,' + (0.55 * strength).toFixed(3) + ')'));
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
    };
  }

  /* ================= 내장 9레이어 ================= */

  /* 1) 수채 — 안료 번짐 블롭 + 종이결 + 가장자리 고임 */
  registerLayer({
    id: 'watercolor', label: '수채', family: 'paper', blend: 'multiply', defaultIntensity: 0.6,
    desc: '안료가 종이에 번지고 가장자리에 고이는 수채 질감',
    draw: function (ctx, w, h, k, t, env) {
      var blob = env.cache('wc-blob', 256, 256, function (c) {
        var rnd = mulberry32(1207);
        var hues = [[64, 120, 190], [210, 90, 110], [90, 170, 130], [230, 180, 80]];
        for (var i = 0; i < 26; i++) {
          var x = 30 + rnd() * 196, y = 30 + rnd() * 196, r = 22 + rnd() * 62;
          var col = hues[(rnd() * hues.length) | 0];
          var g = c.createRadialGradient(x, y, r * 0.1, x, y, r);
          g.addColorStop(0, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',0.16)');
          g.addColorStop(0.78, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',0.10)');
          g.addColorStop(1, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',0)');
          c.fillStyle = g;
          c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill();
          // 가장자리 고임(진한 테두리)
          c.strokeStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',0.20)';
          c.lineWidth = 1.6;
          c.beginPath(); c.arc(x, y, r * 0.92, rnd() * 3, rnd() * 3 + 2.4); c.stroke();
        }
      });
      ctx.globalAlpha = 0.85 * k;
      // 블롭 타일을 어긋나게 두 겹 — 반복 티를 줄인다
      env.fillTile(ctx, blob, w, h, 0, 0);
      ctx.globalAlpha = 0.5 * k;
      env.fillTile(ctx, blob, w, h, 137, 91);
      ctx.globalAlpha = 1;
      // 종이결: 미세 노이즈 multiply
      var grain = env.cache('paper-grain', 160, 160, function (c) {
        var rnd = mulberry32(77);
        for (var i = 0; i < 5200; i++) {
          var v = 205 + ((rnd() * 50) | 0);
          c.fillStyle = 'rgb(' + v + ',' + v + ',' + (v - 8) + ')';
          c.fillRect(rnd() * 160, rnd() * 160, 1.4, 1.4);
        }
      });
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = 0.55 * k;
      env.fillTile(ctx, grain, w, h, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
  });

  /* 2) 한지 — 닥나무 섬유결 + 따뜻한 누런 종이톤 */
  registerLayer({
    id: 'hanji', label: '한지', family: 'paper', blend: 'multiply', defaultIntensity: 0.55,
    desc: '닥나무 섬유가 비치는 따뜻한 한지 결',
    draw: function (ctx, w, h, k, t, env) {
      var tile = env.cache('hanji-tile', 280, 280, function (c) {
        c.fillStyle = 'rgb(246,238,220)';
        c.fillRect(0, 0, 280, 280);
        var rnd = mulberry32(3401);
        for (var i = 0; i < 900; i++) {           // 섬유 가닥
          var x = rnd() * 280, y = rnd() * 280;
          var len = 8 + rnd() * 34, ang = (rnd() - 0.5) * 0.9 + (rnd() < 0.5 ? 0 : 1.5708);
          var light = rnd() < 0.55;
          c.strokeStyle = light ? 'rgba(255,252,240,0.5)' : 'rgba(196,172,128,0.42)';
          c.lineWidth = rnd() < 0.12 ? 1.6 : 0.8;
          c.beginPath();
          c.moveTo(x, y);
          c.quadraticCurveTo(x + Math.cos(ang) * len * 0.5, y + Math.sin(ang) * len * 0.5 + (rnd() - 0.5) * 5,
                             x + Math.cos(ang) * len, y + Math.sin(ang) * len);
          c.stroke();
        }
        for (var j = 0; j < 260; j++) {           // 닥 티끌
          c.fillStyle = 'rgba(160,128,84,' + (0.12 + rnd() * 0.25).toFixed(3) + ')';
          c.beginPath(); c.arc(rnd() * 280, rnd() * 280, 0.6 + rnd() * 1.5, 0, 6.2832); c.fill();
        }
      });
      ctx.globalAlpha = 0.9 * k;
      env.fillTile(ctx, tile, w, h, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      env.vignette(ctx, w, h, 0.5 * k, 'rgba(120,88,40,' + (0.30 * k).toFixed(3) + ')');
    }
  });

  /* 3) 하프톤 — 만화 망점, 각도 다른 2색 도트 */
  registerLayer({
    id: 'halftone', label: '하프톤', family: 'print', blend: 'multiply', defaultIntensity: 0.55,
    desc: '인쇄 망점이 각도를 달리해 겹치는 만화 하프톤',
    draw: function (ctx, w, h, k, t, env) {
      var bucket = Math.round(k * 4); // 강도 구간별 도트 크기 캐시
      var tile = env.cache('halftone-' + bucket, 14, 14, function (c) {
        var r = 1.1 + bucket * 0.55;
        c.fillStyle = 'rgba(24,20,28,0.85)';
        c.beginPath(); c.arc(3.5, 3.5, r, 0, 6.2832); c.fill();
        c.beginPath(); c.arc(10.5, 10.5, r, 0, 6.2832); c.fill();
      });
      var tileC = env.cache('halftone-c-' + bucket, 18, 18, function (c) {
        var r = 0.9 + bucket * 0.45;
        c.fillStyle = 'rgba(0,140,170,0.55)';
        c.beginPath(); c.arc(4.5, 13.5, r, 0, 6.2832); c.fill();
        c.fillStyle = 'rgba(200,40,110,0.5)';
        c.beginPath(); c.arc(13.5, 4.5, r, 0, 6.2832); c.fill();
      });
      ctx.globalAlpha = 0.75 * k;
      env.fillTile(ctx, tile, w, h, 0, 0);
      ctx.globalAlpha = 0.55 * k;
      env.fillTile(ctx, tileC, w, h, 5, 2);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
  });

  /* 4) 목판화 — 칼자국 해칭 + 먹빛 대비 */
  registerLayer({
    id: 'woodcut', label: '목판화', family: 'print', blend: 'multiply', defaultIntensity: 0.6,
    desc: '칼로 파낸 해칭과 거친 먹선이 남는 목판화',
    draw: function (ctx, w, h, k, t, env) {
      var tile = env.cache('woodcut-tile', 96, 96, function (c) {
        var rnd = mulberry32(9182);
        c.lineCap = 'round';
        for (var i = -6; i < 16; i++) {           // 대각 해칭(길이·굵기 불규칙)
          var y0 = i * 8 + rnd() * 3;
          c.strokeStyle = 'rgba(28,20,16,' + (0.35 + rnd() * 0.45).toFixed(3) + ')';
          c.lineWidth = 1 + rnd() * 2.2;
          c.beginPath();
          c.moveTo(-8 + rnd() * 14, y0 + 26);
          c.lineTo(70 + rnd() * 34, y0 - 26);
          c.stroke();
        }
        for (var j = 0; j < 130; j++) {           // 나무결 흰 틈
          c.fillStyle = 'rgba(250,244,228,' + (0.25 + rnd() * 0.5).toFixed(3) + ')';
          c.fillRect(rnd() * 96, rnd() * 96, 3 + rnd() * 12, 1.1);
        }
      });
      ctx.globalAlpha = 0.8 * k;
      env.fillTile(ctx, tile, w, h, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      // 먹 테두리: 판화 찍힘 가장자리
      ctx.strokeStyle = 'rgba(24,16,12,' + (0.55 * k).toFixed(3) + ')';
      ctx.lineWidth = 3 + 9 * k;
      ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, w - ctx.lineWidth, h - ctx.lineWidth);
      env.vignette(ctx, w, h, 0.8 * k);
    }
  });

  /* 5) 필름 그레인 — 프레임마다 어긋나는 노이즈 + 스크래치 + 비네트 */
  registerLayer({
    id: 'film-grain', label: '필름 그레인', family: 'screen', blend: 'overlay', defaultIntensity: 0.5,
    animated: true,
    desc: '지지직 움직이는 입자와 세로 스크래치, 낡은 필름',
    draw: function (ctx, w, h, k, t, env) {
      var tile = env.cache('film-noise', 180, 180, function (c) {
        var rnd = mulberry32(555);
        for (var i = 0; i < 15000; i++) {
          var v = (rnd() * 255) | 0;
          c.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
          c.fillRect(rnd() * 180, rnd() * 180, 1.3, 1.3);
        }
      });
      var frame = Math.floor((t || 0) * 24);      // 24fps로 입자 교체
      var rnd = mulberry32(frame * 7919 + 13);
      ctx.globalAlpha = 0.5 * k;
      env.fillTile(ctx, tile, w, h, (rnd() * 180) | 0, (rnd() * 180) | 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      // 세로 스크래치: 프레임 시드로 가끔 등장
      if (rnd() < 0.55) {
        var sx = rnd() * w;
        ctx.strokeStyle = 'rgba(255,250,235,' + (0.16 * k + rnd() * 0.2 * k).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx + (rnd() - 0.5) * 6, h); ctx.stroke();
      }
      // 먼지 점
      for (var i = 0; i < 5; i++) {
        if (rnd() < 0.5) continue;
        ctx.fillStyle = 'rgba(10,8,6,' + (0.35 * k).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(rnd() * w, rnd() * h, 1 + rnd() * 2.4, 0, 6.2832); ctx.fill();
      }
      env.vignette(ctx, w, h, 0.9 * k);
    }
  });

  /* 6) CRT — 스캔라인 + RGB 애퍼처 그릴 + 롤링 밴드 */
  registerLayer({
    id: 'crt', label: 'CRT 스캔라인', family: 'screen', blend: 'multiply', defaultIntensity: 0.55,
    animated: true,
    desc: '주사선과 RGB 줄무늬, 천천히 흐르는 밝은 띠',
    draw: function (ctx, w, h, k, t, env) {
      var scan = env.cache('crt-scan', 4, 4, function (c) {
        c.fillStyle = 'rgba(0,0,0,0.62)';
        c.fillRect(0, 3, 4, 1.4);
        c.fillStyle = 'rgba(255,255,255,0.10)';
        c.fillRect(0, 0, 4, 1);
      });
      ctx.globalAlpha = 0.85 * k;
      env.fillTile(ctx, scan, w, h, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      var grille = env.cache('crt-grille', 6, 2, function (c) {
        c.fillStyle = 'rgba(255,60,60,0.16)'; c.fillRect(0, 0, 2, 2);
        c.fillStyle = 'rgba(60,255,120,0.13)'; c.fillRect(2, 0, 2, 2);
        c.fillStyle = 'rgba(70,110,255,0.16)'; c.fillRect(4, 0, 2, 2);
      });
      ctx.globalCompositeOperation = 'overlay';
      ctx.globalAlpha = 0.8 * k;
      env.fillTile(ctx, grille, w, h, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      // 롤링 밴드
      var bandY = (((t || 0) * 46) % (h + 220)) - 110;
      var g = ctx.createLinearGradient(0, bandY - 70, 0, bandY + 70);
      g.addColorStop(0, 'rgba(190,255,225,0)');
      g.addColorStop(0.5, 'rgba(190,255,225,' + (0.13 * k).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(190,255,225,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, bandY - 70, w, 140);
      // 브라운관 모서리 어둠
      env.vignette(ctx, w, h, 1.1 * k, 'rgba(2,6,5,' + (0.62 * k).toFixed(3) + ')');
    }
  });

  /* 7) 스테인드글라스 — 색유리 조각 + 납선 + 빛줄기 */
  registerLayer({
    id: 'stained-glass', label: '스테인드글라스', family: 'light', blend: 'overlay', defaultIntensity: 0.55,
    animated: true,
    desc: '색유리 조각 사이로 빛줄기가 비스듬히 떨어진다',
    draw: function (ctx, w, h, k, t, env) {
      var bw = Math.max(64, Math.round(w / 2)), bh = Math.max(64, Math.round(h / 2));
      var panes = env.cache('stained-panes', bw, bh, function (c, cw, ch) {
        var rnd = mulberry32(20240);
        var cols = ['rgba(220,60,70,', 'rgba(240,170,50,', 'rgba(60,130,220,',
                    'rgba(70,190,140,', 'rgba(150,90,220,', 'rgba(250,220,120,'];
        var cells = 7;
        for (var gy = 0; gy < cells; gy++) for (var gx = 0; gx < cells; gx++) {
          var x = (gx / cells) * cw, y = (gy / cells) * ch;
          var cw2 = cw / cells, ch2 = ch / cells;
          var j = function () { return (rnd() - 0.5) * cw2 * 0.36; };
          c.fillStyle = cols[(rnd() * cols.length) | 0] + (0.30 + rnd() * 0.34).toFixed(3) + ')';
          c.beginPath();
          c.moveTo(x + j(), y + j());
          c.lineTo(x + cw2 + j(), y + j());
          c.lineTo(x + cw2 + j(), y + ch2 + j());
          c.lineTo(x + j(), y + ch2 + j());
          c.closePath(); c.fill();
          c.strokeStyle = 'rgba(26,22,30,0.85)';   // 납선
          c.lineWidth = 2.4;
          c.stroke();
        }
      });
      ctx.globalAlpha = 0.75 * k;
      ctx.drawImage(panes, 0, 0, w, h);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      // 빛줄기: 위에서 비스듬히, 시간 따라 살짝 흔들림
      ctx.globalCompositeOperation = 'screen';
      var sway = Math.sin((t || 0) * 0.35) * w * 0.02;
      for (var i = 0; i < 4; i++) {
        var x0 = w * (0.12 + i * 0.24) + sway;
        var g = ctx.createLinearGradient(x0, 0, x0 + w * 0.30, h);
        g.addColorStop(0, 'rgba(255,240,200,' + (0.30 * k).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(255,240,200,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(x0, -4);
        ctx.lineTo(x0 + w * 0.09, -4);
        ctx.lineTo(x0 + w * 0.09 + w * 0.30, h + 4);
        ctx.lineTo(x0 + w * 0.30, h + 4);
        ctx.closePath(); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    }
  });

  /* 8) 수묵 — 먹번짐 + 회색 농담 + 먹 튐 */
  registerLayer({
    id: 'ink-wash', label: '수묵', family: 'paper', blend: 'multiply', defaultIntensity: 0.6,
    desc: '먹이 물에 번지는 농담과 튀는 먹방울',
    draw: function (ctx, w, h, k, t, env) {
      var wash = env.cache('ink-wash-tile', 320, 320, function (c) {
        var rnd = mulberry32(881);
        for (var i = 0; i < 30; i++) {
          var x = rnd() * 320, y = rnd() * 320, r = 30 + rnd() * 95;
          var dark = 18 + ((rnd() * 60) | 0);
          // 겹겹이 번지는 농담: 바깥 옅게 → 안쪽 진하게, 경계 불규칙
          for (var ring = 5; ring >= 1; ring--) {
            var rr = r * (ring / 5);
            c.fillStyle = 'rgba(' + dark + ',' + dark + ',' + (dark + 6) + ',' + (0.05 + (5 - ring) * 0.035).toFixed(3) + ')';
            c.beginPath();
            var steps = 14;
            for (var s = 0; s <= steps; s++) {
              var ang = (s / steps) * 6.2832;
              var wob = 1 + Math.sin(ang * 3 + i) * 0.16 + (rnd() - 0.5) * 0.10;
              var px = x + Math.cos(ang) * rr * wob, py = y + Math.sin(ang) * rr * 0.72 * wob;
              if (s === 0) c.moveTo(px, py); else c.lineTo(px, py);
            }
            c.closePath(); c.fill();
          }
        }
        for (var j = 0; j < 220; j++) {           // 먹 튐
          c.fillStyle = 'rgba(16,16,20,' + (0.25 + rnd() * 0.6).toFixed(3) + ')';
          c.beginPath(); c.arc(rnd() * 320, rnd() * 320, 0.5 + rnd() * 2.2, 0, 6.2832); c.fill();
        }
      });
      ctx.globalAlpha = 0.95 * k;
      env.fillTile(ctx, wash, w, h, 0, 0);
      ctx.globalAlpha = 0.6 * k;
      env.fillTile(ctx, wash, w, h, 171, 113);
      ctx.globalAlpha = 1;
      // 채도 죽이는 회색 막 (multiply 회색)
      ctx.fillStyle = 'rgba(196,198,200,' + (0.38 * k).toFixed(3) + ')';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
    }
  });

  /* 9) 색수차 — RGB 채널 어긋남 (render 파이프라인에서 소스 복제 오프셋) */
  registerLayer({
    id: 'chromatic', label: '색수차', family: 'screen', blend: 'screen', defaultIntensity: 0.5,
    needsSource: true, animated: true,
    desc: '렌즈 가장자리처럼 색이 갈라져 어긋나는 RGB 분리',
    draw: function (ctx, w, h, k, t, env) {
      var off = (1.5 + 9 * k) * (1 + Math.sin((t || 0) * 2.1) * 0.14);
      if (env.source) {
        // 소스를 좌/우로 어긋나게 screen 합성 + 색 틴트 막으로 채널 분리 흉내
        ctx.globalAlpha = 0.42 * k;
        ctx.drawImage(env.source, -off, 0, w, h);
        ctx.drawImage(env.source, off, 0, w, h);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
        var gl = ctx.createLinearGradient(0, 0, w * 0.16, 0);
        gl.addColorStop(0, 'rgba(255,40,60,' + (0.30 * k).toFixed(3) + ')');
        gl.addColorStop(1, 'rgba(255,40,60,0)');
        ctx.fillStyle = gl; ctx.fillRect(0, 0, w * 0.16, h);
        var gr = ctx.createLinearGradient(w, 0, w * 0.84, 0);
        gr.addColorStop(0, 'rgba(40,200,255,' + (0.30 * k).toFixed(3) + ')');
        gr.addColorStop(1, 'rgba(40,200,255,0)');
        ctx.fillStyle = gr; ctx.fillRect(w * 0.84, 0, w * 0.16, h);
      } else {
        // apply() 오버레이 모드: 가장자리 색 프린지만
        ctx.globalCompositeOperation = 'source-over';
        var edges = [[0, 0, w, 0, '255,40,60'], [w, 0, w, h, '40,200,255'],
                     [w, h, 0, h, '255,40,60'], [0, h, 0, 0, '40,200,255']];
        for (var i = 0; i < edges.length; i++) {
          var e = edges[i];
          ctx.strokeStyle = 'rgba(' + e[4] + ',' + (0.4 * k).toFixed(3) + ')';
          ctx.lineWidth = 2 + off * 0.7;
          ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[2], e[3]); ctx.stroke();
        }
      }
    }
  });

  /* ---------------- 프리셋 (이질적 조합 예시) ---------------- */
  var PRESETS = [
    { id: 'sumuk-hanji', label: '수묵 × 한지', layers: [{ id: 'ink-wash', intensity: 0.7 }, { id: 'hanji', intensity: 0.6 }] },
    { id: 'manga-crt', label: '하프톤 × CRT', layers: [{ id: 'halftone', intensity: 0.6 }, { id: 'crt', intensity: 0.55 }] },
    { id: 'cathedral-water', label: '스테인드 × 수채', layers: [{ id: 'watercolor', intensity: 0.55 }, { id: 'stained-glass', intensity: 0.65 }] },
    { id: 'woodcut-film', label: '목판 × 필름', layers: [{ id: 'woodcut', intensity: 0.65 }, { id: 'film-grain', intensity: 0.5 }] },
    { id: 'glitch-print', label: '색수차 × 하프톤 × 그레인', layers: [{ id: 'halftone', intensity: 0.45 }, { id: 'chromatic', intensity: 0.6 }, { id: 'film-grain', intensity: 0.45 }] },
    { id: 'hanji-light', label: '한지 × 빛줄기 × 수묵', layers: [{ id: 'hanji', intensity: 0.5 }, { id: 'stained-glass', intensity: 0.5 }, { id: 'ink-wash', intensity: 0.4 }] }
  ];

  /* 서로 다른 family에서 2~3개를 뽑는 이질적 랜덤 조합 */
  function randomCombo(rnd) {
    rnd = typeof rnd === 'function' ? rnd : Math.random;
    var byFamily = Object.create(null);
    registryOrder.forEach(function (id) {
      var f = registry[id].family;
      (byFamily[f] = byFamily[f] || []).push(id);
    });
    var families = Object.keys(byFamily);
    // family 셔플 후 앞에서 2~3개 family 선택 → 같은 결끼리 겹치지 않음
    for (var i = families.length - 1; i > 0; i--) {
      var j = (rnd() * (i + 1)) | 0;
      var tmp = families[i]; families[i] = families[j]; families[j] = tmp;
    }
    var count = Math.min(families.length, rnd() < 0.45 ? 2 : 3);
    var combo = [];
    for (var n = 0; n < count; n++) {
      var pool = byFamily[families[n]];
      var id = pool[(rnd() * pool.length) | 0];
      combo.push({ id: id, intensity: Math.round((0.35 + rnd() * 0.45) * 100) / 100 });
    }
    return combo;
  }

  /* ---------------- 믹서 인스턴스 ---------------- */
  function Mixer(opts) {
    opts = opts || {};
    this._stack = [];            // [{id, intensity, enabled}] — 배열 순서 = 합성 순서(아래→위)
    this._cache = Object.create(null);
    this._cacheHits = 0;
    this._cacheMisses = 0;
    this._scene = null;          // render()용 오프스크린
    this._work = null;           // needsSource 스냅샷용
    this.onChange = typeof opts.onChange === 'function' ? opts.onChange : null;
    if (opts.layers) this.setLayers(opts.layers);
  }
  Mixer.prototype._emit = function () { if (this.onChange) this.onChange(this.getStack()); };

  Mixer.prototype.setLayers = function (list) {
    var self = this;
    this._stack = (list || []).map(function (item) {
      var id = typeof item === 'string' ? item : item.id;
      if (!registry[id]) throw new Error('UltraStyleMixer: 모르는 레이어 "' + id + '" (registerLayer 먼저)');
      return {
        id: id,
        intensity: clamp01(item.intensity == null ? registry[id].defaultIntensity : item.intensity),
        enabled: item.enabled !== false
      };
    });
    // 같은 id 중복 제거(뒤엣것 유지)
    var seen = Object.create(null);
    this._stack = this._stack.filter(function (s) {
      if (seen[s.id]) return false;
      seen[s.id] = true; return true;
    });
    this._emit();
    return this;
  };
  Mixer.prototype.getStack = function () {
    return this._stack.map(function (s) {
      var l = registry[s.id];
      return { id: s.id, label: l ? l.label : s.id, family: l ? l.family : '?',
               intensity: s.intensity, enabled: s.enabled };
    });
  };
  Mixer.prototype._find = function (id) {
    for (var i = 0; i < this._stack.length; i++) if (this._stack[i].id === id) return this._stack[i];
    return null;
  };
  Mixer.prototype.enable = function (id, intensity) {
    var s = this._find(id);
    if (!s) {
      if (!registry[id]) throw new Error('UltraStyleMixer: 모르는 레이어 "' + id + '"');
      s = { id: id, intensity: registry[id].defaultIntensity, enabled: true };
      this._stack.push(s);
    }
    s.enabled = true;
    if (intensity != null) s.intensity = clamp01(intensity);
    this._emit(); return this;
  };
  Mixer.prototype.disable = function (id) {
    var s = this._find(id);
    if (s) { s.enabled = false; this._emit(); }
    return this;
  };
  Mixer.prototype.toggle = function (id) {
    var s = this._find(id);
    if (!s || !s.enabled) return this.enable(id);
    return this.disable(id);
  };
  Mixer.prototype.isEnabled = function (id) { var s = this._find(id); return !!(s && s.enabled); };
  Mixer.prototype.setIntensity = function (id, v) {
    var s = this._find(id) || (this.enable(id), this._find(id));
    s.intensity = clamp01(v);
    this._emit(); return this;
  };
  Mixer.prototype.getIntensity = function (id) {
    var s = this._find(id);
    return s ? s.intensity : (registry[id] ? registry[id].defaultIntensity : 0);
  };
  /* 순서 조절: dir -1 = 아래로(먼저 합성), +1 = 위로(나중에 합성) */
  Mixer.prototype.move = function (id, dir) {
    var i = -1;
    for (var n = 0; n < this._stack.length; n++) if (this._stack[n].id === id) i = n;
    var j = i + (dir < 0 ? -1 : 1);
    if (i < 0 || j < 0 || j >= this._stack.length) return this;
    var tmp = this._stack[i]; this._stack[i] = this._stack[j]; this._stack[j] = tmp;
    this._emit(); return this;
  };
  Mixer.prototype.setOrder = function (ids) {
    var self = this;
    var rest = this._stack.filter(function (s) { return ids.indexOf(s.id) < 0; });
    var ordered = ids.map(function (id) { return self._find(id); }).filter(Boolean);
    this._stack = ordered.concat(rest);
    this._emit(); return this;
  };
  Mixer.prototype.applyPreset = function (presetId) {
    for (var i = 0; i < PRESETS.length; i++)
      if (PRESETS[i].id === presetId) return this.setLayers(PRESETS[i].layers);
    throw new Error('UltraStyleMixer: 모르는 프리셋 "' + presetId + '"');
  };
  Mixer.prototype.randomize = function (rnd) {
    var combo = randomCombo(rnd);
    this.setLayers(combo);
    return combo;
  };
  Mixer.prototype.clearCache = function () {
    this._cache = Object.create(null);
    this._cacheHits = 0; this._cacheMisses = 0;
    return this;
  };
  Mixer.prototype.cacheStats = function () {
    return { entries: Object.keys(this._cache).length, hits: this._cacheHits, misses: this._cacheMisses };
  };
  Mixer.prototype.registerLayer = function (def, opts) { registerLayer(def, opts); return this; };

  Mixer.prototype._drawLayer = function (ctx, w, h, t, entry, source) {
    var layer = registry[entry.id];
    if (!layer || !entry.enabled || entry.intensity <= 0) return;
    ctx.save();
    ctx.globalCompositeOperation = layer.blend;
    ctx.globalAlpha = 1;
    try {
      layer.draw(ctx, w, h, entry.intensity, t || 0, makeEnv(this, source));
    } finally {
      ctx.restore();
    }
  };

  /* 이미 그려진 화면 위에 오버레이만 얹는 빠른 경로.
     chromatic은 소스가 없어 가장자리 프린지만 그린다. */
  Mixer.prototype.apply = function (ctx, w, h, t) {
    for (var i = 0; i < this._stack.length; i++)
      this._drawLayer(ctx, w, h, t, this._stack[i], null);
    return this;
  };

  /* 풀 파이프라인: 장면을 오프스크린에 그리고, 스택 순서대로 합성.
     needsSource 레이어(chromatic 등)는 그 시점 화면 스냅샷을 받는다. */
  Mixer.prototype.render = function (ctx, w, h, t, drawScene) {
    if (typeof drawScene !== 'function') throw new Error('render(ctx,w,h,t,drawScene): drawScene 함수가 필요합니다.');
    if (!this._scene || this._scene.width !== Math.round(w) || this._scene.height !== Math.round(h))
      this._scene = makeCanvas(w, h);
    var sctx = this._scene.getContext('2d');
    sctx.save();
    sctx.globalCompositeOperation = 'source-over';
    sctx.globalAlpha = 1;
    sctx.clearRect(0, 0, w, h);
    drawScene(sctx, w, h, t || 0);
    sctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.drawImage(this._scene, 0, 0, w, h);
    ctx.restore();

    for (var i = 0; i < this._stack.length; i++) {
      var entry = this._stack[i];
      var layer = registry[entry.id];
      if (!layer || !entry.enabled || entry.intensity <= 0) continue;
      var source = null;
      if (layer.needsSource) {
        if (!this._work || this._work.width !== Math.round(w) || this._work.height !== Math.round(h))
          this._work = makeCanvas(w, h);
        var wctx = this._work.getContext('2d');
        wctx.save();
        wctx.globalCompositeOperation = 'source-over';
        wctx.globalAlpha = 1;
        wctx.clearRect(0, 0, w, h);
        // 현재까지 합성된 화면을 스냅샷: 대상 캔버스를 직접 읽을 수 있으면 그것,
        // 아니면 장면 원본으로 폴백 (ctx.canvas가 없는 스텁 환경 대비)
        var srcCanvas = (ctx.canvas && ctx.canvas.width) ? ctx.canvas : this._scene;
        wctx.drawImage(srcCanvas, 0, 0, w, h);
        wctx.restore();
        source = this._work;
      }
      this._drawLayer(ctx, w, h, t, entry, source);
    }
    return this;
  };

  /* ---------------- 공개 API ---------------- */
  var UltraStyleMixer = {
    version: VERSION,
    create: function (opts) { return new Mixer(opts); },
    Mixer: Mixer,
    registerLayer: registerLayer,
    unregisterLayer: unregisterLayer,
    listLayers: listLayers,
    hasLayer: function (id) { return !!registry[id]; },
    presets: function () {
      return PRESETS.map(function (p) {
        return { id: p.id, label: p.label,
                 layers: p.layers.map(function (l) { return { id: l.id, intensity: l.intensity }; }) };
      });
    },
    randomCombo: randomCombo,
    setCanvasFactory: function (fn) { canvasFactory = typeof fn === 'function' ? fn : null; }
  };

  global.UltraStyleMixer = UltraStyleMixer;
  if (typeof module !== 'undefined' && module.exports) module.exports = UltraStyleMixer;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
