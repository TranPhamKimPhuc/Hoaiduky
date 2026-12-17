/* ==================== 1. CẤP BẬC & QUÁN ĐIỆP ==================== */
export const CO_QUAN_INTRO = [
  'Cổ quán là các cửa hiệu, quán xá trong thiên hạ: ăn uống, trọ nghỉ, mua bán, chữa bệnh, nghe kể chuyện — nơi giang hồ gặp gỡ, tin tức lan truyền, mạch role nảy sinh.',
  'Mỗi quán thuộc về một gia tộc, ghi trong Quán Điệp (giấy phép kinh doanh).',
  'Cơ quan quản lý: Thương Chính Ty (thuộc Hộ Bộ), đứng đầu là Lang trung.',
  'Mỗi ngành có Hành Hội do các chủ quán bầu hội trưởng, giữ quy củ trong ngành và bảo cử khi quán xin thăng hạng.',
];

export const CO_QUAN_RANKS = [
  {
    grade: 'Vô hạng',
    name: 'Sạp · Quầy',
    color: '#a8a293',
    staff: 'Tự làm',
    scope: 'Một khu chợ',
    capital: 'Không quy định',
    licenseFee: 'Không cần Quán Điệp',
    tax: 'Thuế chợ 20 văn/ngày',
    signboard: 'Không',
    desc: 'Gánh hàng, sạp chợ, quầy nhỏ ven đường.',
  },
  {
    grade: 'Đinh hạng',
    name: 'Tiểu Quán',
    color: '#95b6cf',
    staff: 'Tối đa 5 người',
    scope: 'Một phố, một chợ',
    capital: '200 lượng',
    licenseFee: '1 lượng',
    tax: '2 lượng/quý',
    signboard: 'Gỗ mộc',
    desc: 'Quán nhỏ có mặt tiền riêng: tiệm tạp hóa, quán cháo, tiệm vá may…',
  },
  {
    grade: 'Bính hạng',
    name: 'Trung Quán',
    color: '#7ab59c',
    staff: 'Tối đa 15 người',
    scope: 'Một huyện',
    capital: '800 lượng',
    licenseFee: '3 lượng',
    tax: '10 lượng/quý',
    signboard: 'Gỗ sơn đen, khắc chữ',
    desc: 'Cửa hiệu khá: trà quán, khách điếm nhỏ, tiệm thuốc, thư quán…',
  },
  {
    grade: 'Ất hạng',
    name: 'Đại Quán',
    color: '#e0b872',
    staff: 'Tối đa 40 người',
    scope: 'Một phủ',
    capital: '3.000 lượng',
    licenseFee: '10 lượng',
    tax: '50 lượng/quý',
    signboard: 'Sơn son, khắc chữ khảm',
    desc: 'Quán lớn có tiếng: tửu lâu, khách điếm lớn, tiệm lụa, ca vũ lâu…',
  },
  {
    grade: 'Giáp hạng',
    name: 'Danh Quán',
    color: '#d87e85',
    staff: 'Tối đa 100 người',
    scope: 'Liên tỉnh (có chi nhánh)',
    capital: '15.000 lượng',
    licenseFee: '50 lượng',
    tax: '200 lượng/quý',
    signboard: 'Sơn son viền vàng, đặt trước cửa',
    desc: 'Quán nổi tiếng liên tỉnh: tửu lâu đại danh, thương hiệu tơ lụa, tiền trang lớn…',
  },
  {
    grade: 'Đặc hạng',
    name: 'Ngự Tứ Cổ Quán',
    color: '#c9a66b',
    staff: 'Toàn quốc',
    scope: 'Toàn quốc · Mở tại kinh thành',
    capital: 'Chỉ Hoàng Thương Đại Tộc',
    licenseFee: 'Hoàng đế ban (tối đa 3 quán toàn triều)',
    tax: 'Miễn thương thuế · Nộp cống phẩm Nội Vụ Phủ',
    signboard: 'Biển Ngự Tứ do Hoàng đế ban, có ấn',
    desc: 'Quán được Hoàng đế ban biển "Ngự Tứ", chuyên cung ứng cho triều đình hoặc cung đình.',
  },
];

