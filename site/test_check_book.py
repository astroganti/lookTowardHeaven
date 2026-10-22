"""Tests for check_book.py — run: python3 -m unittest discover -s site -p 'test_*.py' -v"""
import copy, json, pathlib, sys, tempfile, unittest

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from check_book import book_names, check

STRUCTURE = """# Chapter & Subchapter Structure

### 01 — אחת / One
| Directory | Hebrew |
|-----------|--------|
| `a` | תת אחת |
| `halos` | הילות – Halo |

### 02 — שתיים / Two
*(no subchapters)*
"""

PAGES = ["01_x/a/p.html", "01_x/halos/h.html", "02_y/q.html",
         "99_extramaterial/e.html", "tools/t.html"]

GOOD = {
    "version": 1,
    "chapters": [
        {"id": "one", "folder": "01_x", "he": "אחת", "en": "One", "sims": [],
         "subchapters": [
             {"id": "a", "folder": "a", "he": "תת אחת",
              "sims": [{"id": "p", "path": "01_x/a/p.html", "he": "עמוד", "approved": True}]},
             {"id": "halos", "folder": "halos", "he": "הילות – Halo",
              "sims": [{"id": "h", "path": "01_x/halos/h.html", "he": "הילות", "approved": True}]}]},
        {"id": "two", "folder": "02_y", "he": "שתיים", "subchapters": [],
         "sims": [{"id": "q", "path": "02_y/q.html", "he": "קיו", "approved": False}]}],
    "extra": {"id": "extramaterial", "folder": "99_extramaterial", "he": "חומר נוסף",
              "sims": [{"id": "e", "path": "99_extramaterial/e.html", "he": "נוסף", "approved": True}]},
    "notListed": [{"path": "tools/", "why": "tools"}],
}


