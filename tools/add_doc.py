#!/usr/bin/env python3
"""게임 기획서 / GDD / 설정집을 POINT STUDIO 허브 기획서 탭(docs.json)에 추가한다.

.md · .txt · .html · .json 파일을 docs/{id}{확장자} 로 복사하고 docs.json 맨 앞에 등록한다.
--game-id 를 넘기면 docs.json 에 gameId/gameTitle 을 적고,
games.json 의 해당 게임 docId 도 이 기획서로 자동 연결한다. (양방향)

사용 예:
  python3 tools/add_doc.py ./neon-runner-gdd.md --id neon-runner-gdd \\
      --title "네온 러너 GDD" --status in-dev \\
      --summary "네온 도시 러너 게임의 핵심 루프와 성장 설계" \\
      --game-id neon-runner --tags gdd,arcade

상태(status): idea | draft | in-dev | released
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
DOCS_JSON = ROOT / "docs.json"
GAMES_JSON = ROOT / "games.json"
SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")
STATUSES = ("idea", "draft", "in-dev", "released")
ALLOWED_EXT = {".md", ".markdown", ".txt", ".html", ".htm", ".json"}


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
        description="POINT STUDIO 기획서 탭(docs.json)에 게임 기획서를 추가합니다.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    p.add_argument("file", nargs="?", help="기획서 파일 (.md .markdown .txt .html .htm .json)")
    p.add_argument("--id", required=True, help="기획서 slug (소문자·숫자·하이픈)")
    p.add_argument("--title", default="", help="기획서 제목")
    p.add_argument("--status", default="idea", choices=STATUSES, help="idea | draft | in-dev | released (기본 idea)")
    p.add_argument("--summary", default="", help="한 줄 요약")
    p.add_argument("--path", default="", help="저장소 안 기존 상대 경로(복사 없이 등록). 예: docs/plan.md")
    p.add_argument("--game-id", dest="game_id", default="", help="연결할 게임 id (games.json) — 양방향 자동 연결")
    p.add_argument("--tags", default="", help="태그 (쉼표 구분)")
    p.add_argument("--date", default="", help="등록일 (YYYY-MM-DD, 기본: 오늘)")
    return p.parse_args(argv)


def main(argv=None) -> int:
    args = parse_args(argv)
    slug = args.id.strip().lower()
    if not SLUG_RE.match(slug):
        sys.exit("오류: --id 는 소문자/숫자/하이픈만 사용하세요 (예: neon-runner-gdd)")
    title = (args.title or "").strip() or slug

    rel_path = args.path.strip().replace("\\", "/")
    if args.file:
        src = Path(args.file).expanduser().resolve()
        if not src.is_file():
            sys.exit(f"오류: 파일을 찾을 수 없습니다: {src}")
        if src.suffix.lower() not in ALLOWED_EXT:
            sys.exit("오류: 기획서는 .md .markdown .txt .html .htm .json 만 지원합니다.")
        dest = ROOT / "docs" / f"{slug}{src.suffix.lower()}"
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dest)
        rel_path = f"docs/{dest.name}"
        print(f"· 기획서 복사 → {rel_path}")
    if not rel_path:
        sys.exit("오류: 기획서 파일(또는 --path)이 필요합니다.")

    date = args.date.strip() or _dt.date.today().isoformat()
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", date):
        sys.exit("오류: --date 는 YYYY-MM-DD 형식이어야 합니다.")

    entry: dict = {
        "id": slug,
        "title": title,
        "status": args.status,
        "summary": args.summary.strip(),
        "path": rel_path,
    }

    # 연결 게임 양방향
    game_id = args.game_id.strip()
    if game_id:
        entry["gameId"] = game_id
        games = load_list(GAMES_JSON)
        target = None
        for g in games:
            if isinstance(g, dict) and g.get("id") == game_id:
                target = g
                break
        if target is None:
            print(f"  ! games.json 에 '{game_id}' 게임이 없어 gameTitle·docId 연결은 건너뜁니다.")
        else:
            entry["gameTitle"] = target.get("title", game_id)
            target["docId"] = slug
            save_list(GAMES_JSON, games)
            print(f"✓ games.json 연결: {game_id} → docId={slug}  ({target.get('title', game_id)})")

    entry["tags"] = parse_list(args.tags)
    entry["date"] = date

    docs = load_list(DOCS_JSON)
    docs = [d for d in docs if not (isinstance(d, dict) and d.get("id") == slug)]
    docs.insert(0, entry)
    save_list(DOCS_JSON, docs)
    print(f"✓ docs.json 등록: {slug}  [{args.status}]  {title}")

    print("\n다음 단계:")
    print(f"  git add docs.json {'docs/' + slug + '*' if args.file else ''}".rstrip())
    print(f'  git commit -m "docs: add doc {slug}" && git push')
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
