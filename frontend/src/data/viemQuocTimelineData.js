export const ERA_INFO = {
  eraName: 'Chiêu Hoằng',
  yearNumber: 13,
  rule: 'Gọi theo niên hiệu của Hoàng đế: "[Niên hiệu] năm thứ N". Năm đầu là năm Hoàng đế đăng cơ. Niên hiệu do quản trị viên đặt.',
  currentText: 'Hiện đang là năm Chiêu Hoằng thứ 13.',
};

export const MONTHS_12 = [
  { num: 1, name: 'Chính nguyệt', season: 'Quý Đông', quarter: 1, isQuarterStart: true },
  { num: 2, name: 'Mạnh Xuân', season: 'Xuân', quarter: 1, isQuarterStart: false },
  { num: 3, name: 'Trọng Xuân', season: 'Xuân', quarter: 1, isQuarterStart: false },
  { num: 4, name: 'Quý Xuân', season: 'Xuân', quarter: 2, isQuarterStart: true },
  { num: 5, name: 'Mạnh Hạ', season: 'Hạ', quarter: 2, isQuarterStart: false },
  { num: 6, name: 'Trọng Hạ', season: 'Hạ', quarter: 2, isQuarterStart: false },
  { num: 7, name: 'Quý Hạ', season: 'Hạ', quarter: 3, isQuarterStart: true },
  { num: 8, name: 'Mạnh Thu', season: 'Thu', quarter: 3, isQuarterStart: false },
  { num: 9, name: 'Trọng Thu', season: 'Thu', quarter: 3, isQuarterStart: false },
  { num: 10, name: 'Quý Thu', season: 'Thu', quarter: 4, isQuarterStart: true },
  { num: 11, name: 'Mạnh Đông', season: 'Đông', quarter: 4, isQuarterStart: false },
  { num: 12, name: 'Trọng Đông', season: 'Đông', quarter: 4, isQuarterStart: false },
];

export const QUARTER_NOTE =
  'Một năm có 4 quý, mỗi quý 3 tháng, bắt đầu vào ngày 1 tháng 1, 4, 7, 10. Các ngày này là mốc phát bổng, thu thương thuế, xét sủng hiệu, kiểm tra Cung Sách.';

export const CANH_GIO_12 = [
  { id: 'ty', name: 'Tý', hanzi: '子', range: '23h–1h', startHour: 23, nightWatch: 'Canh ba', event: 'Đêm sâu · Cổng Nội đình đã đóng' },
  { id: 'suu', name: 'Sửu', hanzi: '丑', range: '1h–3h', startHour: 1, nightWatch: 'Canh tư', event: 'Đêm khuya · Canh gác nội cung' },
  { id: 'dan', name: 'Dần', hanzi: '寅', range: '3h–5h', startHour: 3, nightWatch: 'Canh năm', event: 'Phi tần mỹ nhân trở xuống rời tẩm điện Hoàng đế trước canh năm' },
  { id: 'mao', name: 'Mão', hanzi: '卯', range: '5h–7h', startHour: 5, nightWatch: null, event: 'Thường triều (Cần Chính Điện) · Mở Đông Hoa Môn, Tây An Môn' },
  { id: 'thin', name: 'Thìn', hanzi: '辰', range: '7h–9h', startHour: 7, nightWatch: null, event: 'Thỉnh An Lễ buổi sáng' },
  { id: 'ty-snake', name: 'Tỵ', hanzi: '巳', range: '9h–11h', startHour: 9, nightWatch: null, event: 'Xử lý triều chính, công vụ các bộ' },
  { id: 'ngo', name: 'Ngọ', hanzi: '午', range: '11h–13h', startHour: 11, nightWatch: null, event: 'Nghỉ trưa' },
  { id: 'mui', name: 'Mùi', hanzi: '未', range: '13h–15h', startHour: 13, nightWatch: null, event: 'Công vụ buổi chiều' },
  { id: 'than', name: 'Thân', hanzi: '申', range: '15h–17h', startHour: 15, nightWatch: null, event: 'Bãi nha, hoạt động phố thị' },
  { id: 'dau', name: 'Dậu', hanzi: '酉', range: '17h–19h', startHour: 17, nightWatch: null, event: 'Đóng Đông Hoa Môn, Tây An Môn' },
  { id: 'tuat', name: 'Tuất', hanzi: '戌', range: '19h–21h', startHour: 19, nightWatch: 'Canh một', event: 'Lên đèn · Vào canh một' },
  { id: 'hoi', name: 'Hợi', hanzi: '亥', range: '21h–23h', startHour: 21, nightWatch: 'Canh hai', event: 'Nội đình đóng cổng · Vào canh hai' },
];

