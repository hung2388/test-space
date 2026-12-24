"""Gate G2 — v5.5 17-Scene Contracts, Option 1 S06-S08, 3-Photo Sun Arc S12, Editorial S13, Zero-Coords Maps & Animal Cards + 6 Avatars."""
from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

FORBIDDEN_TERMS = [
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
    r"nghi thức",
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
    scenes_css = (ROOT / "assets/css/scenes.css").read_text(encoding="utf-8")
    canvas_js = (ROOT / "assets/js/canvas-engine.js").read_text(encoding="utf-8")

    parser = VisibleTextExtractor()
    parser.feed(html)

    # TM-CONTENT-01v55: Exactly 17 scenes #scene-01 -> #scene-17
    expected_ids = [f"scene-{i:02d}" for i in range(1, 18)]
    actual_ids = [s.get("id", "") for s in parser.scenes]
    if actual_ids != expected_ids:
        fail(f"TM-CONTENT-01v55 scenes mismatch: got {actual_ids}")
    print("[PASS] TM-CONTENT-01v55: Exactly 17 scenes (#scene-01 -> #scene-17) verified.")

    # TM-CONTENT-02v55: Pacing (S01=180, standard 165..198, S12=260)
    vhs = []
    for s in parser.scenes:
        vh = int(s.get("data-vh", "0"))
        sid = s.get("id", "")
        if sid == "scene-01" and vh != 180:
            fail(f"TM-CONTENT-02v55 scene-01 baseline must be 180, got {vh}")
        elif sid == "scene-12":
            if vh != 260:
                fail(f"TM-CONTENT-02v55 scene-12 sun-arc runway must be 260, got {vh}")
        elif not (165 <= vh <= 198):
            fail(f"TM-CONTENT-02v55 {sid} data-vh={vh} outside standard range (165..198)")
        vhs.append(vh)
    print(f"[PASS] TM-CONTENT-02v55: All 17 scenes pacing verified (S12=260vh, total={sum(vhs)}vh).")

    # TM-CONTENT-03v55: Zero-IT Blacklist + Zero "nghi thức"
    visible_body = " ".join(parser.body_chunks)
    for pattern in FORBIDDEN_TERMS:
        m = re.search(pattern, visible_body, re.IGNORECASE)
        if m:
            fail(f"TM-CONTENT-03v55 forbidden term '{m.group(0)}' matched '{pattern}' in visible text!")
    print("[PASS] TM-CONTENT-03v55: 0 forbidden IT terms & 0 'nghi thức' in visible text.")

    # TM-CONTENT-04v55: Editorial word budget per scene
    for sid, chunks in parser.scene_chunks.items():
        text = " ".join(chunks)
        if sid == "scene-17":
            text = text.split("CƠ SỞ")[0]
        words = re.findall(r"[^\s]+", text)
        if sid == "scene-16":
            limit = 285
        elif sid == "scene-09":
            limit = 115
        elif sid in ("scene-14", "scene-15"):
            limit = 105
        else:
            limit = 85
        if len(words) > limit:
            fail(f"TM-CONTENT-04v55 {sid} has {len(words)} visible words (limit {limit})")
    print("[PASS] TM-CONTENT-04v55: All 17 scenes satisfy v5.5 editorial word budgets.")

    # TM-CONTENT-05/06/07: Zero Slide Bar, Zero resting blur(), Zero native dialogs, Authentic facts
    if parser.forbidden_ui_hits:
        fail(f"TM-CONTENT-05 forbidden slide-bar UI found: {parser.forbidden_ui_hits}")
    if re.search(r"(?<!backdrop-)filter\s*:\s*[^;]*blur\(", scenes_css, re.I):
        fail("TM-CONTENT-06 resting blur() detected in scenes.css")
    for js_file in (ROOT / "assets/js").glob("*.js"):
        if js_file.name in ("prototype.js", "video-scrub.js"):
            continue
        code = js_file.read_text(encoding="utf-8")
        if re.search(r"\b(?:alert|confirm|prompt)\s*\(", code):
            fail(f"TM-CONTENT-07 forbidden native dialog call in {js_file.name}")
    for fact in ("Bách Khoa", "Cầu Giấy", "Phú Mỹ Hưng", "BRONZE", "SILVER", "GOLD", "PLATINUM", "05:00", "23:00", "426"):
        if fact not in visible_body:
            fail(f"TM-CONTENT-07 missing authentic ShuttleSlot fact: {fact}")
    print("[PASS] TM-CONTENT-05/06/07: Zero slide bar, zero resting blur, zero dialogs & authentic facts verified.")

    # TM-CONTENT-10v55: Restored v4.0 #s05-portal-frame (zero #arena-tour-stage) & Option 1 dedicated S06/S07/S08 photos
    if 'id="arena-tour-stage"' in html:
        fail("TM-CONTENT-10v55 old #arena-tour-stage blur-zoom stage must be removed")
    if 'id="s05-portal-frame"' not in html:
        fail("TM-CONTENT-10v55 missing restored v4.0 #s05-portal-frame")
    for img_id in ("s06-mat-img", "s07-ceiling-img", "s08-ac-img"):
        if f'id="{img_id}"' not in html:
            fail(f"TM-CONTENT-10v55 Option 1 missing dedicated image #{img_id}")
    if "drawElasticNetTape" in canvas_js or "athleteBreath" in scenes_css:
        fail("TM-CONTENT-10v55 S02 elastic net / athleteBreath must remain removed")
    print("[PASS] TM-CONTENT-10v55: v4.0 #s05-portal-frame & Option 1 dedicated S06–S08 stages verified.")

    # TM-CONTENT-11v55: 3-Photo Sun Arc S12, Editorial Ledger S13, ZERO GPS Coords in S14–S15
    for sun_id in ("s12-sun-dawn", "s12-sun-noon", "s12-sun-night"):
        if f'id="{sun_id}"' not in html:
            fail(f"TM-CONTENT-11v55 S12 missing 3-photo Sun Arc layer #{sun_id}")
    if 'class="s13-ledger"' not in html or 'class="s13-cards"' in html:
        fail("TM-CONTENT-11v55 S13 must use new Editorial Split .s13-ledger (no 4-box .s13-cards)")
    s14_s15_text = " ".join(parser.scene_chunks.get("scene-14", []) + parser.scene_chunks.get("scene-15", []))
    if "° N" in s14_s15_text or "° E" in s14_s15_text or "21.0055" in s14_s15_text or "10.7295" in s14_s15_text:
        fail("TM-CONTENT-11v55 S14–S15 must NOT display GPS coordinates!")
    print("[PASS] TM-CONTENT-11v55: 3-Photo Sun Arc S12, Editorial Ledger S13 & Zero-Coords S14–S15 verified.")

    # TM-CONTENT-12v55: S16 4 Animal-Engraved Card Artworks (Zero SVG doodles!) + 6 Reviews with Avatars + Zero Round Info Buttons
    for banned_round in ("surface-pin", "hotspot-btn", "hotspot-wrap", "tier-card__beast"):
        if banned_round in html:
            fail(f"TM-CONTENT-12v55 forbidden round info button or SVG doodle '{banned_round}' found in index.html")
    s16_block = html.split('id="scene-16"', 1)[1].split('id="scene-17"', 1)[0]
    for beast in ('data-beast="falcon"', 'data-beast="panther"', 'data-beast="tiger"', 'data-beast="dragon"'):
        if beast not in s16_block:
            fail(f"TM-CONTENT-12v55 S16 missing animal card slot {beast}")
    if 'data-tier="platinum" data-beast="dragon"' not in s16_block:
        fail("TM-CONTENT-12v55 Platinum card must feature Dragon artwork slot")
    avatar_count = len(re.findall(r'class="quote-card__avatar"', s16_block))
    if avatar_count < 6:
        fail(f"TM-CONTENT-12v55 S16 must have >= 6 customer review cards with avatars, got {avatar_count}")
    print(f"[PASS] TM-CONTENT-12v55: Zero round info buttons, Zero SVG doodles, 4 Card Artwork Slots & {avatar_count} Avatar Reviews verified.")


if __name__ == "__main__":
    main()
