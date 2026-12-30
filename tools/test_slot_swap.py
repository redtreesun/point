#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""tools/test_slot_swap.py — 공용 에셋 풀 + 슬롯 매핑 + 독립 릴리즈 추출 자동 검증

임시 디렉터리(tempfile)에 가짜 저장소를 만들어 실행한다. 저장소에는 더미 에셋을 남기지 않는다.

검증 항목:
  1. pack.py manifest A(boss=model/villain-05@1) → villain-05·armor-dark·roar-05 포함, villain-07·armor-gold·roar-07 제외
  2. manifest만 B(boss=model/villain-07@1)로 교체(게임 코드 0줄 수정) → 07 세트 포함, 05 세트 제외
  3. --dry-run → ZIP 미생성, 포함/제외/파일 수/용량 출력
  4. 없는 에셋 ID / 없는 버전 → MISSING_ASSET 실패 코드 + 명확한 메시지
  5. 카탈로그엔 있으나 파일이 없는 에셋 → MISSING_FILE
  6. 순환 의존 A→B→A(+자기 참조) → 무한루프 없이 1회씩 포함
  7. engine/studio-loader.v1.js — slot('boss') 스왑 · 버전 롤백 · standalone 모드 · 오류 메시지
     (quickjs 파이썬 모듈 또는 node 가 있으면 실행, 둘 다 없으면 SKIP)

