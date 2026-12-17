/* ==================== 1. 7 BẬC HỌC ĐƯỜNG ==================== */
export const HOC_DUONG_INTRO = [
  'Học đường là nơi đào tạo người đọc sách, nhà binh, thầy thuốc, thiên văn cho thiên hạ. Mọi con đường làm quan đều bắt đầu từ đây.',
  'Mọi người đủ điều kiện đều được đi học và đi thi, không phân biệt nam nữ.',
  'Hàn môn được ưu tiên vào Nghĩa học và Huyện học.',
  'Học đường là nơi thầy trò, bạn đồng môn, tranh đua, kết bè kết phái.',
];

export const HOC_DUONG_TIERS = [
  {
    name: '1. Tộc học · Tư thục',
    student: 'Đồng sinh',
    fee: '5–30 lượng/năm (miễn nếu con em trong tộc)',
    color: '#a8a293',
    manager: 'Gia tộc hoặc thầy đồ mở',
    content: 'Dạy vỡ lòng: chữ, Tam Tự Kinh, Thiên Tự Văn, Tứ Thư.',
  },
  {
    name: '2. Nghĩa học',
    student: 'Đồng sinh',
    fee: 'Miễn học phí',
    color: '#95b6cf',
    manager: 'Làng xã hoặc người hảo tâm lập',
    content: 'Dành cho con nhà nghèo, Hàn môn được ưu tiên.',
  },
  {
    name: '3. Huyện học · Phủ học',
    student: 'Tú tài (3 hạng)',
    fee: 'Cấp bổng 4–10 lượng/tháng',
    color: '#7da8c9',
    manager: 'Nhà nước — Giáo dụ (C8), Huấn đạo (T8)',
    content: 'Học Tứ Thư, Ngũ Kinh, thi phú, luận, sách vấn. Mỗi kỳ Tuế Khảo xếp lại hạng: Lẫm thiện sinh (10 lượng/tháng), Tăng quảng sinh (8 lượng/tháng), Phụ học sinh (4 lượng/tháng).',
  },
  {
    name: '4. Thư viện',
    student: 'Học trò có tài',
    fee: 'Tùy thư viện',
    color: '#7ab59c',
    manager: 'Thư Hương Thế Gia / danh sĩ — Sơn trưởng đứng đầu',
    content: 'Học đường danh tiếng, nhận học trò có tài, nổi tiếng về tư tưởng và văn chương.',
  },
  {
    name: '5. Quốc Tử Giám',
    student: 'Giám sinh (4 loại)',
    fee: 'Miễn học phí, cấp ăn ở',
    color: '#e6cc98',
    manager: 'Kinh đô — Tế tửu (T4), Tư nghiệp (T5), Bác sĩ (T6), Giám thừa (T8)',
    content: 'Học đường cao nhất: Cống sinh (Lẫm sinh tiến cử), Ấm sinh (con quan), Cử giám (Cử nhân trượt Hội thí học thêm), Ân giám (Hoàng đế ban ân).',
  },
  {
    name: '6. Võ Học Đường',
    student: 'Võ sinh',
    fee: 'Theo Vệ sở',
    color: '#e08e93',
    manager: 'Binh Bộ Võ Tuyển Ty — Chỉ huy sứ phụ trách, Thiên hộ dạy',
    content: 'Đặt tại Vệ sở. Học cưỡi ngựa, bắn cung, thương đao, binh thư.',
  },
  {
    name: '7. Học đường Chuyên môn',
    student: 'Học viên chuyên ngành',
    fee: 'Theo viện / giám',
    color: '#c8a6d8',
    manager: 'Thái Y Viện (Viện phán dạy) · Khâm Thiên Giám',
    content: 'Y học (chữa bệnh) và Thiên văn (lịch pháp, chiêm tinh).',
  },
];

export const AM_SINH_RULES = [
  'Quan nhất, nhị, tam phẩm: được xin cho 1 người con vào Quốc Tử Giám.',
  'Quốc Tộc Thế Gia và Công Huân Thế Tộc: thêm 1 suất.',
  'Ấm sinh vẫn phải học đủ và thi đỗ mới được ra làm quan.',
];

