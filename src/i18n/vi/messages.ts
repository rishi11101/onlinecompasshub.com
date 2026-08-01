/**
 * Vietnamese runtime strings.
 *
 * Register is "bạn" throughout — the ordinary second person Vietnamese web
 * copy uses with a visitor, neither formal nor familiar.
 *
 * "Điện thoại" for the device. Vietnamese has no short colloquial equivalent
 * of "sumaho" or "celular" that reads well in writing, so the full word stands
 * everywhere and the strings are budgeted around it.
 */

export const messages = {
  compass: {
    /**
     * Must hold ONE line at 360px, against a measured 294px budget. Vietnamese
     * stacks tone marks above and below the line but does not widen the glyph,
     * so it costs height rather than width — verified in the browser.
     */
    infoPreview: 'Bản demo: không có cảm biến la bàn.',
    infoBlocked:
      'Quyền truy cập cảm biến chuyển động đang bị chặn. Hãy cho phép trang này trong cài đặt trình duyệt, rồi chạm Bật la bàn.',
    infoLive: 'Đang chạy',

    ctaEnable: 'Bật la bàn',
    ctaRecalibrate: 'Hiệu chuẩn lại',
    ctaCalibrate: 'Hiệu chuẩn',
    ctaChecking: 'Đang kiểm tra…',
    locating: 'Đang định vị…',

    refTrue: 'BẮC THỰC',
    refMagnetic: 'BẮC TỪ',

    calHint: 'Giữ xa nam châm và kim loại.',
    calHintDone: 'Xong — như vậy là đủ.',
    calHintProgress: 'Tiếp tục… {pct}%',
    calibrated: 'Đã hiệu chuẩn la bàn.',

    trueNorthFailed: 'Không tính được bắc thực ở đây. Đang hiển thị bắc từ.',
    locationFailed: 'Không có vị trí. Hãy cho phép truy cập vị trí để xem tọa độ.',

    declination: 'độ từ thiên {v}',
    modalPlace: 'Bạn đang ở {place}.',
    modalPlaceDeclination: 'Bạn đang ở {place}. Độ từ thiên ở đây là {decl}.',

    copy: 'Sao chép',
    copied: 'Đã sao chép',
    selected: 'Đã chọn',

    srHeading: '{deg} độ, {cardinal}',
  },

  sky: {
    locating: 'Đang định vị…',
    locateFailed: 'Không lấy được vị trí của bạn. Hãy cho phép truy cập, hoặc tìm theo tên thành phố.',
    recent: 'Gần đây',
    searching: 'Đang tìm…',
    noResults: 'Không tìm thấy địa điểm phù hợp.',
    searchFailed: 'Không dùng được tìm kiếm. Hãy thử lại, hoặc dán tọa độ.',
    coordsOutOfRange: 'Vĩ độ phải trong khoảng ±90 và kinh độ trong khoảng ±180.',
    startPrompt: 'Tìm một thành phố, hoặc dùng vị trí hiện tại của bạn.',
    approximate: 'Ước chừng',
    todayLabel: 'Hôm nay',

    facingStarting: 'Đang khởi động la bàn…',
    facingLive: 'Xoay người cho đến khi dấu đánh dấu lên trên cùng.',
    facingBlocked:
      'Quyền truy cập cảm biến chuyển động đang bị chặn. Hãy cho phép trang này, rồi chạm Hướng nhìn lần nữa.',
    facingUnsupported: 'Thiết bị này không có cảm biến la bàn.',

    azimuthValue: '{deg}° từ hướng bắc',
    /** Short: this lands in a third-width stat cell alongside two others. */
    altitudeBelow: '{v}° dưới',
    nextDaySuffix: ' +1',
  },

  sun: {
    none: 'Không có',
    notePolarDay: 'Mặt trời lúc nửa đêm — hôm đó mặt trời không lặn.',
    notePolarNight: 'Đêm vùng cực — hôm đó mặt trời không mọc.',

    pinnedAboveWithSunset: 'Trên đường chân trời — lúc đó còn {d} ánh sáng ban ngày.',
    pinnedAbove: 'Trên đường chân trời vào giờ đó.',
    pinnedBelowWithSunrise: 'Dưới đường chân trời — còn {d} nữa đến lúc mặt trời mọc.',
    pinnedBelow: 'Dưới đường chân trời vào giờ đó.',

    liveBelowWithSunrise: 'Dưới đường chân trời. Mặt trời mọc sau {d}.',
    liveBelowSet: 'Dưới đường chân trời — hôm nay mặt trời đã lặn.',
    liveAboveWithSunset: 'Mặt trời lặn sau {d}.',
    liveAboveNoSunset: 'Hôm nay mặt trời không lặn nữa.',

    twilightPolarDay:
      'Mặt trời ở trên đường chân trời suốt cả ngày, nên không có hoàng hôn nào để báo.',
    twilightPolarNight: 'Mặt trời ở dưới đường chân trời suốt cả ngày.',
    twilightNightless:
      'Đêm nay mặt trời không xuống sâu quá 6° dưới đường chân trời — ở đây hôm nay trời không tối hẳn.',
  },

  moon: {
    upAllDay: 'Cả ngày',
    neverUp: 'Không mọc',
    noneToday: 'Hôm nay không có',

    /** The standard Vietnamese names for the eight phases. */
    phases: [
      'Trăng mới',
      'Lưỡi liềm đầu tháng',
      'Thượng huyền',
      'Trăng khuyết đầu tháng',
      'Trăng tròn',
      'Trăng khuyết cuối tháng',
      'Hạ huyền',
      'Lưỡi liềm cuối tháng',
    ],

    phaseLine: '{name} · sáng {pct}%',
    distance: '{km} km',
    age: '{days} ngày',
    transit: '{time} · {alt}°',

    noteNeverUp: 'Ở đây mặt trăng nằm dưới đường chân trời suốt cả ngày.',
    noteAlwaysUp: 'Ở đây mặt trăng nằm trên đường chân trời suốt cả ngày.',

    pinnedAboveWithSet: 'Trên đường chân trời — lặn sau đó {d}.',
    pinnedAbove: 'Trên đường chân trời vào giờ đó.',
    pinnedBelowWithRise: 'Dưới đường chân trời — mọc sau đó {d}.',
    pinnedBelow: 'Dưới đường chân trời vào giờ đó.',

    liveBelowWithRise: 'Dưới đường chân trời. Trăng mọc sau {d}.',
    liveBelowSet: 'Dưới đường chân trời — mặt trăng đã lặn.',
    liveAboveWithSet: 'Trăng lặn sau {d}.',
    liveAbovePhase: '{name}, sáng {pct}%.',
  },

  /**
   * Bắc, Nam, Đông, Tây. Note **N is south** and **T is west** here — both
   * point elsewhere in other locales in this directory.
   */
  hemisphere: {
    north: 'B',
    south: 'N',
    east: 'Đ',
    west: 'T',
  },
};