사용법: python3 tools/test_slot_swap.py
종료 코드: 0 전 항목 PASS · 1 실패 있음
"""
from __future__ import annotations

import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.parse
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PACK = os.path.join(ROOT, "tools", "pack.py")
LOADER = os.path.join(ROOT, "engine", "studio-loader.v1.js")

RESULTS = []


def check(name, fn):
    try:
        detail = fn()
        RESULTS.append((name, True, detail or ""))
        print("PASS  " + name + (f" — {detail}" if detail else ""))
    except Exception as e:  # noqa: BLE001
        msg = str(e) if isinstance(e, AssertionError) else f"{type(e).__name__}: {e}"
        RESULTS.append((name, False, msg))
        print("FAIL  " + name + " — " + msg)


def require(cond, msg):
    if not cond:
        raise AssertionError(msg)


# --------------------------------------------------------------------------- 더미 저장소
def entry(eid, name, file_rel, deps=None, **extra):
    d = {
        "id": eid, "name": name, "version": 1, "file": file_rel,
        "deps": deps or [], "status": "ready",
        "changelog": [{"version": 1, "date": "2026-12-31", "note": "테스트 더미", "file": file_rel}],
    }
    d.update(extra)
    return d


GRAPHICS = {
    "schema": "point-3d-graphics", "version": "1.0", "updatedAt": "2026-12-31",
    "title": "3D 그래픽 데이터셋 (테스트 픽스처)", "description": "test fixture",
    "rules": {"assetFirst": "ID로만 참조"}, "paths": {"models": "assets/graphics/models/"},
    "models": [
        entry("model/villain-05@1", "악당 05", "assets/graphics/models/villain-05-v1.glb",
              ["material/armor-dark@1", "sfx/roar-05@1"], kind="model", category="character"),
        entry("model/villain-05@2", "악당 05 (v2)", "assets/graphics/models/villain-05-v2.glb",
              ["material/armor-dark@1", "sfx/roar-05@1"], kind="model", category="character"),
        entry("model/villain-07@1", "악당 07", "assets/graphics/models/villain-07-v1.glb",
              ["material/armor-gold@1", "audio/sfx/roar-07@1"], kind="model", category="character"),
        entry("model/loop-a@1", "순환 A", "assets/graphics/models/loop-a-v1.glb", ["model/loop-b@1"], kind="model"),
        entry("model/loop-b@1", "순환 B", "assets/graphics/models/loop-b-v1.glb",
              ["model/loop-a@1", "model/loop-b@1"], kind="model"),
        entry("model/ghost@1", "파일 없는 에셋", "assets/graphics/models/ghost-v1.glb", [], kind="model"),
    ],
    "materials": [
        entry("material/armor-dark@1", "어두운 갑옷", "assets/graphics/materials/armor-dark-v1.json", kind="material"),
        entry("material/armor-gold@1", "황금 갑옷", "assets/graphics/materials/armor-gold-v1.json", kind="material"),
    ],
    "lighting": [
        entry("lighting/night@1", "밤", "assets/graphics/lighting/night-v1.json", kind="lighting"),
    ],
    "fx": [
        entry("fx/smoke@1", "연기", "assets/graphics/fx/smoke-v1.json", kind="fx"),
    ],
    "schemaExample": {"note": "fixture"},
}

AUDIO = {
    "schema": "point-3d-audio", "version": "1.0", "updatedAt": "2026-12-31",
    "title": "3D 사운드 데이터셋 (테스트 픽스처)", "description": "test fixture",
    "rules": {"noClipping": "true peak -1 dBFS"}, "paths": {"engines": "assets/audio/engines/"},
    "engines": [
        entry("engine/synth@1", "몽환 신스", "assets/audio/engines/synth-v1.js", kind="engine"),
    ],
    "bgm": [
        entry("bgm/night-drive@1", "밤 드라이브", "assets/audio/bgm/night-drive-v1.js",
              ["engine/synth@1"], kind="bgm"),
    ],
    "sfx": [
        # 도메인 접두사가 붙은 ID 형식(audio/sfx/...)도 함께 검증
        entry("audio/sfx/roar-05@1", "포효 05", "assets/audio/sfx/roar-05-v1.js",
              ["audio/engine/synth@1"], kind="sfx"),
        entry("sfx/roar-07@1", "포효 07", "assets/audio/sfx/roar-07-v1.js",
              ["engine/synth@1"], kind="sfx"),
    ],
    "schemaExample": {"note": "fixture"},
}

MANIFEST_A = {
    "schema": "point-3d-game-manifest", "schemaVersion": 1,
    "game": {"id": "g-test-villain", "title": "악당 교체 테스트", "version": "1.0", "entry": "index.html"},
    "slots": {
        "boss": "model/villain-05@1",
        "bgm": "bgm/night-drive@1",
        "scene": "lighting/night@1",
        "fx": "fx/smoke@1",
    },
    "extraAssets": [],
}

MANIFEST_B = {
    "schema": "point-3d-game-manifest", "schemaVersion": 1,
    "game": {"id": "g-test-villain", "title": "악당 교체 테스트", "version": "1.0", "entry": "index.html"},
    "slots": {
        "boss": "model/villain-07@1",
        "bgm": "bgm/night-drive@1",
        "scene": "lighting/night@1",
        "fx": "fx/smoke@1",
    },
    "extraAssets": [],
}

GAME_JS = """// 게임 코드 — 실제 에셋 ID를 쓰지 않고 역할 이름만 부른다 (manifest 교체로 스왑).
async function boot() {
  var loader = await StudioLoader.init({ manifestUrl: './manifest.json' });
  var boss = loader.slot('boss');
  var bgm = loader.slot('bgm');
  return { boss: boss, bgm: bgm };
}
"""
GAME_HTML = """<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>악당 교체 테스트</title></head>
<body><script src="./engine/studio-loader.v1.js"></script><script src="./game.js"></script></body></html>
"""


def write(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    mode = "wb" if isinstance(data, bytes) else "w"
    with open(path, mode) as f:
        f.write(data)


def write_json(path, obj):
    write(path, json.dumps(obj, ensure_ascii=False, indent=2) + "\n")


def sha(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        h.update(f.read())
    return h.hexdigest()


def make_fixture(tmp):
    repo = os.path.join(tmp, "repo")
    write_json(os.path.join(repo, "data", "graphics.json"), GRAPHICS)
    write_json(os.path.join(repo, "data", "audio.json"), AUDIO)
    os.makedirs(os.path.join(repo, "engine"), exist_ok=True)
    shutil.copyfile(LOADER, os.path.join(repo, "engine", "studio-loader.v1.js"))

    asset_bytes = {
        "assets/graphics/models/villain-05-v1.glb": b"GLB-villain-05-v1-" + b"0" * 200,
        "assets/graphics/models/villain-05-v2.glb": b"GLB-villain-05-v2-" + b"2" * 200,
        "assets/graphics/models/villain-07-v1.glb": b"GLB-villain-07-v1-" + b"7" * 200,
        "assets/graphics/models/loop-a-v1.glb": b"GLB-loop-a-v1",
        "assets/graphics/models/loop-b-v1.glb": b"GLB-loop-b-v1",
        "assets/graphics/materials/armor-dark-v1.json": b'{"baseColor":"#111","roughness":0.4}',
        "assets/graphics/materials/armor-gold-v1.json": b'{"baseColor":"#d4a017","roughness":0.2}',
        "assets/graphics/lighting/night-v1.json": b'{"timeOfDay":"night"}',
        "assets/graphics/fx/smoke-v1.json": b'{"effectType":"particle"}',
        "assets/audio/engines/synth-v1.js": b"// synth engine v1",
        "assets/audio/bgm/night-drive-v1.js": b"// bgm night-drive v1",
        "assets/audio/sfx/roar-05-v1.js": b"// sfx roar-05 v1",
        "assets/audio/sfx/roar-07-v1.js": b"// sfx roar-07 v1",
    }
    for rel, data in asset_bytes.items():
        write(os.path.join(repo, rel), data)

    def game_dir(name, manifest):
        gd = os.path.join(repo, "games3d", name)
        write(os.path.join(gd, "index.html"), GAME_HTML)
        write(os.path.join(gd, "game.js"), GAME_JS)
        write_json(os.path.join(gd, "manifest.json"), manifest)
        return gd

    main_gd = game_dir("g-test-villain", MANIFEST_A)

    bad_missing = json.loads(json.dumps(MANIFEST_A))
    bad_missing["game"]["id"] = "g-test-missing"
    bad_missing["slots"]["boss"] = "model/villain-99@1"
    game_dir("g-test-missing", bad_missing)

    bad_version = json.loads(json.dumps(MANIFEST_A))
    bad_version["game"]["id"] = "g-test-badver"
    bad_version["slots"]["boss"] = "model/villain-05@9"
    game_dir("g-test-badver", bad_version)

    ghost = json.loads(json.dumps(MANIFEST_A))
    ghost["game"]["id"] = "g-test-ghost"
    ghost["slots"]["boss"] = "model/ghost@1"
    game_dir("g-test-ghost", ghost)

    cycle = {
        "schema": "point-3d-game-manifest", "schemaVersion": 1,
        "game": {"id": "g-test-cycle", "title": "순환 의존 테스트", "version": "1.0", "entry": "index.html"},
        "slots": {"a": "model/loop-a@1"},
        "extraAssets": [],
    }
    game_dir("g-test-cycle", cycle)

    return repo, main_gd


# --------------------------------------------------------------------------- pack 실행 도우미
def run_pack(repo, manifest_path, out=None, dry=False, timeout=30):
    cmd = [sys.executable, PACK, manifest_path, "--repo", repo]
    if out:
        cmd += ["--out", out]
    if dry:
        cmd += ["--dry-run"]
    t0 = time.time()
    p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    return p, time.time() - t0


def zip_names(zip_path):
    with zipfile.ZipFile(zip_path) as zf:
        return zf.namelist()


def zip_json(zip_path, name):
    with zipfile.ZipFile(zip_path) as zf:
        return json.loads(zf.read(name).decode("utf-8"))


def zip_bytes(zip_path, name):
    with zipfile.ZipFile(zip_path) as zf:
        return zf.read(name)


# --------------------------------------------------------------------------- 시나리오 검증
def main():
    tmp = tempfile.mkdtemp(prefix="point-slot-swap-")
    try:
        repo, gd = make_fixture(tmp)
        manifest_path = os.path.join(gd, "manifest.json")
        orig_game_js_sha = sha(os.path.join(gd, "game.js"))
        orig_index_sha = sha(os.path.join(gd, "index.html"))

        out_a = os.path.join(tmp, "out", "A.zip")
        out_b = os.path.join(tmp, "out", "B.zip")
        out_dry = os.path.join(tmp, "out", "dry.zip")

        state = {}

        # ---- 1. manifest A -------------------------------------------------
        def t_a():
            p, _ = run_pack(repo, manifest_path, out_a)
            require(p.returncode == 0, f"pack A 실패 rc={p.returncode}\nstdout:{p.stdout}\nstderr:{p.stderr}")
            require(os.path.isfile(out_a), "A.zip 미생성")
            names = zip_names(out_a)
            joined = "\n".join(names)
            for must in [
                "index.html", "game.js", "manifest.json", "engine/studio-loader.v1.js",
                "data/graphics.json", "data/audio.json", "release.json",
                "assets/graphics/models/villain-05-v1.glb",
                "assets/graphics/materials/armor-dark-v1.json",
                "assets/audio/sfx/roar-05-v1.js",
                "assets/audio/engines/synth-v1.js",
                "assets/audio/bgm/night-drive-v1.js",
                "assets/graphics/lighting/night-v1.json",
                "assets/graphics/fx/smoke-v1.json",
            ]:
                require(must in names, f"A.zip 에 {must} 없음\nnames={names}")
            for banned in ["villain-07", "armor-gold", "roar-07", "villain-05-v2", "loop-a", "loop-b", "ghost"]:
                require(banned not in joined, f"A.zip 에 제외 대상 '{banned}' 포함: {names}")
            fg = zip_json(out_a, "data/graphics.json")
            fa = zip_json(out_a, "data/audio.json")
            require(fg.get("packaged") is True, "필터 카탈로그에 packaged:true 없음")
            require([m["id"] for m in fg["models"]] == ["model/villain-05@1"], f"A 모델 필터 오류: {[m['id'] for m in fg['models']]}")
            require([m["id"] for m in fg["materials"]] == ["material/armor-dark@1"], "A 재질 필터 오류")
            require([m["id"] for m in fa["sfx"]] == ["audio/sfx/roar-05@1"], f"A sfx 필터 오류: {[m['id'] for m in fa['sfx']]}")
            require([m["id"] for m in fa["bgm"]] == ["bgm/night-drive@1"], "A bgm 필터 오류")
            require([m["id"] for m in fa["engines"]] == ["engine/synth@1"], "A engine 필터 오류")
            require("schemaExample" not in fg and "schemaExample" not in fa, "경량 카탈로그에 schemaExample 이 남아 있음")
            rel = zip_json(out_a, "release.json")
            refs = {a["ref"] for a in rel["assets"]}
            expect_refs = {"model/villain-05@1", "material/armor-dark@1", "sfx/roar-05@1",
                           "bgm/night-drive@1", "engine/synth@1", "lighting/night@1", "fx/smoke@1"}
            require(refs == expect_refs, f"release.json 포함 에셋 오류: {sorted(refs)}")
            require(zip_bytes(out_a, "manifest.json") == open(manifest_path, "rb").read(), "ZIP 속 manifest.json 이 원본과 다름")
            state["names_a"] = names
            return f"{len(names)}개 파일, 포함 에셋 {len(refs)}종, 제외 {len(rel['excludedFromCatalog'])}종"

        check("1. pack A(boss=model/villain-05@1) — 05 세트만 포함 · 07 세트 0개", t_a)

        # ---- 2. manifest B 교체 (게임 코드 0줄) ---------------------------
        def t_b():
            write_json(manifest_path, MANIFEST_B)
            require(sha(os.path.join(gd, "game.js")) == orig_game_js_sha, "game.js 가 바뀜")
            require(sha(os.path.join(gd, "index.html")) == orig_index_sha, "index.html 이 바뀜")
            p, _ = run_pack(repo, manifest_path, out_b)
            require(p.returncode == 0, f"pack B 실패 rc={p.returncode}\nstderr:{p.stderr}")
            names = zip_names(out_b)
            joined = "\n".join(names)
            for must in [
                "assets/graphics/models/villain-07-v1.glb",
                "assets/graphics/materials/armor-gold-v1.json",
                "assets/audio/sfx/roar-07-v1.js",
                "assets/audio/engines/synth-v1.js",
                "assets/audio/bgm/night-drive-v1.js",
            ]:
                require(must in names, f"B.zip 에 {must} 없음")
            for banned in ["villain-05", "armor-dark", "roar-05", "loop-", "ghost"]:
                require(banned not in joined, f"B.zip 에 제외 대상 '{banned}' 포함: {names}")
            fg = zip_json(out_b, "data/graphics.json")
            fa = zip_json(out_b, "data/audio.json")
            require([m["id"] for m in fg["models"]] == ["model/villain-07@1"], f"B 모델 필터 오류: {[m['id'] for m in fg['models']]}")
            require([m["id"] for m in fg["materials"]] == ["material/armor-gold@1"], "B 재질 필터 오류")
            require([m["id"] for m in fa["sfx"]] == ["sfx/roar-07@1"], f"B sfx 필터 오류: {[m['id'] for m in fa['sfx']]}")
            # 게임 코드는 A.zip 과 B.zip 에서 바이트 단위로 동일해야 한다
            require(zip_bytes(out_a, "game.js") == zip_bytes(out_b, "game.js"), "A/B ZIP 의 game.js 가 다름")
            require(zip_bytes(out_a, "index.html") == zip_bytes(out_b, "index.html"), "A/B ZIP 의 index.html 이 다름")
            state["names_b"] = names
            return f"{len(names)}개 파일, 게임 코드 game.js·index.html 바이트 동일(sha {orig_game_js_sha[:10]}…)"

        check("2. manifest B(boss=model/villain-07@1) 교체 — 게임 코드 0줄 수정 · 07 세트만 포함", t_b)

        # ---- 3. dry-run ------------------------------------------------------
        def t_dry():
            write_json(manifest_path, MANIFEST_A)
            if os.path.exists(out_dry):
                os.remove(out_dry)
            p, _ = run_pack(repo, manifest_path, out_dry, dry=True)
            require(p.returncode == 0, f"dry-run 실패 rc={p.returncode}\nstderr:{p.stderr}")
            require(not os.path.exists(out_dry), "dry-run 인데 ZIP 파일이 생성됨")
            out = p.stdout
            for must in ["dry-run", "[슬롯 slots]", "boss", "model/villain-05@1", "[포함 에셋 included]",
                         "[제외 에셋 excluded", "model/villain-07@1", "armor-gold", "roar-07",
                         "[파일 구성 files]", "ZIP 예상", "[검증 checks]", "no ZIP", "[OK]"]:
                if must == "no ZIP":
                    continue
                require(must in out, f"dry-run 출력에 '{must}' 없음\n{out}")
            require("ZIP은 만들지 않았습니다" in out, "dry-run 안내 문구 없음")
            require("SKIP" not in out, "dry-run 에 SKIP 표시")
            return f"출력 {len(out.splitlines())}줄 · ZIP 미생성 확인"

        check("3. --dry-run — ZIP 미생성 · 포함/제외·파일 수·예상 용량 출력", t_dry)

        # ---- 4. 없는 ID / 없는 버전 -----------------------------------------
        def t_missing():
            miss_manifest = os.path.join(repo, "games3d", "g-test-missing", "manifest.json")
            out = os.path.join(tmp, "out", "missing.zip")
            p, _ = run_pack(repo, miss_manifest, out)
            require(p.returncode == 2, f"누락 ID 인데 rc={p.returncode} (기대 2)")
            require("MISSING_ASSET" in p.stderr, f"stderr 에 MISSING_ASSET 없음: {p.stderr}")
            require("model/villain-99@1" in p.stderr, f"stderr 에 문제 ID 없음: {p.stderr}")
            require("slot 'boss'" in p.stderr, f"stderr 에 문제 슬롯명 없음: {p.stderr}")
            require(not os.path.exists(out), "오류인데 ZIP 이 생성됨")

            badver_manifest = os.path.join(repo, "games3d", "g-test-badver", "manifest.json")
            p2, _ = run_pack(repo, badver_manifest, out)
            require(p2.returncode == 2, f"없는 버전인데 rc={p2.returncode}")
            require("MISSING_ASSET" in p2.stderr and "model/villain-05@9" in p2.stderr, "없는 버전 메시지 부족")
            require("사용 가능한 버전" in p2.stderr and "@1" in p2.stderr and "@2" in p2.stderr,
                    f"가능한 버전 안내 없음: {p2.stderr}")
            return "rc=2 · MISSING_ASSET · 슬롯명·ID·가능한 버전(@1,@2) 안내"

        check("4. 없는 에셋 ID · 없는 버전 — MISSING_ASSET 실패 코드와 명확한 메시지", t_missing)

        # ---- 5. 파일 누락 ----------------------------------------------------
        def t_ghost():
            ghost_manifest = os.path.join(repo, "games3d", "g-test-ghost", "manifest.json")
            out = os.path.join(tmp, "out", "ghost.zip")
            p, _ = run_pack(repo, ghost_manifest, out)
            require(p.returncode == 2, f"파일 누락인데 rc={p.returncode}")
            require("MISSING_FILE" in p.stderr, f"MISSING_FILE 없음: {p.stderr}")
            require("ghost-v1.glb" in p.stderr and "model/ghost@1" in p.stderr, f"파일 누락 메시지 부족: {p.stderr}")
            require(not os.path.exists(out), "오류인데 ZIP 생성됨")
            return "rc=2 · MISSING_FILE · 파일 경로 안내"

        check("5. 카탈로그엔 있으나 파일 없는 에셋 — MISSING_FILE", t_ghost)

        # ---- 6. 순환 의존 ----------------------------------------------------
        def t_cycle():
            cyc_manifest = os.path.join(repo, "games3d", "g-test-cycle", "manifest.json")
            out = os.path.join(tmp, "out", "cycle.zip")
            p, dt = run_pack(repo, cyc_manifest, out, timeout=10)
            require(p.returncode == 0, f"순환 의존인데 rc={p.returncode}\nstderr:{p.stderr}")
            require(dt < 8, f"순환 의존 처리에 {dt:.1f}s 소요")
            names = zip_names(out)
            require("assets/graphics/models/loop-a-v1.glb" in names, "loop-a 누락")
            require("assets/graphics/models/loop-b-v1.glb" in names, "loop-b 누락")
            rel = zip_json(out, "release.json")
            refs = [a["ref"] for a in rel["assets"]]
            require(refs.count("model/loop-a@1") == 1 and refs.count("model/loop-b@1") == 1,
                    f"순환 에셋 중복/누락: {refs}")
            return f"{dt:.2f}s 만에 종료 · loop-a·loop-b 각 1회만 포함"

        check("6. 순환 의존 A→B→A(+자기 참조) — 무한루프 없이 1회씩 포함", t_cycle)

        # ---- 7. JS 로더 ------------------------------------------------------
        write_json(manifest_path, MANIFEST_A)
        pkg_b = os.path.join(tmp, "pkgB")
        with zipfile.ZipFile(out_b) as zf:
            zf.extractall(pkg_b)
        check("7. studio-loader.v1.js — slot('boss') 스왑 · 롤백 · standalone · 오류 메시지", lambda: run_loader_tests(repo, pkg_b))

        # ---- 요약 -------------------------------------------------------------
        passed = sum(1 for _, ok, _ in RESULTS if ok)
        failed = len(RESULTS) - passed
        print()
        print(f"결과: {passed} PASS / {failed} FAIL (총 {len(RESULTS)}항목)")
        if failed:
            for name, ok, msg in RESULTS:
                if not ok:
                    print(f"  ✗ {name} — {msg}")
        return 0 if failed == 0 else 1
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


# --------------------------------------------------------------------------- JS 로더 검증
JS_HARNESS = r"""
var __result = null;
(async function () {
  var results = [];
  var assert = function (cond, msg) { if (!cond) throw new Error(msg); };
  var check = async function (name, fn) {
    try { await fn(); results.push({ name: name, ok: true }); }
    catch (e) { results.push({ name: name, ok: false, error: String((e && e.message) || e) }); }
  };
  var makeFetch = function () {
    return function (url) {
      var text = __readText(String(url));
      if (text === null || text === undefined) {
        return Promise.resolve({ ok: false, status: 404, json: function () { return Promise.reject(new Error('404 ' + url)); } });
      }
      return Promise.resolve({ ok: true, status: 200, json: function () { return Promise.resolve(JSON.parse(text)); } });
    };
  };
  var REPO = __REPO__;
  var PKG = __PKG__;
  var fetchMock = makeFetch();
  var G = JSON.parse(__readText(REPO + '/data/graphics.json'));
  var AU = JSON.parse(__readText(REPO + '/data/audio.json'));
  var M_A = JSON.parse(__readText(REPO + '/games3d/g-test-villain/manifest.json'));
  var M_B = JSON.parse(JSON.stringify(M_A));
  M_B.slots.boss = 'model/villain-07@1';
  var M_V2 = JSON.parse(JSON.stringify(M_A));
  M_V2.slots.boss = 'model/villain-05@2';
  var M_V1 = JSON.parse(JSON.stringify(M_A));
  M_V1.slots.boss = 'model/villain-05@1';
  var depRefs = function (node) { var out = []; for (var i = 0; i < node.deps.length; i++) out.push(node.deps[i].ref); return out.sort(); };

  await check('global: StudioLoader 전역 노출 · version', async function () {
    assert(typeof StudioLoader === 'object', 'StudioLoader 전역 없음');
    assert(StudioLoader.version === '1.0.0', 'version 불일치: ' + StudioLoader.version);
    assert(typeof StudioLoader.init === 'function' && typeof StudioLoader.create === 'function', 'init/create 없음');
  });

  await check('studio init(manifestUrl) — 카탈로그 자동 탐색 · slot(boss) = villain-05@1', async function () {
    var L = await StudioLoader.init({ manifestUrl: REPO + '/games3d/g-test-villain/manifest.json', fetch: fetchMock });
    assert(L.mode === 'studio', 'mode=' + L.mode);
    assert(L.graphicsUrl === REPO + '/data/graphics.json', 'graphicsUrl=' + L.graphicsUrl);
    assert(L.audioUrl === REPO + '/data/audio.json', 'audioUrl=' + L.audioUrl);
    var boss = L.slot('boss');
    assert(boss.role === 'boss', 'role 누락');
    assert(boss.ref === 'model/villain-05@1', 'ref=' + boss.ref);
    assert(boss.kind === 'model' && boss.version === 1, 'kind/version 오류');
    assert(boss.file === 'assets/graphics/models/villain-05-v1.glb', 'file=' + boss.file);
    assert(boss.url === REPO + '/assets/graphics/models/villain-05-v1.glb', 'url=' + boss.url);
    assert(boss.origin === 'shared-pool', 'origin=' + boss.origin);
    assert(depRefs(boss).join(',') === 'material/armor-dark@1,sfx/roar-05@1', 'deps=' + depRefs(boss).join(','));
    assert(boss.deps[0].file === 'assets/graphics/materials/armor-dark-v1.json', 'dep file 오류');
    assert(L.listSlots().join(',') === 'boss,bgm,scene,fx', 'listSlots=' + L.listSlots().join(','));
    assert(L.slotRef('boss') === 'model/villain-05@1', 'slotRef 오류');
    assert(L.has('model/villain-05@1') === true && L.has('model/villain-99@1') === false, 'has 오류');
    var roar = L.resolve('audio/sfx/roar-05@1');
    assert(roar.ref === 'sfx/roar-05@1', 'roar ref=' + roar.ref);
    assert(roar.id === 'audio/sfx/roar-05@1', 'roar id=' + roar.id);
    assert(roar.file === 'assets/audio/sfx/roar-05-v1.js', 'roar file=' + roar.file);
    assert(roar.deps.length === 1 && roar.deps[0].ref === 'engine/synth@1', 'roar deps 오류');
    assert(L.depsOf('model/villain-05@1').join(',') === 'material/armor-dark@1,sfx/roar-05@1,engine/synth@1',
      'depsOf=' + L.depsOf('model/villain-05@1').join(','));
  });

  await check('slot 스왑: manifest만 B(boss=model/villain-07@1)로 교체 → villain-07@1·armor-gold·roar-07', async function () {
    var L2 = await StudioLoader.init({ manifest: M_B, graphicsUrl: REPO + '/data/graphics.json', audioUrl: REPO + '/data/audio.json', fetch: fetchMock });
    assert(L2.mode === 'studio', 'mode=' + L2.mode);
    var boss = L2.slot('boss');
    assert(boss.ref === 'model/villain-07@1', 'ref=' + boss.ref);
    assert(boss.file === 'assets/graphics/models/villain-07-v1.glb', 'file=' + boss.file);
    assert(boss.url === REPO + '/assets/graphics/models/villain-07-v1.glb', 'url=' + boss.url);
    assert(depRefs(boss).join(',') === 'material/armor-gold@1,sfx/roar-07@1', 'deps=' + depRefs(boss).join(','));
    assert(boss.deps[0].file === 'assets/graphics/materials/armor-gold-v1.json', 'dep file 오류');
  });

  await check('버전 롤백: boss @2 → @1 한 줄 변경 (create 동기 API)', async function () {
    var L3 = StudioLoader.create({ manifest: M_V2, graphics: G, audio: AU, rootUrl: REPO + '/' });
    var b2 = L3.slot('boss');
    assert(b2.ref === 'model/villain-05@2' && b2.file === 'assets/graphics/models/villain-05-v2.glb', '@2 오류: ' + b2.ref + ' ' + b2.file);
    assert(b2.url === REPO + '/assets/graphics/models/villain-05-v2.glb', '@2 url=' + b2.url);
    var L4 = StudioLoader.create({ manifest: M_V1, graphics: G, audio: AU, rootUrl: REPO + '/' });
    var b1 = L4.slot('boss');
    assert(b1.ref === 'model/villain-05@1' && b1.file === 'assets/graphics/models/villain-05-v1.glb', '@1 롤백 오류: ' + b1.ref);
    assert(L4.mode === 'studio' && L4.slot('boss').origin === 'shared-pool', 'origin 오류');
  });

  await check('standalone 패키지(B.zip 해제본) — 같은 코드로 패키지 내부 경로 반환', async function () {
    var L5 = await StudioLoader.init({ manifestUrl: PKG + '/manifest.json', fetch: fetchMock });
    assert(L5.mode === 'standalone', 'mode=' + L5.mode);
    assert(L5.graphicsUrl === PKG + '/data/graphics.json', 'graphicsUrl=' + L5.graphicsUrl);
    var boss = L5.slot('boss');
    assert(boss.ref === 'model/villain-07@1', 'ref=' + boss.ref);
    assert(boss.origin === 'standalone-package', 'origin=' + boss.origin);
    assert(boss.file === 'assets/graphics/models/villain-07-v1.glb', 'file=' + boss.file);
    assert(boss.url === PKG + '/assets/graphics/models/villain-07-v1.glb', 'url=' + boss.url);
    assert(depRefs(boss).join(',') === 'material/armor-gold@1,sfx/roar-07@1', 'deps=' + depRefs(boss).join(','));
    var bgm = L5.slot('bgm');
    assert(bgm.ref === 'bgm/night-drive@1' && bgm.deps[0].ref === 'engine/synth@1', 'bgm deps 오류');
    var err = null;
    try { L5.resolve('model/villain-05@1'); } catch (e) { err = e; }
    assert(err && err.code === 'ASSET_NOT_FOUND', '제외 에셋 오류 코드=' + (err && err.code));
    assert(err.message.indexOf('standalone') >= 0, 'standalone 안내 없음: ' + err.message);
  });

  await check('오류 메시지: 없는 슬롯(SLOT_NOT_FOUND) · 없는 ID · 없는 버전 · 버전 미지정', async function () {
    var L = StudioLoader.create({ manifest: M_A, graphics: G, audio: AU });
    var e1 = null; try { L.slot('nope'); } catch (e) { e1 = e; }
    assert(e1 && e1.code === 'SLOT_NOT_FOUND', '슬롯 오류 코드=' + (e1 && e1.code));
    assert(e1.message.indexOf('nope') >= 0 && e1.message.indexOf('boss') >= 0, '슬롯 오류 메시지: ' + e1.message);
    assert(e1 instanceof StudioLoader.StudioLoaderError, 'StudioLoaderError 인스턴스 아님');
    var e2 = null; try { L.resolve('model/villain-99@1'); } catch (e) { e2 = e; }
    assert(e2 && e2.code === 'ASSET_NOT_FOUND' && e2.message.indexOf('model/villain-99@1') >= 0, '없는 ID 메시지: ' + (e2 && e2.message));
    var e3 = null; try { L.resolve('model/villain-05@9'); } catch (e) { e3 = e; }
    assert(e3 && e3.code === 'ASSET_NOT_FOUND', '없는 버전 코드=' + (e3 && e3.code));
    assert(e3.message.indexOf('@1') >= 0 && e3.message.indexOf('@2') >= 0, '가능 버전 안내 없음: ' + e3.message);
    var e4 = null; try { L.resolve('model/villain-05'); } catch (e) { e4 = e; }
    assert(e4 && e4.code === 'ASSET_NOT_FOUND' && e4.message.indexOf('버전') >= 0, '버전 미지정 메시지: ' + (e4 && e4.message));
  });

  await check('순환 의존 해석 — 무한루프 없이 cycle:true 로 끊음', async function () {
    var L = StudioLoader.create({ manifest: M_A, graphics: G, audio: AU });
    var a = L.resolve('model/loop-a@1');
    assert(a.ref === 'model/loop-a@1', 'ref=' + a.ref);
    assert(a.deps.length === 1 && a.deps[0].ref === 'model/loop-b@1', 'a deps 오류');
    var b = a.deps[0];
    assert(b.deps.length === 2, 'b deps 수=' + b.deps.length);
    var cyc = 0;
    for (var i = 0; i < b.deps.length; i++) if (b.deps[i].cycle === true) cyc++;
    assert(cyc === 2, 'cycle 표시 수=' + cyc);
    assert(L.depsOf('model/loop-a@1').join(',') === 'model/loop-b@1', 'depsOf=' + L.depsOf('model/loop-a@1').join(','));
  });

  __result = JSON.stringify(results);
})().catch(function (e) {
  __result = JSON.stringify([{ name: 'harness', ok: false, error: String((e && e.stack) || e) }]);
});
"""


def _read_text(url):
    if not url.startswith("file://"):
        return None
    path = urllib.parse.unquote(url[len("file://"):])
    if os.path.isfile(path):
        with open(path, "r", encoding="utf-8") as f:
            return f.read()
    return None


def _run_harness_quickjs(script):
    import quickjs  # type: ignore
    with open(LOADER, "r", encoding="utf-8") as f:
        loader_src = f.read()
    ctx = quickjs.Context()
    ctx.add_callable("__readText", _read_text)
    ctx.eval(loader_src)
    ctx.eval(script)
    deadline = time.time() + 15
    res = None
    while time.time() < deadline:
        ctx.execute_pending_job()
        res = ctx.eval("__result === null ? null : __result")
        if res is not None:
            break
        time.sleep(0.005)
    if res is None:
        return [{"name": "harness", "ok": False, "error": "quickjs: 15초 안에 __result 미설정"}]
    return json.loads(res)


def _run_harness_node(script, tmpdir):
    node = shutil.which("node")
    if not node:
        return None
    with open(LOADER, "r", encoding="utf-8") as f:
        loader_src = f.read()
    js = "const __fs = require('fs');\nfunction __readText(url){ if(!url.startsWith('file://')) return null; const p = decodeURIComponent(url.slice(7)); try { return __fs.readFileSync(p, 'utf8'); } catch(e) { return null; } }\n"
    js += loader_src + "\n" + script
    js += "\nsetTimeout(function(){ if (__result === null) { __result = JSON.stringify([{name:'harness', ok:false, error:'timeout'}]); console.log('__HARNESS__' + __result); } }, 8000);\n"
    js += "var __iv = setInterval(function(){ if (__result !== null) { clearInterval(__iv); console.log('__HARNESS__' + __result); process.exit(0); } }, 20);\n"
    path = os.path.join(tmpdir, "loader_harness.js")
    with open(path, "w", encoding="utf-8") as f:
        f.write(js)
    p = subprocess.run([node, path], capture_output=True, text=True, timeout=25)
    for line in p.stdout.splitlines():
        if line.startswith("__HARNESS__"):
            return json.loads(line[len("__HARNESS__"):])
    return [{"name": "harness", "ok": False, "error": f"node 실행 실패: {p.stderr.strip()[:400]}"}]


def _has_quickjs() -> bool:
    try:
        import quickjs  # type: ignore  # noqa: F401
        return True
    except Exception:  # noqa: BLE001
        return False


def run_loader_tests(repo, pkg_b):
    def file_url(p):
        return "file://" + os.path.abspath(p).replace(os.sep, "/")

    script = JS_HARNESS.replace("__REPO__", json.dumps(file_url(repo))).replace("__PKG__", json.dumps(file_url(pkg_b)))
    tmp = tempfile.mkdtemp(prefix="point-loader-harness-")
    try:
        if _has_quickjs():
            results = _run_harness_quickjs(script)
            engine = "quickjs"
        elif shutil.which("node"):
            results = _run_harness_node(script, tmp)
            engine = "node"
        else:
            print("SKIP  7. JS 로더 검증 — quickjs·node 런타임이 없어 건너뜀")
            return "SKIP (JS 런타임 없음)"
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    ok_all = True
    for r in results:
        if r.get("ok"):
            print(f"      · PASS  {r['name']}")
        else:
            ok_all = False
            print(f"      · FAIL  {r['name']} — {r.get('error')}")
    if not ok_all:
        raise AssertionError(f"JS 로더 검증 실패 ({engine})")
    return f"{len(results)}개 하위 항목 PASS ({engine})"


if __name__ == "__main__":
    sys.exit(main())