/* ==================== 2. KHOA CỬ VĂN ==================== */
export const KHOA_CU_VAN_EXAMS = [
  {
    name: '1. Đồng thí',
    month: 'Tháng 2 & Tháng 8',
    fee: '1 lượng bạc',
    maxPass: '50 người',
    color: '#95b6cf',
    host: '3 vòng: Huyện thí · Phủ thí · Viện thí',
    candidate: 'Đồng sinh',
    result: 'Đỗ Viện thí: TÚ TÀI · Đứng đầu: Án thủ (thưởng 5 lượng).',
  },
  {
    name: '2. Hương thí',
    month: 'Tháng 10',
    fee: '3 lượng bạc',
    maxPass: '20 người',
    color: '#7ab59c',
    host: 'Ở tỉnh — Bố chính sứ ty chủ trì',
    candidate: 'Tú tài',
    result: 'Đỗ: CỬ NHÂN · Đứng đầu: Giải nguyên (thưởng 20 lượng, ghi Quế Bảng).',
  },
  {
    name: '3. Hội thí',
    month: 'Tháng 3',
    fee: '10 lượng bạc (Cử nhân nghèo cấp 10 lượng lộ phí)',
    maxPass: '12 người',
    color: '#e0b872',
    host: 'Ở kinh đô — Lễ Bộ chủ trì',
    candidate: 'Cử nhân',
    result: 'Đỗ: CỐNG SĨ · Đứng đầu: Hội nguyên (thưởng 50 lượng).',
  },
  {
    name: '4. Điện thí',
    month: 'Tháng 3 (ngay sau Hội thí)',
    fee: 'Miễn khảo phí',
    maxPass: '10 người (3 · 4 · 3)',
    color: '#c9a66b',
    host: 'Hoàng đế ra đề & chấm bài (hoặc phái quan chấm)',
    candidate: 'Cống sĩ',
    result: 'Đỗ: TIẾN SĨ (Tam giáp): Nhất giáp 3 (Trạng nguyên 200 lượng + mũ áo + Kim Bảng, Bảng nhãn, Thám hoa), Nhị giáp 4 (Tiến sĩ xuất thân), Tam giáp 3 (Đồng tiến sĩ xuất thân).',
  },
];

export const KHOA_CU_VAN_CONDITIONS = [
  'Mọi người đã học đủ, thuộc gia tộc có tên trong Tộc Phổ, không phân biệt nam nữ.',
  'Phải qua đủ kỳ trước mới được dự kỳ sau. Mỗi khoa chỉ được vượt 1 kỳ.',
  'CẤM THI: đang để tang cha mẹ, bị Tước Tộc / Tịch Tộc, bị cấm thi vì gian lận, Tông thất (tông thất học nhưng không thi).',
  'Quy trình làm bài: Chủ khảo ra Đề → Thí sinh nộp bài role (văn, thơ, luận hoặc sách vấn, 150–300 chữ) trong 3 ngày. Không tự quyết kết quả.',
  'Nên viết thêm 1–2 bài ôn thi, vào trường thi, gặp bạn thi để mạch role sâu hơn.',
];

export const KHOA_CU_VAN_HONORS = [
  'Liên Tam Nguyên: đỗ đầu cả Giải nguyên, Hội nguyên và Trạng nguyên (vinh dự đặc biệt).',
  'Quỳnh Lâm Yến: Hoàng đế ban yến cho toàn bộ Tiến sĩ mới đỗ.',
  'Du Nhai: Tiến sĩ mặc đồ chính thức diễu hành qua phố, dân chúng chào đón.',
  'Nhạn Tháp Đề Danh: Tiến sĩ khắc tên lên bia đá ở chùa, lưu truyền.',
];

export const KHOA_CU_CHEATING_APPEAL = {
  cheating: [
    'Hành vi cấm: mang tài liệu vào trường thi, nhờ người thi hộ, mua đề, hối lộ Chủ khảo.',
    'Xử phạt: cấm thi 3 khoa, hủy kết quả (cả người thi hộ lẫn người nhờ đều bị).',
    'Hối lộ Chủ khảo: Chủ khảo bị cách chức, người hối lộ xử nặng, gia tộc bị Tộc Phổ Viện xét giáng cấp.',
    'Chỉ xử khi bị phát hiện bằng cốt truyện, không dùng thông tin ngoài truyện.',
  ],
  appeal: [
    'Thí sinh nghi bị chấm sai có thể xin phúc khảo bằng mạch role, nộp đơn lên Lễ Bộ.',
    'Phúc khảo do Hàn Lâm Viện Thị độc Học sĩ chủ trì.',
  ],
};

