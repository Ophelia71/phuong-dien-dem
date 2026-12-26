import { CARDS_DATA } from "../data/cards.data.js?v=14";

// Trả về lá bài khớp ?id= (chấp nhận "1" hoặc "01"), hoặc null nếu thiếu/sai.
export function getCardFromUrl(search = window.location.search) {
  const rawId = (new URLSearchParams(search).get("id") || "").trim();
  if (!/^\d{1,2}$/.test(rawId)) return null;
  const id = rawId.padStart(2, "0");
  return CARDS_DATA.find((card) => card.id === id) || null;
}
