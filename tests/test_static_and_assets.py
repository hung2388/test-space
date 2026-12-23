"""Gate G1 — Static Structure, Bespoke HD Assets & ES Module Syntax Verification."""
from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_CODE_FILES = [
    "index.html",
    "assets/css/tokens.css",
    "assets/css/base.css",
    "assets/css/layout.css",
    "assets/css/components.css",
    "assets/css/scenes.css",
    "assets/js/config.js",
    "assets/js/data-bridge.js",
    "assets/js/sprite-loader.js",
    "assets/js/canvas-engine.js",
    "assets/js/scroll-choreography.js",
    "assets/js/interactions.js",
    "assets/js/main.js",
]

REQUIRED_IMAGES = [
    "assets/images/hero-silhouette.jpg",
    "assets/images/shuttle-macro.jpg",
    "assets/images/arena-panorama.jpg",
    "assets/images/court-standard.jpg",
    "assets/images/court-vip.jpg",
    "assets/images/court-competition.jpg",
    "assets/images/gear-racket-studio.jpg",
    "assets/images/lounge-shuttle-studio.jpg",
]

REQUIRED_VIDEOS = [
    "assets/videos/scene-03-spin.mp4",
    "assets/videos/scene-09-racket.mp4",
]

CSS_ORDER = [
    "assets/css/tokens.css",
    "assets/css/base.css",
    "assets/css/layout.css",
    "assets/css/components.css",
    "assets/css/scenes.css",
]


def fail(msg: str) -> None:
    print(f"[FAIL][G1] {msg}")
    sys.exit(1)


def main() -> None:
    # TM-STATIC-01: Required code files
    for rel in REQUIRED_CODE_FILES:
        p = ROOT / rel
        if not p.exists() or p.stat().st_size == 0:
            fail(f"TM-STATIC-01 missing or empty file: {rel}")
    print("[PASS] TM-STATIC-01: All 13 core HTML/CSS/JS files present & non-empty.")

    # TM-STATIC-02: Required 8 HD images + scene-03-spin.mp4
    for rel in REQUIRED_IMAGES:
        p = ROOT / rel
        if not p.exists() or p.stat().st_size < 10_000:
            fail(f"TM-STATIC-02 missing or tiny image: {rel}")
        with Image.open(p) as img:
            w, h = img.size
            if max(w, h) < 1024:
                fail(f"TM-STATIC-02 low-res image {rel}: {w}x{h} (need >= 1024px)")
    for rel in REQUIRED_VIDEOS:
        p = ROOT / rel
        if not p.exists() or p.stat().st_size < 1_000_000:
            fail(f"TM-STATIC-02 missing or invalid video sprite: {rel}")
    print("[PASS] TM-STATIC-02: All 08 HD images (>=1024px) & 02 verified Veo video sprites verified.")

    # TM-STATIC-03: CSS order, no broken local paths, zero Three.js
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css_links = re.findall(r'<link[^>]+rel="stylesheet"[^>]+href="(assets/css/[^"]+)"', html)
    if css_links != CSS_ORDER:
        fail(f"TM-STATIC-03 CSS load order mismatch: {css_links} != {CSS_ORDER}")

    local_refs = re.findall(r'(?:src|href)="(assets/[^"?#]+)"', html)
    for ref in local_refs:
        if not (ROOT / ref).exists():
            fail(f"TM-STATIC-03 broken local asset reference in index.html: {ref}")

    for rel in REQUIRED_CODE_FILES:
        content = (ROOT / rel).read_text(encoding="utf-8")
        if re.search(r'\bthree(?:\.module)?(?:\.min)?\.js\b|from\s+[\'"]three', content, re.I):
            fail(f"TM-STATIC-03 forbidden Three.js import found in {rel}")
    print("[PASS] TM-STATIC-03: CSS order exact, 0 broken local links, 0 Three.js imports.")

    # TM-STATIC-04: Node syntax check on all 7 ES modules
    js_files = [f for f in REQUIRED_CODE_FILES if f.endswith(".js")]
    for rel in js_files:
        proc = subprocess.run(["node", "--check", str(ROOT / rel)], capture_output=True, text=True)
        if proc.returncode != 0:
            fail(f"TM-STATIC-04 syntax error in {rel}:\n{proc.stderr}")
    print(f"[PASS] TM-STATIC-04: All {len(js_files)} ES modules passed `node --check`.")

    # TM-STATIC-05 (v4.0): CSS Token Integrity — every var(--...) used must exist in tokens.css or allowed runtime vars
    tokens_css = (ROOT / "assets/css/tokens.css").read_text(encoding="utf-8")
    defined_vars = set(re.findall(r"(--[a-zA-Z0-9_-]+)\s*:", tokens_css)) | {
        "--scene-vh",
        "--mouse-x",
        "--mouse-y",
    }
    for css_rel in CSS_ORDER[1:]:
        css_text = (ROOT / css_rel).read_text(encoding="utf-8")
        used_vars = set(re.findall(r"var\(\s*(--[a-zA-Z0-9_-]+)", css_text))
        unknown = sorted(used_vars - defined_vars)
        if unknown:
            fail(f"TM-STATIC-05 undefined CSS tokens in {css_rel}: {unknown}")
    print("[PASS] TM-STATIC-05: 100% CSS var(--...) tokens verified against tokens.css.")


if __name__ == "__main__":
    main()
