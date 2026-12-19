"""Rebuild index.html from the parts in src/: head.html + gvas.part.js + app.js.

Usage: python tools/build.py   (run from the repository root)
"""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src = root / "src"
head = (src / "head.html").read_text(encoding="utf-8").rstrip()
gvas = (src / "gvas.part.js").read_text(encoding="utf-8").strip()
app = (src / "app.js").read_text(encoding="utf-8").strip()
html = f"{head}\n<script>\n{gvas}\n{app}\n</script>\n</body></html>\n"
(root / "index.html").write_text(html, encoding="utf-8")
print("index.html", len(html), "bytes")
