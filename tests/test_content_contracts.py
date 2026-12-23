"""Gate G2 — Constitution, Pure-Sports Content, Brevity & 16-Scene Pacing Contracts."""
from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

FORBIDDEN_IT_TERMS = [
    r"\bSQL\b",
    r"\bSQL Server\b",
    r"\bdatabase\b",
    r"cơ sở dữ liệu",
    r"\bstored procedure\b",
    r"\btrigger\b",
    r"\bschema\b",
    r"\bAPI\b",
    r"\bREST\b",
    r"\bbackend\b",
    r"\bfrontend\b",
    r"\bFastAPI\b",
    r"\bserver\b",
    r"\bPOS\b",
    r"\bUI/UX\b",
    r"\bframework\b",
    r"\bmicroservice\b",
    r"\bcloud\b",
    r"\bsoftware\b",
    r"phần mềm quản lý",
    r"khóa giao dịch",
    r"\btemporal\b",
    r"\bquery\b",
    r"\binjection\b",
    r"\badmin\b",
    r"\bRBAC\b",
    r"\btoken\b",
    r"\bJWT\b",
    r"\bHTML\b",
    r"\bCSS\b",
    r"\bJavaScript\b",
    r"\bCanvas\b",
    r"\bWebGL\b",
    r"\bThree\.js\b",
]


class VisibleTextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.skip_depth = 0
        self.in_body = False
        self.current_scene: str | None = None
        self.body_chunks: list[str] = []
        self.scene_chunks: dict[str, list[str]] = {}
        self.scenes: list[dict[str, str]] = []
        self.forbidden_ui_hits: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v or "") for k, v in attrs}
        if tag == "body":
            self.in_body = True
        if tag in ("script", "style", "noscript"):
            self.skip_depth += 1
            return

        cls = attr_map.get("class", "")
        el_id = attr_map.get("id", "")
        combined = f"{cls} {el_id}".lower()
        for bad_ui in ("slide-bar", "progress-bar", "btn-next", "btn-prev", "play-pause", "pagination-dots"):
            if bad_ui in combined:
                self.forbidden_ui_hits.append(f"<{tag} id='{el_id}' class='{cls}'>")

        if tag == "section" and "scene" in cls.split():
            self.scenes.append(attr_map)
            self.current_scene = el_id
            self.scene_chunks[el_id] = []

    def handle_endtag(self, tag: str) -> None:
        if tag in ("script", "style", "noscript") and self.skip_depth > 0:
            self.skip_depth -= 1
            return
        if tag == "section" and self.current_scene:
            self.current_scene = None

    def handle_data(self, data: str) -> None:
        if not self.in_body or self.skip_depth > 0:
            return
        text = data.strip()
        if not text:
            return
        self.body_chunks.append(text)
        if self.current_scene:
            self.scene_chunks[self.current_scene].append(text)


def fail(msg: str) -> None:
    print(f"[FAIL][G2] {msg}")
    sys.exit(1)


