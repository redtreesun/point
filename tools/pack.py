#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""tools/pack.py — redtreesun/point 3D 스튜디오 독립 릴리즈 추출기 v1.0.0

게임 폴더의 manifest.json `slots`(역할 → "category/name@version")와 선택적
`extraAssets[]`에 **현재 꽂혀 있는 에셋**만 골라, 각 에셋의 deps[](및 material ·
lighting · fx · engine 필드)를 BFS로 재귀 추적해 필요한 파일만 ZIP으로 묶는다.
교체 전 빠진 에셋·다른 게임 에셋·미사용 카탈로그 엔트리는 0개 포함된다.

사용법:
    python3 tools/pack.py <manifest_path> [--repo .] [--out <zip_path>] [--dry-run] [--json]

ZIP 구성:
    게임 폴더 파일 전부 (index.html, manifest.json, 게임 코드 …)   ← ZIP 루트
    engine/studio-loader.v1.js
    data/graphics.json   (포함된 그래픽 엔트리만 남긴 경량 카탈로그 · packaged:true)
    data/audio.json      (포함된 사운드 엔트리만 남긴 경량 카탈로그 · packaged:true)
    assets/...           (실제 포함된 에셋 파일만)
    release.json         (포함 목록 · 의존성 · 크기 · sha256 · 제외 목록)

Python 3 표준 라이브러리만 사용. 종료 코드: 0 성공 · 2 참조/파일 오류 · 1 사용법 오류.
규격: docs3d/ARCHITECTURE.md 「공용 에셋 풀 + 슬롯 매핑 + 독립 릴리즈 추출」
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import sys
import zipfile
import zlib
from collections import OrderedDict, defaultdict, deque

VERSION = "1.0.0"
LOADER_REL = "engine/studio-loader.v1.js"
DEFAULT_CATALOGS = ("data/graphics.json", "data/audio.json")

GRAPHICS_TABLES = OrderedDict([
    ("models", "model"),
    ("materials", "material"),
    ("lighting", "lighting"),
    ("fx", "fx"),
])
AUDIO_TABLES = OrderedDict([
    ("engines", "engine"),
    ("bgm", "bgm"),
    ("sfx", "sfx"),
])

KIND_ALIASES = {
    "model": "model", "models": "model",
    "material": "material", "materials": "material", "mat": "material",
    "lighting": "lighting", "light": "lighting", "lights": "lighting",
    "fx": "fx", "effect": "fx", "effects": "fx",
    "engine": "engine", "engines": "engine", "eng": "engine",
    "bgm": "bgm",
    "sfx": "sfx", "sound": "sfx", "sounds": "sfx",
}
KIND_PREFIX = {
    "model": "mdl-", "material": "mat-", "lighting": "lgt-", "fx": "fx-",
    "engine": "eng-", "bgm": "bgm-", "sfx": "sfx-",
}
DEP_KEYS = ("material", "materials", "lighting", "lightings", "fx", "engine", "bgm", "sfx")
STORED_EXT = {".zip", ".glb", ".gltf", ".png", ".jpg", ".jpeg", ".webp", ".ogg", ".mp3",
              ".m4a", ".wav", ".aac", ".woff", ".woff2"}
DROP_CATALOG_KEYS = ("schemaExample", "entryFields", "manifestTemplate")
ZIP_DATE = (2026, 1, 1, 0, 0, 0)


# --------------------------------------------------------------------------- 참조 파싱
def norm_version(v) -> str:
    if v is None:
        return ""
    s = str(v).strip().lower()
    return s[1:] if s.startswith("v") else s


def split_ref(ref) -> dict:
    raw = str("" if ref is None else ref).strip()
    at = raw.rfind("@")
    if at >= 0:
        body, ver_raw = raw[:at], raw[at + 1:]
    else:
        body, ver_raw = raw, ""
    segs = [s for s in body.split("/") if s]
    domain = None
    kind = None
    name = ""
    if len(segs) >= 3 and segs[0].lower() in ("graphics", "audio"):
        domain = segs[0].lower()
        kind = KIND_ALIASES.get(segs[1].lower())
        name = "/".join(segs[2:])
    elif len(segs) >= 2 and segs[0].lower() in KIND_ALIASES:
        kind = KIND_ALIASES[segs[0].lower()]
        name = "/".join(segs[1:])
    else:
        name = "/".join(segs)
    return {
        "raw": raw, "domain": domain, "kind": kind, "name": name,
        "version": norm_version(ver_raw), "has_version": at >= 0 and ver_raw != "",
    }