export const NIGHT_WATCHES = [
  { watch: 'Canh một', canh: 'Giờ Tuất', range: '19h–21h' },
  { watch: 'Canh hai', canh: 'Giờ Hợi', range: '21h–23h' },
  { watch: 'Canh ba', canh: 'Giờ Tý', range: '23h–1h' },
  { watch: 'Canh tư', canh: 'Giờ Sửu', range: '1h–3h' },
  { watch: 'Canh năm', canh: 'Giờ Dần', range: '3h–5h' },
];

export const IMPORTANT_HOURS = [
  'Thường triều: giờ Mão (Cần Chính Điện), trừ ngày Hưu mộc.',
  'Đông Hoa Môn, Tây An Môn: mở giờ Mão, đóng giờ Dậu.',
  'Nội đình: đóng cổng giờ Hợi.',
  'Phi tần mỹ nhân trở xuống rời tẩm điện của Hoàng đế trước canh năm.',
  'Thỉnh An Lễ: buổi sáng, giờ Thìn.',
  'Nghỉ trưa: giờ Ngọ.',
];

export const TOP_WRITING_NOTES = [
  'Có thể ghi "giờ Tỵ ngày 15 tháng 6" hoặc "đầu canh hai".',
  'Không cần đúng giờ thực, chỉ cần có sự nhất quán về giờ giấc trong xuyên suốt các mạch role của vai diễn.',
];

export function getCanhFromTime(hours, minutes) {
  // Tý: 23h-1h -> index 0, Sửu: 1h-3h -> index 1 ...
  const shifted = (hours + 1) % 24;
  const canhIndex = Math.floor(shifted / 2);
  const minsIntoCanh = (shifted % 2) * 60 + minutes; // 0..119
  const khac = Math.floor(minsIntoCanh / 15) + 1; // 1..8
  return {
    canhIndex,
    canh: CANH_GIO_12[canhIndex],
    khac,
    minsIntoCanh,
  };
}

export function getTuanLabel(day) {
  if (day <= 10) return 'Thượng tuần';
  if (day <= 20) return 'Trung tuần';
  return 'Hạ tuần';
}

export function getDayEvents(monthNum, day, daysInMonth = 30) {
  const events = [];
  const isQuarterStart = day === 1 && [1, 4, 7, 10].includes(monthNum);
  const isDaiTrieu = day === 1 || day === 15;
  const isHuuMoc = day === 10 || day === 20 || day === daysInMonth;

  if (isQuarterStart) {
    events.push({
      type: 'quarter',
      title: 'Mốc đầu quý',
      detail: 'Phát bổng · Thu thương thuế · Xét sủng hiệu · Kiểm tra Cung Sách',
    });
  }
  if (isDaiTrieu) {
    events.push({
      type: 'dai-trieu',
      title: 'Đại Triều',
      detail: 'Thừa Thiên Điện (mùng 1 & ngày 15 mỗi tháng)',
    });
  }
  if (isHuuMoc) {
    events.push({
      type: 'huu-moc',
      title: 'Hưu Mộc',
      detail: 'Ngày nghỉ của quan viên · Miễn Thường triều',
    });
  } else if (!isDaiTrieu) {
    events.push({
      type: 'thuong-trieu',
      title: 'Thường Triều',
      detail: 'Giờ Mão (5h–7h) tại Cần Chính Điện',
    });
  }
  return events;
}

