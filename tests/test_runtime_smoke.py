"""Gate G3 & G4 Static Guards — Local HTTP 200 Smoke & Performance Guardrails."""
from __future__ import annotations

import functools
import http.server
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
    ("/assets/images/hero-silhouette.jpg", "image/jpeg"),
    ("/assets/images/shuttle-macro.jpg", "image/jpeg"),
    ("/assets/images/arena-panorama.jpg", "image/jpeg"),
    ("/assets/images/court-standard.jpg", "image/jpeg"),
    ("/assets/images/court-vip.jpg", "image/jpeg"),
    ("/assets/images/court-competition.jpg", "image/jpeg"),
    ("/assets/images/gear-racket-studio.jpg", "image/jpeg"),
    ("/assets/images/lounge-shuttle-studio.jpg", "image/jpeg"),
    ("/assets/videos/scene-03-spin.mp4", "video/mp4"),
    ("/assets/videos/scene-09-racket.mp4", "video/mp4"),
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

    # TM-PERF-01: Verify DPR clamp, visibilitychange pause, reduced-motion guard, and Trigger-X off-screen start
    canvas_js = (ROOT / "assets/js/canvas-engine.js").read_text(encoding="utf-8")
    if "Math.min(window.devicePixelRatio || 1, 2)" not in canvas_js:
        fail("TM-PERF-01 missing DPI <= 2 clamp in canvas-engine.js")
    if "visibilitychange" not in canvas_js or "document.hidden" not in canvas_js:
        fail("TM-PERF-01 missing visibilitychange tab-pause guard in canvas-engine.js")

    choreo_js = (ROOT / "assets/js/scroll-choreography.js").read_text(encoding="utf-8")
    if "prefers-reduced-motion" not in choreo_js:
        fail("TM-PERF-01 missing prefers-reduced-motion guard in scroll-choreography.js")
    if "'-78vw'" not in choreo_js or "fireSmashS03" not in choreo_js:
        fail("TM-PERF-01 missing off-screen Trigger-X autonomous smash contract in scroll-choreography.js")

    print("[PASS] TM-PERF-01: DPI<=2 clamp, tab pause, reduced-motion & off-screen Trigger-X verified.")


if __name__ == "__main__":
    main()
