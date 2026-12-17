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
        page.goto(BASE + "/index.html")
        assert page.locator("text=0/52 complete").count() == 1
        assert page.get_by_role("button", name="Minimal View").count() == 1
        page.get_by_role("button", name="Minimal View").click()
        page.get_by_role("button", name="Show Course Showcase").click()
        page.goto(BASE + "/calendar.html")
        assert page.locator('[title="Local day progress"]').count() == 1
        assert page.get_by_role("button", name="Export local data").count() == 1
        page.get_by_role("button", name="Reset all local data").click()
        assert page.get_by_role("dialog").count() == 1
        page.get_by_role("button", name="Cancel").click()
        assert page.get_by_role("dialog").count() == 0
        page.goto(BASE + "/reminders.html")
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