def strip_prefix(kind, name: str) -> str:
    p = KIND_PREFIX.get(kind or "")
    if p and name and name.lower().startswith(p):
        return name[len(p):]
    return name


# --------------------------------------------------------------------------- 카탈로그 인덱스
class AssetRecord:
    __slots__ = ("key", "ref", "kind", "domain", "table", "name", "version", "entry")

    def __init__(self, key, ref, kind, domain, table, name, version, entry):
        self.key = key
        self.ref = ref
        self.kind = kind
        self.domain = domain
        self.table = table
        self.name = name
        self.version = version
        self.entry = entry

    @property
    def file(self) -> str:
        f = self.entry.get("file")
        return f if isinstance(f, str) else ""


def build_index(graphics: dict, audio: dict) -> dict:
    index = {
        "by_key": {}, "raw_ids": {}, "by_name": {},
        "versions": defaultdict(list), "all_refs": [], "all_records": [],
    }
    for domain, catalog, tables in (("graphics", graphics, GRAPHICS_TABLES),
                                    ("audio", audio, AUDIO_TABLES)):
        if not isinstance(catalog, dict):
            continue
        for table, kind in tables.items():
            arr = catalog.get(table)
            if not isinstance(arr, list):
                continue
            for entry in arr:
                if not isinstance(entry, dict):
                    continue
                raw_id = str(entry.get("id") or "").strip()
                p = split_ref(raw_id)
                name = p["name"] or raw_id
                if not name:
                    continue
                if p["has_version"]:
                    version = p["version"]
                else:
                    ev = entry.get("version")
                    version = norm_version(ev if ev is not None else "1")
                key = f"{kind}/{name}@{version}"
                rec = AssetRecord(key, key, kind, domain, table, name, version, entry)
                if key not in index["by_key"]:
                    index["by_key"][key] = rec
                    index["all_records"].append(rec)
                if raw_id:
                    index["raw_ids"][raw_id.lower()] = key
                index["raw_ids"][f"{domain}/{kind}/{name}@{version}".lower()] = key
                index["by_name"][f"{strip_prefix(kind, name)}@{version}".lower()] = key
                index["by_name"][f"{name}@{version}".lower()] = key
                base = f"{kind}/{name}"
                if version not in index["versions"][base]:
                    index["versions"][base].append(version)
                if key not in index["all_refs"]:
                    index["all_refs"].append(key)
    return index


def lookup_ref(index: dict, ref: str):
    p = split_ref(ref)
    if p["kind"] and p["name"] and p["has_version"]:
        key = f"{p['kind']}/{p['name']}@{p['version']}"
        if key in index["by_key"]:
            return index["by_key"][key]
    raw_key = p["raw"].lower()
    if raw_key in index["raw_ids"]:
        return index["by_key"][index["raw_ids"][raw_key]]
    if p["name"] and p["has_version"]:
        keys = []
        if p["kind"]:
            keys.append(f"{strip_prefix(p['kind'], p['name'])}@{p['version']}".lower())
        keys.append(f"{p['name']}@{p['version']}".lower())
        for nk in keys:
            if nk in index["by_name"]:
                return index["by_key"][index["by_name"][nk]]
    return None


def describe_missing(index: dict, ref: str) -> str:
    p = split_ref(ref)
    base = f"{p['kind']}/{p['name']}" if (p["kind"] and p["name"]) else p["name"]
    vers = index["versions"].get(base)
    if vers:
        tags = ", ".join("@" + v for v in vers)
        return f"버전을 찾을 수 없음 — 사용 가능한 버전: {tags} (예: \"{base}@{vers[0]}\")"
    needle = (p["name"] or "").lower()
    hits = []
    if needle:
        for k in index["versions"]:
            if needle in k.lower() or k.split("/")[-1] in needle:
                hits.append(k)
            if len(hits) >= 5:
                break
    if hits:
        return "에셋 ID를 찾을 수 없음 — 비슷한 ID: " + ", ".join(hits)
    return "에셋 ID를 찾을 수 없음 — data/graphics.json · data/audio.json 카탈로그에 없음"


