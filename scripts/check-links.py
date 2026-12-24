#!/usr/bin/env python3
"""Fails if any page points to a local file that does not exist. Runs before every deploy."""
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
SKIP = ("http:", "https:", "mailto:", "tel:", "data:", "javascript:", "#", "//")


class Refs(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        for k in ("href", "src"):
            v = a.get(k)
            if v and not v.startswith(SKIP) and "__BASE_URL__" not in v:
                self.refs.append(v)


bad, checked = [], 0
for page in sorted(ROOT.rglob("*.html")):
    if "_site" in page.parts or ".git" in page.parts:
        continue
    p = Refs()
    p.feed(page.read_text(encoding="utf-8"))
    for ref in p.refs:
        path = unquote(urlparse(ref).path)
        if not path:
            continue
        target = (ROOT / path.lstrip("/")) if path.startswith("/") else (page.parent / path)
        if target.is_dir():
            target = target / "index.html"
        checked += 1
        if not target.exists():
            bad.append(f"{page.relative_to(ROOT)} -> {ref}")

for f in ("site.config.js", "assets/js/site.js", "assets/css/site.css", "favicon.svg"):
    if not (ROOT / f).exists():
        bad.append(f"missing required file: {f}")

if bad:
    print("Broken references found:")
    print("\n".join("  " + b for b in bad))
    sys.exit(1)
print(f"OK: {checked} local references checked, all files exist.")
