# Phường Diên Đêm: web cho 12 lá bài NFC

Mỗi chip NFC mở đúng 1 lá bài: `https://<tên-miền>/?id=01` … `?id=12`.
Thiếu hoặc sai `id` thì trang hiện lời nhắc chạm điện thoại vào lá bài.

## Sửa nội dung (chỉ cần 2 chỗ)

1. **Ảnh**: bộ bài lưu từ Illustrator thành 1 file PDF, mỗi trang 1 lá theo thứ tự (trang 1 = lá 01 …),
   rồi chuyển mỗi trang thành 1 ảnh webp, giữ nguyên trang, không cắt, không sửa:

   ```bash
   pip install pymupdf pillow
   python tools/pdf2webp.py "D:/TC WEB.pdf"        # cả bộ
   python tools/pdf2webp.py "D:/TC WEB.pdf" 07     # chỉ làm lại lá 07
   ```

   Script tạo `assets/images/cards/01.webp` … `12.webp` (rộng 1340 px, đủ nét cho màn 3x).
   Script cũng tạo lại `assets/js/data/thumbs.js` (bản thu nhỏ ~1,5 KB mỗi lá, hiện mờ ngay khi mở trang
   trong lúc ảnh nét đang tải). Đừng sửa file này bằng tay.
   Chưa có ảnh thì trang hiện khung dự phòng theo màu lá bài.
2. **Dữ liệu**: sửa `assets/js/data/cards.data.js` (mã số, tên, `themeColor`, `bgGradientEnd`).

Web dùng webp thay vì PDF: mỗi lá khoảng 1 MB thay vì 5–17 MB (đo cùng một mạng: lá 06 tải 5,5 giây thay vì 16 giây).

## Chạy thử trên máy

ES Modules không chạy khi mở file trực tiếp (`file://`), cần một server tĩnh:

```bash
npx serve -l 5500 .
```

Rồi mở `http://localhost:5500/?id=01`.

Kiểm tra phần đọc mã `?id=` và dữ liệu 12 lá (cần Node, không cài thêm gì):

```bash
node --test tests/router.test.mjs
```

## Deploy

Trang chạy trên **Vercel**: https://phuong-dien-dem.vercel.app/?id=01

Đưa bản mới lên (sau khi đã `npx vercel login` một lần):

```bash
npx vercel deploy --prod
```

`vercel.json` đặt `Cache-Control: max-age=0, must-revalidate` cho mọi file: trình duyệt luôn hỏi lại bản mới,
nên sửa xong tải lại trang là thấy ngay.

Ghi link `https://phuong-dien-dem.vercel.app/?id=NN` vào chip NFC tương ứng (dạng bản ghi URI/URL).

## Cấu trúc

```text
index.html                     khung giao diện chung
assets/css/variables.css       màu, tỷ lệ thẻ, safe-area
assets/css/style.css           bố cục, responsive
assets/js/app.js               đổ dữ liệu 1 lá
assets/js/core/router.js       đọc và kiểm tra ?id=
assets/js/data/cards.data.js   dữ liệu 12 lá bài
assets/js/data/thumbs.js       ảnh thu nhỏ nhúng sẵn (tự sinh)
assets/images/cards/           ảnh webp từng lá (01.webp … 12.webp)
tools/pdf2webp.py              chuyển PDF bộ bài sang webp
tests/router.test.mjs          test đọc mã ?id= và dữ liệu 12 lá
```
