// Nơi DUY NHẤT chứa dữ liệu 12 lá bài.
// Ảnh mỗi lá (assets/images/cards/): NN-ui.webp = UI nguyên trang (trang 1 PDF),
// NN-art.webp = tranh nền trong suốt cùng kích thước (trang 2 PDF), đặt chồng lên đúng chỗ trống của UI.
// themeColor = màu viền/ánh sáng (--accent-color), bgGradientEnd = màu nền dưới (--bg-bottom).
// story chỉ dùng làm mô tả (alt) cho ảnh UI, nội dung hiển thị nằm sẵn trong ảnh.

// Tăng IMG_VERSION mỗi khi thay ảnh để điện thoại không dùng ảnh cũ trong bộ nhớ đệm.
const IMG_VERSION = 6;
const img = (id, layer) => `./assets/images/cards/${id}-${layer}.webp?v=${IMG_VERSION}`;

export const CARDS_DATA = [
  {
    id: "01",
    code: "NO. 01",
    title: "TIẾNG PHÔNG TRONG ĐÊM",
    themeColor: "#e62e3d",
    bgGradientEnd: "#380710",
    uiImage: img("01", "ui"),
    artImage: img("01", "art"),
    story: `Ở một bản làng miền núi, có một người vẫn sống bình thường giữa cộng đồng, được mọi người quen biết và tin tưởng. Nhưng mỗi khi đêm xuống, trong bản lại xuất hiện những dấu hiệu bất thường khiến dân làng nghi ngờ có Phí phông đang lẩn khuất.

Người dân bắt đầu dò xét những người trong bản, cho đến khi phát hiện một người vốn rất thân thuộc có những biểu hiện kỳ lạ vào ban đêm. Theo lời truyền lại, Phí phông có thể mang hình dáng con người vào ban ngày, nhưng khi đêm xuống lại trở thành loài quỷ hút máu. Khi mọi người tìm cách xác định kẻ bí ẩn ấy, sự thật khiến cả bản bàng hoàng: kẻ mà họ đang truy tìm không phải người xa lạ, mà chính là một thành viên trong cộng đồng.`
  },
  {
    id: "02",
    code: "NO. 02",
    title: "TÒ HE OÁN NIỆM",
    themeColor: "#2563eb",
    bgGradientEnd: "#071836",
    uiImage: img("02", "ui"),
    artImage: img("02", "art"),
    story: `Trong một phiên chợ đêm vắng vẻ, có một lão tò he thường ngồi kể những câu chuyện ma kỳ lạ cho người qua đường nghe. Mỗi khi kể xong một câu chuyện, ông lại nặn một con tò he mô phỏng hình dáng nhân vật trong truyện và tặng cho người vừa lắng nghe.

Một đêm nọ, ông kể về một hồn ma bị lãng quên từ lâu, rồi nặn ra một hình nhân giống hệt nhân vật ấy. Điều kỳ lạ là khi câu chuyện kết thúc, những chi tiết ông vừa kể bắt đầu xuất hiện ngay trước mắt mọi người. Hình nhân tò he trong tay người nghe dường như không còn là một món đồ chơi vô tri, mà trở thành dấu hiệu của một câu chuyện đang dần bước ra khỏi lời kể. Người trong chợ lúc này mới nhận ra lão tò he không đơn thuần kể chuyện để mua vui, mà đang lưu giữ những ký ức của các hồn ma qua từng con tò he.`
  },
  {
    id: "03",
    code: "NO. 03",
    title: "MA XÓ",
    themeColor: "#2f5bff",
    bgGradientEnd: "#0a1a5c",
    uiImage: img("03", "ui"),
    artImage: img("03", "art"),
    story: `Trong một ngôi nhà cũ, người trong gia đình liên tục phát hiện đồ đạc và những món của cải nhỏ bị thất lạc dù cửa nẻo vẫn nguyên vẹn. Một người yếu thế trong nhà bị nghi ngờ lấy trộm và phải chịu nhiều oan ức. Trong lúc tìm kiếm sự thật, người ấy nhận thấy mọi món đồ thất lạc đều có dấu vết dẫn về một góc tối khuất sau vách nhà. Đêm nọ, một bóng đen nhỏ xuất hiện, lặng lẽ chặn đường người đang định lấy đi món đồ cuối cùng trong nhà. Người ấy nhận ra đó chính là ma xó, bóng ma trú ngụ trong góc nhà và gắn với những bí mật của gia đình. Sự xuất hiện của nó khiến những món đồ bị lấy đi được tìm lại, đồng thời vạch trần kẻ đã đổ oan cho người khác.`
  },
  // Lá 04–12: dữ liệu tạm. Khi có nội dung thật, viết từng lá như lá 01–03 ở trên.
  ...Array.from({ length: 9 }, (_, idx) => {
    const id = String(idx + 4).padStart(2, "0");
    return {
      id,
      code: `NO. ${id}`,
      title: `TÁC PHẨM ${id}`,
      themeColor: "#a855f7",
      bgGradientEnd: "#1f0b33",
      uiImage: img(id, "ui"),
      artImage: img(id, "art"),
      story: `Câu chuyện của lá bài số ${id}.`
    };
  })
];