def collect_dep_refs(entry: dict) -> list:
    refs, seen = [], set()

    def add(v):
        if isinstance(v, str) and v.strip() and v.strip() not in seen:
            seen.add(v.strip())
            refs.append(v.strip())

    if not isinstance(entry, dict):
        return refs
    deps = entry.get("deps")
    if isinstance(deps, list):
        for d in deps:
            add(d)
    elif isinstance(deps, dict):
        for d in deps.values():
            add(d)
    for k in DEP_KEYS:
        v = entry.get(k)
        if isinstance(v, list):
            for d in v:
                add(d)
        else:
            add(v)
    return refs


# --------------------------------------------------------------------------- pack
def _read_json(path: str):
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def _dump_json(obj) -> bytes:
    return (json.dumps(obj, ensure_ascii=False, indent=2) + "\n").encode("utf-8")


def _sha256(path: str) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def _safe_rel(rel: str):
    """저장소 루트 기준 상대 경로인지 검사. 아니면 None."""
    if not isinstance(rel, str) or not rel.strip():
        return None
    rel = rel.replace("\\", "/")
    while rel.startswith("./"):
        rel = rel[2:]
    if not rel or rel.startswith("/") or (len(rel) > 1 and rel[1] == ":"):
        return None
    parts = rel.split("/")
    if any(p in ("", "..") for p in parts):
        return None
    return rel


def _walk_game_files(game_dir: str):
    out = []
    for root, dirs, files in os.walk(game_dir):
        dirs[:] = sorted(d for d in dirs if not d.startswith(".") and d not in ("__pycache__", "node_modules"))
        for fn in sorted(files):
            if fn.startswith(".") or fn.endswith((".zip", ".pyc")):
                continue
            full = os.path.join(root, fn)
            arc = os.path.relpath(full, game_dir).replace(os.sep, "/")
            out.append((arc, full))
    out.sort(key=lambda x: x[0])
    return out


