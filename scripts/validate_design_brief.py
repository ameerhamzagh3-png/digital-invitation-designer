#!/usr/bin/env python3
"""Validate a digital invitation design brief for required planning sections.

Usage:
    python3 validate_design_brief.py path/to/brief.md

The script is read-only. It checks headings and obvious placeholder gaps;
it does not judge visual quality.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

REQUIRED_HEADINGS = [
    "Project",
    "Event and guests",
    "Creative direction",
    "Opening page",
    "Sections",
    "Interactions",
    "Assets",
    "Constraints and risks",
    "Stage gates",
]

CRITICAL_FIELDS = [
    "Design name",
    "Format",
    "Date/time/timezone",
    "Venue/city",
    "RSVP deadline",
    "Opening type",
    "Tap target/instruction",
    "Skip/reduced-motion fallback",
]


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python3 validate_design_brief.py path/to/brief.md")
        return 2

    path = Path(sys.argv[1])
    if not path.is_file():
        print(f"FAIL: file not found: {path}")
        return 2

    text = path.read_text(encoding="utf-8", errors="replace")
    failures: list[str] = []
    warnings: list[str] = []

    for heading in REQUIRED_HEADINGS:
        if not re.search(rf"^#{{1,3}}\s+{re.escape(heading)}\s*$", text, re.MULTILINE):
            failures.append(f"Missing heading: {heading}")

    for field in CRITICAL_FIELDS:
        match = re.search(rf"^- {re.escape(field)}:[ \t]*(.*)$", text, re.MULTILINE)
        if not match:
            failures.append(f"Missing field: {field}")
        elif not match.group(1).strip():
            failures.append(f"Blank critical field: {field}")

    if "Missing" in text:
        warnings.append("Brief still contains assets marked Missing.")
    if "TBD" in text or "TODO" in text:
        warnings.append("Brief contains TBD/TODO placeholders.")
    if "sample bank" in text.lower():
        warnings.append("Check that no sample bank details will be shown to guests.")

    for warning in warnings:
        print(f"WARNING: {warning}")

    if failures:
        for failure in failures:
            print(f"FAIL: {failure}")
        return 1

    print("PASS: design brief has the required planning sections and critical fields.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
