import json
import re
import subprocess
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
PAGES = ["index.html", "phases.html", "workspace.html", "calendar.html", "reminders.html"]


class SiteContractTests(unittest.TestCase):
    def test_requirements_document_exists(self):
        requirements = (ROOT / "docs/requirements.md").read_text()
        for requirement_id in ("R-01", "R-02", "R-03", "R-04", "R-05", "R-06"):
            self.assertIn(requirement_id, requirements)

    def test_all_pages_and_shared_assets_exist(self):
        for page in PAGES:
            html = (SRC / page).read_text()
            self.assertIn('href="site-mark.svg"', html)
            self.assertIn('href="motion.css"', html)
            self.assertIn('confirm-modal.js', html)
            self.assertIn('confirm-modal.css', html)

    def test_product_name_is_used_in_page_titles(self):
        for page in PAGES:
            html = (SRC / page).read_text()
            self.assertIn("upskill with AI", html)

    def test_curriculum_shape_is_source_of_truth(self):
        phases = json.loads((SRC / "data/curriculum.json").read_text())
        self.assertEqual(len(phases), 7)
        self.assertEqual(sum(len(phase["items"]) for phase in phases), 52)

    def test_default_state_has_no_generated_local_items(self):
        stitch = (SRC / "stitch-data.js").read_text()
        self.assertIn("var customTasks = JSON.parse", stitch)
        self.assertIn("Local tasks/reminders appear only after the user creates them explicitly.", stitch)
        self.assertIn("No local tasks yet", stitch)
        self.assertIn("No local reminders yet", stitch)

    def test_reset_clears_all_known_local_keys(self):
        confirm = (SRC / "confirm-modal.js").read_text()
        for key in ("upskill-progress", "upskill-session", "upskill-calendar-todos", "upskill-reminders", "upskill-criteria"):
            self.assertIn(key, confirm)
        self.assertIn("upskill-data-reset", confirm)

    def test_reminder_timer_and_alert_contract(self):
        page = (SRC / "reminders.html").read_text()
        self.assertIn("value.match(/in\\s+(\\d+)\\s*", page)
        self.assertIn("showReminderToast", page)
        self.assertIn("scheduleReminder", page)
        self.assertIn("navigator.vibrate", page)

    def test_scripts_parse(self):
        for script in ("stitch-data.js", "confirm-modal.js"):
            result = subprocess.run(["node", "--check", str(SRC / script)], capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)

    def test_internal_page_links_resolve(self):
        for page in PAGES:
            html = (SRC / page).read_text()
            for href in re.findall(r'href="([^"#?]+)(?:#[^"]*)?"', html):
                if href.endswith(".html"):
                    self.assertTrue((SRC / href).exists(), f"{page}: missing {href}")


if __name__ == "__main__":
    unittest.main()
