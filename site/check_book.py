#!/usr/bin/env python3
"""Check site/book.json — the website's list of the book's chapters, subchapters and simulations.

The website (readers' area) and the GitHub Pages publish step read only book.json, so it must
match the printed book exactly and account for every page in the repo.

  python3 site/check_book.py        -> prints problems and exits 1, or prints a summary and exits 0
"""
import json, os, pathlib, re, subprocess, sys

HEBREW = re.compile("[\u0590-\u05FF]")
EMOJI = re.compile("[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F]")
ID = re.compile(r"^[a-z0-9][a-z0-9-]*$")
SAFE_PATH = re.compile(r"^[^/\\:\0][^\\:\0]*\.html$")   # relative, no backslash/drive, ends .html (Hebrew names allowed)
CHAPTER = re.compile(r"^### (\d\d) — (.+?) / ")
ROW = re.compile(r"^\| `([^`]+)` \| (.+) \|$")


def book_names(structure_md):
    """Chapters and subchapters from docs/STRUCTURE.md, in book order, names verbatim."""
    out = []
    for line in structure_md.split("\n"):
        m = CHAPTER.match(line)
        if m:
            out.append((m.group(1), m.group(2), []))
            continue
        m = ROW.match(line)
        if m and out:
            out[-1][2].append((m.group(1), m.group(2)))
    return out


def html_pages(repo):
    """Every page in the repo, tracked or not (ignored folders stay out)."""
    if (repo / ".git").exists():
        out = subprocess.run(["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard", "*.html"],
                             cwd=repo, capture_output=True, text=True, check=True).stdout
        return {p for p in out.split("\0") if p}
    return {str(p.relative_to(repo)) for p in repo.rglob("*.html")}


