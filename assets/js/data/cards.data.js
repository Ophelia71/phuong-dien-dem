// Nơi DUY NHẤT chứa dữ liệu 12 lá bài.
// Thay ảnh: bỏ file vào assets/images/cards/ đúng tên NN-front.webp / NN-back.webp.
// themeColor = màu viền/ánh sáng (--accent-color), bgGradientEnd = màu nền dưới (--bg-bottom).
// story chỉ dùng làm mô tả (alt) cho mặt sau, nội dung hiển thị nằm trong ảnh mặt sau.

// Tăng IMG_VERSION mỗi khi thay ảnh để điện thoại không dùng ảnh cũ trong bộ nhớ đệm.
const IMG_VERSION = 5;
const img = (id, side) => `./assets/images/cards/${id}-${side}.webp?v=${IMG_VERSION}`;

export const CARDS_DATA = [
  {
    id: "01",
    code: "NO. 01",
    title: "TIẾNG PHÔNG TRONG ĐÊM",
    themeColor: "#e62e3d",
    bgGradientEnd: "#380710",
    frontImage: img("01", "front"),
    backImage: img("01", "back"),
    story: `Ở một bản làng miền núi, có một người vẫn sống bình thường giữa cộng đồng, được mọi người quen biết và tin tưởng. Nhưng mỗi khi đêm xuống, trong bản lại xuất hiện những dấu hiệu bất thường khiến dân làng nghi ngờ có Phí phông đang lẩn khuất.

Người dân bắt đầu dò xét những người trong bản, cho đến khi phát hiện một người vốn rất thân thuộc có những biểu hiện kỳ lạ vào ban đêm. Theo lời truyền lại, Phí phông có thể mang hình dáng con người vào ban ngày, nhưng khi đêm xuống lại trở thành loài quỷ hút máu. Khi mọi người tìm cách xác định kẻ bí ẩn ấy, sự thật khiến cả bản bàng hoàng: kẻ mà họ đang truy tìm không phải người xa lạ, mà chính là một thành viên trong cộng đồng.`
  },
  {
    id: "02",
    code: "NO. 02",
    title: "TÒ HE OÁN NIỆM",
    themeColor: "#2563eb",
    bgGradientEnd: "#071836",
    frontImage: img("02", "front"),
    backImage: img("02", "back"),
    story: `Trong một phiên chợ đêm vắng vẻ, có một lão tò he thường ngồi kể những câu chuyện ma kỳ lạ cho người qua đường nghe. Mỗi khi kể xong một câu chuyện, ông lại nặn một con tò he mô phỏng hình dáng nhân vật trong truyện và tặng cho người vừa lắng nghe.

Một đêm nọ, ông kể về một hồn ma bị lãng quên từ lâu, rồi nặn ra một hình nhân giống hệt nhân vật ấy. Điều kỳ lạ là khi câu chuyện kết thúc, những chi tiết ông vừa kể bắt đầu xuất hiện ngay trước mắt mọi người. Hình nhân tò he trong tay người nghe dường như không còn là một món đồ chơi vô tri, mà trở thành dấu hiệu của một câu chuyện đang dần bước ra khỏi lời kể. Người trong chợ lúc này mới nhận ra lão tò he không đơn thuần kể chuyện để mua vui, mà đang lưu giữ những ký ức của các hồn ma qua từng con tò he.`
  },
  // Lá 03–12: dữ liệu tạm. Khi có nội dung thật, viết từng lá như lá 01/02 ở trên.
  ...Array.from({ length: 10 }, (_, idx) => {
    const id = String(idx + 3).padStart(2, "0");
    return {
      id,
      code: `NO. ${id}`,
      title: `TÁC PHẨM ${id}`,
      themeColor: "#a855f7",
      bgGradientEnd: "#1f0b33",
      frontImage: img(id, "front"),
      backImage: img(id, "back"),
      story: `Câu chuyện của lá bài số ${id}.`
    };
  })
];
