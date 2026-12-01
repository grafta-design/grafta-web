#!/usr/bin/env python3
"""Fail if a page types a version: those go out of date with each release,
unnoticed. A line saying what a measure was taken on says so for good, and is
let through. Tool counts come from src/generated/tools.json and are never typed.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ["src/content", "src/components", "src/routes"]
MEASURED_ON = re.compile(r"release build of|measured on", re.IGNORECASE)
VERSION = re.compile(r"(?<![\w.])v?\d+\.\d+\.\d+(?![\w.])")
SKIP = re.compile(r"\.test\.|generated|icons\.")


def pages():
    for name in PAGES:
        yield from (
            p
            for p in (ROOT / name).rglob("*")
            if p.is_file() and p.suffix in {".ts", ".tsx", ".md"} and not SKIP.search(p.name)
        )


def main():
    wrong = []
    for path in pages():
        for line_number, line in enumerate(path.read_text().splitlines(), 1):
            if VERSION.search(line) and not MEASURED_ON.search(line):
                wrong.append(f"{path.relative_to(ROOT)}:{line_number}: types a version: {line.strip()[:70]}")
    print("\n".join(wrong) or "no page types a version")
    return 1 if wrong else 0


if __name__ == "__main__":
    sys.exit(main())
