/*!
 * engine/studio-loader.v1.js — redtreesun/point 3D studio · 슬롯 매핑 에셋 로더 v1.0.0
 *
 * 게임 코드는 역할 이름(slot('boss'))만 부르고, 실제 에셋 ID@버전은 게임 폴더의
 * manifest.json `slots`가 결정한다. studio 모드(공용 풀)와 standalone 모드(추출 패키지)에서
 * 같은 게임 코드가 그대로 동작한다(게임 코드 수정 0줄).
 *
 * 외부 의존성 0 · 클래식 스크립트(전역 StudioLoader) / ES 모듈 / Node(require) 겸용.
 *   <script src="../../engine/studio-loader.v1.js"></script>   → window.StudioLoader
 *   import '../../engine/studio-loader.v1.js';                 → globalThis.StudioLoader
 *   const StudioLoader = require('./engine/studio-loader.v1.js');
 *
 * 사용법:
 *   const loader = await StudioLoader.init({ manifestUrl: './manifest.json' });
 *   const boss = loader.slot('boss');          // { ref, id, kind, version, file, url, origin, deps[], entry }
 *   const mat  = loader.resolve('material/armor-dark@1');
 *
 * 규격: docs3d/ARCHITECTURE.md 「공용 에셋 풀 + 슬롯 매핑 + 독립 릴리즈 추출」
 */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module && module.exports) { module.exports = api; }
  if (root) { root.StudioLoader = api; }
  else if (typeof window !== 'undefined') { window.StudioLoader = api; }
  else if (typeof self !== 'undefined') { self.StudioLoader = api; }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (root) {
  'use strict';

  var VERSION = '1.0.0';

  /* ---------- 카탈로그 테이블 ↔ 에셋 종류 ---------- */
  var DOMAIN_TABLES = {
    graphics: { models: 'model', materials: 'material', lighting: 'lighting', fx: 'fx' },
    audio: { engines: 'engine', bgm: 'bgm', sfx: 'sfx' }
  };
  var KIND_ALIASES = {
    model: 'model', models: 'model',
    material: 'material', materials: 'material', mat: 'material',
    lighting: 'lighting', light: 'lighting', lights: 'lighting',
    fx: 'fx', effect: 'fx', effects: 'fx',
    engine: 'engine', engines: 'engine', eng: 'engine',
    bgm: 'bgm',
    sfx: 'sfx', sound: 'sfx', sounds: 'sfx'
  };
  var KIND_PREFIX = {
    model: 'mdl-', material: 'mat-', lighting: 'lgt-', fx: 'fx-',
    engine: 'eng-', bgm: 'bgm-', sfx: 'sfx-'
  };
  var DEP_KEYS = ['material', 'materials', 'lighting', 'lightings', 'fx', 'engine', 'bgm', 'sfx'];
  var hasOwn = Object.prototype.hasOwnProperty;

  /* ---------- 오류 ---------- */
  function StudioLoaderError(code, message, details) {
    this.name = 'StudioLoaderError';
    this.code = code;
    this.message = '[' + code + '] ' + message;
    this.details = details || null;
    if (Error.captureStackTrace) { Error.captureStackTrace(this, StudioLoaderError); }
  }
  StudioLoaderError.prototype = Object.create(Error.prototype);
  StudioLoaderError.prototype.constructor = StudioLoaderError;

  /* ---------- 참조(ID@버전) 파싱 ---------- */
  function normalizeVersion(v) {
    if (v === null || v === undefined) { return ''; }
    var s = String(v).trim().toLowerCase();
    if (s.charAt(0) === 'v') { s = s.slice(1); }
    return s;
  }

  function parseRef(ref) {
    var raw = (ref === null || ref === undefined) ? '' : String(ref).trim();
    var at = raw.lastIndexOf('@');
    var body = at >= 0 ? raw.slice(0, at) : raw;
    var verRaw = at >= 0 ? raw.slice(at + 1) : '';
    var segs = [];
    var parts = body.split('/');
    for (var i = 0; i < parts.length; i++) { if (parts[i]) { segs.push(parts[i]); } }
    var domain = null, kind = null, name = '';
    if (segs.length >= 3 && (segs[0].toLowerCase() === 'graphics' || segs[0].toLowerCase() === 'audio')) {
      domain = segs[0].toLowerCase();
      kind = KIND_ALIASES[segs[1].toLowerCase()] || null;
      name = segs.slice(2).join('/');
    } else if (segs.length >= 2 && KIND_ALIASES[segs[0].toLowerCase()]) {
      kind = KIND_ALIASES[segs[0].toLowerCase()];
      name = segs.slice(1).join('/');
    } else {
      name = segs.join('/');
    }
    return {
      raw: raw, domain: domain, kind: kind, name: name,
      version: normalizeVersion(verRaw),
      hasVersion: at >= 0 && verRaw !== ''
    };
  }

  function stripPrefix(kind, name) {
    var p = kind && KIND_PREFIX[kind];
    if (p && name && name.toLowerCase().indexOf(p) === 0) { return name.slice(p.length); }
    return name;
  }

  /* ---------- 카탈로그 인덱스 ---------- */
  function buildIndex(graphics, audio) {
    var index = { byKey: {}, rawIds: {}, byName: {}, versions: {}, allRefs: [] };
    var domains = [['graphics', graphics], ['audio', audio]];
    for (var d = 0; d < domains.length; d++) {
      var domain = domains[d][0], catalog = domains[d][1];
      if (!catalog || typeof catalog !== 'object') { continue; }
      var tables = DOMAIN_TABLES[domain];
      for (var table in tables) {
        if (!hasOwn.call(tables, table)) { continue; }
        var arr = catalog[table];
        if (!Array.isArray(arr)) { continue; }
        var kind = tables[table];
        for (var i = 0; i < arr.length; i++) {
          var entry = arr[i];
          if (!entry || typeof entry !== 'object') { continue; }
          var rawId = entry.id === null || entry.id === undefined ? '' : String(entry.id).trim();
          var parsed = parseRef(rawId);
          var name = parsed.name || rawId;
          if (!name) { continue; }
          var version = parsed.hasVersion
            ? parsed.version
            : normalizeVersion(entry.version !== null && entry.version !== undefined ? entry.version : '1');
          var key = kind + '/' + name + '@' + version;
          var rec = {
            key: key, ref: kind + '/' + name + '@' + version, kind: kind, domain: domain,
            table: table, name: name, version: version, entry: entry
          };
          if (!index.byKey[key]) { index.byKey[key] = rec; }
          if (rawId) { index.rawIds[rawId.toLowerCase()] = key; }
          index.rawIds[(domain + '/' + kind + '/' + name + '@' + version).toLowerCase()] = key;
          index.byName[(stripPrefix(kind, name) + '@' + version).toLowerCase()] = key;
          index.byName[(name + '@' + version).toLowerCase()] = key;
          var base = kind + '/' + name;
          if (!index.versions[base]) { index.versions[base] = []; }
          if (index.versions[base].indexOf(version) < 0) { index.versions[base].push(version); }
          if (index.allRefs.indexOf(rec.ref) < 0) { index.allRefs.push(rec.ref); }
        }
      }
    }
    return index;
  }

  function suggestionsFor(index, name) {
    var out = [];
    if (!name) { return out; }
    var needle = name.toLowerCase();
    var bases = Object.keys(index.versions);
    for (var i = 0; i < bases.length && out.length < 5; i++) {
      if (bases[i].toLowerCase().indexOf(needle) >= 0) { out.push(bases[i]); }
    }
    return out;
  }

  function lookupRef(index, ref, requiredBy) {
    var parsed = parseRef(ref);
    var key = null;
    if (parsed.kind && parsed.name && parsed.hasVersion) {
      key = parsed.kind + '/' + parsed.name + '@' + parsed.version;
      if (index.byKey[key]) { return index.byKey[key]; }
    }
    var rawKey = parsed.raw.toLowerCase();
    if (index.rawIds[rawKey]) { return index.byKey[index.rawIds[rawKey]]; }
    if (parsed.name && parsed.hasVersion) {
      var nk;
      if (parsed.kind) { nk = (stripPrefix(parsed.kind, parsed.name) + '@' + parsed.version).toLowerCase(); }
      else { nk = (parsed.name + '@' + parsed.version).toLowerCase(); }
      if (index.byName[nk]) { return index.byKey[index.byName[nk]]; }
      nk = (parsed.name + '@' + parsed.version).toLowerCase();
      if (index.byName[nk]) { return index.byKey[index.byName[nk]]; }
    }
    var suffix = requiredBy ? ' (required by ' + requiredBy + ')' : '';
    var base = (parsed.kind && parsed.name) ? (parsed.kind + '/' + parsed.name) : parsed.name;
    var vers = index.versions[base];
    var msg;
    if (vers && vers.length) {
      var tags = [];
      for (var v = 0; v < vers.length; v++) { tags.push('@' + vers[v]); }
      msg = '"' + parsed.raw + '" 버전을 찾을 수 없습니다. 사용 가능한 버전: ' + tags.join(', ') +
        ' — 예: "' + base + '@' + vers[0] + '"' + suffix;
    } else if (!parsed.hasVersion && parsed.name) {
      var versBase = (parsed.kind && parsed.name) ? index.versions[parsed.kind + '/' + parsed.name] : null;
      if (versBase && versBase.length) {
        var t2 = [];
        for (var j = 0; j < versBase.length; j++) { t2.push('@' + versBase[j]); }
        msg = '"' + parsed.raw + '" 에는 버전이 고정돼 있지 않습니다. 가능한 버전: ' + t2.join(', ') +
          ' — 예: "' + base + '@' + versBase[0] + '"' + suffix;
      } else {
        var hint = suggestionsFor(index, parsed.name);
        msg = '"' + parsed.raw + '" 에셋 ID를 찾을 수 없습니다.' +
          (hint.length ? ' 비슷한 ID: ' + hint.join(', ') : '') + suffix;
      }
    } else {
      var hint2 = suggestionsFor(index, parsed.name);
      msg = '"' + parsed.raw + '" 에셋 ID를 찾을 수 없습니다.' +
        (hint2.length ? ' 비슷한 ID: ' + hint2.join(', ') : ' 카탈로그(data/graphics.json · data/audio.json)를 확인하세요.') + suffix;
    }
    throw new StudioLoaderError('ASSET_NOT_FOUND', msg, { ref: parsed.raw, requiredBy: requiredBy || null });
  }

  /* ---------- 의존성 수집 ---------- */
  function collectDepRefs(entry) {
    var refs = [], seen = {};
    function add(v) {
      if (typeof v === 'string' && v.trim() && !seen[v.trim()]) {
        seen[v.trim()] = true;
        refs.push(v.trim());
      }
    }
    if (!entry || typeof entry !== 'object') { return refs; }
    if (Array.isArray(entry.deps)) {
      for (var i = 0; i < entry.deps.length; i++) { add(entry.deps[i]); }
    } else if (entry.deps && typeof entry.deps === 'object') {
      for (var k in entry.deps) { if (hasOwn.call(entry.deps, k)) { add(entry.deps[k]); } }
    }
    for (var j = 0; j < DEP_KEYS.length; j++) {
      var v = entry[DEP_KEYS[j]];
      if (Array.isArray(v)) { for (var n = 0; n < v.length; n++) { add(v[n]); } }
      else { add(v); }
    }
    return refs;
  }

  /* ---------- URL 처리 (URL API 없이 동작하는 최소 리졸버) ---------- */
  function normalizePath(path) {
    var lead = path.charAt(0) === '/';
    var parts = path.split('/');
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p || p === '.') { continue; }
      if (p === '..') {
        if (out.length && out[out.length - 1] !== '..') { out.pop(); }
        else if (!lead) { out.push('..'); }
      } else { out.push(p); }
    }
    return (lead ? '/' : '') + out.join('/');
  }

  function resolveUrl(rel, base) {
    rel = (rel === null || rel === undefined) ? '' : String(rel);
    if (/^[a-zA-Z][a-zA-Z0-9+.\-]*:/.test(rel)) { return rel; }
    if (!base) { return rel; }
    var m = /^([a-zA-Z][a-zA-Z0-9+.\-]*:\/\/[^\/]*)(.*)$/.exec(String(base));
    if (!m) { return rel; }
    var origin = m[1];
    var basePath = (m[2] || '/').split('#')[0].split('?')[0];
    var dir;
    if (basePath.charAt(basePath.length - 1) === '/') { dir = basePath; }
    else { dir = basePath.slice(0, basePath.lastIndexOf('/') + 1); }
    var joined = rel.charAt(0) === '/' ? rel : dir + rel;
    var normalized = normalizePath(joined);
    return origin + (normalized.charAt(0) === '/' ? normalized : '/' + normalized);
  }

  function dirUrl(url) {
    var s = String(url).split('#')[0].split('?')[0];
    return s.slice(0, s.lastIndexOf('/') + 1);
  }

  function rootFromCatalogUrl(catalogUrl) {
    var r = resolveUrl('../', catalogUrl);
    return r.charAt(r.length - 1) === '/' ? r : r + '/';
  }

  function joinBasePath(basePath, file) {
    if (!basePath) { return file; }
    var b = String(basePath);
    if (b.charAt(b.length - 1) !== '/') { b += '/'; }
    if (file.charAt(0) === '/') { return file; }
    return b + file;
  }

  /* ---------- 로더 인스턴스 ---------- */
  function inferMode(graphics, audio, manifest) {
    if (graphics && graphics.packaged === true) { return 'standalone'; }
    if (audio && audio.packaged === true) { return 'standalone'; }
    if (manifest && manifest.packaged === true) { return 'standalone'; }
    return 'studio';
  }

  function createLoader(opts) {
    opts = opts || {};
    var manifest = opts.manifest && typeof opts.manifest === 'object' ? opts.manifest : {};
    var graphics = opts.graphics && typeof opts.graphics === 'object' ? opts.graphics : {};
    var audio = opts.audio && typeof opts.audio === 'object' ? opts.audio : {};
    var mode = opts.mode && opts.mode !== 'auto' ? opts.mode : inferMode(graphics, audio, manifest);
    if (mode !== 'studio' && mode !== 'standalone') {
      throw new StudioLoaderError('BAD_OPTION', 'mode는 "studio" 또는 "standalone"이어야 합니다. (받은 값: ' + opts.mode + ')');
    }
    var basePath = opts.basePath || '';
    var rootUrl = opts.rootUrl ? (String(opts.rootUrl).charAt(String(opts.rootUrl).length - 1) === '/'
      ? String(opts.rootUrl) : String(opts.rootUrl) + '/') : null;

    var ctx = {
      manifest: manifest,
      graphics: graphics,
      audio: audio,
      mode: mode,
      basePath: basePath,
      rootUrl: rootUrl,
      manifestUrl: opts.manifestUrl || null,
      graphicsUrl: opts.graphicsUrl || null,
      audioUrl: opts.audioUrl || null,
      index: buildIndex(graphics, audio)
    };

    function locate(rec) {
      var rawFile = rec.entry.file;
      if (typeof rawFile !== 'string') { rawFile = ''; }
      rawFile = rawFile.replace(/^\.?\//, '');
      var file;
      if (ctx.mode === 'standalone') {
        file = rawFile; /* 패키지 루트 기준 내부 경로 */
      } else {
        file = joinBasePath(ctx.basePath, rawFile); /* 공용 풀 루트 기준 경로 */
      }
      var url = null;
      if (ctx.rootUrl && file) { url = resolveUrl(file, ctx.rootUrl); }
      return { file: file, url: url };
    }

    function buildNode(rec, role, stack) {
      var loc = locate(rec);
      var node = {
        role: role || null,
        ref: rec.ref,
        id: rec.entry.id !== undefined ? rec.entry.id : rec.ref,
        kind: rec.kind,
        category: rec.kind,
        name: rec.entry.name !== undefined ? rec.entry.name : rec.name,
        version: rec.entry.version !== undefined ? rec.entry.version : rec.version,
        versionTag: '@' + rec.version,
        file: loc.file,
        url: loc.url,
        origin: ctx.mode === 'standalone' ? 'standalone-package' : 'shared-pool',
        mode: ctx.mode,
        depRefs: collectDepRefs(rec.entry),
        deps: [],
        entry: rec.entry
      };
      for (var i = 0; i < node.depRefs.length; i++) {
        var dref = node.depRefs[i];
        var drec = lookupRef(ctx.index, dref, rec.ref);
        if (drec.key === rec.key || stack.indexOf(drec.key) >= 0) {
          node.deps.push({ ref: drec.ref, cycle: true, file: locate(drec).file });
          continue;
        }
        node.deps.push(buildNode(drec, null, stack.concat([drec.key])));
      }
      return node;
    }

    var loader = {
      version: VERSION,
      mode: ctx.mode,
      manifest: manifest,
      graphics: graphics,
      audio: audio,
      manifestUrl: ctx.manifestUrl,
      graphicsUrl: ctx.graphicsUrl,
      audioUrl: ctx.audioUrl,
      rootUrl: ctx.rootUrl,
      basePath: ctx.basePath,
      gameId: (manifest.game && manifest.game.id) || manifest.id || '(unknown)',
      gameTitle: (manifest.game && manifest.game.title) || manifest.title || '',
      errorClass: StudioLoaderError
    };

    loader.listSlots = function () {
      var slots = loader.manifest && loader.manifest.slots;
      return slots && typeof slots === 'object' ? Object.keys(slots) : [];
    };

    loader.slotRef = function (role) {
      var slots = loader.manifest && loader.manifest.slots;
      if (!slots || typeof slots !== 'object' || !hasOwn.call(slots, role)) {
        var avail = loader.listSlots();
        throw new StudioLoaderError('SLOT_NOT_FOUND',
          '슬롯 "' + role + '" 이(가) manifest.json(게임: ' + loader.gameId + ')의 slots에 없습니다. ' +
          '정의된 슬롯(' + avail.length + '): ' + (avail.length ? avail.join(', ') : '(없음)') +
          '. manifest.json의 slots에 "' + role + '": "<category>/<name>@<version>" 를 추가하세요.',
          { role: role, available: avail });
      }
      var ref = slots[role];
      if (typeof ref !== 'string' || !ref.trim()) {
        throw new StudioLoaderError('BAD_MANIFEST',
          'slots.' + role + ' 값이 "category/name@version" 문자열이어야 합니다. (받은 값: ' + JSON.stringify(ref) + ')');
      }
      return ref.trim();
    };

    loader.slot = function (role) {
      var ref = loader.slotRef(role);
      return loader.resolve(ref, role);
    };

    loader.has = function (ref) {
      try { lookupRef(ctx.index, ref); return true; } catch (e) { return false; }
    };

    loader.resolve = function (ref, role) {
      if (typeof ref !== 'string' || !ref.trim()) {
        throw new StudioLoaderError('INVALID_REF', '에셋 참조는 "category/name@version" 문자열이어야 합니다. (받은 값: ' + JSON.stringify(ref) + ')');
      }
      var rec;
      try {
        rec = lookupRef(ctx.index, ref.trim(), null);
      } catch (err) {
        if (ctx.mode === 'standalone' && err && err.code === 'ASSET_NOT_FOUND') {
          throw new StudioLoaderError(err.code, err.message + ' — standalone 패키지에는 이 게임의 slots·deps로 추출된 에셋만 들어 있습니다.', err.details);
        }
        throw err;
      }
      return buildNode(rec, role || null, [rec.key]);
    };

    /* 전이 의존성 평탄 목록(BFS · 순환 방지) — ref 문자열 배열 */
    loader.depsOf = function (ref) {
      var rec = lookupRef(ctx.index, ref, null);
      var out = [], visited = {}, queue = [];
      visited[rec.key] = true;
      queue.push(rec);
      while (queue.length) {
        var cur = queue.shift();
        var refs = collectDepRefs(cur.entry);
        for (var i = 0; i < refs.length; i++) {
          var d = lookupRef(ctx.index, refs[i], cur.ref);
          if (visited[d.key]) { continue; }
          visited[d.key] = true;
          out.push(d.ref);
          queue.push(d);
        }
      }
      return out;
    };

    loader.allRefs = function () { return ctx.index.allRefs.slice(); };

    return loader;
  }

  /* ---------- 비동기 init ---------- */
  function loadJson(fetchFn, url) {
    return new Promise(function (resolve, reject) {
      if (!fetchFn) {
        reject(new StudioLoaderError('NO_FETCH', 'fetch를 사용할 수 없습니다. init({ fetch }) 또는 create({ manifest, graphics, audio })를 쓰세요.'));
        return;
      }
      var p;
      try { p = fetchFn(url); } catch (e) { reject(e); return; }
      Promise.resolve(p).then(function (res) {
        if (!res || res.ok === false) {
          var st = res && res.status ? res.status : 'error';
          throw new StudioLoaderError('LOAD_FAILED', 'JSON을 불러오지 못했습니다: ' + url + ' (' + st + ')');
        }
        return Promise.resolve(res.json());
      }).then(function (data) {
        resolve(data);
      }, function (err) {
        reject(err instanceof StudioLoaderError ? err : new StudioLoaderError('LOAD_FAILED', 'JSON 파싱 실패: ' + url + ' — ' + (err && err.message ? err.message : err)));
      });
    });
  }

  function discoverCatalog(fetchFn, manifestUrl, fileName, base) {
    var candidates = ['../../data/' + fileName, '../data/' + fileName, './data/' + fileName, 'data/' + fileName];
    var i = 0;
    function next(lastErr) {
      if (i >= candidates.length) {
        return Promise.reject(lastErr || new StudioLoaderError('LOAD_FAILED', fileName + ' 을(를) 찾지 못했습니다 (manifest: ' + manifestUrl + ')'));
      }
      var rel = candidates[i++];
      var url = manifestUrl ? resolveUrl(rel, manifestUrl) : resolveUrl(rel, base);
      return loadJson(fetchFn, url).then(function (data) {
        return { data: data, url: url };
      }, function (err) {
        return next(err);
      });
    }
    return next(null);
  }

  function init(options) {
    var opts = options || {};
    return new Promise(function (resolve, reject) {
      try {
        var fetchFn = opts.fetch || (typeof fetch === 'function' ? fetch : null);
        var base = opts.baseUrl ||
          (typeof document !== 'undefined' && document && document.baseURI) ||
          (typeof location !== 'undefined' && location && location.href) || '';
        var manifestUrl = opts.manifestUrl ? resolveUrl(opts.manifestUrl, base) : null;
        var manifestP = opts.manifest ? Promise.resolve(opts.manifest)
          : (manifestUrl ? loadJson(fetchFn, manifestUrl)
            : Promise.reject(new StudioLoaderError('BAD_OPTION', 'init({ manifestUrl }) 또는 init({ manifest }) 중 하나가 필요합니다.')));

        manifestP.then(function (manifest) {
          var gP = opts.graphics ? Promise.resolve({ data: opts.graphics, url: opts.graphicsUrl ? resolveUrl(opts.graphicsUrl, base) : null })
            : opts.graphicsUrl ? loadJson(fetchFn, resolveUrl(opts.graphicsUrl, base)).then(function (d) { return { data: d, url: resolveUrl(opts.graphicsUrl, base) }; })
              : discoverCatalog(fetchFn, manifestUrl, 'graphics.json', base);
          var aP = opts.audio ? Promise.resolve({ data: opts.audio, url: opts.audioUrl ? resolveUrl(opts.audioUrl, base) : null })
            : opts.audioUrl ? loadJson(fetchFn, resolveUrl(opts.audioUrl, base)).then(function (d) { return { data: d, url: resolveUrl(opts.audioUrl, base) }; })
              : discoverCatalog(fetchFn, manifestUrl, 'audio.json', base);
          return Promise.all([gP, aP]).then(function (pair) {
            var g = pair[0], a = pair[1];
            var rootUrl = opts.rootUrl || null;
            if (!rootUrl) {
              if (g.url) { rootUrl = rootFromCatalogUrl(g.url); }
              else if (a.url) { rootUrl = rootFromCatalogUrl(a.url); }
            }
            var loader = createLoader({
              manifest: manifest, graphics: g.data, audio: a.data,
              mode: opts.mode, basePath: opts.basePath, rootUrl: rootUrl,
              manifestUrl: manifestUrl, graphicsUrl: g.url, audioUrl: a.url
            });
            resolve(loader);
          });
        }).catch(reject);
      } catch (err) {
        reject(err);
      }
    });
  }

  var StudioLoader = {
    version: VERSION,
    StudioLoaderError: StudioLoaderError,
    init: init,
    create: createLoader,
    parseRef: parseRef,
    normalizeVersion: normalizeVersion,
    resolveUrl: resolveUrl
  };

  return StudioLoader;
});
