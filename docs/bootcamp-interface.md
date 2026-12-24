# Bootcamp interface

Open the local navigator from the repository root:

```sh
make start bootcamp
```

Visit [http://127.0.0.1:8080/bootcamp.html](http://127.0.0.1:8080/bootcamp.html). Set `BOOTCAMP_PORT=8081` on the make command to use another port. Stop the server with Ctrl+C. The static site needs no build step to open; use the server so JavaScript modules and the map can load.

## Using the navigator

- The overview contains a 30-day calendar, a curved path through 62 roadmap entries, and a compact ten-stage rail. Select a date to mark or remove its review; select an entry to inspect it and mark or remove its entry mark. These marks are independent of stage evidence.
- Scroll through the stage sections or use the rail and previous/next links. Select **Evidence complete** only after collecting the stage's work and evidence; toggle it off to mark it incomplete. Scrolling and navigation do not record evidence. The evidence ledger shows the number of marked stages.
- **Night** and **Morning** preview the two scene endpoints without changing marks. The next evidence change or reload returns the scene to recorded progress. **Pause background** stops background motion; **Resume background** restarts it. Reduced motion shows the selected scene without animation. The scene's birds appear at 20%, 40%, 60% and 80% of marked stages. The first-visit guide explains this progression and stays dismissed after closing.
- The moon rises as Night returns and sets behind the landscape as Morning
  approaches. Its position and visibility follow the same daylight value as
  the sun.
- Keyboard users can use arrow keys and Home/End on the calendar, roadmap and stage rails. The roadmap also shows entry details on pointer hover.

## Local progress and evidence

The browser's `localStorage` holds three independent records:

| Key | Contents |
| --- | --- |
| `upskill-boot-calendar-v1` | Start date (local date on first use) and reviewed dates |
| `bootcamp-road-entry-marks-v1` | Marked entry IDs in `phase:entry` form |
| `upskill-bootcamp-evidence-v1` | Zero-based stage indices marked complete |

Marks belong to the browser origin (including port); another browser or port has its own data. Clearing site storage removes them. If storage is blocked, marks may last only for the current view or session. The calendar marks dates as reviewed explicitly; elapsed dates alone do not count as reviewed.

These are self-reported marks, not proof of completed work or full curriculum completion. Link actual builds, results and takeaways in `memory/journey.md` and log demonstrated module work in `memory/progress.md`. Check the module's done criteria before counting curriculum completion.

## Maintaining the interface

Scrolling shifts mountains and land and scales nearer trees faster than distant trees, creating a camera descent. It also moves stage content
groups by small, bounded amounts. Pause background or enable reduced motion
to disable these offsets. Sunrise still follows recorded stage progress.

- `src/bootcamp.html` supplies the page shell; `src/bootcamp.js` owns stage descriptions and evidence marks. `src/bootcamp-scroll.js` and `src/stage-rail.js` provide the scrolling sequence and navigation. `src/stage-curriculum.js` adds read-only roadmap entries to stage cards.
- `src/boot-calendar.js` and `src/roadmap-road.js` own their respective review marks. `src/study-background.js` handles preview and motion; `src/study-birds.js` supplies the optional local renderer with SVG fallback. Related styles live in `src/`, with shared tokens in `src/tokens.css`.
- `docs/roadmap.md` is the original curriculum source. The schedule and preserved appendix live in `docs/bootcamp-roadmap.md`; `src/data/bootcamp-map.json` is generated from the schedule and checked against the original entries. The interface's ten stages group the final two schedule sections together. Keep stage descriptions and evidence in `src/bootcamp.js` aligned with the schedule. Do not hand edit the map.

After roadmap changes, refresh and check the appendix and map:

```sh
make bootcamp-sync
make bootcamp-check
```

For the project's static contract tests, run `make test-unit` (Python and Node are needed). The existing `make test-ui` runs Playwright smoke checks for the main site pages, not the bootcamp. Install Playwright and Chromium if needed with `python3 -m pip install playwright` and `python3 -m playwright install chromium`; serve the main site with `make serve` in another terminal first. For a different server address, set `UPSKILL_BASE_URL` when running `make test-ui`.

For a bootcamp visual review, open the navigator and check the initial scene, preview, pause, reduced motion and narrow layout. Mark and undo each kind of review separately, reload to check persistence, and verify that scrolling alone leaves the evidence count unchanged. If the map cannot load, check the server and regenerate it with `make bootcamp-sync`.
