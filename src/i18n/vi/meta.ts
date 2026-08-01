/**
 * Vietnamese search and share metadata.
 *
 * Head terms targeted:
 *   la bàn trực tuyến · la bàn online · la bàn điện tử · xác định phương hướng
 *   vị trí mặt trời · hướng mặt trời · giờ vàng · giờ mặt trời mọc
 *   vị trí mặt trăng · pha mặt trăng · tuổi trăng · trăng mọc
 *
 * "La bàn" is the word — it is a compass and nothing else, with none of the
 * drawing-instrument ambiguity that made "compas" unusable in French. Both
 * "trực tuyến" and the borrowed "online" are in common use, so the title
 * carries the native form and the description carries both.
 */

import type { AppMeta, PageMeta } from '../en/meta.ts';

export const meta = {
  home: {
    title: 'La Bàn Trực Tuyến — Xem Phương Hướng Ngay Trên Trình Duyệt',
    description:
      'La bàn online miễn phí hiển thị phương hướng của bạn theo độ, chuyển giữa bắc từ và bắc thực, chạy ngay trong trình duyệt. Không cần ứng dụng, không cần đăng ký.',
    ogTitle: 'La bàn trực tuyến',
    appName: 'La bàn trực tuyến',
    browserRequirements:
      'Cần JavaScript. Việc đo trực tiếp cần thiết bị có từ kế.',
    featureList: [
      'Phương hướng từ tính theo độ và theo 16 hướng của hoa gió',
      'Bắc thực với độ từ thiên từ World Magnetic Model',
      'Đo có bù nghiêng, dù cầm điện thoại nằm ngang hay dựng đứng',
      'Hướng dẫn hiệu chuẩn hình số 8 với vòng tiến độ trên màn hình',
      'Chạy ngoại tuyến sau khi tải xong; phương hướng được tính trên máy',
    ],
  } satisfies AppMeta,

  sun: {
    title: 'Vị Trí Mặt Trời — Mặt Trời Đang Ở Đâu Lúc Này?',
    description:
      'Tìm hướng và độ cao của mặt trời từ bất kỳ địa điểm và ngày nào. Phương vị và độ cao, cùng giờ mọc, giờ lặn, giờ vàng và các thời điểm hoàng hôn.',
    ogTitle: 'Vị trí mặt trời',
    appName: 'Vị trí mặt trời',
    browserRequirements: 'Cần JavaScript.',
    featureList: [
      'Phương vị và độ cao mặt trời cho mọi địa điểm',
      'Vị trí mặt trời vào bất kỳ ngày giờ nào, không chỉ hiện tại',
      'Giờ mọc, giờ lặn, chính ngọ và độ dài ngày',
      'Giờ vàng cùng hoàng hôn dân dụng, hàng hải và thiên văn',
      'Giờ đã hiệu chỉnh theo độ cao, trong múi giờ của chính địa điểm đó',
    ],
  } satisfies AppMeta,

  moon: {
    title: 'Vị Trí Mặt Trăng — Mặt Trăng Đang Ở Đâu Lúc Này?',
    description:
      'Tìm hướng và độ cao của mặt trăng từ bất kỳ địa điểm và ngày nào. Phương vị, pha trăng và độ sáng đêm nay, giờ trăng mọc, trăng lặn và qua kinh tuyến.',
    ogTitle: 'Vị trí mặt trăng',
    appName: 'Vị trí mặt trăng',
    browserRequirements: 'Cần JavaScript.',
    featureList: [
      'Phương vị và độ cao mặt trăng cho mọi địa điểm',
      'Vị trí mặt trăng vào bất kỳ ngày giờ nào, không chỉ hiện tại',
      'Tên pha trăng, phần trăm được chiếu sáng và tuổi trăng',
      'Giờ trăng mọc, trăng lặn và thời điểm qua kinh tuyến',
      'Trăng tròn và trăng mới kế tiếp, chính xác đến phút',
      'Hiệu chỉnh địa tâm theo vị trí người quan sát trên Trái Đất',
    ],
  } satisfies AppMeta,

  about: {
    title: 'Giới thiệu — Compass Hub',
    description:
      'Vì sao Compass Hub tồn tại: phần lớn la bàn web miễn phí sai theo những cách cụ thể và kiểm chứng được. Ba công cụ này làm khác điều gì.',
    ogTitle: 'Giới thiệu',
  } satisfies PageMeta,

  contact: {
    title: 'Liên hệ — Compass Hub',
    description:
      'Liên hệ với Compass Hub: báo lỗi, số liệu sai, góp ý. Một địa chỉ email, do một người đọc.',
    ogTitle: 'Liên hệ',
  } satisfies PageMeta,

  privacy: {
    title: 'Quyền riêng tư — Compass Hub',
    description:
      'Compass Hub gửi đi những gì, giữ lại gì trên máy bạn, và lưu những gì. Cụ thể: yêu cầu nào rời khỏi trình duyệt và đi đến đâu.',
    ogTitle: 'Quyền riêng tư',
  } satisfies PageMeta,

  terms: {
    title: 'Điều khoản sử dụng — Compass Hub',
    description:
      'Điều khoản sử dụng Compass Hub: miễn phí, nguyên trạng, và không thay thế được thiết bị thật ở nơi mà sai lầm có thể gây nguy hiểm.',
    ogTitle: 'Điều khoản sử dụng',
  } satisfies PageMeta,

  publisher: 'Compass Hub',
  operatingSystem: 'Android, iOS, iPadOS, Windows, macOS',
};
