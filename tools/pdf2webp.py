"""Chuyển PDF thiết kế của 1 lá bài thành ảnh webp cho web: mỗi trang 1 ảnh, giữ nguyên, không cắt, không ghép.

Trang trong suốt được đặt trên nền trắng, giống khi mở PDF bằng trình xem PDF.
Kết quả: assets/images/cards/NN-1.webp, NN-2.webp, ... (rộng WIDTH px, đủ nét cho màn 3x).
In ra số trang để ghi vào trường `pages` của lá đó trong cards.data.js.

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


def convert(pdf_path: str, card_id: str) -> int:
    if not (card_id.isdigit() and len(card_id) == 2 and 1 <= int(card_id) <= 12):
        sys.exit(f"Mã lá bài phải từ 01 đến 12, nhận được: {card_id!r}")
    doc = fitz.open(pdf_path)
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob(f"{card_id}-*.webp"):  # xóa ảnh cũ của lá này để không sót trang thừa
        old.unlink()
    for i, page in enumerate(doc, start=1):
        zoom = WIDTH / page.rect.width
        pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)  # alpha=False: nền trắng như trình xem PDF
        Image.frombytes("RGB", (pix.width, pix.height), pix.samples).save(
            OUT / f"{card_id}-{i}.webp", quality=QUALITY, method=6)
    print(f"{card_id}: {doc.page_count} trang -> {OUT}\\{card_id}-1..{doc.page_count}.webp  (ghi pages: {doc.page_count})")
    return doc.page_count


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    convert(sys.argv[1], sys.argv[2])
