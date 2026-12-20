#!/usr/bin/env python3
"""Write the Node dedupe program (main.mjs, next to this file) to /output/entry.txt."""
import os
from pathlib import Path

HERE = Path(__file__).resolve().parent


def main() -> None:
    out = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    out.mkdir(parents=True, exist_ok=True)
    code = (HERE / "main.mjs").read_text(encoding="utf-8")
    if not 1 <= len(code) <= 1000:
        raise SystemExit(f"entry.txt would be {len(code)} chars, gate is 1-1000")
    (out / "entry.txt").write_text(code, encoding="utf-8")
    print(code)


if __name__ == "__main__":
    main()
