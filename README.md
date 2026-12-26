# Phường Diên Đêm: web cho 12 lá bài NFC

Mỗi chip NFC mở đúng 1 lá bài: `https://<tên-miền>/?id=01` … `?id=12`.
Thiếu hoặc sai `id` thì trang hiện lời nhắc chạm điện thoại vào lá bài.

## Sửa nội dung (chỉ cần 2 chỗ)

1. **Ảnh**: bỏ vào `assets/images/cards/`, đặt tên `01-front.webp`, `01-back.webp` … `12-back.webp`.
   Chưa có ảnh thì trang hiện khung dự phòng theo màu lá bài.
   Thay ảnh cũ bằng ảnh mới cùng tên: tăng `IMG_VERSION` trong `cards.data.js` (5 → 6…) để điện thoại tải ảnh mới.
2. **Dữ liệu**: sửa `assets/js/data/cards.data.js` (mã số, tên, `themeColor`, `bgGradientEnd`, đường dẫn ảnh).

Ảnh hiển thị tràn chiều ngang, mặt trước ở trên, cuộn xuống là mặt sau; chiều cao ảnh tùy ý.

## Chạy thử trên máy

ES Modules không chạy khi mở file trực tiếp (`file://`), cần một server tĩnh:

```bash
npx serve -l 5500 .
```

Rồi mở `http://localhost:5500/?id=01`.

## Deploy

- **GitHub Pages**: đẩy thư mục lên repo → Settings → Pages → Deploy from branch (root).
- **Vercel**: Import repo, Framework = Other, không cần build command.

Ghi link `https://<tên-miền>/?id=NN` vào chip NFC tương ứng (dạng bản ghi URI/URL).

## Cấu trúc

```text
index.html                     khung giao diện chung
assets/css/variables.css       màu, tỷ lệ thẻ, safe-area
assets/css/style.css           bố cục, responsive
assets/js/app.js               đổ dữ liệu 1 lá
assets/js/core/router.js       đọc và kiểm tra ?id=
assets/js/data/cards.data.js   dữ liệu 12 lá bài
```
