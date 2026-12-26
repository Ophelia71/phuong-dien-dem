"""Chuyển PDF thiết kế của 1 lá bài thành 2 ảnh webp cho web (không cắt, không sửa).

PDF phải có đúng 2 trang cùng khổ: trang 1 = UI, trang 2 = tranh nền trong suốt.
Kết quả: assets/images/cards/NN-ui.webp và NN-art.webp, rộng WIDTH px (đủ nét cho màn 3x).

Cách dùng (cần: pip install pymupdf pillow):
    python tools/pdf2webp.py "D:/TC WEB2.pdf" 01
"""
import sys
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image

WIDTH = 1340
QUALITY = 88
OUT = Path(__file__).resolve().parent.parent / "assets" / "images" / "cards"


def convert(pdf_path: str, card_id: str) -> None:
    if not (card_id.isdigit() and len(card_id) == 2 and 1 <= int(card_id) <= 12):
        sys.exit(f"Mã lá bài phải từ 01 đến 12, nhận được: {card_id!r}")
    doc = fitz.open(pdf_path)
    if doc.page_count != 2:
        sys.exit(f"{pdf_path}: cần đúng 2 trang (UI + tranh), file có {doc.page_count} trang. "
                 "Khi Save As PDF trong Illustrator, chỉ chọn 2 artboard của lá bài.")
    ui_page, art_page = doc[0], doc[1]
    if ui_page.rect != art_page.rect:
        sys.exit(f"{pdf_path}: 2 trang khác khổ ({ui_page.rect} và {art_page.rect}), tranh sẽ chồng lệch.")

    zoom = WIDTH / ui_page.rect.width
    m = fitz.Matrix(zoom, zoom)
    ui = ui_page.get_pixmap(matrix=m)
    art = art_page.get_pixmap(matrix=m, alpha=True)
    OUT.mkdir(parents=True, exist_ok=True)
    Image.frombytes("RGB", (ui.width, ui.height), ui.samples).save(OUT / f"{card_id}-ui.webp", quality=QUALITY, method=6)
    Image.frombytes("RGBA", (art.width, art.height), art.samples).save(OUT / f"{card_id}-art.webp", quality=QUALITY, method=6)
    print(f"{card_id}: {ui.width}×{ui.height} px -> {OUT / card_id}-ui.webp, -art.webp")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    convert(sys.argv[1], sys.argv[2])
