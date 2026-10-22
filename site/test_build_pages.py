"""Tests for build_pages.py — run: python3 -m unittest discover -s site -p 'test_*.py' -v"""
import json, pathlib, sys, tempfile, unittest

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from build_pages import build

FILES = {
    "a/p.html": '<link rel="stylesheet" href="s.css"><script src="a.js"></script>'
                '<a href="other.html">more</a><a href="u.html">draft</a><iframe src="tab.html"></iframe>'
                '<img src="../../secret.png"><a href="https://example.com/x.png">ext</a>',
    "a/a.js": "fetch('data.csv').then(r => r.text()); const icon = `icons/i.svg`;",
    "a/s.css": "body { background: url('img.png') }",
    "a/data.csv": "x,y", "a/img.png": "PNG", "a/icons/i.svg": "<svg/>",
    "a/other.html": "<p>other</p>", "a/u.html": "<p>unapproved</p>",
    "a/tab.html": '<script src="tab.js"></script>', "a/tab.js": "1",
    "b/q.html": "<p>q</p>",
    "a/photos/x.jpg": "JPG", "a/photos/deep/y.gif": "GIF", "a/photos/README.md": "notes", "a/docs/README.md": "x",
    "a/mixed/z.png": "PNG", "a/mixed/page.html": "<p>page</p>",
}
BOOK = {"version": 1, "chapters": [{"id": "c", "folder": "a", "he": "פרק", "subchapters": [], "sims": [
    {"id": "p", "path": "a/p.html", "he": "עמוד", "approved": True},
    {"id": "u", "path": "a/u.html", "he": "טיוטה", "approved": False}]}],
    "extra": {"id": "extramaterial", "folder": "b", "he": "חומר נוסף",
              "sims": [{"id": "q", "path": "b/q.html", "he": "קיו", "approved": True}]}, "notListed": []}


class BuildPages(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.repo = pathlib.Path(self.tmp.name) / "repo"
        for rel, text in FILES.items():
            f = self.repo / rel
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(text, encoding="utf-8")
        (self.repo / "site").mkdir()
        (self.repo / "site" / "book.json").write_text(json.dumps(BOOK, ensure_ascii=False), encoding="utf-8")
        (pathlib.Path(self.tmp.name) / "secret.png").write_text("outside the repo")
        (pathlib.Path(self.tmp.name) / "outside.html").write_text("outside the repo")
        self.out = pathlib.Path(self.tmp.name) / "out"
        self.published = build(self.repo, self.out)

    def tearDown(self):
        self.tmp.cleanup()

    def test_publishes_approved_and_their_files(self):
        for rel in ("a/p.html", "a/a.js", "a/s.css", "a/data.csv", "a/img.png", "a/icons/i.svg", "b/q.html"):
            self.assertIn(rel, self.published)
            self.assertEqual((self.out / rel).read_text(encoding="utf-8"), FILES[rel])

    def test_unapproved_page_not_published(self):
        self.assertNotIn("a/u.html", self.published)
        self.assertFalse((self.out / "a/u.html").exists())

    def test_linked_unapproved_page_is_not_published(self):
        self.assertNotIn("a/other.html", self.published)

    def test_iframed_page_is_published_with_its_files(self):
        self.assertIn("a/tab.html", self.published)
        self.assertIn("a/tab.js", self.published)

    def test_book_json_cname_nojekyll_and_index_present(self):
        self.assertEqual(json.loads((self.out / "site/book.json").read_text(encoding="utf-8"))["version"], 1)
        self.assertEqual((self.out / "CNAME").read_text().strip(), "sims.shamayma.co.il")
        self.assertTrue((self.out / ".nojekyll").exists())
        self.assertIn("https://www.shamayma.co.il/sefer/", (self.out / "index.html").read_text(encoding="utf-8"))

    def test_refuses_reference_outside_repo(self):
        self.assertFalse(any("secret" in p for p in self.published))
        self.assertFalse((self.out / "secret.png").exists())
        self.assertEqual(sorted(p.name for p in self.out.iterdir()), [".nojekyll", "CNAME", "a", "b", "index.html", "site"])

    def test_asset_folder_beside_a_page_is_published(self):
        # pages that build file names in code (`img/${name}.jpg`) can't be scanned; their asset folders go along
        self.assertIn("a/photos/x.jpg", self.published)
        self.assertIn("a/photos/deep/y.gif", self.published)
        self.assertNotIn("a/photos/README.md", self.published)   # only asset types go along
        self.assertNotIn("a/docs/README.md", self.published)

    def test_folder_holding_pages_is_not_swept_in(self):
        self.assertNotIn("a/mixed/z.png", self.published)
        self.assertNotIn("a/mixed/page.html", self.published)

    def test_refuses_a_listed_path_outside_the_repo(self):
        book = json.loads((self.repo / "site" / "book.json").read_text(encoding="utf-8"))
        book["extra"]["sims"].append({"id": "x", "path": "../outside.html", "he": "בחוץ", "approved": True})
        (self.repo / "site" / "book.json").write_text(json.dumps(book, ensure_ascii=False), encoding="utf-8")
        with self.assertRaises(ValueError):
            build(self.repo, self.out)

    def test_refuses_to_empty_the_repo_or_a_folder_holding_it(self):
        for bad in (self.repo, self.repo / "a", self.repo.parent):
            with self.assertRaises(ValueError, msg=str(bad)):
                build(self.repo, bad)
        self.assertTrue((self.repo / "a" / "p.html").exists())
        build(self.repo, self.repo / "_site")   # the default output inside the repo is fine

    def test_rebuild_empties_out_first(self):
        (self.out / "stale.html").write_text("old")
        build(self.repo, self.out)
        self.assertFalse((self.out / "stale.html").exists())


if __name__ == "__main__":
    unittest.main()
