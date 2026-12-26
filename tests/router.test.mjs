// Chạy: node --test tests/   (không cần cài gì)
import { test } from "node:test";
import assert from "node:assert/strict";
import { getCardFromUrl } from "../assets/js/core/router.js";
import { CARDS_DATA } from "../assets/js/data/cards.data.js";

test("mã hợp lệ mở đúng lá", () => {
  assert.equal(getCardFromUrl("?id=01").id, "01");
  assert.equal(getCardFromUrl("?id=1").id, "01");
  assert.equal(getCardFromUrl("?id=12").id, "12");
});

test("mã thiếu hoặc sai trả về null (trang hiện lời nhắc)", () => {
  for (const s of ["", "?id=", "?id=00", "?id=13", "?id=99", "?id=abc", "?id=1a", "?id=-1", "?x=01"]) {
    assert.equal(getCardFromUrl(s), null, s);
  }
});

test("dữ liệu đủ 12 lá, mã 01–12 không trùng, lá nào cũng có ảnh", () => {
  assert.deepEqual(CARDS_DATA.map((c) => c.id), Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")));
  for (const c of CARDS_DATA) {
    assert.ok(c.image.endsWith(`${c.id}.webp`), c.id);
    assert.ok(c.thumb?.startsWith("data:image/webp;base64,"), `${c.id} thiếu ảnh thu nhỏ (chạy lại tools/pdf2webp.py)`);
  }
});