/* ==================== 3. VÕ CỬ ==================== */
export const VO_CU_EXAMS = [
  { name: '1. Võ Đồng thí', month: 'Tháng 4', fee: '1 lượng', maxPass: '30 người', color: '#95b6cf', host: 'Vệ sở / Địa phương', candidate: 'Võ sinh', result: 'Võ Tú tài' },
  { name: '2. Võ Hương thí', month: 'Tháng 11', fee: '3 lượng', maxPass: '15 người', color: '#8ec4a8', host: 'Đô chỉ huy sứ ty (tỉnh)', candidate: 'Võ Tú tài', result: 'Võ Cử nhân · Võ Giải nguyên (thưởng 20 lượng)' },
  { name: '3. Võ Hội thí', month: 'Tháng 4', fee: '10 lượng', maxPass: '10 người', color: '#e0b872', host: 'Binh Bộ (kinh đô)', candidate: 'Võ Cử nhân', result: 'Võ Cống sĩ · Võ Hội nguyên (thưởng 50 lượng)' },
  { name: '4. Võ Điện thí', month: 'Tháng 4', fee: 'Miễn phí', maxPass: '8 người (3 · 3 · 2)', color: '#e08e93', host: 'Hoàng đế chứng kiến & xếp hạng', candidate: 'Võ Cống sĩ', result: 'Võ Tiến sĩ (Tam giáp) · Võ Trạng nguyên (200 lượng + ngựa + áo giáp)' },
];

export const VO_CU_SUBJECTS = {
  ngoaiTruong: [
    'Kỵ xạ: bắn cung trên ngựa',
    'Bộ xạ: bắn cung đứng',
    'Kéo cung: thử sức kéo',
    'Cử thạch: nâng đá',
    'Vũ đao, vũ thương: múa đao, múa thương',
  ],
  noiTruong: [
    'Sách luận: bàn về chiến lược',
    'Binh thư: trả lời câu hỏi về binh pháp',
    '(Võ Hội thí và Võ Điện thí thi cả Ngoại trường lẫn Nội trường.)',
  ],
  rules: [
    'Ngoại trường: viết 1 bài role miêu tả phần thi (đấu, bắn cung, thử sức…). Chủ khảo chấm độ mạch lạc, sáng tạo và hợp nhân vật.',
    'Nội trường: nộp 1 bài luận / sách vấn 150–300 chữ.',
    'Không tự quyết thắng thua: 2 thí sinh đấu nhau cùng viết, Chủ khảo hoặc QTV công bố người thắng.',
    'Gian lận bổ sung: cấm dùng binh khí cấm, thuốc kích thích, ám toán đối thủ. Quỳnh Lâm Yến & Du Nhai áp dụng như Văn cử.',
  ],
};

/* ==================== 4. BỔ NHIỆM, ĐÃI NGỘ & HẠN MỨC ==================== */
export const BO_NHIEM_VAN = [
  { rank: 'Trạng nguyên', color: '#c9a66b', posts: ['Hàn Lâm Viện Tu soạn (Chính lục phẩm)'] },
  { rank: 'Bảng nhãn · Thám hoa', color: '#e0b872', posts: ['Hàn Lâm Viện Biên tu (Chính thất phẩm)'] },
  {
    rank: 'Nhị giáp (Tiến sĩ xuất thân)',
    color: '#d87e85',
    posts: [
      'Thứ cát sĩ (học 3 chương ở Hàn Lâm Viện → bổ Biên tu C7 hoặc Kiểm thảo T7)',
      'Lục Bộ Chủ sự (Chính lục phẩm)',
      'Giám Sát Ngự sử (Chính thất phẩm) · Tri huyện (Chính thất phẩm)',
    ],
  },
  {
    rank: 'Tam giáp (Đồng tiến sĩ xuất thân)',
    color: '#8ec4a8',
    posts: [
      'Tri huyện (C7) · Đại Lý Tự Bình sự (C7)',
      'Trung thư xá nhân (T7) · Huyện thừa (T7)',
    ],
  },
  {
    rank: 'Cử nhân',
    color: '#7da8c9',
    posts: [
      'Giải nguyên: ưu tiên bổ Huyện thừa (Tòng thất phẩm)',
      'Cử nhân thường: Giáo dụ (C8) · Tri sự (C8) · Huấn đạo (T8) · Huyện chủ bộ (T8) · Điển sử (C9)',
    ],
  },
  {
    rank: 'Giám sinh (Quốc Tử Giám)',
    color: '#95b6cf',
    posts: ['Cống sinh xuất sắc: Huyện thừa (T7)', 'Thường: Huyện chủ bộ (T8) · Điển sử (C9)'],
  },
  {
    rank: 'Tú tài',
    color: '#a8a293',
    posts: [
      'Học tiếp Huyện học (Lẫm sinh được tiến cử Quốc Tử Giám)',
      'Ra làm: Tư vụ (T9) · Điển bạ (T9) · Dịch thừa (T9) · Lại viên (Vị nhập lưu) · Thầy đồ',
    ],
  },
];

