"""Gate G1 — Static Structure, Pure Native HD Assets (Zero Photoshop) & ES Module Syntax Verification (v5.5)."""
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

# 25 Pure Native HD Images + 6 Member Avatars (Zero Photoshop!)
REQUIRED_IMAGES = [
    "assets/images/court-competition.jpg",
    "assets/images/hero-silhouette.jpg",
    "assets/images/shuttle-macro.jpg",
    "assets/images/arena-panorama.jpg",
    "assets/images/court-vip.jpg",
    "assets/images/s04-arena-banners.jpg",
    "assets/images/s06-mat-closeup.jpg",
    "assets/images/s07-lighting-closeup.jpg",
    "assets/images/s08-ac-closeup.jpg",
    "assets/images/gear-rackets-branded.jpg",
    "assets/images/gear-shoes-lining.jpg",
    "assets/images/gear-shuttles-g100.jpg",
    "assets/images/gear-towel-lining.jpg",
    "assets/images/courtside-drink-bar.jpg",
    "assets/images/s12-sun-01-dawn.jpg",
    "assets/images/s12-sun-02-noon.jpg",
    "assets/images/s12-sun-03-sunset-night.jpg",
    "assets/images/s13-club-night.jpg",
    "assets/images/map-hanoi-dark.jpg",
    "assets/images/map-hcm-dark.jpg",
    "assets/images/finale-hand-poised.jpg",
    "assets/images/finale-hand-gripped.jpg",
]

REQUIRED_AVATARS = [f"assets/images/avatars/avatar-0{i}.jpg" for i in range(1, 7)]
REQUIRED_CARDS = [
    "assets/images/cards/card-bronze-falcon.jpg",
    "assets/images/cards/card-silver-panther.jpg",
    "assets/images/cards/card-gold-tiger.jpg",
    "assets/images/cards/card-platinum-dragon.jpg",
]

REQUIRED_VIDEOS = [
    "assets/videos/scene-03-spin.mp4",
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
    for rel in REQUIRED_CODE_FILES:
        p = ROOT / rel
        if not p.exists() or p.stat().st_size == 0:
            fail(f"TM-STATIC-01 missing or empty file: {rel}")
    print("[PASS] TM-STATIC-01: All 13 core HTML/CSS/JS files present & non-empty.")

    for rel in REQUIRED_IMAGES:
        p = ROOT / rel
        if not p.exists() or p.stat().st_size < 10_000:
            fail(f"TM-STATIC-02v55 missing or tiny image: {rel}")
        with Image.open(p) as img:
            w, h = img.size
            if max(w, h) < 1024:
                fail(f"TM-STATIC-02v55 low-res image {rel}: {w}x{h} (need >= 1024px)")
    for rel in REQUIRED_AVATARS + REQUIRED_CARDS:
        p = ROOT / rel
        if not p.exists() or p.stat().st_size < 10_000:
            fail(f"TM-STATIC-02v55 missing or tiny asset: {rel}")
    for rel in REQUIRED_VIDEOS:
        p = ROOT / rel
        if not p.exists() or p.stat().st_size < 1_000_000:
            fail(f"TM-STATIC-02v55 missing or invalid video sprite: {rel}")
    print(f"[PASS] TM-STATIC-02v55: All {len(REQUIRED_IMAGES)} HD photos, {len(REQUIRED_CARDS)} metallic cards, {len(REQUIRED_AVATARS)} avatars & spin video verified.")

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css_links = re.findall(r'<link[^>]+rel="stylesheet"[^>]+href="(assets/css/[^"]+)"', html)
    if css_links != CSS_ORDER:
        fail(f"TM-STATIC-03 CSS load order mismatch: {css_links} != {CSS_ORDER}")

    # Verify every active src/href exists (excluding optional auto-upgrade data-upgrade-src attributes)
    local_refs = re.findall(r'(?<!upgrade-)(?:src|href)="(assets/[^"?#]+)"', html)
    for ref in local_refs:
        if not (ROOT / ref).exists():
            fail(f"TM-STATIC-03 broken local asset reference in index.html: {ref}")

    for rel in REQUIRED_CODE_FILES:
        content = (ROOT / rel).read_text(encoding="utf-8")
        if re.search(r'\bthree(?:\.module)?(?:\.min)?\.js\b|from\s+[\'"]three', content, re.I):
            fail(f"TM-STATIC-03 forbidden Three.js import found in {rel}")
    print("[PASS] TM-STATIC-03: CSS order exact, 0 broken local links, 0 Three.js imports.")

    js_files = [f for f in REQUIRED_CODE_FILES if f.endswith(".js")]
    for rel in js_files:
        proc = subprocess.run(["node", "--check", str(ROOT / rel)], capture_output=True, text=True)
        if proc.returncode != 0:
            fail(f"TM-STATIC-04 syntax error in {rel}:\n{proc.stderr}")
    print(f"[PASS] TM-STATIC-04: All {len(js_files)} ES modules passed `node --check`.")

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
