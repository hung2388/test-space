"""ShuttleSlot Flagship — One-Command Hard Harness Runner (G1 -> G4)."""
from __future__ import annotations

import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

GATES = [
    ("G1", "Static, Assets & Syntax Gate", ROOT / "tests/test_static_and_assets.py"),
    ("G2", "Constitution, Zero-IT, Brevity & Pacing Gate", ROOT / "tests/test_content_contracts.py"),
    ("G3/G4", "Local HTTP Smoke & Performance Guardrails Gate", ROOT / "tests/test_runtime_smoke.py"),
]


def main() -> int:
    print("=" * 68)
    print("SHUTTLESLOT FLAGSHIP — HARD HARNESS VERIFICATION (Spec 06 v4.0)")
    print("=" * 68)
    results: list[tuple[str, str, bool, float]] = []

    for gate_id, label, script in GATES:
        print(f"\n>>> Running {gate_id}: {label}")
        t0 = time.perf_counter()
        proc = subprocess.run([sys.executable, str(script)], cwd=str(ROOT))
        elapsed = time.perf_counter() - t0
        ok = proc.returncode == 0
        results.append((gate_id, label, ok, elapsed))
        if not ok:
            print(f"\n[STOP] Fail-fast triggered at {gate_id} ({elapsed:.2f}s).")
            return proc.returncode

    print("\n" + "=" * 68)
    print("SUMMARY")
    print("=" * 68)
    for gate_id, label, ok, elapsed in results:
        status = "PASS" if ok else "FAIL"
        print(f"  [{status}] {gate_id:<6} {label:<46} ({elapsed:.2f}s)")
    print("=" * 68)
    print("ALL AUTOMATED HARD HARNESS GATES PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