def check(repo, book_path):
    repo = pathlib.Path(repo)
    book = json.loads(pathlib.Path(book_path).read_text(encoding="utf-8"))
    names = book_names((repo / "docs" / "STRUCTURE.md").read_text(encoding="utf-8"))
    errors = []
    chapters = book.get("chapters", [])
    extra = book.get("extra")

    # 1. the book's structure, names compared character for character
    if len(chapters) != len(names):
        errors.append(f"chapters: book.json has {len(chapters)}, docs/STRUCTURE.md has {len(names)}")
    for ch, (num, he, subs) in zip(chapters, names):
        if not ch.get("folder", "").startswith(num + "_"):
            errors.append(f"chapter {ch.get('id')!r}: folder {ch.get('folder')!r} should start with {num}_")
        if ch.get("he") != he:
            errors.append(f"chapter {ch.get('id')!r}: name {ch.get('he')!r} differs from the book's {he!r}")
        mine = [(s.get("folder"), s.get("he")) for s in ch.get("subchapters", [])]
        if [f for f, _ in mine] != [f for f, _ in subs]:
            errors.append(f"chapter {ch.get('id')!r}: subchapter folders {[f for f, _ in mine]} "
                          f"differ from the book's {[f for f, _ in subs]}")
        else:
            for (folder, got), (_, want) in zip(mine, subs):
                if got != want:
                    errors.append(f"subchapter {folder!r}: name {got!r} differs from the book's {want!r}")

    # 2. ids; 3. simulations; 4. placement
    nodes, sims = [], []   # (node, required path prefix)
    for ch in chapters:
        nodes.append(ch)
        sims += [(s, ch.get("folder", "") + "/") for s in ch.get("sims", [])]
        sub_dirs = {f"{ch.get('folder', '')}/{sub.get('folder', '')}/" for sub in ch.get("subchapters", [])}
        for s in ch.get("sims", []):   # a page inside a subchapter's folder belongs under that subchapter
            inside = [d for d in sub_dirs if str(s.get("path", "")).startswith(d)]
            if inside:
                errors.append(f"simulation {s.get('id')!r}: page {s.get('path')!r} is filed under the chapter, "
                              f"but sits in subchapter folder {inside[0]!r}")
        for sub in ch.get("subchapters", []):
            nodes.append(sub)
            sims += [(s, f"{ch.get('folder', '')}/{sub.get('folder', '')}/") for s in sub.get("sims", [])]
    if extra:
        if extra.get("he") != "חומר נוסף" or extra.get("folder") != "99_extramaterial":
            errors.append(f"extra: must be named 'חומר נוסף' with folder '99_extramaterial', "
                          f"not {extra.get('he')!r} / {extra.get('folder')!r}")
        nodes.append(extra)
        sims += [(s, extra.get("folder", "") + "/") for s in extra.get("sims", [])]

    for kind, items in (("chapter/subchapter", nodes), ("simulation", [s for s, _ in sims])):
        seen = set()
        for it in items:
            i = it.get("id")
            if not isinstance(i, str) or not ID.match(i):
                errors.append(f"{kind} id {i!r} must be lower-case letters, digits and dashes")
            elif i in seen:
                errors.append(f"{kind} id {i!r} is used twice")
            seen.add(i)

    node_ids = {n.get("id") for n in nodes}
    for s, _ in sims:   # showIn: the chapters/subchapters where the site shows it, instead of its folder's place
        if "showIn" not in s:
            continue
        where = s["showIn"]
        if not isinstance(where, list) or not where:
            errors.append(f"simulation {s.get('id')!r}: showIn must be a non-empty list of chapter/subchapter ids")
            continue
        for w in where:
            if w not in node_ids:
                errors.append(f"simulation {s.get('id')!r}: showIn {w!r} is not a chapter or subchapter id")

    seen_paths = set()
    for s, prefix in sims:
        sid, path, he = s.get("id"), s.get("path"), s.get("he")
        if not isinstance(path, str) or not SAFE_PATH.match(path) or ".." in path.split("/"):
            errors.append(f"simulation {sid!r}: path {path!r} must be a repo-relative .html path")
            path = ""
        elif path in seen_paths:
            errors.append(f"simulation {sid!r}: page {path!r} is listed twice")
        seen_paths.add(path)
        if not isinstance(he, str):
            errors.append(f"simulation {sid!r}: name {he!r} must be text")
            he = None
        if not path:
            pass
        elif not (repo / path).is_file():
            errors.append(f"simulation {sid!r}: page {path!r} does not exist")
        elif not path.startswith(prefix):
            errors.append(f"simulation {sid!r}: page {path!r} is filed under {prefix!r}")
        if not isinstance(s.get("approved"), bool):
            errors.append(f"simulation {sid!r}: approved must be true or false, not {s.get('approved')!r}")
        if he is not None and (not HEBREW.search(he) or EMOJI.search(he)):
            errors.append(f"simulation {sid!r}: name {he!r} needs Hebrew letters and no emoji")

    # 5. every page accounted for; 6. no stale exclusions
    listed = {s.get("path") for s, _ in sims}
    excluded = [n.get("path", "") for n in book.get("notListed", [])]
    for page in sorted(html_pages(repo)):
        if page in listed or any(page == x or (x.endswith("/") and page.startswith(x)) for x in excluded):
            continue
        errors.append(f"page {page!r} is neither listed nor in notListed — decide where it belongs")
    for x in excluded:
        if x in listed:
            errors.append(f"page {x!r} is both listed and in notListed")
        if not (repo / x).exists():
            errors.append(f"notListed {x!r} does not exist")
    return errors


def main():
    here = pathlib.Path(__file__).resolve().parent
    book_path = here / "book.json"
    errors = check(here.parent, book_path)
    if errors:
        print("\n".join(errors))
        sys.exit(1)
    book = json.loads(book_path.read_text(encoding="utf-8"))
    subs = sum(len(c.get("subchapters", [])) for c in book["chapters"])
    sims = [s for c in book["chapters"] for s in c.get("sims", [])]
    sims += [s for c in book["chapters"] for sub in c.get("subchapters", []) for s in sub.get("sims", [])]
    sims += book.get("extra", {}).get("sims", [])
    approved = sum(1 for s in sims if s["approved"])
    print(f"book.json OK: {len(book['chapters'])} chapters, {subs} subchapters, "
          f"{len(sims)} simulations ({approved} approved)")


if __name__ == "__main__":
    main()