export const BO_NHIEM_VO = [
  { rank: 'Võ Trạng nguyên', color: '#e08e93', posts: ['Vệ sở Phó thiên hộ (Chính lục phẩm)', 'Hoặc Quận vương phủ Hộ vệ (Chính lục phẩm)'] },
  { rank: 'Võ Bảng nhãn · Võ Thám hoa', color: '#dd9178', posts: ['Vệ sở Bách hộ (Chính thất phẩm)'] },
  { rank: 'Võ Nhị giáp', color: '#e0b872', posts: ['Vệ sở Bách hộ (Chính thất phẩm) hoặc Phó bách hộ (Chính bát phẩm)'] },
  { rank: 'Võ Tam giáp', color: '#8ec4a8', posts: ['Vệ sở Phó bách hộ (Chính bát phẩm)'] },
  { rank: 'Võ Cử nhân', color: '#7da8c9', posts: ['Võ Giải nguyên: ưu tiên Phó bách hộ (C8)', 'Võ Cử nhân thường: Tổng kỳ (Tòng cửu phẩm)'] },
  { rank: 'Võ Tú tài', color: '#a8a293', posts: ['Giáo đầu ở tộc học / nghĩa học', 'Nhập ngũ làm quân hộ · Lại viên ở Vệ sở (Vị nhập lưu)'] },
];

export const DAI_NGO_VA_HAN_MUC = {
  daiNgo: [
    'Tú tài: miễn Điền thuế 5 mẫu ruộng.',
    'Cử nhân: miễn Điền thuế 20 mẫu ruộng.',
    'Tiến sĩ: hưởng đãi ngộ theo phẩm chức được bổ + ban tản quan tương ứng.',
    'Thưởng tiền mặt thêm: Nhị giáp 50 lượng, Tam giáp 20 lượng (Trạng nguyên 200 lượng).',
  ],
  hanMuc: [
    'Quan viên xuất thân khoa cử khi bổ chức ĐẦU TIÊN không bị giới hạn bởi hạn mức quan viên của gia tộc.',
    'Khi thăng chức sau đó phải theo hạn mức quan viên, hoặc gia tộc phải thăng cấp.',
    'Số người đang tại chức theo suất miễn hạn mức (tính cả Cử nhân): Đại gia tộc & Thư Hương Thế Gia tối đa 2 Tiến sĩ + 2 Cử nhân; các gia tộc khác tối đa 1 Tiến sĩ + 1 Cử nhân.',
    'Gia tộc có người đỗ Tiến sĩ: đủ điều kiện "Danh" để thăng cấp (VD lên Thư Hương Thế Gia). Hàn Môn Bình Tộc có người đỗ Tiến sĩ được xét thăng cấp nhanh.',
  ],
};

