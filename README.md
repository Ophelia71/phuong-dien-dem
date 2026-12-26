# Phường Diên Đêm: web cho 12 lá bài NFC

Mỗi chip NFC mở đúng 1 lá bài: `https://<tên-miền>/?id=01` … `?id=12`.
Thiếu hoặc sai `id` thì trang hiện lời nhắc chạm điện thoại vào lá bài.

## Sửa nội dung (chỉ cần 2 chỗ)

1. **Ảnh**: thiết kế lưu từ Illustrator dạng PDF (khi Save As chỉ chọn các artboard của lá bài), rồi chuyển
   mỗi trang thành 1 ảnh webp, giữ nguyên, không cắt, không ghép:

   ```bash
   pip install pymupdf pillow
   python tools/pdf2webp.py "D:/TC WEB2.pdf" 01
   ```

   Script tạo `assets/images/cards/NN-1.webp`, `NN-2.webp`, ... (rộng 1340 px, trang trong suốt đặt trên nền trắng
   như trình xem PDF) và in ra số trang. Web hiện các trang xếp dọc đúng thứ tự trong PDF.
   Chưa có ảnh thì trang hiện khung dự phòng theo màu lá bài.
   Thay ảnh cũ bằng ảnh mới cùng tên: tăng `IMG_VERSION` trong `cards.data.js` để điện thoại tải bản mới.
2. **Dữ liệu**: sửa `assets/js/data/cards.data.js` (mã số, tên, số trang `pages(id, N)`, `themeColor`, `bgGradientEnd`).

Web dùng webp thay vì PDF: mỗi lá khoảng 1 MB thay vì 5–17 MB (đo cùng một mạng: lá 06 tải 5,5 giây thay vì 16 giây).

## Chạy thử trên máy

ES Modules không chạy khi mở file trực tiếp (`file://`), cần một server tĩnh:

```bash
npx serve -l 5500 .
```

Rồi mở `http://localhost:5500/?id=01`.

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
assets/images/cards/           ảnh webp từng trang PDF của mỗi lá
tools/pdf2webp.py              chuyển PDF thiết kế sang webp
```
