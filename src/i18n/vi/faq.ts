/**
 * Vietnamese FAQ.
 *
 * Figures computed with this site's own libraries for Vietnamese locations.
 * Two shape the answers:
 *
 * - Declination is tiny across the country — 1,7° in Hà Nội, 0,6° in TP.HCM —
 *   so, as in Indonesia, the magnetic/true toggle barely matters here and the
 *   answer says so instead of repeating the English emphasis.
 * - The sun passes directly overhead twice a year, and the dates differ
 *   sharply north to south: 26/5 and 18/7 in Hà Nội against 18/4 and 25/8 in
 *   TP.HCM. Same country, very different calendar.
 *
 * Interface names match the Vietnamese buttons exactly (Bật la bàn, Bắc thực,
 * Các giờ mặt trời khác, Hướng nhìn).
 */

import type { FaqItem } from '../../lib/faq.ts';

export const faq = {
  home: [
    {
      q: 'La bàn trực tuyến có dùng được trên máy tính không?',
      a: 'Thực ra là không, và những cái trông có vẻ chạy được thì chỉ đang chiếu một hoạt ảnh. La bàn cần từ kế, mà máy tính để bàn và gần như mọi laptop đều không có — không có cách sửa bằng phần mềm, vì phần cứng vốn không tồn tại. Trang này kiểm tra điều đó và ghi rõ mặt la bàn là bản demo thay vì giả vờ. Hãy dùng Vị trí mặt trời để thay thế: biết mặt trời ở đâu là đủ để biết bạn đang quay về hướng nào.',
    },
    {
      q: 'Tôi có thể dùng điện thoại làm la bàn không?',
      a: 'Được. Gần như mọi điện thoại thông minh sản xuất từ khoảng năm 2010 đều có từ kế — đúng con chip mà ứng dụng la bàn và bản đồ có sẵn vẫn đọc. Mở trang này trên điện thoại, cho phép truy cập cảm biến chuyển động khi được hỏi, và mặt la bàn sẽ xoay theo bạn. Trên iPhone và iPad sẽ có hộp thoại xin quyền ở lần đầu tiên, vì iOS khóa cảm biến chuyển động phía sau nó; Android thường chạy luôn mà không hỏi gì.',
    },
    {
      q: 'La bàn điện tử chính xác đến mức nào?',
      a: 'Một từ kế điện thoại đã hiệu chuẩn và để xa nhiễu thường sai lệch trong vài độ — ngang với một chiếc la bàn bản đồ tử tế. Giới hạn hầu như không bao giờ nằm ở phép tính mà ở môi trường xung quanh. Kim loại, nam châm hay dòng điện ở gần có thể kéo số đo lệch 10 đến 20 độ, và một chiếc điện thoại lâu ngày chưa hiệu chuẩn còn tệ hơn thế.',
    },
    {
      q: 'Hiệu chuẩn la bàn trên điện thoại thế nào?',
      a: 'Di chuyển điện thoại chậm rãi theo hình số 8, vừa đi vừa xoay cổ tay để máy đi qua càng nhiều tư thế khác nhau càng tốt. Chính điều đó cho phép hệ điều hành tính lại độ lệch của từ kế. Trang này hiển thị một vòng tròn đầy dần khi bạn phủ được các góc mới, nên bạn nhìn thấy lúc nào là đủ thay vì vung tay lấy may. Trong lúc làm, hãy tránh xa kim loại và nam châm.',
    },
    {
      q: 'Bật la bàn trong trình duyệt bằng cách nào?',
      a: 'Trên Android không cần bật gì cả: trang bắt đầu đọc hướng thiết bị ngay khi tải xong. Trên iPhone và iPad, hãy chạm Bật la bàn rồi chọn Cho phép trong hộp thoại; iOS bắt buộc phải có cái chạm đó nên không thể tự động. Nếu trước đây bạn đã chặn thì hộp thoại sẽ không hiện lại — hãy xóa quyền của trang này trong cài đặt trình duyệt, tải lại, rồi chạm lần nữa.',
    },
    {
      q: 'Bắc từ và bắc thực khác nhau thế nào?',
      a: 'Bắc thực là cực địa lý, tức hướng bắc trên mọi bản đồ. Bắc từ là nơi các đường sức từ hội tụ — hiện ở Bắc Băng Dương, và đang dịch chuyển. Góc giữa hai hướng gọi là độ từ thiên. Tin tốt cho Việt Nam: ở đây con số này rất nhỏ. Khoảng 1,7° tại Hà Nội, 1,4° tại Đà Nẵng và chỉ 0,6° tại TP.HCM — nhỏ hơn cả sai số của chính cảm biến trên điện thoại. Nút Bắc thực vẫn có đó, nhưng trên gần như toàn bộ lãnh thổ bạn sẽ không thấy khác biệt. Điều quyết định độ chính xác ở đây là hiệu chuẩn và tránh xa kim loại.',
    },
    {
      q: 'La bàn trực tuyến này có chính xác không?',
      a: 'Chính xác ngang với từ kế trên điện thoại của bạn, và đó là trần của mọi ứng dụng la bàn. Cái trang này thêm vào là bù nghiêng: nó theo dõi đồng thời cạnh trên của điện thoại và hướng camera sau, chuyển mượt giữa hai bên, nên việc nâng máy lên để ngắm một điểm ở xa không làm hỏng số đo. Bắc thực lấy từ World Magnetic Model cho vị trí của bạn, không phải một độ lệch cố định.',
    },
  ] satisfies FaqItem[],

  sun: [
    {
      q: 'Dùng mặt trời để xác định hướng chính xác đến đâu?',
      a: 'Vị trí mặt trời có thể dự đoán tới một phần nhỏ của độ, nên phép tính không bao giờ là mắt xích yếu. Độ chính xác phụ thuộc vào việc bạn ước lượng bằng mắt mặt trời đang ở đâu và bạn xoay người thẳng đến mức nào — trên thực tế là vài độ, vẫn hơn hẳn một từ kế chưa hiệu chuẩn đặt cạnh ô tô. Hãy cẩn thận quanh giờ chính ngọ, khi mặt trời lên cao và phương vị của nó đổi nhanh nhất.',
    },
    {
      q: 'Tính vị trí mặt trời cho một ngày bất kỳ thế nào?',
      a: 'Dùng thanh ngày phía trên mặt la bàn: bấm mũi tên để đi từng ngày, hoặc mở lịch và chọn một ngày. Sau đó kéo thanh trượt thời gian tới thời điểm bạn muốn. Hướng, độ cao và dấu đánh dấu đều đi theo, và giờ mọc, giờ lặn cùng các mốc hoàng hôn của ngày hôm đó cũng cập nhật theo. Cả hai thiết lập đều nằm trong địa chỉ trang, nên khung hình bạn đang xem chính là một liên kết có thể lưu hoặc gửi đi.',
    },
    {
      q: 'Phương vị mặt trời là gì?',
      a: 'Phương vị mặt trời là hướng la bàn của mặt trời, đo theo chiều kim đồng hồ từ hướng bắc: 0° là bắc, 90° là đông, 180° là nam, 270° là tây. Kết hợp với độ cao — góc so với đường chân trời — nó xác định trọn vẹn vị trí mặt trời trên bầu trời. Cả hai đều hiển thị dưới mặt la bàn, và phương vị còn được viết thành chữ, nên 168° đọc là Nam Đông Nam.',
    },
    {
      q: 'Giờ vàng là mấy giờ?',
      a: 'Hãy mở Các giờ mặt trời khác. Giờ vàng buổi sáng kết thúc vào thời điểm ghi ở đó; giờ vàng buổi chiều bắt đầu vào thời điểm còn lại. Cả hai được xác định bởi mặt trời ở 6° trên đường chân trời. Cần biết rằng ở Việt Nam khung giờ này rất hẹp: chỉ khoảng 33 phút ở Hà Nội và 31 phút ở TP.HCM, chứ không phải cả tiếng như ở vĩ độ cao, vì gần xích đạo mặt trời lên xuống gần như thẳng đứng so với đường chân trời. Nếu bạn chụp ảnh, hãy chuẩn bị xong trước khi khung giờ đó tới.',
    },
    {
      q: 'Vì sao hướng mặt trời thay đổi trong ngày?',
      a: 'Vì Trái Đất tự quay. Mặt trời mọc ở phía đông, đi ngang bầu trời và lặn ở phía tây. Ở Hà Nội điểm lặn dịch từ khoảng 245° vào đông chí đến khoảng 296° vào hạ chí — biên độ chừng 50°, hẹp hơn nhiều so với các nước ôn đới. Điều đặc biệt của Việt Nam là mặt trời đi qua đúng đỉnh đầu hai lần mỗi năm, và ngày tháng khác nhau rõ rệt giữa hai miền: khoảng 26/5 và 18/7 ở Hà Nội, nhưng 18/4 và 25/8 ở TP.HCM. Vào những ngày đó, giữa trưa bóng nắng gần như biến mất.',
    },
  ] satisfies FaqItem[],

  moon: [
    {
      q: 'Dùng mặt trăng để xác định hướng chính xác đến đâu?',
      a: 'Vị trí mặt trăng ở đây được tính tới một phần rất nhỏ của độ, nên cũng như với mặt trời, giới hạn nằm ở bạn chứ không phải phép tính — hãy tính vài độ khi ngắm bằng mắt, và tệ hơn một chút với trăng lưỡi liềm mỏng khi tâm của nó khó ước lượng. Mặt trăng còn mọc muộn hơn khoảng 50 phút mỗi ngày, nên hướng bạn ghi lại tối qua sẽ không còn đúng tối nay.',
    },
    {
      q: 'Phương vị mặt trăng là gì?',
      a: 'Phương vị mặt trăng là hướng la bàn tới mặt trăng, đo theo chiều kim đồng hồ từ hướng bắc — 0° bắc, 90° đông, 180° nam, 270° tây. Cùng với độ cao, tức góc so với đường chân trời, nó xác định trọn vẹn vị trí mặt trăng. Cả hai nằm dưới mặt la bàn, và phương vị còn được viết thành chữ, nên 214° cũng đọc là Tây Nam.',
    },
    {
      q: 'Nhìn về hướng nào để thấy mặt trăng?',
      a: 'Hướng mà mặt la bàn chỉ. Kim chỉ dọc theo phương vị của mặt trăng và dấu đánh dấu nằm trên vòng tròn ở đúng hướng đó, nên hãy xoay người cho tới khi đối diện với nó. Cũng hãy xem độ cao — số âm nghĩa là mặt trăng đang dưới đường chân trời và có tìm cũng không thấy, khi đó dòng ghi chú sẽ cho biết còn bao lâu nữa trăng mọc. Trên điện thoại, Hướng nhìn sẽ xoay mặt la bàn cùng bạn để bạn chỉ việc đưa dấu đánh dấu lên trên cùng.',
    },
    {
      q: 'Ban ngày có nhìn thấy mặt trăng không?',
      a: 'Thường là có — mặt trăng ở trên đường chân trời vào ban ngày gần bằng thời gian ban đêm. Dễ thấy nhất là quanh thượng huyền và hạ huyền, khi trăng lên cao trên nền trời xanh và đủ xa mặt trời để nổi bật. Trăng tròn là ngoại lệ: nó mọc lúc mặt trời lặn và lặn lúc mặt trời mọc, nên trên thực tế chỉ thấy được vào ban đêm.',
    },
    {
      q: 'Trang này chạy được trên cả máy tính và điện thoại chứ?',
      a: 'Được, và khác với trang la bàn, trang này hoàn toàn không cần cảm biến nào — chỉ cần một địa điểm và một chiếc đồng hồ, mà máy tính thì có cả hai. Mọi thứ ở đây chạy giống nhau trên trình duyệt laptop và trên điện thoại. Thứ duy nhất chỉ có trên điện thoại là Hướng nhìn, dùng từ kế để xoay mặt la bàn theo hướng bạn quay; trên máy tính mặt la bàn giữ nguyên bắc ở trên, và như vậy vẫn hoàn toàn dùng được.',
    },
  ] satisfies FaqItem[],
};
