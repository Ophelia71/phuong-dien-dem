import { getCardFromUrl } from "./core/router.js";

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
  document.title = `${card.code} · ${card.title} • Phường Diên Đêm`;

  $("card-title").textContent = `${card.code} · ${card.title}`;
  if (card.thumb) document.querySelector(".card-face").style.setProperty("--thumb", `url(${card.thumb})`);
  setFace($("card-img"), card.image, `Lá bài ${card.title}: ${card.story}`);
  document.querySelectorAll(".face-fallback-title").forEach((el) => (el.textContent = card.title));

  document.querySelector(".page-shell").hidden = true;
  $("card-view").hidden = false;

  // Ẩn gợi ý "Lướt xuống" khi người dùng đã cuộn.
  const hint = $("scroll-hint");
  addEventListener("scroll", () => hint.classList.toggle("is-hidden", scrollY > 40), { passive: true });
}

// Trong lúc tải hiện bản thu nhỏ mờ (is-loading); ảnh lỗi thì hiện khung dự phòng thay vì icon ảnh vỡ.
function setFace(imgEl, src, alt) {
  const face = imgEl.closest(".card-face");
  imgEl.alt = alt;
  imgEl.addEventListener("load", () => face.classList.remove("is-loading"), { once: true });
  imgEl.addEventListener("error", () => face.classList.replace("is-loading", "is-missing"), { once: true });
  imgEl.src = src;
}