def plan_pack(manifest_path: str, repo: str, out_path: str = None) -> dict:
    """에셋·파일 계획을 세우고 결과 보고서(dict)를 돌려준다. ZIP은 쓰지 않는다."""
    repo = os.path.abspath(repo)
    manifest_path = os.path.abspath(manifest_path)
    errors = []
    warnings = []

    result = {
        "ok": False, "errors": errors, "warnings": warnings,
        "repo": repo, "manifestPath": manifest_path, "manifestRel": None,
        "game": {}, "slots": OrderedDict(), "extraAssets": [],
        "included": [], "excluded": [], "zipEntries": [], "totalBytes": 0,
        "zipEstimate": None, "outPath": out_path, "zipBytes": None,
        "loader": None, "catalogs": {},
    }

    if not os.path.isfile(manifest_path):
        errors.append({"code": "MANIFEST_NOT_FOUND", "message": f"manifest.json 이 없습니다: {manifest_path}"})
        return result
    try:
        manifest = _read_json(manifest_path)
    except Exception as e:  # noqa: BLE001
        errors.append({"code": "INVALID_MANIFEST", "message": f"manifest.json 파싱 실패: {manifest_path} — {e}"})
        return result
    if not isinstance(manifest, dict):
        errors.append({"code": "INVALID_MANIFEST", "message": "manifest.json 최상위는 JSON 객체여야 합니다."})
        return result

    manifest_rel = os.path.relpath(manifest_path, repo).replace(os.sep, "/")
    result["manifestRel"] = manifest_rel
    game_dir = os.path.dirname(manifest_path)
    game_dir_name = os.path.basename(game_dir)
    game_meta = manifest.get("game") if isinstance(manifest.get("game"), dict) else {}
    game_id = game_meta.get("id") or manifest.get("id") or game_dir_name
    game_title = game_meta.get("title") or manifest.get("title") or ""
    game_version = game_meta.get("version") or manifest.get("version") or ""
    result["game"] = {"id": game_id, "title": game_title, "version": game_version, "dir": game_dir_name}

    slots = manifest.get("slots", {})
    if not isinstance(slots, dict):
        errors.append({"code": "INVALID_MANIFEST", "message": "manifest.slots 는 { \"역할\": \"category/name@version\" } 객체여야 합니다."})
        slots = {}
    extra = manifest.get("extraAssets", [])
    if not isinstance(extra, list):
        errors.append({"code": "INVALID_MANIFEST", "message": "manifest.extraAssets 는 문자열 배열이어야 합니다."})
        extra = []
    result["slots"] = OrderedDict(slots.items())
    result["extraAssets"] = list(extra)

    # 카탈로그 로드
    catalogs = {}
    for rel in DEFAULT_CATALOGS:
        p = os.path.join(repo, rel)
        if not os.path.isfile(p):
            errors.append({"code": "CATALOG_NOT_FOUND", "message": f"카탈로그가 없습니다: {rel} (repo: {repo})"})
            continue
        try:
            catalogs[rel] = _read_json(p)
        except Exception as e:  # noqa: BLE001
            errors.append({"code": "INVALID_CATALOG", "message": f"카탈로그 파싱 실패: {rel} — {e}"})
    if errors:
        return result
    graphics = catalogs["data/graphics.json"]
    audio = catalogs["data/audio.json"]
    index = build_index(graphics, audio)

    # 로더 파일 확인
    loader_path = os.path.join(repo, LOADER_REL)
    if not os.path.isfile(loader_path):
        errors.append({"code": "MISSING_ENGINE", "message": f"공용 로더가 없습니다: {LOADER_REL}"})

    # ---- BFS: slots + extraAssets → deps 재귀 추적 ----
    included = OrderedDict()      # key -> {"record": AssetRecord, "requiredBy": [str]}
    queue = deque()
    for role, ref in slots.items():
        if not isinstance(ref, str) or not ref.strip():
            errors.append({"code": "INVALID_REF", "message": f"slot '{role}' 값이 비어 있거나 문자열이 아닙니다: {ref!r}"})
            continue
        queue.append((f"slot '{role}'", ref.strip()))
    for i, ref in enumerate(extra):
        if not isinstance(ref, str) or not ref.strip():
            errors.append({"code": "INVALID_REF", "message": f"extraAssets[{i}] 값이 비어 있거나 문자열이 아닙니다: {ref!r}"})
            continue
        queue.append((f"extraAssets[{i}]", ref.strip()))

    visited = set()
    while queue:
        origin, ref = queue.popleft()
        rec = lookup_ref(index, ref)
        if rec is None:
            errors.append({
                "code": "MISSING_ASSET",
                "message": f"{origin} → \"{ref}\" — {describe_missing(index, ref)}",
            })
            continue
        if rec.key in visited:
            continue
        visited.add(rec.key)
        included[rec.key] = {"record": rec, "requiredBy": [origin]}
        for dep in collect_dep_refs(rec.entry):
            queue.append((f"deps of {rec.ref}", dep))

    # ---- 파일 확인 ----
    for key, item in included.items():
        rec = item["record"]
        rel = _safe_rel(rec.file)
        if rel is None:
            errors.append({"code": "MISSING_FILE", "message": f"{rec.ref} 엔트리에 file 경로가 없거나 잘못됐습니다: {rec.file!r}"})
            continue
        full = os.path.join(repo, rel)
        if not os.path.isfile(full):
            errors.append({"code": "MISSING_FILE", "message": f"{rec.ref} 파일이 없습니다: {rel}"})
            continue
        item["file"] = rel
        item["abs"] = full
        item["bytes"] = os.path.getsize(full)

    if errors:
        return result

    # ---- 포함/제외 목록 ----
    included_keys = set(included.keys())
    included_list = []
    for key, item in included.items():
        rec = item["record"]
        included_list.append({
            "ref": rec.ref, "kind": rec.kind, "file": item["file"], "bytes": item["bytes"],
            "deps": collect_dep_refs(rec.entry), "requiredBy": item["requiredBy"],
        })
    result["included"] = included_list
    result["excluded"] = [r.ref for r in index["all_records"] if r.key not in included_keys]

    # ---- ZIP 엔트리 계획 ----
    entries = OrderedDict()  # arcname -> dict(bytes=..., source=..., kind=...)

    game_files = _walk_game_files(game_dir)
    for arc, full in game_files:
        entries[arc] = {"source": full, "bytes": os.path.getsize(full), "kind": "game"}

    if os.path.isfile(loader_path):
        entries[LOADER_REL] = {"source": loader_path, "bytes": os.path.getsize(loader_path), "kind": "engine"}

    # 필터링 카탈로그
    kept_entry_ids = {id(item["record"].entry) for item in included.values()}
    packaged_for = {"game": game_id, "title": game_title, "version": game_version,
                    "generator": "tools/pack.py", "generatorVersion": VERSION}

    def filter_catalog(cat: dict, tables) -> dict:
        out = OrderedDict()
        for k, v in cat.items():
            if k in DROP_CATALOG_KEYS:
                continue
            out[k] = v
        out["packaged"] = True
        out["packagedFor"] = packaged_for
        for table in tables:
            arr = cat.get(table) if isinstance(cat.get(table), list) else []
            out[table] = [e for e in arr if isinstance(e, dict) and id(e) in kept_entry_ids]
        return out

    fg = filter_catalog(graphics, GRAPHICS_TABLES.keys())
    fa = filter_catalog(audio, AUDIO_TABLES.keys())
    entries["data/graphics.json"] = {"bytes_data": _dump_json(fg), "kind": "catalog"}
    entries["data/audio.json"] = {"bytes_data": _dump_json(fa), "kind": "catalog"}

    for item in sorted(included.values(), key=lambda it: it["record"].ref):
        arc = item["file"]
        if arc in entries:
            errors.append({"code": "PATH_COLLISION", "message": f"ZIP 내 경로 충돌: {arc} (게임 파일과 에셋 파일)"})
            continue
        entries[arc] = {"source": item["abs"], "bytes": item["bytes"], "kind": "asset"}

    release_meta = {
        "schema": "point-3d-release",
        "generator": "tools/pack.py",
        "generatorVersion": VERSION,
        "game": {"id": game_id, "title": game_title, "version": game_version},
        "manifest": manifest_rel,
        "loader": LOADER_REL,
        "slots": dict(slots),
        "extraAssets": list(extra),
        "assets": [
            {"ref": a["ref"], "kind": a["kind"], "file": a["file"], "bytes": a["bytes"],
             "sha256": _sha256(included[a["ref"]]["abs"]), "deps": a["deps"]}
            for a in included_list
        ],
        "excludedFromCatalog": result["excluded"],
    }
    entries["release.json"] = {"bytes_data": _dump_json(release_meta), "kind": "meta"}

    if errors:
        return result

    # ---- 목록/용량 확정 ----
    zip_entries = []
    total = 0
    by_kind = defaultdict(int)
    for arc in sorted(entries.keys()):
        e = entries[arc]
        size = len(e["bytes_data"]) if "bytes_data" in e else e["bytes"]
        total += size
        by_kind[e["kind"]] += 1
        zip_entries.append({"arcname": arc, "kind": e["kind"], "bytes": size,
                            "source": e.get("source"), "bytes_data": e.get("bytes_data")})
    result["zipEntries"] = zip_entries
    result["totalBytes"] = total
    result["byKind"] = dict(by_kind)

    if out_path is None:
        out_path = os.path.join(repo, "dist", f"{game_dir_name}-release.zip")
    result["outPath"] = out_path
    result["loader"] = LOADER_REL
    result["catalogs"] = {"graphics": fg, "audio": fa}
    result["_manifest"] = manifest
    result["_entries"] = entries
    result["_included"] = included
    result["ok"] = True
    return result