export function getLiveSituation({ monthNum, day, daysInMonth, canhIndex }) {
  const isDaiTrieu = day === 1 || day === 15;
  const isHuuMoc = day === 10 || day === 20 || day === daysInMonth;
  const isQuarterStart = day === 1 && [1, 4, 7, 10].includes(monthNum);

  const gatesOpen = canhIndex >= 3 && canhIndex < 9; // Mão (5h) -> trước Dậu (17h-19h)
  const isDau = canhIndex === 9; // Dậu (17h-19h): giờ đóng cổng
  const innerClosed = canhIndex === 11 || canhIndex <= 2; // Hợi (21h) -> Dần (5h)

  // 1. Nơi phải làm việc / việc cần làm bây giờ
  let workNow = [];
  if (canhIndex === 3) {
    // Mão (5h-7h)
    if (isDaiTrieu) {
      workNow.push({ place: 'Thừa Thiên Điện', note: 'Dự Đại Triều (mùng 1 / ngày 15)' });
    } else if (isHuuMoc) {
      workNow.push({ place: 'Phủ riêng (Hưu Mộc)', note: 'Ngày nghỉ quan viên, miễn Thường triều' });
    } else {
      workNow.push({ place: 'Cần Chính Điện', note: 'Chầu Thường Triều giờ Mão' });
    }
    if (isQuarterStart) {
      workNow.push({ place: 'Bộ Hộ / Lễ Bộ / Nội Vụ', note: 'Mốc đầu quý: phát bổng, thu thương thuế, xét sủng hiệu, kiểm tra Cung Sách' });
    }
  } else if (canhIndex === 4) {
    // Thìn (7h-9h)
    workNow.push({ place: 'Nội cung / Điện chính', note: 'Dự Thỉnh An Lễ buổi sáng (giờ Thìn)' });
    if (!isHuuMoc) {
      workNow.push({ place: 'Nha môn / Lục Bộ', note: 'Bắt đầu xử lý công vụ sau triều' });
    }
  } else if (canhIndex === 5 || canhIndex === 7 || canhIndex === 8) {
    // Tỵ (9-11), Mùi (13-15), Thân (15-17)
    if (isHuuMoc) {
      workNow.push({ place: 'Phủ riêng / Tự do', note: 'Ngày Hưu Mộc, quan viên được nghỉ không cần tới nha môn' });
    } else {
      workNow.push({ place: 'Nha môn / Lục Bộ / Công đường', note: 'Xử lý công vụ, tấu chương, xét án trong ngày' });
    }
  } else if (canhIndex === 6) {
    // Ngọ (11h-13h)
    workNow.push({ place: 'Nghỉ trưa (Phủ đệ / Nha môn)', note: 'Giờ Ngọ nghỉ trưa, tạm dừng công vụ' });
  } else if (canhIndex === 9) {
    // Dậu (17h-19h)
    workNow.push({ place: 'Rời hoàng thành / Về phủ', note: 'Hết giờ công vụ, Đông Hoa Môn & Tây An Môn đóng cửa giờ Dậu' });
  } else if (canhIndex === 10 || canhIndex === 11) {
    // Tuất (19-21), Hợi (21-23)
    workNow.push({ place: 'Phủ riêng / Tẩm cung', note: canhIndex === 11 ? 'Nghỉ đêm · Nội đình đóng cổng giờ Hợi' : 'Lên đèn canh một · Nghỉ ngơi hoặc xử lý việc tư tại phủ' });
  } else if (canhIndex === 2) {
    // Dần (3h-5h) - Canh năm
    workNow.push({ place: 'Chuẩn bị vào triều / Rời tẩm điện', note: 'Phi tần mỹ nhân trở xuống rời tẩm điện Hoàng đế trước canh năm; quan viên chuẩn bị giờ Mão' });
  } else {
    // Tý (23-1), Sửu (1-3)
    workNow.push({ place: 'Phủ riêng / Tẩm cung', note: 'Đêm khuya (Canh ba – Canh tư), nghỉ ngơi, cấm tự tiện di chuyển trong cung' });
  }

  // 2. Các khu vực có thể đến lúc này
  const canVisit = [];
  if (gatesOpen) {
    canVisit.push('Đông Hoa Môn & Tây An Môn (đang mở)');
  }
  if (!innerClosed) {
    canVisit.push('Nội đình (cổng đang mở)');
  }
  if (canhIndex >= 3 && canhIndex <= 9) {
    canVisit.push('Đông Thị (đồ cổ, trang sức) · Tây Thị (hàng Tây Vực)');
    canVisit.push('Nam Thị (ăn uống, quán xá) · Bắc Thị (ngựa, biên mậu)');
    canVisit.push('Quốc Tử Giám · Đại Minh Tự · Phủ đệ');
  } else if (canhIndex === 10) {
    canVisit.push('Nam Thị (quán xá, ăn uống buổi tối) · Phủ đệ riêng');
  } else {
    canVisit.push('Chỉ trong phạm vi phủ riêng hoặc tẩm cung');
  }

  // 3. Nơi không được đến / đã đóng lúc này
  const restricted = [];
  if (!gatesOpen) {
    restricted.push(
      isDau
        ? 'Đông Hoa Môn & Tây An Môn (đang đóng cổng giờ Dậu)'
        : 'Đông Hoa Môn & Tây An Môn (đã đóng, chỉ mở từ giờ Mão)'
    );
  }
  if (innerClosed) {
    restricted.push('Nội đình (đã đóng cổng từ giờ Hợi, cấm tự ý ra vào)');
  }
  if (canhIndex === 2) {
    restricted.push('Tẩm điện Hoàng đế (phi tần mỹ nhân trở xuống phải rời trước canh năm)');
  }
  if (!isDaiTrieu) {
    restricted.push('Thừa Thiên Điện (chỉ mở vào Đại Triều mùng 1 & ngày 15)');
  }
  if (isHuuMoc) {
    restricted.push('Cần Chính Điện (nghỉ Thường Triều ngày Hưu Mộc)');
  }
  restricted.push('Đi xa quá 300 dặm / Qua ải biên giới nếu chưa có Lộ dẫn');

  return { workNow, canVisit, restricted };
}
