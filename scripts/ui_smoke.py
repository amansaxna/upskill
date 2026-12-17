"""Browser smoke test. Requires `python -m pip install playwright` and a browser binary."""

import os
import sys


try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print("UI smoke tests require Playwright: python3 -m pip install playwright", file=sys.stderr)
    sys.exit(2)


BASE = os.environ.get("UPSKILL_BASE_URL", "http://127.0.0.1:8000")


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        errors = []
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        # R-01/R-03: a fresh browser has curriculum structure but no user state.
        page.goto(BASE + "/index.html")
        page.evaluate("localStorage.clear()")
        page.reload()
        assert page.locator("text=0/52 complete").count() == 1
        assert "upskill with AI" in page.title()
        assert page.get_by_role("button", name="Minimal View").count() == 1
        page.get_by_role("button", name="Minimal View").click()
        page.get_by_role("button", name="Show Course Showcase").click()
        # R-02/R-05/R-06: page titles, phase selector, and module workspace binding.
        page.goto(BASE + "/phases.html")
        assert "upskill with AI" in page.title()
        phase_buttons = page.locator(".phase-pill")
        assert phase_buttons.count() == 7
        phase_buttons.nth(5).click()
        assert page.locator("#phase-badge-num").inner_text() == "5"
        page.locator('[aria-label="Toggle module completion"]').first.click()
        page.goto(BASE + "/workspace.html")
        assert "upskill with AI" in page.title()
        page.locator(".workspace-phase").nth(4).click()
        assert page.locator("#active-chapter-num").inner_text() == "4"
        assert page.locator("#active-chapter-status").inner_text() == "Queued"
        page.locator(".workspace-phase").nth(3).click()
        # R-05/R-06: phase map and module selection update the workspace detail.
        page.locator(".module-item").nth(1).click()
        assert page.locator("#active-chapter-num").inner_text() == "3.1"
        assert page.locator("#active-chapter-title").inner_text() == "Context Engineering & Compaction"
        criterion = page.locator("button[onclick='toggleCriterion(this)']").first
        criterion.click()
        assert page.evaluate("localStorage.getItem('upskill-criteria')") is not None
        page.get_by_role("button", name="Collapse Curriculum Phases").click()
        assert page.locator("#curriculum-map-sidebar").get_attribute("hidden") is not None
        page.goto(BASE + "/calendar.html")
        # R-02/R-07: calendar day progress and shared task persistence.
        assert "upskill with AI" in page.title()
        assert page.locator('[title="Local day progress"]').count() == 1
        page.get_by_role("textbox", name="Add daily task...").fill("Playwright local task")
        page.get_by_role("button", name="Add daily task").click()
        page.reload()
        assert page.get_by_text("Local task: Playwright local task", exact=True).count() == 1
        assert page.get_by_role("button", name="Export local data").count() == 1
        # R-04/R-09/R-10: reset guard, cancel path, and export affordance.
        page.get_by_role("button", name="Reset all local data").click()
        assert page.get_by_role("dialog").count() == 1
        assert page.get_by_role("button", name="Export a copy of local data first").count() == 1
        page.get_by_role("button", name="Cancel").click()
        assert page.get_by_role("dialog").count() == 0
        page.get_by_role("button", name="Reset all local data").click()
        page.get_by_role("button", name="Yes, reset everything").click()
        page.wait_for_timeout(250)
        assert page.get_by_text("Local task: Playwright local task", exact=True).count() == 0
        assert page.evaluate("localStorage.getItem('upskill-criteria')") is None
        # R-07/R-08/R-10: reminders share local tasks and short timers produce an alert.
        page.goto(BASE + "/reminders.html")
        assert "upskill with AI" in page.title()
        assert page.get_by_text("No local reminders or tasks yet.").count() == 1
        page.get_by_role("button", name="New Reminder").click()
        page.get_by_role("textbox", name="Title").fill("Smoke timer")
        page.get_by_role("textbox", name="Due Date & Time").fill("in 2 seconds")
        page.get_by_role("button", name="Add Reminder").click()
        page.wait_for_timeout(2300)
        assert page.get_by_role("alert").count() == 1
        browser.close()
        if errors:
            raise AssertionError("browser console errors: " + " | ".join(errors))


if __name__ == "__main__":
    main()