def estimate_zip_size(result: dict) -> int:
    est = 0
    for e in result["zipEntries"]:
        if e["bytes_data"] is not None:
            data = e["bytes_data"]
        else:
            with open(e["source"], "rb") as f:
                data = f.read()
        ext = os.path.splitext(e["arcname"])[1].lower()
        if ext in STORED_EXT:
            est += len(data) + 60
            continue
        try:
            comp = zlib.compress(data, 6)
            est += min(len(data), len(comp)) + 60
        except Exception:  # noqa: BLE001
            est += len(data) + 60
    return est


def write_zip(result: dict) -> int:
    out_path = result["outPath"]
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    entries = result["_entries"]
    with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for arc in sorted(entries.keys()):
            e = entries[arc]
            if "bytes_data" in e:
                data = e["bytes_data"]
            else:
                with open(e["source"], "rb") as f:
                    data = f.read()
            ext = os.path.splitext(arc)[1].lower()
            zi = zipfile.ZipInfo(arc, date_time=ZIP_DATE)
            zi.compress_type = zipfile.ZIP_STORED if ext in STORED_EXT else zipfile.ZIP_DEFLATED
            zi.external_attr = 0o644 << 16
            zf.writestr(zi, data)
    result["zipBytes"] = os.path.getsize(out_path)
    return result["zipBytes"]


# --------------------------------------------------------------------------- 출력
def _human(n: int) -> str:
    if n < 1024:
        return f"{n} B"
    if n < 1024 * 1024:
        return f"{n / 1024:.1f} KB"
    return f"{n / (1024 * 1024):.2f} MB"


