#!/usr/bin/env python3
"""Build the GitHub Pages tree (sims.shamayma.co.il) from site/book.json: the approved simulations, the pages they
embed in an <iframe>, every file those pages load, and the asset-only folders beside them — nothing else. Unapproved pages stay off the internet.

  python3 site/build_pages.py [out=_site]   -> prints "published <N> files (<P> pages)"
"""
import json, pathlib, re, shutil, sys

DOMAIN = "sims.shamayma.co.il"
EXT = r"(?:csv|json|geojson|js|mjs|css|png|jpe?g|webp|svg|gif|ico|txt|dat|bin|woff2?|ttf|otf|mp4|webm|mp3|wav|ogg|pdf)"
ASSET = re.compile(r"\." + EXT + r"$", re.I)
ATTR = re.compile(r"""\b(src|href)\s*=\s*["']([^"'<>]+)["']""", re.I)
IFRAME = re.compile(r"""<iframe\b[^>]*?\bsrc\s*=\s*["']([^"'<>]+)["']""", re.I)
CSS_URL = re.compile(r"""url\(\s*["']?([^"')]+)["']?\s*\)""", re.I)
LITERAL = re.compile(r"""["'`]([^"'`\s<>()]+\.""" + EXT + r""")(?:[?#][^"'`]*)?["'`]""", re.I)


def references(text, is_html):
    """Local references in one file: (target, may_be_page). Pages (.html) count only when embedded via <iframe>."""
    refs = [(m.group(1), True) for m in IFRAME.finditer(text)] if is_html else []
    if is_html:
        refs += [(m.group(2), False) for m in ATTR.finditer(text)]
    refs += [(m.group(1), False) for m in CSS_URL.finditer(text)]
    refs += [(m.group(1), False) for m in LITERAL.finditer(text)]
    return refs


def resolve(repo, src_file, target):
    target = re.split(r"[?#]", target.strip(), maxsplit=1)[0]
    if not target or re.match(r"^([a-z][a-z0-9+.-]*:|//|/)", target, re.I):
        return None   # external, data:, root-absolute or empty
    path = (src_file.parent / target).resolve()
    try:
        rel = path.relative_to(repo)
    except ValueError:
        return None   # outside the repo
    return rel.as_posix() if path.is_file() else None


def build(repo, out):
    repo, out = pathlib.Path(repo).resolve(), pathlib.Path(out).resolve()
    # out is emptied first: never the repo, a folder holding it, or a folder inside it other than _site
    if out == repo or repo.is_relative_to(out) or (out.is_relative_to(repo) and out != repo / "_site"):
        raise ValueError(f"refusing to build into {out}: it would empty the repo or part of it")
    book = json.loads((repo / "site" / "book.json").read_text(encoding="utf-8"))
    nodes = [*book["chapters"], *[s for c in book["chapters"] for s in c.get("subchapters", [])], book.get("extra") or {}]
    todo = []
    for s in (s for n in nodes for s in n.get("sims", []) if s.get("approved") is True):
        hit = resolve(repo, repo / "site" / "book.json", "../" + str(s.get("path", "")))
        if not hit or hit != s["path"]:
            raise ValueError(f"approved simulation {s.get('id')!r}: path {s.get('path')!r} is not a file inside the repo")
        todo.append(hit)
    published = set()
    while todo:
        rel = todo.pop()
        if rel in published:
            continue
        published.add(rel)
        f = repo / rel
        if f.suffix.lower() not in (".html", ".htm", ".js", ".mjs", ".css"):
            continue
        is_html = f.suffix.lower() in (".html", ".htm")
        if is_html:   # asset-only folders beside a page go along: file names built in code can't be scanned
            for d in f.parent.iterdir():
                files = [x for x in d.rglob("*") if x.is_file()] if d.is_dir() and not d.name.startswith(".") else []
                if files and not any(x.suffix.lower() in (".html", ".htm") for x in files):
                    todo += [x.relative_to(repo).as_posix() for x in files if ASSET.search(x.name)]
        for target, may_be_page in references(f.read_text(encoding="utf-8", errors="replace"), is_html):
            hit = resolve(repo, f, target)
            if hit and (not hit.lower().endswith((".html", ".htm")) or may_be_page):
                todo.append(hit)
    if out.exists():
        shutil.rmtree(out)
    for rel in sorted(published):
        (out / rel).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(repo / rel, out / rel)
    (out / "site").mkdir(parents=True, exist_ok=True)
    shutil.copy2(repo / "site" / "book.json", out / "site" / "book.json")
    shutil.copy2(pathlib.Path(__file__).with_name("pages_index.html"), out / "index.html")
    (out / "CNAME").write_text(DOMAIN + "\n")
    (out / ".nojekyll").write_text("")
    return sorted(published)


def main():
    repo = pathlib.Path(__file__).resolve().parent.parent
    out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else repo / "_site"
    published = build(repo, out)
    pages = sum(1 for p in published if p.endswith((".html", ".htm")))
    print(f"published {len(published)} files ({pages} pages) to {out}")


if __name__ == "__main__":
    main()
