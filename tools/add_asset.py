#!/usr/bin/env python3
"""공용 에셋(이미지·오디오·필터·효과·코드)을 POINT STUDIO 허브 에셋 라이브러리에 추가한다.

- 파일을 assets/{images|audio|effects|code}/ 로 복사 (또는 --path 로 기존 파일 등록)
- 필터/효과/코드는 --snippet 또는 --snippet-file 로 인라인 코드도 등록 가능
- --used-in 에 게임 id를 넘기면 assets.json usedIn[] 에 {id,title,repo,url} 로 연결하고,
  games.json 의 해당 게임 assetsUsed[] 에도 이 에셋 id를 자동으로 넣는다. (양방향)

사용 예:
  python3 tools/add_asset.py ./bg-neon.png --id bg-neon --title "네온 배경" \\
      --type image --description "네온 도시 배경 스냅샷" --tags bg,neon --used-in neon-runner

  python3 tools/add_asset.py ./hit.wav --id hit-sfx --title "타격음" --type audio --tags sfx

  python3 tools/add_asset.py --id glow-filter --title "네온 글로우 필터" --type filter \\
      --snippet "filter: drop-shadow(0 0 8px #22d3ee) saturate(1.4);" --tags css,glow

  python3 tools/add_asset.py ./particles.css --id particle-css --title "파티클 효과" --type effect

어디서나 쓰는 절대 URL: https://redtreesun.github.io/point/{path}
(허브 안 게임은 ../assets/... 상대 경로로도 참조 가능)
표준 라이브러리만 사용한다.
"""
from __future__ import annotations

import argparse
import datetime as _dt
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS_JSON = ROOT / "assets.json"
GAMES_JSON = ROOT / "games.json"
SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")
TYPES = ("image", "audio", "filter", "effect", "code")
SUBDIR = {"image": "images", "audio": "audio", "filter": "effects", "effect": "effects", "code": "code"}


def load_list(path: Path) -> list:
    if not path.exists():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001
        sys.exit(f"오류: {path.name} 을 읽을 수 없습니다: {exc}")
    if not isinstance(data, list):
        sys.exit(f"오류: {path.name} 최상위는 배열([])이어야 합니다.")
    return data


def save_list(path: Path, data: list) -> None:
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def parse_list(value: str) -> list[str]:
    if not value:
        return []
    out = []
    for part in re.split(r"[,\n]", value):
        s = part.strip()
        if s and s not in out:
            out.append(s)
    return out


def parse_args(argv=None):
    p = argparse.ArgumentParser(
        description="POINT STUDIO 에셋 라이브러리(assets.json)에 공용 에셋을 추가합니다.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    p.add_argument("file", nargs="?", help="(선택) 추가할 로컬 에셋 파일")
    p.add_argument("--id", required=True, help="에셋 slug (소문자·숫자·하이픈)")
    p.add_argument("--title", default="", help="에셋 제목")
    p.add_argument("--type", required=True, choices=TYPES, help="image | audio | filter | effect | code")
    p.add_argument("--description", default="", help="설명")
    p.add_argument("--path", default="", help="저장소 안 기존 상대 경로(복사 없이 등록). 예: assets/images/bg.png")
    p.add_argument("--subdir", default="", help="파일 복사 하위 폴더 강제 (images|audio|effects|code)")
    p.add_argument("--snippet", default="", help="인라인 코드 스니펫 (필터/효과/코드)")
    p.add_argument("--snippet-file", dest="snippet_file", default="", help="코드 스니펫을 읽어올 텍스트 파일")
    p.add_argument("--tags", default="", help="태그 (쉼표 구분)")
    p.add_argument("--used-in", dest="used_in", default="", help="이 에셋을 쓰는 게임 id (쉼표 구분) — 양방향 자동 연결")
    p.add_argument("--date", default="", help="등록일 (YYYY-MM-DD, 기본: 오늘)")
    return p.parse_args(argv)


def main(argv=None) -> int:
    args = parse_args(argv)
    slug = args.id.strip().lower()
    if not SLUG_RE.match(slug):
        sys.exit("오류: --id 는 소문자/숫자/하이픈만 사용하세요 (예: bg-neon)")
    title = (args.title or "").strip() or slug
    atype = args.type.strip().lower()

    # 1) 파일 복사 / 경로 결정
    rel_path = args.path.strip().replace("\\", "/")
    if args.file:
        src = Path(args.file).expanduser().resolve()
        if not src.is_file():
            sys.exit(f"오류: 파일을 찾을 수 없습니다: {src}")
        sub = args.subdir.strip() or SUBDIR[atype]
        if sub not in ("images", "audio", "effects", "code"):
            sys.exit("오류: --subdir 는 images|audio|effects|code 중 하나여야 합니다.")
        suffix = "".join(src.suffixes)
        dest = ROOT / "assets" / sub / f"{slug}{suffix}"
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dest)
        rel_path = f"assets/{sub}/{dest.name}"
        print(f"· 에셋 파일 복사 → {rel_path}")

    # 2) 스니펫
    snippet = args.snippet
    if args.snippet_file:
        sp = Path(args.snippet_file).expanduser().resolve()
        if not sp.is_file():
            sys.exit(f"오류: 스니펫 파일을 찾을 수 없습니다: {sp}")
        snippet = sp.read_text(encoding="utf-8")

    if not rel_path and not snippet:
        sys.exit("오류: 파일(또는 --path) 또는 --snippet/--snippet-file 중 하나는 필요합니다.")

    # 3) usedIn + games.json 양방향 연결
    games = load_list(GAMES_JSON)
    games_by_id = {g.get("id"): g for g in games if isinstance(g, dict)}
    used_in = []
    missing = []
    changed_games = False
    for gid in parse_list(args.used_in):
        g = games_by_id.get(gid)
        if g is None:
            missing.append(gid)
            continue
        used_in.append({
            "id": gid,
            "title": g.get("title", gid),
            "repo": g.get("repo", ""),
            "url": g.get("url", ""),
        })
        used = g.get("assetsUsed")
        if not isinstance(used, list):
            used = []
        if slug not in used:
            used.append(slug)
            g["assetsUsed"] = used
            changed_games = True
    if changed_games:
        save_list(GAMES_JSON, games)
        print("✓ games.json assetsUsed 역연결: " + ", ".join(u["id"] for u in used_in))
    if missing:
        print("  ! games.json 에 없어 연결하지 못한 게임: " + ", ".join(missing))

    date = args.date.strip() or _dt.date.today().isoformat()
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", date):
        sys.exit("오류: --date 는 YYYY-MM-DD 형식이어야 합니다.")

    entry: dict = {
        "id": slug,
        "title": title,
        "type": atype,
        "description": args.description.strip(),
    }
    if rel_path:
        entry["path"] = rel_path
    if snippet:
        entry["snippet"] = snippet.rstrip("\n")
    entry["tags"] = parse_list(args.tags)
    entry["usedIn"] = used_in
    entry["date"] = date

    assets = load_list(ASSETS_JSON)
    assets = [a for a in assets if not (isinstance(a, dict) and a.get("id") == slug)]
    assets.insert(0, entry)
    save_list(ASSETS_JSON, assets)
    print(f"✓ assets.json 등록: {slug}  [{atype}]  {title}")
    if rel_path:
        print(f"  절대 URL: https://redtreesun.github.io/point/{rel_path}")

    print("\n다음 단계:")
    print(f"  git add assets.json {'assets/' + SUBDIR[atype] + '/' if args.file else ''}".rstrip())
    print(f'  git commit -m "feat: add asset {slug}" && git push')
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
