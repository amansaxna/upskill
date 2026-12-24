import os
import unittest

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sync_playwright = None


EVIDENCE_KEY = "upskill-bootcamp-evidence-v1"
URL = os.environ.get("BOOTCAMP_URL", "http://127.0.0.1:8080/bootcamp.html")


@unittest.skipIf(sync_playwright is None, "Playwright is not installed")
class BootcampNavigationTests(unittest.TestCase):
    def test_celestial_bodies_do_not_overlap(self):
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch()
            try:
                page = browser.new_page(reduced_motion="reduce")
                page.goto(URL, wait_until="load")
                for daylight in (0, .05, .1, .19, .2, .21, .3, .5, 1, .3, .1, 0):
                    moon, sun = page.evaluate("""value => {
                      document.querySelector('.study-atmosphere').style.setProperty('--daylight', value);
                      return ['.forest-moon', '.forest-sun'].map(selector =>
                        Number(getComputedStyle(document.querySelector(selector)).opacity));
                    }""", daylight)
                    self.assertFalse(moon > 0 and sun > 0, (daylight, moon, sun))
                self.assertEqual(page.locator("#stage-count").inner_text(), "0 / 10 stages")
            finally:
                browser.close()

    def test_landing_and_stage_navigation_preserve_evidence(self):
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch()
            try:
                for width, height in ((1280, 800), (390, 844)):
                    with self.subTest(viewport=width):
                        context = browser.new_context(
                            viewport={"width": width, "height": height}, reduced_motion="reduce"
                        )
                        try:
                            page = context.new_page()
                            page.goto(URL, wait_until="load")
                            page.locator(".boot-scroll-stage").first.wait_for()
                            self.assertEqual(page.locator(".boot-scroll-stage").count(), 10)
                            rail = page.locator(".stage-rail--sequence")
                            links = rail.locator("a")
                            self.assertEqual(links.count(), 11)
                            self.assertEqual(links.locator(".stage-rail-number").all_text_contents(),
                                             [f"{i:02}" for i in range(11)])
                            self.assertEqual(page.locator("#stage-count").inner_text(), "0 / 10 stages")

                            # Seed only this isolated browser's storage to catch accidental writes.
                            page.evaluate("key => localStorage.setItem(key, '[1,6]')", EVIDENCE_KEY)
                            page.reload(wait_until="load")
                            page.locator(".boot-scroll-stage").first.wait_for()
                            for stage in (1, 5, 10, 3):
                                links.nth(stage).click()
                                page.wait_for_function(
                                    "stage => location.hash === `#bootcamp-stage-${stage}` && "
                                    "document.querySelector('.stage-rail--sequence a[aria-current=step]')"
                                    "?.getAttribute('href') === location.hash", arg=stage
                                )
                            # Scroll without clicking: the rail follows the visible section.
                            page.locator("#bootcamp-stage-7").evaluate(
                                "el => el.scrollIntoView({block: 'start', behavior: 'instant'})"
                            )
                            page.wait_for_function(
                                "document.querySelector('.stage-rail--sequence a[aria-current=step]')"
                                "?.getAttribute('href') === '#bootcamp-stage-7'"
                            )
                            links.nth(0).click()
                            page.wait_for_function("location.hash === '#bootcamp-overview' && window.scrollY < 5")
                            self.assertEqual(page.evaluate("key => localStorage.getItem(key)", EVIDENCE_KEY), "[1,6]")
                            self.assertEqual(page.locator("#stage-count").inner_text(), "2 / 10 stages")
                            self.assertEqual(page.locator('.boot-scroll-stage .stage-evidence-button[aria-pressed="true"]').count(), 2)
                        finally:
                            context.close()
            finally:
                browser.close()


if __name__ == "__main__":
    unittest.main()