def main() -> None:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    parser = VisibleTextExtractor()
    parser.feed(html)

    # TM-CONTENT-01: Exactly 16 scenes #scene-01 -> #scene-16
    expected_ids = [f"scene-{i:02d}" for i in range(1, 17)]
    actual_ids = [s.get("id", "") for s in parser.scenes]
    if actual_ids != expected_ids:
        fail(f"TM-CONTENT-01 scenes mismatch: got {actual_ids}")
    print("[PASS] TM-CONTENT-01: Exactly 16 scenes (#scene-01 -> #scene-16) verified.")

    # TM-CONTENT-02: Pacing 180vh +/- 10% (162..198), Scene 01 == 180
    vhs = []
    for s in parser.scenes:
        vh = int(s.get("data-vh", "0"))
        sid = s.get("id", "")
        if sid == "scene-01" and vh != 180:
            fail(f"TM-CONTENT-02 scene-01 baseline must be 180, got {vh}")
        if not (162 <= vh <= 198):
            fail(f"TM-CONTENT-02 {sid} data-vh={vh} outside 180 +/- 10% (162..198)")
        vhs.append(vh)
    print(f"[PASS] TM-CONTENT-02: All 16 scenes within 180vh +/-10% (min={min(vhs)}, max={max(vhs)}, total={sum(vhs)}vh).")

    # TM-CONTENT-03: Zero-IT Blacklist on all visible body text
    visible_body = " ".join(parser.body_chunks)
    for pattern in FORBIDDEN_IT_TERMS:
        m = re.search(pattern, visible_body, re.IGNORECASE)
        if m:
            fail(f"TM-CONTENT-03 forbidden IT term '{m.group(0)}' matched '{pattern}' in visible text!")
    print("[PASS] TM-CONTENT-03: 0 forbidden IT/DB/Software terms in visible text (100% Pure Sports).")

    # TM-CONTENT-04: Ultra-minimal word budget per scene
    for sid, chunks in parser.scene_chunks.items():
        # Exclude footer words inside scene-16 when measuring editorial scene brevity
        text = " ".join(chunks)
        if sid == "scene-16":
            text = text.split("TỔ HỢP")[0]
        words = re.findall(r"[^\s]+", text)
        limit = 115 if sid in ("scene-08", "scene-15") else 70
        if len(words) > limit:
            fail(f"TM-CONTENT-04 {sid} has {len(words)} visible words (limit {limit})")
    print("[PASS] TM-CONTENT-04: All 16 scenes satisfy ultra-minimal visual-first word budget.")

    # TM-CONTENT-05: Zero Slide Bar / Video Chrome
    if parser.forbidden_ui_hits:
        fail(f"TM-CONTENT-05 forbidden slide-bar UI found: {parser.forbidden_ui_hits}")
    print("[PASS] TM-CONTENT-05: Zero slide bar or video player chrome.")

    # TM-CONTENT-06: Zero resting filter: blur() on hero media in CSS (allow glass backdrop-filter)
    scenes_css = (ROOT / "assets/css/scenes.css").read_text(encoding="utf-8")
    if re.search(r"(?<!backdrop-)filter\s*:\s*[^;]*blur\(", scenes_css, re.I):
        fail("TM-CONTENT-06 resting blur() detected in scenes.css (violates BR-23)")
    print("[PASS] TM-CONTENT-06: Zero resting blur() on hero media (BR-23 sharp standard).")

    # TM-CONTENT-07: Zero alert()/confirm()/prompt() + Authentic brand facts present
    for js_file in (ROOT / "assets/js").glob("*.js"):
        if js_file.name in ("prototype.js", "video-scrub.js"):
            continue
        code = js_file.read_text(encoding="utf-8")
        if re.search(r"\b(?:alert|confirm|prompt)\s*\(", code):
            fail(f"TM-CONTENT-07 forbidden native dialog call in {js_file.name}")

    for fact in ("Bách Khoa", "Cầu Giấy", "Phú Mỹ Hưng", "BRONZE", "SILVER", "GOLD", "PLATINUM", "05:00", "23:00", "426"):
        if fact not in visible_body:
            fail(f"TM-CONTENT-07 missing authentic ShuttleSlot fact: {fact}")
    print("[PASS] TM-CONTENT-07: Zero alert/confirm/prompt & 100% authentic ShuttleSlot facts present.")

    # TM-CONTENT-08: Zero Coded Figures (v4.0 Constitution Law 9 / BR-24)
    canvas_js = (ROOT / "assets/js/canvas-engine.js").read_text(encoding="utf-8")
    banned_coded_figures = [
        ("index.html", html, ["mat-stack", "mat-layer", "s13-vietnam-map", "vietnam-svg"]),
        ("assets/css/scenes.css", scenes_css, [".mat-stack", ".mat-layer"]),
        (
            "assets/js/canvas-engine.js",
            canvas_js,
            [
                "drawCourtGeometry",
                "drawLightingAndAirflow",
                "drawVietnamNetwork",
                "drawLightArchitecturalGrid",
            ],
        ),
    ]
    for fname, content, tokens in banned_coded_figures:
        for tok in tokens:
            if tok in content:
                fail(f"TM-CONTENT-08 forbidden coded figure '{tok}' found in {fname} (violates BR-24)")

    # Verify Scene 01 & Scene 16 both have real photographic backdrops
    s01_block = html.split('id="scene-01"', 1)[1].split('id="scene-02"', 1)[0]
    s16_block = html.split('id="scene-16"', 1)[1]
    if 'cinema-bg__img' not in s01_block:
        fail("TM-CONTENT-08 #scene-01 missing real photographic backdrop (.cinema-bg__img)")
    if 'cinema-bg__img' not in s16_block:
        fail("TM-CONTENT-08 #scene-16 missing real photographic backdrop (.cinema-bg__img)")
    print("[PASS] TM-CONTENT-08: Zero coded figures (100% Photographic Cinema Universe v4.0).")


if __name__ == "__main__":
    main()