export const QUAN_DIEP_RULES = [
  'Quán Điệp là giấy phép kinh doanh do Thương Chính Ty cấp, ghi rõ: tên quán, hạng, ngành nghề, gia tộc chủ quán và chưởng quỹ (người điều hành).',
  'Phí cấp Quán Điệp: Đinh 1 lượng · Bính 3 lượng · Ất 10 lượng · Giáp 50 lượng.',
  'Có hiệu lực vô thời hạn, nhưng sẽ bị thu hồi nếu vi phạm.',
  'Vốn lập quán tối thiểu: Đinh 200 lượng · Bính 800 lượng · Ất 3.000 lượng · Giáp 15.000 lượng.',
];

/* ==================== 2. 7 NHÓM NGÀNH NGHỀ ==================== */
export const NGANH_NGHE_GROUPS = [
  {
    name: 'Nhóm 1: Ăn uống · Lưu trú',
    color: '#e0b872',
    items: [
      'Quán điểm tâm, cháo, bánh — Vô hạng',
      'Cơm quán, trà quán, tiệm bánh/điểm tâm — Đinh',
      'Khách điếm (nhà trọ) — Đinh (nhỏ) · Bính (khá) · Ất (lớn)',
      'Tửu quán — Bính (cần Dẫn rượu)',
      'Tửu lâu — Ất (cần Dẫn rượu)',
    ],
  },
  {
    name: 'Nhóm 2: Buôn bán Hàng hóa',
    color: '#8ec4a8',
    items: [
      'Tạp hóa · Bố trang (vải) — Đinh',
      'Tiệm lụa · Lương hành (gạo, ngũ cốc) · Dược liệu, hương liệu — Bính',
      'Muối hành — Ất (cần Dẫn muối)',
      'Trà hành — Ất (cần Dẫn trà)',
    ],
  },
  {
    name: 'Nhóm 3: Trang sức · Xa xỉ',
    color: '#c9a66b',
    items: [
      'Kim hoàn (vàng bạc) · Cổ ngoạn (đồ cổ, tranh cổ) — Bính',
      'Ngọc khí · Thủy tinh, đồ sứ cao cấp — Ất',
    ],
  },
  {
    name: 'Nhóm 4: Y dược',
    color: '#7ab59c',
    items: [
      'Y quán (thầy lang chữa bệnh) — Đinh',
      'Dược phô (tiệm thuốc) — Bính',
      'Dược quý, thuốc bổ — Ất',
    ],
  },
  {
    name: 'Nhóm 5: Văn hóa · Nghệ thuật',
    color: '#c8a6d8',
    items: [
      'Thư quán (sách, bút mực) · Thuyết thư quán (kể chuyện) — Đinh',
      'Thư họa trai (tranh, thư pháp) · Cầm quán (âm nhạc) — Bính',
      'Kịch quán (hí kịch) — Ất',
      'Giáo Phường Quán (ca múa, theo Giáo Phường Ty) — Ất (cần Lễ Bộ chấp thuận)',
    ],
  },
  {
    name: 'Nhóm 6: Dịch vụ',
    color: '#9cc8e2',
    items: [
      'Thợ may, thợ giày — Vô hạng',
      'Tiệm rèn đồ dùng (nông cụ, nồi niêu) — Đinh',
      'Xe ngựa cho thuê · Hành xã (môi giới nhà, đất) — Bính',
      'Đương phô (cầm đồ) · Tiêu cục (hộ tống) — Bính (cần giấy phép đặc biệt)',
      'Tiền trang (đổi tiền, gửi bạc) — Ất (cần giấy phép đặc biệt của Hộ Bộ)',
    ],
  },
  {
    name: 'Nhóm 7: Giang hồ · Tin tức',
    color: '#e08e93',
    items: [
      'Thính Phong Quán (trà quán nghe tin, giang hồ gặp gỡ) — Bính (công khai, được buôn tin đồn thường, cấm bán bí mật triều đình)',
      'Lâu quán thuộc thế lực cá nhân (bề ngoài là lâu quán, thực chất là cứ điểm) — Ất',
    ],
  },
];

