"""Keep the original roadmap appendix in the bootcamp roadmap in sync."""
import argparse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "docs/bootcamp-roadmap.md"
SOURCE = ROOT / "docs/roadmap.md"
BEGIN = "<!-- BEGIN ORIGINAL ROADMAP -->\n"
END = "\n<!-- END ORIGINAL ROADMAP -->"

parser = argparse.ArgumentParser()
parser.add_argument("--check", action="store_true")
args = parser.parse_args()
text = TARGET.read_text(encoding="utf-8")
prefix, rest = text.split(BEGIN, 1)
_, suffix = rest.split(END, 1)
expected = prefix + BEGIN + SOURCE.read_text(encoding="utf-8") + END + suffix
if args.check:
    if text != expected:
        raise SystemExit("Bootcamp appendix differs from the original roadmap")
else:
    TARGET.write_text(expected, encoding="utf-8")
