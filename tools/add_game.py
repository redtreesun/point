#!/usr/bin/env python3
"""새 게임을 POINT STUDIO 허브(redtreesun/point)에 등록한다.

게임 자체는 각자의 저장소(redtreesun/{game-repo})에서 만들고 GitHub Pages로 배포한 뒤,
이 스크립트로 허브 games.json에 url · repo · assetsUsed 를 등록하면 끝난다.
(같은 허브 안의 games/{id}.html 로컬 HTML도 똑같이 지원한다.)

한 번 실행하면 자동으로:
  1. games.json 맨 앞에 게임 항목 추가 (같은 id가 있으면 교체)
  2. --assets-used 에 넘긴 공용 에셋들의 assets.json usedIn[] 에 이 게임을 자동 연결
  3. --doc-id 에 넘긴 기획서의 docs.json gameId/gameTitle 을 이 게임으로 자동 연결
  4. 로컬 스냅샷(--thumb)·트레일러(--trailer)·다운로드 파일(--download-*)은 저장소 폴더로 복사

사용 예:
  python3 tools/add_game.py --id neon-runner --title "네온 러너" \\
      --description "네온 도시를 달리는 러너 게임" --emoji 🏃 \\
      --url https://redtreesun.github.io/neon-runner/ \\
      --repo https://github.com/redtreesun/neon-runner \\
      --thumb https://redtreesun.github.io/neon-runner/shot.png \\
      --size "1.4 MB" --started-at "2026-12-29 14:20" --updated-at "2026-12-30 10:00" \\
      --version v0.1.0 --tags runner,arcade \\
      --assets-used bg-neon,hit-sfx --doc-id neon-runner-gdd \\
      --download-html https://redtreesun.github.io/neon-runner/index.html \\
      --download-apk ./build/neon-runner.apk --download-zip ./dist/source.zip

  # 같은 허브에 단일 HTML로 올리는 경우
  python3 tools/add_game.py ./my-game.html --id my-game --title "마이 게임" --emoji 🕹️

  # 같은 id로 새 버전을 등록하고 업데이트 히스토리(changelog[])에 자동 기록
  python3 tools/add_game.py --id my-game --title "마이 게임" --url ./games/my-game-v2.html \
      --version v2.0 --updated-at "2026-12-30 10:00" --changelog-note "새 스테이지·보스 추가"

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
GAMES_JSON = ROOT / "games.json"
ASSETS_JSON = ROOT / "assets.json"
DOCS_JSON = ROOT / "docs.json"
SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")
URL_RE = re.compile(r"^(https?://|\.{0,2}/|[a-zA-Z0-9._-]+/)")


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


def copy_local(src: Path, dest: Path, repo_rel_dir: str) -> str:
    """로컬 파일을 복사하고 저장소 기준 상대경로(posix)를 반환."""
    if not src.is_file():
        sys.exit(f"오류: 파일을 찾을 수 없습니다: {src}")
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src, dest)
    return f"{repo_rel_dir}/{dest.name}"


def resolve_ref(value: str, local_dir: str, stem: str, repo_rel_dir: str, root_abs: Path | None = None) -> str:
    """URL/상대경로는 그대로, 로컬 파일이면 저장소 폴더로 복사 후 상대경로 반환."""
    v = value.strip()
    if not v:
        return ""
    if re.match(r"^https?://", v, re.I):
        return v
    base = root_abs or ROOT
    p = Path(v).expanduser()
    if not p.is_absolute():
        p = (Path.cwd() / p).resolve()
    if p.is_file():
        suffix = "".join(p.suffixes) or p.suffix
        dest = base / repo_rel_dir / f"{stem}{suffix}"
        return copy_local(p, dest, repo_rel_dir)
    # URL이 아닌 파일도 아닌 경우 → 이미 저장소 안의 상대 경로로 간주
    return v.replace("\\", "/")


def parse_list(value: str) -> list[str]:
    if not value:
        return []
    out = []
    for part in re.split(r"[,\n]", value):
        s = part.strip()
        if s and s not in out:
            out.append(s)
    return out


def normalize_changelog(value) -> list[dict]:
    """기존 changelog[] 를 안전하게 정리한다 (version/date/note/url 문자열만 유지)."""
    out: list[dict] = []
    if not isinstance(value, list):
        return out
    for c in value:
        if not isinstance(c, dict):
            continue
        item: dict = {}
        for k in ("version", "date", "note", "url"):
            v = str(c.get(k, "") or "").strip()
            if v:
                item[k] = v
        if item.get("version") or item.get("date") or item.get("note"):
            out.append(item)
    return out


def make_prev_changelog_entry(prev: dict) -> dict | None:
    """새 버전 등록 직전의 현재 url을 이전 버전 이력 항목으로 만든다."""
    url = str(prev.get("url", "") or "").strip()
    if not url:
        return None
    return {
        "version": str(prev.get("version", "") or "").strip() or "이전 버전",
        "date": str(prev.get("updatedAt", "") or "").strip() or str(prev.get("date", "") or "").strip(),
        "note": str(prev.get("description", "") or "").strip() or "이전 버전",
        "url": url,
    }


def parse_args(argv=None):
    p = argparse.ArgumentParser(
        description="POINT STUDIO 허브 games.json에 새 게임을 등록하고 에셋·기획서를 자동 연결합니다.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    p.add_argument("html", nargs="?", help="(선택) 같은 허브에 올릴 로컬 단일 HTML 파일")
    p.add_argument("--id", required=True, help="게임 slug (소문자·숫자·하이픈, 예: neon-runner)")
    p.add_argument("--title", default="", help="게임 제목")
    p.add_argument("--description", default="", help="한 줄 설명")
    p.add_argument("--emoji", default="🎮", help="카드 이모지 (기본 🎮)")
    p.add_argument("--url", default="", help="실제 플레이 URL (예: https://redtreesun.github.io/my-game/)")
    p.add_argument("--repo", default="", help="개별 게임 GitHub 저장소 URL")
    p.add_argument("--thumb", default="", help="스냅샷 이미지 URL 또는 로컬 파일")
    p.add_argument("--trailer", default="", help="트레일러 영상 URL(.mp4/.webm) 또는 로컬 파일")
    p.add_argument("--size", default="", help='게임 용량 (예: "1.4 MB")')
    p.add_argument("--started-at", dest="started_at", default="", help='시작일시 (예: "2026-12-29 14:20")')
    p.add_argument("--updated-at", dest="updated_at", default="", help='최근 업데이트 (예: "2026-12-30 10:00")')
    p.add_argument("--version", default="", help='버전 (예: v0.1.0)')
    p.add_argument("--changelog-note", dest="changelog_note", default="", help="업데이트 히스토리 한 줄 요약 (같은 id 재등록 시 changelog[] 맨 위에 자동 추가, 직전 url은 이전 버전으로 보존)")
    p.add_argument("--tags", default="", help="태그 (쉼표 구분: arcade,puzzle)")
    p.add_argument("--assets-used", dest="assets_used", default="", help="쓰는 공용 에셋 ID (쉼표 구분)")
    p.add_argument("--doc-id", dest="doc_id", default="", help="연결할 기획서 ID (docs.json)")
    p.add_argument("--download-html", dest="download_html", default="", help="HTML 다운로드 URL 또는 로컬 파일")
    p.add_argument("--download-apk", dest="download_apk", default="", help="APK 다운로드 URL 또는 로컬 파일")
    p.add_argument("--download-zip", dest="download_zip", default="", help="ZIP 다운로드 URL 또는 로컬 파일")
    p.add_argument("--download-url", dest="download_url", default="", help="단일 다운로드 URL (downloadUrl)")
    p.add_argument("--date", default="", help="허브 등록일 (YYYY-MM-DD, 기본: 오늘)")
    return p.parse_args(argv)


def main(argv=None) -> int:
    args = parse_args(argv)
    slug = args.id.strip().lower()
    if not SLUG_RE.match(slug):
        sys.exit("오류: --id 는 소문자/숫자/하이픈만 사용하세요 (예: neon-runner)")
    title = (args.title or "").strip() or slug

    # 1) 플레이 URL 및 로컬 HTML 복사
    url = args.url.strip()
    if args.html:
        src = Path(args.html).expanduser().resolve()
        if not src.is_file():
            sys.exit(f"오류: HTML 파일을 찾을 수 없습니다: {src}")
        if src.suffix.lower() not in (".html", ".htm"):
            sys.exit("오류: 게임 HTML 파일은 .html 또는 .htm 이어야 합니다.")
        dest = ROOT / "games" / f"{slug}{src.suffix.lower()}"
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dest)
        if not url:
            url = f"games/{slug}{src.suffix.lower()}"
        print(f"· 게임 HTML 복사 → games/{slug}{src.suffix.lower()}")
    if not url:
        sys.exit("오류: --url (또는 로컬 HTML 파일) 중 하나는 반드시 필요합니다.")

    # 2) 선택 파일들 (썸네일/트레일러/다운로드)
    thumb = resolve_ref(args.thumb, "games/thumbs", slug, "games/thumbs")
    trailer = resolve_ref(args.trailer, "games/trailers", slug, "games/trailers")

    downloads: dict[str, str] = {}
    if args.download_html.strip():
        downloads["html"] = resolve_ref(args.download_html, "downloads", f"{slug}-html", "downloads")
    if args.download_apk.strip():
        downloads["apk"] = resolve_ref(args.download_apk, "downloads", f"{slug}-apk", "downloads")
    if args.download_zip.strip():
        downloads["zip"] = resolve_ref(args.download_zip, "downloads", f"{slug}-zip", "downloads")

    tags = parse_list(args.tags)
    assets_used = parse_list(args.assets_used)
    doc_id = args.doc_id.strip()
    repo = args.repo.strip()
    date = args.date.strip() or _dt.date.today().isoformat()
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", date):
        sys.exit("오류: --date 는 YYYY-MM-DD 형식이어야 합니다.")

    # 3) games.json 항목 구성 (빈 선택 필드는 생략)
    games = load_list(GAMES_JSON)
    prev = next((g for g in games if isinstance(g, dict) and g.get("id") == slug), None)
    entry: dict = {
        "id": slug,
        "title": title,
        "description": args.description.strip(),
        "emoji": args.emoji.strip() or "🎮",
        "url": url,
    }
    if repo:
        entry["repo"] = repo
    if thumb:
        entry["thumb"] = thumb
    if trailer:
        entry["trailer"] = trailer
    if args.size.strip():
        entry["size"] = args.size.strip()
    if args.started_at.strip():
        entry["startedAt"] = args.started_at.strip()
    if args.updated_at.strip():
        entry["updatedAt"] = args.updated_at.strip()
    if args.version.strip():
        entry["version"] = args.version.strip()
    entry["tags"] = tags
    entry["assetsUsed"] = assets_used
    if doc_id:
        entry["docId"] = doc_id
    if downloads:
        entry["downloads"] = downloads
    if args.download_url.strip():
        entry["downloadUrl"] = args.download_url.strip()
    entry["date"] = date

    # 4) 업데이트 히스토리(changelog[]): 기존 이력 보존 + 새 버전을 맨 위에 추가
    old_changelog = normalize_changelog(prev.get("changelog")) if prev else []
    changelog = old_changelog
    changelog_note = args.changelog_note.strip()
    if changelog_note:
        history = [
            {
                "version": args.version.strip() or (str(prev.get("version", "") or "").strip() if prev else "") or "업데이트",
                "date": args.updated_at.strip() or _dt.datetime.now().strftime("%Y-%m-%d %H:%M"),
                "note": changelog_note,
                "url": url,
            }
        ] + [dict(c) for c in old_changelog]
        old_url = str(prev.get("url", "") or "").strip() if prev else ""
        if prev and old_url and old_url.replace("./", "", 1) != url.replace("./", "", 1):
            already = any(str(c.get("url", "") or "").strip() == old_url for c in old_changelog)
            if not already:
                if old_changelog and not str(old_changelog[0].get("url", "") or "").strip():
                    # 직전 이력 항목에 url이 비어 있었다면 직전 현재 url을 채워 보존
                    history[1]["url"] = old_url
                else:
                    prev_entry = make_prev_changelog_entry(prev)
                    if prev_entry:
                        history.insert(1, prev_entry)
        changelog = history
        print(f"· changelog[] 맨 위 추가: {changelog[0].get('version', '')} — {changelog_note[:50]}")
    if changelog:
        entry["changelog"] = changelog

    games = [g for g in games if not (isinstance(g, dict) and g.get("id") == slug)]
    games.insert(0, entry)
    save_list(GAMES_JSON, games)
    print(f"✓ games.json 등록: {slug}  ({title})")

    # 5) 공용 에셋 양방향 연결: assets.json usedIn[] 에 {id,title,repo,url} 추가
    if assets_used:
        assets = load_list(ASSETS_JSON)
        by_id = {a.get("id"): a for a in assets if isinstance(a, dict)}
        linked, missing = [], []
        for aid in assets_used:
            a = by_id.get(aid)
            if a is None:
                missing.append(aid)
                continue
            used = a.get("usedIn")
            if not isinstance(used, list):
                used = []
            # 중복 제거 (문자열 ID 또는 객체 id 모두)
            cleaned = []
            for u in used:
                if isinstance(u, str):
                    if u == slug:
                        continue
                elif isinstance(u, dict):
                    if u.get("id") == slug:
                        continue
                cleaned.append(u)
            cleaned.append({"id": slug, "title": title, "repo": repo, "url": url})
            a["usedIn"] = cleaned
            linked.append(aid)
        if linked:
            save_list(ASSETS_JSON, assets)
            print("✓ assets.json usedIn 연결: " + ", ".join(linked))
        if missing:
            print("  ! assets.json 에 없어 연결하지 못한 에셋: " + ", ".join(missing))

    # 6) 기획서 양방향 연결: docs.json gameId/gameTitle
    if doc_id:
        docs = load_list(DOCS_JSON)
        target = None
        for d in docs:
            if isinstance(d, dict) and d.get("id") == doc_id:
                target = d
                break
        if target is None:
            print(f"  ! docs.json 에 '{doc_id}' 기획서가 없어 연결하지 못했습니다.")
        else:
            target["gameId"] = slug
            target["gameTitle"] = title
            save_list(DOCS_JSON, docs)
            print(f"✓ docs.json 연결: {doc_id} → gameId={slug} ({title})")

    print("\n다음 단계:")
    print(f"  git add games.json {'games/' + slug + '*' if args.html or thumb or trailer else ''}".rstrip())
    print(f'  git commit -m "feat: add game {slug}" && git push')
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