export const NGANH_NGHE_SUMMARY_TABLE = [
  { rank: 'Vô hạng', trades: 'Quán điểm tâm/cháo/bánh · Thợ may, thợ giày', extra: 'Không cần Quán Điệp (20 văn/ngày)' },
  { rank: 'Đinh hạng', trades: 'Cơm/trà quán · Tiệm bánh · Khách điếm nhỏ · Tạp hóa · Bố trang · Y quán · Thư quán · Thuyết thư quán · Tiệm rèn đồ dùng', extra: 'Vốn ≥ 200 lượng · Quán Điệp 1 lượng' },
  { rank: 'Bính hạng', trades: 'Khách điếm khá · Tửu quán · Tiệm lụa · Lương hành · Dược liệu/hương liệu · Kim hoàn · Cổ ngoạn · Dược phô · Thư họa trai · Cầm quán · Xe ngựa · Hành xã · Đương phô · Tiêu cục · Thính Phong Quán', extra: 'Tửu quán cần Dẫn rượu · Đương phô & Tiêu cục cần giấy phép riêng' },
  { rank: 'Ất hạng', trades: 'Khách điếm lớn · Tửu lâu · Muối hành · Trà hành · Ngọc khí · Thủy tinh/đồ sứ · Dược quý · Kịch quán · Giáo Phường Quán · Tiền trang · Lâu quán thế lực cá nhân', extra: 'Muối/Trà/Rượu cần Dẫn · Giáo Phường cần Lễ Bộ · Tiền trang cần Hộ Bộ' },
];

/* ==================== 3. GIẤY PHÉP · NGÀNH CẤM · QUÁN NGẦM ==================== */
export const SPECIAL_LICENSE_RULES = [
  'Mỗi quán chỉ được kinh doanh ngành ghi trong Quán Điệp. Muốn thêm ngành phải xin phép Thương Chính Ty.',
  'Đương phô, Tiêu cục, Tiền trang: cần giấy phép đặc biệt riêng (Tiền trang do Hộ Bộ cấp), nộp thêm phí và phải có người bảo lãnh.',
  'Ngành muối, trà, rượu: bắt buộc mua Dẫn (xem mảng Thuế).',
  'Giáo Phường Quán: phải có Lễ Bộ chấp thuận (theo Giáo Phường Ty).',
];

export const MONOPOLY_TRADES = [
  'Đúc tiền',
  'Phát hành ngân phiếu (chỉ Hộ Bộ)',
  'Chế tạo binh khí chiến trận (giáp, cung nỏ, thuốc nổ)',
  'Khai mỏ vàng bạc',
];

export const BANNED_TRADES = [
  'Buôn muối, trà, rượu lậu (không có Dẫn)',
  'Thuốc độc, thuốc cấm',
  'Buôn người',
  'Làm tiền giả, ngân phiếu giả',
  'Sòng bạc trá hình',
  'Bán bí mật triều đình, tình báo hoàng gia',
];

export const QUAN_NGAM_RULES = [
  'Quán kinh doanh ngành cấm là phạm pháp — phải làm lén, giấu hoàn toàn.',
  'Phải có mạch role che giấu hợp lý: ai biết, ai không biết, nơi cất giấu, nguồn hàng.',
  'Bị phát hiện bằng mạch role: đóng quán, tịch thu tài sản, truy tội theo mức độ.',
  'Tuyệt đối không dùng thông tin ngoài mạch role để né điều tra hay buộc tội.',
];

export const LEGAL_SUMMARY_TABLE = [
  { group: 'Ngành cần Dẫn', color: '#e0b872', items: 'Muối hành · Trà hành · Tửu quán · Tửu lâu', rule: 'Mua Dẫn hợp pháp (buôn không Dẫn là buôn lậu)' },
  { group: 'Cần Giấy phép đặc biệt', color: '#9cc8e2', items: 'Đương phô · Tiêu cục · Tiền trang (Hộ Bộ) · Giáo Phường Quán (Lễ Bộ)', rule: 'Nộp thêm phí, có người bảo lãnh hoặc cơ quan chủ quản duyệt' },
  { group: 'Độc quyền Triều đình', color: '#c8a6d8', items: 'Đúc tiền · Phát hành ngân phiếu · Binh khí chiến trận · Khai mỏ vàng bạc', rule: 'Tư nhân tuyệt đối không được kinh doanh' },
  { group: 'Ngành Cấm / Quán Ngầm', color: '#e08e93', items: 'Hàng lậu (muối/trà/rượu) · Thuốc độc · Buôn người · Tiền giả · Sòng bạc trá hình · Bán bí mật triều đình', rule: 'Phải giấu bằng mạch role; bị phát hiện sẽ đóng quán, tịch thu, truy tội' },
];
