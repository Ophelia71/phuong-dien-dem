// Nơi DUY NHẤT chứa dữ liệu 12 lá bài.
// Ảnh mỗi lá (assets/images/cards/), xuất từ PDF thiết kế bằng tools/pdf2webp.py, không cắt, không sửa:
// NN-ui.webp = trang 1 (UI), NN-art.webp = trang 2 (tranh nền trong suốt) chồng khít lên chỗ trống của UI.
// themeColor = màu viền/ánh sáng (--accent-color), bgGradientEnd = màu nền dưới (--bg-bottom).
// story chỉ dùng làm mô tả cho trình đọc màn hình, nội dung hiển thị nằm sẵn trong ảnh.

// Tăng IMG_VERSION mỗi khi thay ảnh để điện thoại không dùng ảnh cũ trong bộ nhớ đệm.
const IMG_VERSION = 9;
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
  {
    id: "04",
    code: "NO. 04",
    title: "MA DA",
    themeColor: "#2f5bff",
    bgGradientEnd: "#0a1a5c",
    uiImage: img("04", "ui"),
    artImage: img("04", "art"),
    story: `Giữa một khúc sông nước xiết, người dân thường nghe thấy tiếng kêu cứu vọng lên vào những đêm vắng. Một người trong làng quyết định tìm đến nơi phát ra tiếng gọi, dù mọi người đều khuyên không nên đến gần dòng nước ấy. Sau nhiều lần tìm kiếm, người ấy phát hiện tiếng kêu luôn xuất hiện gần một món đồ cũ mắc lại bên bờ sông. Đó là vật thuộc về một người từng mất tích tại khúc sông này. Khi mang món đồ về làng, người ấy phát hiện câu chuyện năm xưa liên quan đến một món nợ mà chưa ai dám nhận. Tiếng gọi của ma da không chỉ là lời dụ dỗ người sống xuống nước, mà còn như đang nhắc lại một món nợ chưa được giải quyết.`
  },
  {
    id: "05",
    code: "NO. 05",
    title: "CHÓ ĐỘI NÓN MÊ",
    themeColor: "#e62e3d",
    bgGradientEnd: "#380710",
    uiImage: img("05", "ui"),
    artImage: img("05", "art"),
    story: `Trong một đêm trăng sáng, cả làng bỗng nghe thấy ba tiếng gõ vang lên liên tiếp từ phía mái nhà cổ. Người trong làng kéo nhau đi tìm kẻ gây ra âm thanh kỳ lạ, nhưng chỉ nhìn thấy một bóng chó đội chiếc nón mê lặng lẽ đi qua những mái ngói. Một đứa trẻ nhận ra bóng chó cứ xuất hiện mỗi khi có người tiến gần đến một căn nhà bỏ hoang, nên quyết định ngăn dân làng đuổi theo nó. Ba tiếng gõ lại vang lên, lần này phát ra ngay bên trong căn nhà ấy. Hóa ra bóng chó không tìm cách dẫn người đến tai họa, mà đang cố chỉ cho dân làng biết nơi chôn giấu câu chuyện oan khuất của một người đã mất từ lâu.`
  },
  {
    id: "06",
    code: "NO. 06",
    title: "VÒNG",
    themeColor: "#a855f7",
    bgGradientEnd: "#2a0b4d",
    uiImage: img("06", "ui"),
    artImage: img("06", "art"),
    story: `Dưới gốc đa đầu làng, người dân thường truyền nhau câu chuyện về một bóng ma cứ tìm cách gọi người đi ngang qua vào những đêm khuya. Một người trong làng bắt đầu nghe thấy tiếng gọi quen thuộc và nhiều lần muốn tìm đến gốc đa để xem ai đang chờ mình. Người thân nhận thấy sự bất thường nên luôn tìm cách ngăn cản. Đến một đêm, tiếng gọi không còn hướng đến người ấy mà chuyển sang một người khác trong làng. Mọi người nhận ra bóng ma đang tìm một người kế tiếp để tiếp tục vòng ám ảnh. Thay vì để từng người tự đối mặt với lời gọi, dân làng cùng nhau tìm hiểu câu chuyện cũ và quyết tâm không để bất kỳ ai bị dẫn dụ thêm lần nữa.`
  },
  // Lá 07–12: dữ liệu tạm. Khi có nội dung thật, viết từng lá như lá 01–06 ở trên.
  ...Array.from({ length: 6 }, (_, idx) => {
    const id = String(idx + 7).padStart(2, "0");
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
