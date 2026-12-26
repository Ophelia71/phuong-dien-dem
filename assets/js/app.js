import { getCardFromUrl } from "./core/router.js?v=10";

const $ = (id) => document.getElementById(id);
const card = getCardFromUrl();

if (!card) {
  // Thiếu hoặc sai ?id=: chỉ hiện lời nhắc, không tự nhảy sang lá khác.
  document.querySelector(".page-shell").hidden = false;
  $("notice").hidden = false;
} else {
  const root = document.documentElement.style;
  root.setProperty("--accent-color", card.themeColor);
  root.setProperty("--bg-bottom", card.bgGradientEnd);
  document.querySelector('meta[name="theme-color"]').content = "#070b1e";
  document.title = `${card.code} · ${card.title} • Phường Diên Đêm`;

  $("card-title").textContent = `${card.code} · ${card.title}`;
  showPages(card.pages, `Lá bài ${card.title}: ${card.story}`);
  document.querySelectorAll(".face-fallback-title").forEach((el) => (el.textContent = card.title));

  document.querySelector(".page-shell").hidden = true;
  $("card-view").hidden = false;

  // Ẩn gợi ý "Lướt xuống" khi người dùng đã cuộn.
  const hint = $("scroll-hint");
  addEventListener("scroll", () => hint.classList.toggle("is-hidden", scrollY > 40), { passive: true });
}

// Mỗi trang PDF là 1 ảnh, xếp dọc. Trang đầu chưa có ảnh thì hiện khung dự phòng; trang sau thiếu thì bỏ qua.
function showPages(urls, description) {
  const face = document.querySelector(".card-face");
  urls.forEach((src, i) => {
    const img = new Image();
    img.decoding = "async";
    img.alt = i === 0 ? description : `Trang ${i + 1} lá bài`;
    if (i === 0) img.fetchPriority = "high";
    img.addEventListener("error", () => (i === 0 ? face.classList.add("is-missing") : img.remove()), { once: true });
    img.src = src;
    $("card-pages").append(img);
  });
}