def format_report(result: dict, dry_run: bool) -> str:
    lines = []
    lines.append(f"== pack.py {VERSION} · {'dry-run' if dry_run else 'pack'} ==")
    if result.get("manifestRel"):
        lines.append(f"repo      {result['repo']}")
        lines.append(f"manifest  {result['manifestRel']}")
    g = result.get("game") or {}
    if g:
        entry = ""
        m = result.get("_manifest") or {}
        gm = m.get("game") if isinstance(m.get("game"), dict) else {}
        if gm.get("entry"):
            entry = f"  entry={gm['entry']}"
        lines.append(f"game      {g.get('id')}  \"{g.get('title')}\"  v{g.get('version')}{entry}")
    lines.append("")

    if result.get("slots"):
        lines.append(f"[슬롯 slots] {len(result['slots'])}")
        for role, ref in result["slots"].items():
            lines.append(f"  {role:<16} -> {ref}")
    if result.get("extraAssets"):
        lines.append(f"[추가 에셋 extraAssets] {len(result['extraAssets'])}")
        for ref in result["extraAssets"]:
            lines.append(f"  {ref}")
    lines.append("")

    inc = result.get("included") or []
    lines.append(f"[포함 에셋 included] {len(inc)}")
    for a in inc:
        deps = ("  deps: " + ", ".join(a["deps"])) if a["deps"] else ""
        lines.append(f"  {a['ref']:<34} {_human(a['bytes']):>9}  {a['file']}{deps}")
    if not inc:
        lines.append("  (없음)")
    lines.append("")

    exc = result.get("excluded") or []
    lines.append(f"[제외 에셋 excluded — slots·deps에서 참조 안 함] {len(exc)}")
    for ref in exc:
        lines.append(f"  {ref}")
    if not exc:
        lines.append("  (없음)")
    lines.append("")

    if result.get("ok"):
        entries = result["zipEntries"]
        est = result.get("zipEstimate")
        lines.append(f"[파일 구성 files] {len(entries)}개 · {_human(result['totalBytes'])}"
                     + (f"  (ZIP 예상 {_human(est)})" if est is not None else ""))
        lines.append("  " + " · ".join(f"{k} {v}" for k, v in sorted(result.get("byKind", {}).items())))
        lines.append("")

    if result.get("errors"):
        for err in result["errors"]:
            lines.append(f"[ERROR] {err['code']}  {err['message']}")
        lines.append(f"[FAIL] 오류 {len(result['errors'])}개 — ZIP을 만들지 않았습니다.")
        return "\n".join(lines)

    lines.append("[검증 checks]")
    lines.append("  ✓ 모든 slot·extraAssets·deps 참조 해석됨")
    lines.append("  ✓ 참조된 에셋 파일 모두 존재")
    lines.append("")
    if dry_run:
        lines.append(f"[OK] dry-run 완료 — ZIP은 만들지 않았습니다. (out 예정: {result['outPath']})")
    else:
        lines.append(f"[OK] ZIP 생성: {result['outPath']} — {len(result['zipEntries'])} files, {_human(result['zipBytes'])}")
    return "\n".join(lines)


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(
        prog="pack.py",
        description="manifest.json slots에 현재 꽂힌 에셋과 deps만 추출해 독립 실행 ZIP을 만든다.")
    ap.add_argument("manifest_path", help="게임 폴더의 manifest.json 경로")
    ap.add_argument("--repo", default=".", help="redtreesun/point 저장소 루트 (기본: .)")
    ap.add_argument("--out", default=None, help="출력 ZIP 경로 (기본: <repo>/dist/<게임폴더>-release.zip)")
    ap.add_argument("--dry-run", action="store_true", help="ZIP을 만들지 않고 포함/제외·용량·오류만 출력")
    ap.add_argument("--json", action="store_true", help="기계 판독용 JSON 보고서 출력")
    args = ap.parse_args(argv)

    result = plan_pack(args.manifest_path, args.repo, args.out)
    dry_run = bool(args.dry_run)

    if result["ok"]:
        try:
            result["zipEstimate"] = estimate_zip_size(result)
        except Exception:  # noqa: BLE001
            result["zipEstimate"] = None
        if not dry_run:
            try:
                write_zip(result)
            except Exception as e:  # noqa: BLE001
                result["ok"] = False
                result["errors"].append({"code": "ZIP_WRITE_FAILED", "message": str(e)})

    if args.json:
        out = {k: v for k, v in result.items() if not k.startswith("_")}
        print(json.dumps(out, ensure_ascii=False, indent=2, default=str))
    else:
        text = format_report(result, dry_run)
        stream = sys.stdout if result["ok"] else sys.stderr
        print(text, file=stream)

    if not result["ok"]:
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
