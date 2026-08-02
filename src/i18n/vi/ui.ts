/**
 * Vietnamese interface copy.
 *
 * Vocabulary decisions:
 *
 * - **"bắc thực" / "bắc từ"** for the north reference — the pair Vietnamese
 *   navigation writing uses, and short enough for the dial caption.
 * - **"độ từ thiên"** for magnetic declination, the established term.
 * - **"Độ cao"** for the angle above the horizon. Vietnamese uses the same
 *   word for elevation, but the degree symbol beside it settles which is meant.
 * - **"giờ vàng"** for golden hour: unlike Indonesian, Vietnamese has a native
 *   term in common use, so the English borrowing is not needed.
 */

import type { LinkedLine } from '../en/ui.ts';

export const ui = {
  common: {
    brand: 'Compass Hub',
    skipToContent: 'Chuyển đến nội dung chính',
    toolsNavLabel: 'Công cụ',
    nav: {
      compass: 'La bàn',
      sun: 'Mặt trời',
      moon: 'Mặt trăng',
    },
    footer: {
      tagline:
        'Một chiếc la bàn, và hai trang tính vị trí mặt trời và mặt trăng. Không cần ứng dụng, không cần đăng ký.',
      toolsHeading: 'Công cụ',
      companyHeading: 'Thông tin',
      links: {
        compass: 'La bàn',
        sun: 'Vị trí mặt trời',
        moon: 'Vị trí mặt trăng',
        about: 'Giới thiệu',
        contact: 'Liên hệ',
        privacy: 'Chính sách quyền riêng tư',
        terms: 'Điều khoản sử dụng',
      },
      copyright: '© {year} Compass Hub. Miễn phí, không cần đăng ký.',
    },
    faqTitle: 'Câu hỏi thường gặp',
    languageLabel: 'Ngôn ngữ',
    lastUpdated: 'Cập nhật lần cuối: {date}',
  },

  compass: {
    h1: 'La bàn trực tuyến',
    /** Measured: holds two lines at 360px. */
    subtitle: 'Hướng điện thoại và đọc phương hướng ngay. Dữ liệu không rời khỏi máy của bạn.',
    cardTitle: 'La bàn trực tiếp',
    dialTitle: 'Mặt la bàn hiển thị hướng hiện tại',
    /**
     * Shown under the card, always. Replaced a figure-8 overlay whose progress
     * ring pretended to measure a calibration no browser reports.
     *
     * Must hold TWO lines at 360px — the dial's height budget in
     * CompassCard.astro reserves exactly that. A longer line pushes the
     * instrument below the fold, so shorten the wording rather than the budget.
     */
    tip: 'Kết quả có vẻ sai? Di chuyển điện thoại theo hình số 8.',
    tipLabel: 'Mẹo:',
    modeLabel: 'Chuẩn hướng bắc',
    modeMagnetic: 'Bắc từ',
    modeTrue: 'Bắc thực',
    modalTitle: 'Ở Đây Không Có Cảm Biến La Bàn',
    modalBody:
      'Từ kế là phần cứng của điện thoại: máy tính để bàn và laptop không có, nên mặt la bàn phía trên chỉ là bản demo. Quét mã để mở la bàn thật trên điện thoại của bạn.',
    modalSunTitle: 'Thử vị trí mặt trời',
    modalSunNote: 'Hướng mặt trời và giờ mọc vẫn hoạt động trên thiết bị này.',
    modalClose: 'Đã hiểu',
    faqClose:
      'Miễn phí, không cần đăng ký, chạy được trên mọi trình duyệt hiện đại ở Android, iPhone và iPad.',
  },

  sky: {
    locationPlaceholder: 'Chọn địa điểm',
    change: 'Thay đổi',
    zoneWarning:
      'Các giờ bên dưới dùng múi giờ của thiết bị bạn, không phải của địa điểm này. Hãy tìm theo tên thành phố để xem giờ địa phương.',
    searchPlaceholder: 'Tìm thành phố, hoặc dán 35.68, 139.65',
    searchLabel: 'Tìm thành phố hoặc nhập tọa độ',
    locate: 'Dùng vị trí của tôi',
    prevDay: 'Ngày trước',
    nextDay: 'Ngày sau',
    dateLabel: 'Ngày',
    today: 'Hôm nay',
    now: 'Bây giờ',
    facingGroupLabel: 'Hướng của mặt la bàn',
    facingNorthUp: 'Bắc ở trên',
    facingDevice: 'Hướng nhìn',
    azimuthLabel: 'Phương vị',
  },

  sun: {
    h1: 'Vị trí mặt trời',
    subtitle: 'Nhìn về hướng nào, mặt trời cao bao nhiêu, và giờ mọc lặn hôm nay.',
    cardTitle: 'Hướng mặt trời',
    dialTitle: 'La bàn chỉ hướng của mặt trời',
    directionOverline: 'HƯỚNG MẶT TRỜI',
    timeSliderLabel: 'Thời điểm trong ngày để xem vị trí mặt trời',
    statsLabel: 'Giờ mặt trời hôm nay',
    moreLabel: 'Các giờ mặt trời khác',
    disclaimer:
      'Các giờ này giả định đường chân trời phẳng ở độ cao của bạn. Đồi núi và nhà cửa sẽ làm lệch vài phút so với thực tế bạn nhìn thấy.',
    stats: {
      altitude: 'Độ cao',
      sunrise: 'Mọc',
      sunset: 'Lặn',
      noon: 'Chính ngọ',
      peak: 'Điểm cao nhất',
      daylength: 'Độ dài ngày',
      'astro-dawn': 'Rạng đông thiên văn',
      'nautical-dawn': 'Rạng đông hàng hải',
      dawn: 'Ánh sáng đầu tiên',
      'golden-end': 'Kết thúc giờ vàng buổi sáng',
      'golden-start': 'Bắt đầu giờ vàng buổi chiều',
      dusk: 'Ánh sáng cuối cùng',
      'nautical-dusk': 'Hoàng hôn hàng hải',
      'astro-dusk': 'Hoàng hôn thiên văn',
    },
    faqClose: {
      before:
        'Miễn phí, không cần đăng ký, chạy trên mọi trình duyệt. Nếu điều bạn cần là phương hướng chứ không phải mặt trời, ',
      link: 'la bàn trực tuyến',
      after: ' đọc thẳng từ kế của điện thoại.',
    } satisfies LinkedLine,
  },

  moon: {
    h1: 'Vị trí mặt trăng',
    subtitle: 'Nhìn về hướng nào, pha trăng đêm nay, và khi nào trăng mọc lặn.',
    cardTitle: 'Hướng mặt trăng',
    dialTitle: 'La bàn chỉ hướng của mặt trăng',
    directionOverline: 'HƯỚNG MẶT TRĂNG',
    timeSliderLabel: 'Thời điểm trong ngày để xem vị trí mặt trăng',
    statsLabel: 'Giờ mặt trăng đêm nay',
    moreLabel: 'Thông tin mặt trăng khác',
    disclaimer:
      'Đã hiệu chỉnh theo vị trí của bạn trên bề mặt Trái Đất, điều làm mặt trăng lệch tới một độ khi ở gần đường chân trời. Giờ mọc và lặn giả định đường chân trời phẳng ở độ cao của bạn.',
    stats: {
      altitude: 'Độ cao',
      moonrise: 'Mọc',
      moonset: 'Lặn',
      transit: 'Điểm cao nhất',
      distance: 'Khoảng cách',
      age: 'Tuổi trăng',
      'next-full': 'Trăng tròn kế tiếp',
      'next-new': 'Trăng mới kế tiếp',
    },
    faqClose: {
      before: 'Miễn phí, không cần đăng ký, chạy trên mọi trình duyệt. Với phương hướng ban ngày, ',
      link: 'vị trí mặt trời',
      after: ' làm điều tương tự với mặt trời.',
    } satisfies LinkedLine,
  },

  text: {
    about: {
      heading: 'Giới thiệu',
      intro:
        'Compass Hub là ba công cụ nhỏ: một chiếc la bàn, và hai trang tính vị trí mặt trời và mặt trăng. Nó ra đời vì rất nhiều công cụ miễn phí khác sai mà không nói ra.',
      updated: null as string | null,
    },
    contact: {
      heading: 'Liên hệ',
      intro: 'Một địa chỉ duy nhất, và người ở đầu bên kia là tôi. Không biểu mẫu, không mã phiếu.',
      updated: null as string | null,
    },
    privacy: {
      heading: 'Quyền riêng tư',
      intro:
        'Thay vì một trang đầy lời trấn an, đây là bản cụ thể: cái gì rời khỏi trình duyệt của bạn, đi đâu, và cái gì ở lại.',
      updated: '31 tháng 7 năm 2026' as string | null,
    },
    terms: {
      heading: 'Điều khoản sử dụng',
      intro:
        'Nói ngắn gọn: các công cụ này miễn phí, được cung cấp nguyên trạng, và bạn không nên đặt cược điều gì quan trọng vào chúng.',
      updated: '31 tháng 7 năm 2026' as string | null,
    },
  },
};
