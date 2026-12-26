"""Chuyển PDF bộ bài thành ảnh webp cho web: trang N của PDF = lá N, giữ nguyên trang, không cắt, không sửa.

Kết quả: assets/images/cards/01.webp, 02.webp, ... (rộng WIDTH px, đủ nét cho màn 3x),
và assets/js/data/thumbs.js: bản thu nhỏ ~1,5 KB mỗi lá, nhúng sẵn để lá bài hiện ngay khi mở trang.

Cách dùng (cần: pip install pymupdf pillow):
    python tools/pdf2webp.py "D:/TC WEB.pdf"          # cả bộ, trang 1 -> 01.webp ...
    python tools/pdf2webp.py "D:/TC WEB.pdf" 07       # chỉ làm lại lá 07 (trang 7)
    python tools/pdf2webp.py "D:/la-09.pdf" 09        # PDF 1 trang -> lá 09
"""
import base64
import io
import sys
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image

WIDTH = 1340
QUALITY = 80  # ~620 KB mỗi lá; 88 nặng hơn ~35% mà trên điện thoại khó thấy khác
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "images" / "cards"
THUMBS = ROOT / "assets" / "js" / "data" / "thumbs.js"
THUMB_WIDTH = 48


def write_thumbs() -> None:
    """Tạo lại thumbs.js từ mọi NN.webp đang có (kể cả khi chỉ làm lại 1 lá)."""
    lines = ["// File tự sinh bởi tools/pdf2webp.py, đừng sửa tay.", "export const THUMBS = {"]
    for f in sorted(OUT.glob("[0-9][0-9].webp")):
        im = Image.open(f).convert("RGB")
        im = im.resize((THUMB_WIDTH, round(im.height * THUMB_WIDTH / im.width)), Image.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, "webp", quality=50, method=6)
        lines.append(f'  "{f.stem}": "data:image/webp;base64,{base64.b64encode(buf.getvalue()).decode()}",')
    lines.append("};")
    THUMBS.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"thumbs.js: {len(lines) - 3} lá, {THUMBS.stat().st_size // 1024} KB")


def convert(pdf_path: str, only: str | None = None) -> None:
    doc = fitz.open(pdf_path)
    if not 1 <= doc.page_count <= 12:
        sys.exit(f"{pdf_path}: bộ bài cần 1–12 trang (mỗi trang 1 lá), file có {doc.page_count} trang.")
    single = doc.page_count == 1 and only is not None  # PDF 1 trang: ghi vào đúng lá được chỉ định
    max_id = 12 if single else doc.page_count
    if only is not None and not (only.isdigit() and 1 <= int(only) <= max_id):
        sys.exit(f"Mã lá phải từ 01 đến {max_id:02d}, nhận được: {only!r}")
    OUT.mkdir(parents=True, exist_ok=True)
    for i, page in enumerate(doc, start=1):
        if single:
            i = int(only)
        elif only is not None and i != int(only):
            continue
        zoom = WIDTH / page.rect.width
        pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
        Image.frombytes("RGB", (pix.width, pix.height), pix.samples).save(
            OUT / f"{i:02d}.webp", quality=QUALITY, method=6)
        print(f"{i:02d}: {pix.width}×{pix.height} px -> {OUT / f'{i:02d}.webp'}")
    write_thumbs()


if __name__ == "__main__":
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    convert(sys.argv[1], sys.argv[2] if len(sys.argv) == 3 else None)