class CheckBook(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.repo = pathlib.Path(self.tmp.name)
        (self.repo / "docs").mkdir()
        (self.repo / "docs" / "STRUCTURE.md").write_text(STRUCTURE, encoding="utf-8")
        for p in PAGES:
            self.add_page(p)
        self.book = copy.deepcopy(GOOD)

    def tearDown(self):
        self.tmp.cleanup()

    def add_page(self, rel):
        f = self.repo / rel
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text("<!doctype html>", encoding="utf-8")

    def run_check(self):
        path = self.repo / "book.json"
        path.write_text(json.dumps(self.book, ensure_ascii=False), encoding="utf-8")
        return check(self.repo, path)

    def assertOneErrorWith(self, errors, *needles):
        self.assertEqual(len(errors), 1, errors)
        for n in needles:
            self.assertIn(n, errors[0])

    def test_valid_book_has_no_errors(self):
        self.assertEqual(self.run_check(), [])

    def test_unaccounted_page_fails(self):
        self.add_page("01_x/new.html")
        self.assertOneErrorWith(self.run_check(), "01_x/new.html")

    def test_name_mismatch_shows_both(self):
        self.book["chapters"][0]["subchapters"][1]["he"] = "הילות - Halo"
        self.assertOneErrorWith(self.run_check(), repr("הילות - Halo"), repr("הילות – Halo"))

    def test_missing_path_fails(self):
        self.book["chapters"][1]["sims"][0]["path"] = "02_y/gone.html"
        self.book["notListed"].append({"path": "02_y/q.html", "why": "keep page accounted"})
        self.assertOneErrorWith(self.run_check(), "gone.html")

    def test_misplaced_sim_fails(self):
        self.add_page("02_y/a/p2.html")
        self.book["chapters"][0]["sims"].append(
            {"id": "p2", "path": "02_y/a/p2.html", "he": "עמוד", "approved": True})
        self.assertOneErrorWith(self.run_check(), "02_y/a/p2.html")

    def test_misplaced_sim_in_subchapter_fails(self):
        self.book["chapters"][0]["subchapters"][0]["sims"][0]["path"] = "01_x/halos/h.html"
        self.book["chapters"][0]["subchapters"][1]["sims"] = []
        self.book["notListed"].append({"path": "01_x/a/p.html", "why": "keep page accounted"})
        self.assertOneErrorWith(self.run_check(), "01_x/halos/h.html")

    def test_misplaced_extra_allowed(self):
        self.add_page("99_extramaterial/sub/e2.html")
        self.book["extra"]["sims"].append(
            {"id": "e2", "path": "99_extramaterial/sub/e2.html", "he": "נוסף", "approved": True})
        self.assertEqual(self.run_check(), [])

    def test_duplicate_id_fails(self):
        self.book["chapters"][1]["sims"][0]["id"] = "p"
        self.assertOneErrorWith(self.run_check(), "'p'")

    def test_duplicate_node_id_fails(self):
        self.book["chapters"][1]["id"] = "a"
        self.assertOneErrorWith(self.run_check(), "'a'")

    def test_bad_id_format_fails(self):
        self.book["chapters"][1]["sims"][0]["id"] = "Q_1"
        self.assertOneErrorWith(self.run_check(), "'Q_1'")

    def test_approved_must_be_bool(self):
        self.book["chapters"][1]["sims"][0]["approved"] = "yes"
        self.assertOneErrorWith(self.run_check(), "approved")

    def test_emoji_in_name_fails(self):
        self.book["chapters"][1]["sims"][0]["he"] = "⭐ שעון"
        self.assertOneErrorWith(self.run_check(), "⭐ שעון")

    def test_empty_name_fails(self):
        self.book["chapters"][1]["sims"][0]["he"] = ""
        self.assertOneErrorWith(self.run_check(), "needs Hebrew")

    def test_name_without_hebrew_fails(self):
        self.book["chapters"][1]["sims"][0]["he"] = "Rainbow Geometry"
        self.assertOneErrorWith(self.run_check(), "Rainbow Geometry")

    def test_missing_chapter_fails(self):
        del self.book["chapters"][1]
        self.book["notListed"].append({"path": "02_y/", "why": "keep pages accounted"})
        self.assertOneErrorWith(self.run_check(), "chapters")

    def test_chapter_folder_must_match_number(self):
        self.book["chapters"][1]["folder"] = "03_y"
        errors = self.run_check()
        self.assertTrue(any("03_y" in e for e in errors), errors)

    def test_chapter_level_sim_inside_subchapter_folder_fails(self):
        self.book["chapters"][0]["sims"].append(self.book["chapters"][0]["subchapters"][0]["sims"].pop())
        self.assertOneErrorWith(self.run_check(), "01_x/a/p.html")

    def test_chapter_level_sim_in_non_book_folder_allowed(self):
        self.add_page("01_x/other/o.html")
        self.book["chapters"][0]["sims"].append(
            {"id": "o", "path": "01_x/other/o.html", "he": "אחר", "approved": True})
        self.assertEqual(self.run_check(), [])

    def test_hebrew_file_name_in_git_repo_is_accounted(self):
        import subprocess
        self.add_page("01_x/a/שמש.html")
        self.book["chapters"][0]["subchapters"][0]["sims"].append(
            {"id": "shemesh", "path": "01_x/a/שמש.html", "he": "שמש", "approved": True})
        subprocess.run(["git", "init", "-q", str(self.repo)], check=True)
        self.assertEqual(self.run_check(), [])

    def test_show_in_known_places_allowed(self):
        self.book["chapters"][0]["subchapters"][0]["sims"][0]["showIn"] = ["halos", "two"]
        self.assertEqual(self.run_check(), [])

    def test_show_in_unknown_place_fails(self):
        self.book["chapters"][0]["subchapters"][0]["sims"][0]["showIn"] = ["halos", "nowhere"]
        self.assertOneErrorWith(self.run_check(), "'nowhere'")

    def test_show_in_must_be_a_non_empty_list(self):
        self.book["chapters"][0]["subchapters"][0]["sims"][0]["showIn"] = "halos"
        self.assertOneErrorWith(self.run_check(), "showIn")

    def test_paths_must_stay_inside_the_repo(self):
        for bad in ("../x.html", "/etc/x.html", "01_x/a/p.txt", "01_x/../02_y/q.html"):
            self.book = copy.deepcopy(GOOD)
            self.book["chapters"][1]["sims"].append({"id": "bad", "path": bad, "he": "רע", "approved": False})
            errors = self.run_check()
            self.assertTrue(any(repr(bad) in e and "path" in e for e in errors), (bad, errors))

    def test_same_page_listed_twice_fails(self):
        self.book["chapters"][1]["sims"].append({"id": "q2", "path": "02_y/q.html", "he": "קיו", "approved": True})
        self.assertOneErrorWith(self.run_check(), "02_y/q.html")

    def test_listed_and_notlisted_fails(self):
        self.book["notListed"].append({"path": "02_y/q.html", "why": "both"})
        self.assertOneErrorWith(self.run_check(), "02_y/q.html")

    def test_extra_node_is_validated(self):
        self.book["extra"]["he"] = "חומר"
        self.assertOneErrorWith(self.run_check(), "חומר נוסף")
        self.book = copy.deepcopy(GOOD)
        self.book["extra"]["folder"] = "98_extra"
        self.assertTrue(any("99_extramaterial" in e for e in self.run_check()))

    def test_malformed_entry_reports_not_crashes(self):
        self.book["chapters"][1]["sims"][0]["path"] = None
        self.book["notListed"].append({"path": "02_y/q.html", "why": "keep accounted"})
        self.assertTrue(any("path" in e for e in self.run_check()))
        self.book = copy.deepcopy(GOOD)
        self.book["chapters"][1]["sims"][0]["he"] = 5
        self.assertOneErrorWith(self.run_check(), "5")

    def test_notlisted_folder_covers_pages(self):
        self.add_page("tools/deeper/b.html")
        self.assertEqual(self.run_check(), [])

    def test_stale_notlisted_fails(self):
        self.book["notListed"].append({"path": "02_y/old.html", "why": "gone"})
        self.assertOneErrorWith(self.run_check(), "02_y/old.html")

    def test_book_names_keeps_dashes_verbatim(self):
        md = "### 06 — אטמוספרה / Atmosphere\n| `halos` | הילות - Halo |"
        self.assertEqual(book_names(md), [("06", "אטמוספרה", [("halos", "הילות - Halo")])])

    def test_book_names_reads_chapters_without_subchapters(self):
        self.assertEqual(book_names(STRUCTURE),
                         [("01", "אחת", [("a", "תת אחת"), ("halos", "הילות – Halo")]),
                          ("02", "שתיים", [])])


if __name__ == "__main__":
    unittest.main()