export const BO_NHIEM_COMPARE_TABLE = [
  { level: 'Trạng nguyên', van: 'Hàn Lâm Viện Tu soạn (C6)', vo: 'Vệ sở Phó thiên hộ / Quận vương phủ Hộ vệ (C6)', reward: '200 lượng + mũ áo / ngựa giáp' },
  { level: 'Bảng nhãn · Thám hoa', van: 'Hàn Lâm Viện Biên tu (C7)', vo: 'Vệ sở Bách hộ (C7)', reward: 'Tản quan theo phẩm' },
  { level: 'Nhị giáp', van: 'Thứ cát sĩ / Chủ sự (C6) / Giám sát Ngự sử / Tri huyện (C7)', vo: 'Bách hộ (C7) / Phó bách hộ (C8)', reward: 'Thưởng 50 lượng' },
  { level: 'Tam giáp', van: 'Tri huyện / Bình sự (C7) / Trung thư xá nhân / Huyện thừa (T7)', vo: 'Vệ sở Phó bách hộ (C8)', reward: 'Thưởng 20 lượng' },
  { level: 'Giải nguyên', van: 'Ưu tiên Huyện thừa (T7)', vo: 'Ưu tiên Phó bách hộ (C8)', reward: '20 lượng · Miễn thuế 20 mẫu' },
  { level: 'Cử nhân thường', van: 'Giáo dụ / Tri sự (C8) / Huấn đạo / Chủ bộ (T8) / Điển sử (C9)', vo: 'Tổng kỳ (T9)', reward: 'Miễn thuế 20 mẫu' },
  { level: 'Tú tài', van: 'Tư vụ / Điển bạ / Dịch thừa (T9) / Lại viên / Thầy đồ', vo: 'Giáo đầu / Quân hộ / Lại viên Vệ sở', reward: 'Miễn thuế 5 mẫu' },
];

/* ==================== 5. LỊCH THI & QUY TRÌNH ==================== */
export const LICH_KHOA_CU = [
  { month: 'Tháng 2', type: 'Văn cử', event: 'Đồng thí (lượt 1)', host: 'Huyện / Phủ / Viện' },
  { month: 'Tháng 3', type: 'Văn cử', event: 'Hội thí → Điện thí ngay sau', host: 'Lễ Bộ & Hoàng đế' },
  { month: 'Tháng 4', type: 'Võ cử', event: 'Võ Đồng thí · Võ Hội thí · Võ Điện thí', host: 'Binh Bộ & Hoàng đế' },
  { month: 'Tháng 8', type: 'Văn cử', event: 'Đồng thí (lượt 2)', host: 'Huyện / Phủ / Viện' },
  { month: 'Tháng 10', type: 'Văn cử', event: 'Hương thí', host: 'Bố Chính Sứ Ty (tỉnh)' },
  { month: 'Tháng 11', type: 'Võ cử', event: 'Võ Hương thí', host: 'Đô Chỉ Huy Sứ Ty (tỉnh)' },
];

export const QUY_TRINH_KHOA_THI = [
  'Lễ Bộ (văn) hoặc Binh Bộ (võ) đăng thông báo khoa thi, ghi rõ kỳ thi và hạn nộp bài.',
  'Thí sinh đăng ký bằng bài mẫu "Đăng Ký Dự Thi", nêu tên, gia tộc, người bảo lãnh (thầy dạy hoặc quan từ ngũ phẩm trở lên).',
  'Chủ khảo công bố Đề thi.',
  'Thí sinh nộp Bài Thi trong vòng 3 ngày.',
  'Chủ khảo công bố Bảng đỗ trong 3 ngày sau.',
  'Người đỗ viết bài nhận danh hiệu, đi nhận bổ nhiệm và dự yến (Quỳnh Lâm Yến / Du Nhai).',
];

export const CO_QUAN_KHOA_CU = [
  { agency: 'Lễ Bộ', role: 'Tổ chức Hội thí, Điện thí (văn); quản Quốc Tử Giám; nhận đơn phúc khảo.' },
  { agency: 'Binh Bộ', role: 'Tổ chức Võ Hội thí, Võ Điện thí; quản Võ Học Đường.' },
  { agency: 'Bố Chính Sứ Ty & Đô Chỉ Huy Sứ Ty', role: 'Tổ chức Hương thí (văn) và Võ Hương thí ở cấp tỉnh.' },
  { agency: 'Hàn Lâm Viện', role: 'Chấm bài, chủ trì phúc khảo (Thị độc Học sĩ), giảng dạy Thứ cát sĩ.' },
  { agency: 'Lại Bộ', role: 'Bổ nhiệm chức quan cho người đỗ.' },
  { agency: 'Tộc Phổ Viện', role: 'Ghi nhận kết quả khoa cử của gia tộc vào Tộc Phổ.' },
];
