import { getCardFromUrl } from "./core/router.js";

const $ = (id) => document.getElementById(id);
const card = getCardFromUrl();

if (!card) {
  // Thiếu hoặc sai ?id=: chỉ hiện lời nhắc, không tự nhảy sang lá khác.
  $("notice").hidden = false;
} else {
  const root = document.documentElement.style;
  root.setProperty("--accent-color", card.themeColor);
  root.setProperty("--bg-bottom", card.bgGradientEnd);
  document.querySelector('meta[name="theme-color"]').content = card.bgGradientEnd;
  document.title = `${card.code} · ${card.title} • Phường Diên Đêm`;

  $("card-code").textContent = card.code;
  $("card-title").textContent = card.title;

  setFace($("img-front"), card.frontImage, `Mặt trước lá bài ${card.title}`);
  setFace($("img-back"), card.backImage, `Mặt sau lá bài ${card.title}: ${card.story}`);
  document.querySelectorAll(".face-fallback-title").forEach((el) => (el.textContent = card.title));

  const flipCard = $("flip-card");
  const flipBtn = $("flip-btn");
  let flipped = false;
  const toggle = () => {
    flipped = !flipped;
    flipCard.classList.toggle("is-flipped", flipped);
    flipBtn.setAttribute("aria-pressed", flipped);
    flipBtn.querySelector(".flip-btn-label").textContent = flipped ? "Xem mặt trước" : "Lật xem truyền thuyết";
  };
  flipCard.addEventListener("click", toggle);
  flipBtn.addEventListener("click", toggle);

  $("card-view").hidden = false;
}

// Ảnh chưa có thì hiện khung dự phòng theo theme, thay vì icon ảnh vỡ.
function setFace(imgEl, src, alt) {
  imgEl.alt = alt;
  imgEl.addEventListener("error", () => imgEl.closest(".card-face").classList.add("is-missing"), { once: true });
  imgEl.src = src;
}
