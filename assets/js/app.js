import { getCardFromUrl } from "./core/router.js?v=5";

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
  setFace($("img-front"), card.frontImage, `Mặt trước lá bài ${card.title}`);
  setFace($("img-back"), card.backImage, `Mặt sau lá bài ${card.title}: ${card.story}`);
  document.querySelectorAll(".face-fallback-title").forEach((el) => (el.textContent = card.title));

  document.querySelector(".page-shell").hidden = true;
  $("card-view").hidden = false;

  // Ẩn gợi ý "Lướt xuống" khi người dùng đã cuộn.
  const hint = $("scroll-hint");
  addEventListener("scroll", () => hint.classList.toggle("is-hidden", scrollY > 40), { passive: true });
}

// Ảnh chưa có thì hiện khung dự phòng theo theme, thay vì icon ảnh vỡ.
function setFace(imgEl, src, alt) {
  imgEl.alt = alt;
  imgEl.addEventListener("error", () => imgEl.closest(".card-face").classList.add("is-missing"), { once: true });
  imgEl.src = src;
}
