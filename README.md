# Phường Diên Đêm: web cho 12 lá bài NFC

Mỗi chip NFC mở đúng 1 lá bài: `https://<tên-miền>/?id=01` … `?id=12`.
Thiếu hoặc sai `id` thì trang hiện lời nhắc chạm điện thoại vào lá bài.

## Sửa nội dung (chỉ cần 2 chỗ)

1. **Ảnh**: mỗi lá 2 file trong `assets/images/cards/`, cùng kích thước:
   - `NN-ui.webp`: UI nguyên trang (trang 1 của PDF), không cắt.
   - `NN-art.webp`: tranh trên nền trong suốt (trang 2 của PDF), tự chồng khít vào chỗ trống của UI.
   Chưa có ảnh thì trang hiện khung dự phòng theo màu lá bài.
   Thay ảnh cũ bằng ảnh mới cùng tên: tăng `IMG_VERSION` trong `cards.data.js` để điện thoại tải ảnh mới.
2. **Dữ liệu**: sửa `assets/js/data/cards.data.js` (mã số, tên, `themeColor`, `bgGradientEnd`, đường dẫn ảnh).

UI hiển thị tràn chiều ngang, cuộn dọc để xem hết; chiều cao ảnh tùy ý.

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
```
