// Nơi DUY NHẤT chứa dữ liệu 12 lá bài.
// Ảnh mỗi lá: assets/images/cards/NN.webp = trang NN của PDF bộ bài, xuất bằng tools/pdf2webp.py, không cắt, không sửa.
// themeColor = màu viền/ánh sáng (--accent-color), bgGradientEnd = màu nền dưới (--bg-bottom).
// story chỉ dùng làm mô tả cho trình đọc màn hình, nội dung hiển thị nằm sẵn trong ảnh.

import { THUMBS } from "./thumbs.js";

// Không cần số phiên bản: vercel.json buộc trình duyệt hỏi lại file mới mỗi lần mở.
const img = (id) => `./assets/images/cards/${id}.webp`;

export const CARDS_DATA = [
  {
    id: "01",
    code: "NO. 01",
    title: "TIẾNG PHÔNG TRONG ĐÊM",
    themeColor: "#e62e3d",
    bgGradientEnd: "#380710",
    image: img("01"),
    story: `Ở một bản làng miền núi, có một người vẫn sống bình thường giữa cộng đồng, được mọi người quen biết và tin tưởng. Nhưng mỗi khi đêm xuống, trong bản lại xuất hiện những dấu hiệu bất thường khiến dân làng nghi ngờ có Phí phông đang lẩn khuất. Người dân bắt đầu dò xét những người trong bản, cho đến khi phát hiện một người vốn rất thân thuộc có những biểu hiện kỳ lạ vào ban đêm. Theo lời truyền lại, Phí phông có thể mang hình dáng con người vào ban ngày, nhưng khi đêm xuống lại trở thành loài quỷ hút máu. Khi mọi người tìm cách xác định kẻ bí ẩn ấy, sự thật khiến cả bản bàng hoàng: kẻ mà họ đang truy tìm không phải người xa lạ, mà chính là một thành viên trong cộng đồng.`
  },
  {
    id: "02",
    code: "NO. 02",
    title: "TÒ HE OÁN NIỆM",
    themeColor: "#2f5bff",
    bgGradientEnd: "#0a1a5c",
    image: img("02"),
    story: `Trong một phiên chợ đêm vắng vẻ, có một lão tò he thường ngồi kể những câu chuyện ma kỳ lạ cho người qua đường nghe. Mỗi khi kể xong một câu chuyện, ông lại nặn một con tò he mô phỏng hình dáng nhân vật trong truyện và tặng cho người vừa lắng nghe. Một đêm nọ, ông kể về một hồn ma bị lãng quên từ lâu, rồi nặn ra một hình nhân giống hệt nhân vật ấy. Điều kỳ lạ là khi câu chuyện kết thúc, những chi tiết ông vừa kể bắt đầu xuất hiện ngay trước mắt mọi người. Hình nhân tò he trong tay người nghe dường như không còn là một món đồ chơi vô tri, mà trở thành dấu hiệu của một câu chuyện đang dần bước ra khỏi lời kể. Người trong chợ lúc này mới nhận ra lão tò he không đơn thuần kể chuyện để mua vui, mà đang lưu giữ những ký ức của các hồn ma qua từng con tò he.`
  },
  {
    id: "03",
    code: "NO. 03",
    title: "BA TIẾNG GÕ ĐÊM",
    themeColor: "#e62e3d",
    bgGradientEnd: "#380710",
    image: img("03"),
    story: `Trong một đêm trăng sáng, cả làng bỗng nghe thấy ba tiếng gõ vang lên liên tiếp từ phía mái nhà cổ. Người trong làng kéo nhau đi tìm kẻ gây ra âm thanh kỳ lạ, nhưng chỉ nhìn thấy một bóng chó đội chiếc nón mê lặng lẽ đi qua những mái ngói. Một đứa trẻ nhận ra bóng chó cứ xuất hiện mỗi khi có người tiến gần đến một căn nhà bỏ hoang, nên quyết định ngăn dân làng đuổi theo nó. Ba tiếng gõ lại vang lên, lần này phát ra ngay bên trong căn nhà ấy. Hóa ra bóng chó không tìm cách dẫn người đến tai họa, mà đang cố chỉ cho dân làng biết nơi chôn giấu câu chuyện oan khuất của một người đã mất từ lâu.`
  },
  {
    id: "04",
    code: "NO. 04",
    title: "BÍ MẬT XÓ NHÀ",
    themeColor: "#2f5bff",
    bgGradientEnd: "#0a1a5c",
    image: img("04"),
    story: `Trong một ngôi nhà cũ, người trong gia đình liên tục phát hiện đồ đạc và những món của cải nhỏ bị thất lạc dù cửa nẻo vẫn nguyên vẹn. Một người yếu thế trong nhà bị nghi ngờ lấy trộm và phải chịu nhiều oan ức. Trong lúc tìm kiếm sự thật, người ấy nhận thấy mọi món đồ thất lạc đều có dấu vết dẫn về một góc tối khuất sau vách nhà. Đêm nọ, một bóng đen nhỏ xuất hiện, lặng lẽ chặn đường người đang định lấy đi món đồ cuối cùng trong nhà. Người ấy nhận ra đó chính là ma xó, bóng ma trú ngụ trong góc nhà và gắn với những bí mật của gia đình. Sự xuất hiện của nó khiến những món đồ bị lấy đi được tìm lại, đồng thời vạch trần kẻ đã đổ oan cho người khác.`
  },
  {
    id: "05",
    code: "NO. 05",
    title: "OAN HỒN ĐÁY NƯỚC",
    themeColor: "#2f5bff",
    bgGradientEnd: "#0a1a5c",
    image: img("05"),
    story: `Giữa một khúc sông nước xiết, người dân thường nghe thấy tiếng kêu cứu vọng lên vào những đêm vắng. Một người trong làng quyết định tìm đến nơi phát ra tiếng gọi, dù mọi người đều khuyên không nên đến gần dòng nước ấy. Sau nhiều lần tìm kiếm, người ấy phát hiện tiếng kêu luôn xuất hiện gần một món đồ cũ mắc lại bên bờ sông. Đó là vật thuộc về một người từng mất tích tại khúc sông này. Khi mang món đồ về làng, người ấy phát hiện câu chuyện năm xưa liên quan đến một món nợ mà chưa ai dám nhận. Tiếng gọi của ma da không chỉ là lời dụ dỗ người sống xuống nước, mà còn như đang nhắc lại một món nợ chưa được giải quyết.`
  },
  {
    id: "06",
    code: "NO. 06",
    title: "DÂY OAN BUỘC MỆNH",
    themeColor: "#a855f7",
    bgGradientEnd: "#2a0b4d",
    image: img("06"),
    story: `Dưới gốc đa đầu làng, người dân thường truyền nhau câu chuyện về một bóng ma cứ tìm cách gọi người đi ngang qua vào những đêm khuya. Một người trong làng bắt đầu nghe thấy tiếng gọi quen thuộc và nhiều lần muốn tìm đến gốc đa để xem ai đang chờ mình. Người thân nhận thấy sự bất thường nên luôn tìm cách ngăn cản. Đến một đêm, tiếng gọi không còn hướng đến người ấy mà chuyển sang một người khác trong làng. Mọi người nhận ra bóng ma đang tìm một người kế tiếp để tiếp tục vòng ám ảnh. Thay vì để từng người tự đối mặt với lời gọi, dân làng cùng nhau tìm hiểu câu chuyện cũ và quyết tâm không để bất kỳ ai bị dẫn dụ thêm lần nữa.`
  },
  {
    id: "07",
    code: "NO. 07",
    title: "TIẾNG GỌI SINH TỬ",
    themeColor: "#e62e3d",
    bgGradientEnd: "#380710",
    image: img("07"),
    story: `Một đêm nọ, tại căn lều ven sông, người vợ ở nhà chờ chồng trở về sau chuyến đánh cá. Khi người chồng vẫn còn ngoài sông, một bóng Quận Cú xuất hiện trên nóc lều và cất lên ba tiếng kêu kỳ lạ. Người vợ bỗng nhiên thiếp đi và qua đời một cách bí ẩn. Khi trở về, người chồng đau đớn tìm cách cứu vợ và được Táo Quân giúp đỡ. Qua một mưu kế, Táo Quân phát hiện Quận Cú sở hữu hai chiếc lưỡi âm dương: một có thể khiến người sống chết đi, chiếc còn lại có thể khiến người chết sống lại. Nhờ bí mật ấy, người vợ cuối cùng được cứu sống.`
  },
  {
    id: "08",
    code: "NO. 08",
    title: "DẪN ĐƯỜNG CHO HỔ",
    themeColor: "#14b8a6",
    bgGradientEnd: "#06302c",
    image: img("08"),
    story: `Một nhóm người đi qua con đường rừng vắng và gặp một người lạ nhận dẫn họ đi theo lối tắt. Người ấy đi trước rất nhanh, để lại những dấu chân kỳ lạ không giống dấu chân người. Khi càng đi sâu vào rừng, nhóm người nhận ra con đường đang dẫn họ đến nơi có dấu vết của một con hổ lớn. Họ bắt đầu nghi ngờ người dẫn đường chính là ma trành, vong hồn bị hổ khống chế và phải dụ người khác đến làm mồi. Nhưng khi một con hổ xám xuất hiện, người dẫn đường bất ngờ quay lại, chỉ cho nhóm người một lối thoát khác. Hóa ra, dù bị ràng buộc bởi nỗi sợ và món nợ với hổ dữ, ma trành vẫn còn chút ý thức để cứu những người vô tội.`
  },
  {
    id: "09",
    code: "NO. 09",
    title: "SUẤT DIỄN NGƯỜI KHUẤT",
    themeColor: "#14b8a6",
    bgGradientEnd: "#06302c",
    image: img("09"),
    story: `Sau một buổi tang lễ, người làng tập trung tại sân đình để thu dọn những vật dụng còn lại. Bất ngờ, người giữ trống đã qua đời từ trước bỗng xuất hiện giữa sân đình, khiến mọi người hoảng sợ. Người ấy không gây náo loạn mà chỉ liên tục tìm kiếm một món đồ cũ từng thuộc về mình. Những người có mặt cố ngăn cản nhưng không ai hiểu ông đang muốn điều gì. Khi món đồ được tìm thấy, bên trong có một lời trăng trối mà trước đây chưa từng được công bố. Người làng lúc này mới hiểu vì sao người đã khuất lại trở về, và bí mật ấy đã khiến cả gia đình day dứt suốt nhiều năm.`
  },
  {
    id: "10",
    code: "NO. 10",
    title: "MẮT ĐỎ TRÊN XÀ",
    themeColor: "#a855f7",
    bgGradientEnd: "#2a0b4d",
    image: img("10"),
    story: `Trong đêm canh tang tại một ngôi nhà cổ, người trong gia đình liên tục nhìn thấy hai đốm mắt đỏ trên xà nhà. Cho rằng đó chỉ là bóng tối và ánh đèn, một người bất chấp lời kiêng kỵ, trèo lên kiểm tra nơi phát ra ánh nhìn. Từ đêm ấy, những dấu hiệu kỳ lạ liên tục xuất hiện: đồ vật tự dịch chuyển, tiếng động vang lên trên mái và hai đốm mắt đỏ luôn trở lại đúng vị trí cũ. Cuối cùng, người trong nhà phát hiện trên xà có một con linh miêu đang ẩn mình. Dù mọi dấu vết xung quanh đã biến mất, đôi mắt đỏ vẫn nhìn xuống bàn tang, như thể nó đang canh giữ một điều gì đó chưa được hé lộ.`
  },
  {
    id: "11",
    code: "NO. 11",
    title: "TÊN TRONG SỔ TANG",
    themeColor: "#a855f7",
    bgGradientEnd: "#2a0b4d",
    image: img("11"),
    story: `Trong một dòng họ, ba đám tang liên tiếp xảy ra khiến con cháu vô cùng lo lắng. Tại từ đường, người giữ sổ tang phát hiện một cái tên lạ xuất hiện ở vị trí thứ tư, dù chưa có thêm người nào trong họ qua đời. Cho rằng đó là sự nhầm lẫn, ông xóa cái tên ấy đi. Nhưng sáng hôm sau, cái tên lại hiện lên rõ ràng hơn, kèm theo một dấu mực lạ không thể tẩy sạch. Khi đối chiếu với gia phả cũ, con cháu phát hiện cái tên ấy thuộc về một người từng bị dòng họ cố tình xóa khỏi lịch sử. Từ đó, họ nhận ra những chuyện bất thường có liên quan đến món nợ chưa được giải quyết của tổ tiên.`
  },
  {
    id: "12",
    code: "NO. 12",
    title: "CỖ ĐÓI ĐÊM RẰM",
    themeColor: "#14b8a6",
    bgGradientEnd: "#06302c",
    image: img("12"),
    story: `Trong một ngôi nhà cũ, cứ đến đêm khuya lại có một người lạ xuất hiện trước cửa xin một bát cơm. Gia chủ thương tình mang cơm ra cho ăn, nhưng chiếc bát vừa cạn lại tự đầy lên như chưa từng được động đến. Người trong nhà bắt đầu lo sợ và tìm cách tránh mặt vị khách bí ẩn. Chỉ có một người già nhận ra đó là bóng dáng của một người thân đã khuất, người khi còn sống từng chịu cảnh đói khát và không được ai nhớ đến. Đêm nọ, người già quyết định gọi đúng tên người ấy. Ngay lập tức, bóng người hiện ra bên hiên nhà, lặng lẽ đón nhận bát cơm được đặt xuống. Từ đó, gia đình hiểu rằng có những người khuất dù đã rời xa vẫn mong được nhớ đến và được thờ cúng.`
  }
].map((card) => ({ ...card, thumb: THUMBS[card.id] })); // thumb: bản thu nhỏ hiện ngay khi đang tải ảnh
