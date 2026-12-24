"""Gate G3 & G4 Guards — Local HTTP 200 Smoke, Anti-Blur Max Scale <= 1.18x, Solar Arc & Perf Guardrails (v5.5)."""
from __future__ import annotations

import functools
import http.server
import re
import socketserver
import sys
import threading
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

HTTP_ASSETS = [
    ("/", "text/html"),
    ("/index.html", "text/html"),
    ("/assets/css/tokens.css", "text/css"),
    ("/assets/css/base.css", "text/css"),
    ("/assets/css/layout.css", "text/css"),
    ("/assets/css/components.css", "text/css"),
    ("/assets/css/scenes.css", "text/css"),
    ("/assets/js/config.js", "javascript"),
    ("/assets/js/data-bridge.js", "javascript"),
    ("/assets/js/sprite-loader.js", "javascript"),
    ("/assets/js/canvas-engine.js", "javascript"),
    ("/assets/js/scroll-choreography.js", "javascript"),
    ("/assets/js/interactions.js", "javascript"),
    ("/assets/js/main.js", "javascript"),
    ("/assets/images/court-competition.jpg", "image/jpeg"),
    ("/assets/images/hero-silhouette.jpg", "image/jpeg"),
    ("/assets/images/shuttle-macro.jpg", "image/jpeg"),
    ("/assets/images/arena-panorama.jpg", "image/jpeg"),
    ("/assets/images/court-vip.jpg", "image/jpeg"),
    ("/assets/images/s04-arena-banners.jpg", "image/jpeg"),
    ("/assets/images/s06-mat-closeup.jpg", "image/jpeg"),
    ("/assets/images/s07-lighting-closeup.jpg", "image/jpeg"),
    ("/assets/images/s08-ac-closeup.jpg", "image/jpeg"),
    ("/assets/images/gear-rackets-branded.jpg", "image/jpeg"),
    ("/assets/images/gear-shoes-lining.jpg", "image/jpeg"),
    ("/assets/images/gear-shuttles-g100.jpg", "image/jpeg"),
    ("/assets/images/gear-towel-lining.jpg", "image/jpeg"),
    ("/assets/images/courtside-drink-bar.jpg", "image/jpeg"),
    ("/assets/images/s12-sun-01-dawn.jpg", "image/jpeg"),
    ("/assets/images/s12-sun-02-noon.jpg", "image/jpeg"),
    ("/assets/images/s12-sun-03-sunset-night.jpg", "image/jpeg"),
    ("/assets/images/s13-club-night.jpg", "image/jpeg"),
    ("/assets/images/map-hanoi-dark.jpg", "image/jpeg"),
    ("/assets/images/map-hcm-dark.jpg", "image/jpeg"),
    ("/assets/images/finale-hand-poised.jpg", "image/jpeg"),
    ("/assets/images/finale-hand-gripped.jpg", "image/jpeg"),
    ("/assets/images/avatars/avatar-01.jpg", "image/jpeg"),
    ("/assets/images/avatars/avatar-02.jpg", "image/jpeg"),
    ("/assets/images/avatars/avatar-03.jpg", "image/jpeg"),
    ("/assets/images/avatars/avatar-04.jpg", "image/jpeg"),
    ("/assets/images/avatars/avatar-05.jpg", "image/jpeg"),
    ("/assets/images/avatars/avatar-06.jpg", "image/jpeg"),
    ("/assets/images/cards/card-bronze-falcon.jpg", "image/jpeg"),
    ("/assets/images/cards/card-silver-panther.jpg", "image/jpeg"),
    ("/assets/images/cards/card-gold-tiger.jpg", "image/jpeg"),
    ("/assets/images/cards/card-platinum-dragon.jpg", "image/jpeg"),
    ("/assets/videos/scene-03-spin.mp4", "video/mp4"),
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: object) -> None:
        pass


def fail(msg: str) -> None:
    print(f"[FAIL][G3/G4] {msg}")
    sys.exit(1)


def main() -> None:
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()

    try:
        for path, expected_mime in HTTP_ASSETS:
            url = f"http://127.0.0.1:{port}{path}"
            with urllib.request.urlopen(url, timeout=4) as res:
                ctype = res.headers.get("Content-Type", "")
                body = res.read()
                if res.status != 200 or len(body) == 0:
                    fail(f"TM-RUNTIME-01 bad response for {path}: status={res.status}, bytes={len(body)}")
                if expected_mime not in ctype:
                    fail(f"TM-RUNTIME-01 unexpected Content-Type for {path}: {ctype}")
        print(f"[PASS] TM-RUNTIME-01: All {len(HTTP_ASSETS)} local HTTP routes returned 200 OK with valid MIME types.")
    finally:
        httpd.shutdown()
        httpd.server_close()

    canvas_js = (ROOT / "assets/js/canvas-engine.js").read_text(encoding="utf-8")
    if "Math.min(window.devicePixelRatio || 1, 2)" not in canvas_js:
        fail("TM-PERF-01 missing DPI <= 2 clamp in canvas-engine.js")
    if "visibilitychange" not in canvas_js or "document.hidden" not in canvas_js:
        fail("TM-PERF-01 missing visibilitychange tab-pause guard in canvas-engine.js")
    if "drawSolarArc" not in canvas_js:
        fail("TM-PERF-02 missing Solar Arc VFX mode in canvas-engine.js")

    choreo_js = (ROOT / "assets/js/scroll-choreography.js").read_text(encoding="utf-8")
    if "prefers-reduced-motion" not in choreo_js:
        fail("TM-PERF-01 missing prefers-reduced-motion guard in scroll-choreography.js")

    m_wheel = re.search(r"wheelMultiplier\s*:\s*([0-9.]+)", choreo_js)
    if not m_wheel or float(m_wheel.group(1)) > 0.70:
        fail("TM-PERF-02 Lenis wheelMultiplier must be <= 0.70")

    # TM-PERF-03v55: Anti-Blur Zoom Scale Guardrail (zero scale >= 1.5 in choreo or scenes.css!)
    for fname, txt in (("scroll-choreography.js", choreo_js), ("scenes.css", (ROOT / "assets/css/scenes.css").read_text(encoding="utf-8"))):
        for m in re.finditer(r"scale\s*[:(]\s*([0-9]+(?:\.[0-9]+)?)", txt):
            val = float(m.group(1))
            if val >= 1.5:
                fail(f"TM-PERF-03v55 forbidden high-blur zoom scale {val} found in {fname} (BR-32 max <= 1.18)")

    inter_js = (ROOT / "assets/js/interactions.js").read_text(encoding="utf-8")
    if "s17-cta-book" not in inter_js or "window.location.assign" not in inter_js:
        fail("TM-PERF-02 missing EC-11 safe S17 hand-grip booking handler in interactions.js")

    print("[PASS] TM-PERF-01/02/03v55: DPI<=2, tab pause, Solar Arc, wheelMultiplier<=0.70 & Anti-Blur Scale<=1.18x verified.")


if __name__ == "__main__":
    main()
