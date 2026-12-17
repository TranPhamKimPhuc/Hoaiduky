/* ==================== 1. TRUNG ƯƠNG & LỤC BỘ ==================== */
export const QUAN_VIEN_INTRO = [
  'Quan viên là bộ máy điều hành thiên hạ: Hoàng đế ban chức, Lại Bộ ghi sổ, Ngự Sử Đài giám sát. Mỗi quan viên có phẩm bậc, chức vụ và đồng phục theo phẩm.',
  'Có hai ngạch: Văn quan (bút) và Võ quan (kiếm).',
  'Tông thất không làm quan trong hệ thống này, trừ những trường hợp được Hoàng đế chuẩn cho chức quan.',
  'Quan viên không được kết bè đảng, không được buôn bán.',
];

export const CHUC_VINH_DU = [
  { name: 'Tam công', rank: 'Chính nhất phẩm', titles: 'Thái sư · Thái phó · Thái bảo', note: 'Không thực quyền, chỉ Đại gia tộc được giữ' },
  { name: 'Tam cô', rank: 'Tòng nhất phẩm', titles: 'Thiếu sư · Thiếu phó · Thiếu bảo', note: 'Không thực quyền, chỉ Đại gia tộc được giữ' },
];

export const NOI_CAC = {
  desc: 'Cơ quan thân cận Hoàng đế, soạn thảo chỉ dụ, tham mưu chính sự.',
  roles: [
    { title: 'Thủ phụ Đại học sĩ', rank: 'Chính nhị phẩm', note: 'Đứng đầu Nội các' },
    { title: 'Thứ phụ Đại học sĩ', rank: 'Tòng nhị phẩm', note: '' },
    { title: 'Trung thư xá nhân', rank: 'Tòng thất phẩm', note: 'Soạn văn thư' },
  ],
};

export const LUC_BO_RANKS = [
  { title: 'Thượng thư', rank: 'Chính nhị phẩm', note: 'Đứng đầu bộ' },
  { title: 'Tả, Hữu Thị lang', rank: 'Chính tam phẩm', note: 'Phó, quyền tương đương nhau' },
  { title: 'Lang trung', rank: 'Chính ngũ phẩm', note: 'Đứng đầu một ty' },
  { title: 'Viên ngoại lang', rank: 'Tòng ngũ phẩm', note: 'Phó của Lang trung' },
  { title: 'Chủ sự', rank: 'Chính lục phẩm', note: '' },
  { title: 'Tư vụ', rank: 'Tòng cửu phẩm', note: '' },
];

export const LUC_BO_LIST = [
  { name: 'Lại Bộ', color: '#e6cc98', duty: 'Tuyển chọn, thăng giáng, đánh giá quan viên.', tys: 'Văn Tuyển Ty · Khảo Công Ty' },
  { name: 'Hộ Bộ', color: '#8ec4a8', duty: 'Tài chính, thuế, ruộng đất, kho lương.', tys: 'Thuế Khóa Ty · Thương Chính Ty' },
  { name: 'Lễ Bộ', color: '#c8a6d8', duty: 'Lễ nghi, khoa cử, ngoại giao, tế tự.', tys: 'Nghi Chế Ty · Tộc Phổ Viện · Giáo Phường Ty' },
  { name: 'Binh Bộ', color: '#e08e93', duty: 'Quân sự, tuyển võ quan, trạm dịch.', tys: 'Võ Tuyển Ty · Xa Giá Ty' },
  { name: 'Hình Bộ', color: '#dd9178', duty: 'Pháp luật, xét xử, hình ngục.', tys: 'Hình Danh Ty · Điển Ngục Ty' },
  { name: 'Công Bộ', color: '#9cc8e2', duty: 'Xây dựng, thủy lợi, chế tạo.', tys: 'Doanh Thiện Ty · Ngu Hành Ty' },
];

export const CENTRAL_AGENCIES = [
  {
    name: 'Tộc Phổ Viện (thuộc Lễ Bộ)',
    color: '#c8a6d8',
    desc: 'Quản lý gia tộc ngoài hoàng tộc, giữ sổ Tộc Phổ.',
    roles: [
      'Chính Khanh (Chính tam phẩm)',
      'Thiếu Khanh (Tòng tam phẩm)',
      'Tộc Phổ Sử (Chính tứ phẩm)',
      'Thẩm Hạch Sử, Điều Tra Sử (Tòng tứ phẩm)',
      'Thư Lại (Chính ngũ phẩm)',
    ],
  },
  {
    name: 'Đô Sát Viện (Ngự Sử Đài)',
    color: '#e08e93',
    desc: 'Giám sát quan viên, can gián Hoàng đế, tố cáo tham nhũng.',
    roles: [
      'Tả Đô Ngự sử (Chính nhị phẩm — đứng đầu)',
      'Hữu Đô Ngự sử (Tòng nhị phẩm)',
      'Phó Đô Ngự sử (Chính tam phẩm)',
      'Thiêm Đô Ngự sử (Chính tứ phẩm)',
      'Đô sự (Tòng lục phẩm)',
      'Giám Sát Ngự sử (Chính thất phẩm)',
    ],
  },
  {
    name: 'Thông Chính Sứ Ty',
    color: '#9cc8e2',
    desc: 'Tiếp nhận tấu sớ, chuyển lên Hoàng đế.',
    roles: ['Thông Chính Sứ (Chính tam phẩm)', 'Phó sứ (Chính tứ phẩm)', 'Kinh lịch (Chính lục phẩm)'],
  },
  {
    name: 'Đại Lý Tự',
    color: '#dd9178',
    desc: 'Xét lại các án nặng, các vụ kháng cáo.',
    roles: ['Đại Lý Tự Khanh (Chính tam phẩm)', 'Thiếu khanh (Tòng tứ phẩm)', 'Tự thừa (Tòng ngũ phẩm)', 'Bình sự (Chính thất phẩm)'],
  },
  {
    name: 'Thái Thường Tự · Quang Lộc Tự · Thái Bộc Tự',
    color: '#e6cc98',
    desc: 'Thái Thường (lễ tế, âm nhạc) · Quang Lộc (yến tiệc, thực phẩm triều đình) · Thái Bộc (ngựa, xe giá).',
    roles: ['Khanh (Tòng tam phẩm)', 'Thiếu khanh (Tòng tứ phẩm)', 'Tự thừa (Tòng ngũ phẩm)', 'Chủ bộ (Tòng thất phẩm)'],
  },
  {
    name: 'Hàn Lâm Viện',
    color: '#8ec4a8',
    desc: 'Soạn văn thư, biên soạn sử, dạy học hoàng tộc.',
    roles: [
      'Chưởng Viện Học sĩ (Chính tam phẩm)',
      'Thị độc Học sĩ (Chính tứ phẩm)',
      'Thị độc (Chính ngũ phẩm) · Thị giảng (Tòng ngũ phẩm)',
      'Biên tu (Chính thất phẩm) · Kiểm thảo (Tòng thất phẩm)',
      'Điển tịch (Tòng bát phẩm)',
    ],
  },
  {
    name: 'Quốc Tử Giám',
    color: '#7ab59c',
    desc: 'Trường học cao nhất, đào tạo quan lại.',
    roles: ['Tế tửu (Tòng tứ phẩm)', 'Tư nghiệp (Tòng ngũ phẩm)', 'Bác sĩ (Tòng lục phẩm)', 'Giám thừa (Tòng bát phẩm)'],
  },
  {
    name: 'Thái Y Viện',
    color: '#a8c69f',
    desc: 'Chữa bệnh cho hoàng tộc, quan viên.',
    roles: ['Viện sứ (Chính tứ phẩm)', 'Viện phán (Chính lục phẩm)', 'Ngự y (Chính bát phẩm)', 'Lại mục (Tòng cửu phẩm)'],
  },
  {
    name: 'Khâm Thiên Giám',
    color: '#95b6cf',
    desc: 'Quan sát thiên văn, làm lịch, chọn ngày giờ.',
    roles: ['Giám chính (Chính ngũ phẩm)', 'Giám phó (Chính lục phẩm)'],
  },
  {
    name: 'Nội Vụ Phủ',
    color: '#e0b872',
    desc: 'Quản lý tài sản hoàng gia, kết nối Hoàng Thương cung ứng cho triều đình.',
    roles: ['Tổng quản Nội vụ (Chính tứ phẩm)', 'Phó tổng quản (Tòng tứ phẩm)', 'Chủ sự (Chính lục phẩm)', 'Thương vụ Tri sự (Chính bát phẩm)'],
  },
];

export const TONG_CHINH_TU = {
  intro: [
    'Cơ quan quản lý toàn bộ tông thất (hoàng tộc): ghi Ngọc Điệp, cấp tông lộc, xét việc tông thất, lo lễ cưới, lễ tang, lễ đặt tên.',
    'Tộc Phổ Viện lo gia tộc ngoài hoàng tộc — Tông Chính Tự lo hoàng tộc, hai bên không lấn quyền nhau.',
  ],
  royalRoles: [
    'TÔNG CHÍNH: đứng đầu, do một Thân vương hoặc Quận vương cao tuổi, vai vế lớn kiêm nhiệm (không có quan phẩm riêng, theo tước vị).',
    'TẢ, HỮU TÔNG CHÍNH: hai người phụ tá, do Quận vương hoặc Quốc công kiêm nhiệm.',
  ],
  officialRoles: [
    { title: 'Tông Chính Tự Khanh', rank: 'Chính tam phẩm', count: '1 người', note: 'Cao hơn các Tự khác vì quản hoàng tộc' },
    { title: 'Thiếu khanh', rank: 'Tòng tứ phẩm', count: '2 người', note: '' },
    { title: 'Tự thừa', rank: 'Tòng ngũ phẩm', count: '2 người', note: '' },
    { title: 'Ngọc Điệp Sử', rank: 'Chính lục phẩm', count: '2 người', note: 'Giữ và ghi Ngọc Điệp' },
    { title: 'Tông Học Bác sĩ', rank: 'Tòng lục phẩm', count: '2 người', note: 'Dạy học trong Tông Học' },
    { title: 'Chủ bộ', rank: 'Tòng thất phẩm', count: '3 người', note: '' },
    { title: 'Chưởng sổ lại viên', rank: 'Vị nhập lưu', count: '—', note: 'Làm sổ sách' },
  ],
  powers: [
    { name: 'Ngọc Điệp', desc: 'Ghi sinh, tử, hôn, phong/giáng/truất tước; cập nhật tháng 12 hằng năm. Không có tên trong Ngọc Điệp không được coi là tông thất.' },
    { name: 'Tông lộc', desc: 'Cấp bổng, lộc điền, phủ đệ cho tông thất (Hộ Bộ chuyển ngân).' },
    { name: 'Hôn sự & Đặt tên', desc: 'Hôn sự tông thất phải qua Tông Chính chấp thuận, tâu Hoàng đế phê. Con sinh ra báo trong vòng 1 tháng để ghi tên.' },
    { name: 'Xét việc Tông thất', desc: 'Điều tra, tâu Hoàng đế quyết (khiển trách, phạt bổng, cấm túc, giáng tước, truất Ngọc Điệp). Giam riêng tại CAO TƯỜNG VIỆN. Hình Bộ & Đô Sát Viện không được tự ý bắt tông thất.' },
    { name: 'Lễ nghi & Tông Học', desc: 'Phối hợp Thái Thường Tự tế tổ Thái Miếu; chủ trì cưới/tang/phong tước. Tông Học do Hàn Lâm Viện & Quốc Tử Giám điều thầy dạy (tông thất học nhưng không thi khoa cử).' },
  ],
};

export const CENTRAL_SUMMARY_TABLE = [
  { agency: 'Nội Các', head: 'Thủ phụ Đại học sĩ', rank: 'Chính nhị phẩm', duty: 'Soạn chỉ dụ, tham mưu chính sự thân cận Hoàng đế' },
  { agency: 'Lục Bộ (Lại/Hộ/Lễ/Binh/Hình/Công)', head: 'Thượng thư', rank: 'Chính nhị phẩm', duty: 'Điều hành 6 mảng hành chính cốt lõi của triều đình' },
  { agency: 'Đô Sát Viện (Ngự Sử Đài)', head: 'Tả Đô Ngự sử', rank: 'Chính nhị phẩm', duty: 'Giám sát quan viên, can gián Hoàng đế, tố tham nhũng' },
  { agency: 'Tông Chính Tự', head: 'Tông Chính (Vương) / Tự Khanh', rank: 'Chính tam phẩm', duty: 'Quản lý hoàng tộc, Ngọc Điệp, Tông lộc, Cao Tường Viện' },
  { agency: 'Thông Chính Sứ Ty', head: 'Thông Chính Sứ', rank: 'Chính tam phẩm', duty: 'Tiếp nhận tấu sớ, chuyển lên Hoàng đế' },
  { agency: 'Đại Lý Tự', head: 'Đại Lý Tự Khanh', rank: 'Chính tam phẩm', duty: 'Xét lại án nặng, các vụ kháng cáo' },
  { agency: 'Hàn Lâm Viện', head: 'Chưởng Viện Học sĩ', rank: 'Chính tam phẩm', duty: 'Soạn văn thư, biên sử, dạy học hoàng tộc' },
  { agency: 'Tộc Phổ Viện (Lễ Bộ)', head: 'Chính Khanh', rank: 'Chính tam phẩm', duty: 'Quản lý gia tộc ngoài hoàng tộc, xét thăng/giáng cấp' },
  { agency: 'Thái Thường / Quang Lộc / Thái Bộc Tự', head: 'Tự Khanh', rank: 'Tòng tam phẩm', duty: 'Lễ tế & nhạc / Yến tiệc triều đình / Ngựa & xe giá' },
  { agency: 'Thái Y Viện · Nội Vụ Phủ', head: 'Viện sứ / Tổng quản', rank: 'Chính tứ phẩm', duty: 'Y tế hoàng tộc / Tài sản hoàng gia & Hoàng Thương' },
  { agency: 'Quốc Tử Giám', head: 'Tế tửu', rank: 'Tòng tứ phẩm', duty: 'Trường học cao nhất, đào tạo quan lại' },
  { agency: 'Khâm Thiên Giám', head: 'Giám chính', rank: 'Chính ngũ phẩm', duty: 'Thiên văn, làm lịch, chọn ngày giờ' },
];

/* ==================== 2. VÕ QUAN & ĐỊA PHƯƠNG ==================== */
export const MILITARY_GROUPS = [
  {
    name: 'Ngũ Quân Đô Đốc Phủ',
    color: '#e08e93',
    desc: 'Cơ quan quân sự cao nhất, chỉ huy các vệ sở.',
    roles: [
      { title: 'Tả, Hữu Đô đốc', rank: 'Chính nhất phẩm' },
      { title: 'Đô đốc đồng tri', rank: 'Chính nhị phẩm' },
      { title: 'Đô đốc thiêm sự', rank: 'Tòng nhị phẩm' },
    ],
  },
  {
    name: 'Đô Chỉ Huy Sứ Ty (Khu vực)',
    color: '#dd9178',
    desc: 'Cơ quan chỉ huy quân sự cấp tỉnh / khu vực.',
    roles: [
      { title: 'Đô chỉ huy sứ', rank: 'Tòng tam phẩm' },
      { title: 'Đô chỉ huy đồng tri', rank: 'Chính tứ phẩm' },
    ],
  },
  {
    name: 'Vệ Sở',
    color: '#e0b872',
    desc: 'Đơn vị quân đội đóng giữ địa phương & biên ải.',
    roles: [
      { title: 'Chỉ huy sứ (đứng đầu 1 vệ)', rank: 'Chính tứ phẩm' },
      { title: 'Thiên hộ', rank: 'Chính ngũ phẩm' },
      { title: 'Phó thiên hộ', rank: 'Chính lục phẩm' },
      { title: 'Bách hộ', rank: 'Chính thất phẩm' },
      { title: 'Phó bách hộ', rank: 'Chính bát phẩm' },
      { title: 'Tổng kỳ', rank: 'Tòng cửu phẩm' },
    ],
  },
];

export const LOCAL_GROUPS = [
  {
    name: 'Kinh thành (Thượng Kinh)',
    color: '#e6cc98',
    desc: 'Phủ Doãn quản lý kinh đô.',
    roles: [
      { title: 'Phủ Doãn', rank: 'Chính tứ phẩm' },
      { title: 'Phủ thừa', rank: 'Chính lục phẩm' },
    ],
  },
  {
    name: 'Cấp Tỉnh — Bố Chính Sứ Ty (Dân chính, thuế ruộng)',
    color: '#8ec4a8',
    desc: 'Quản lý hành chính dân sự, thuế khóa, ruộng đất toàn tỉnh.',
    roles: [
      { title: 'Bố chính sứ', rank: 'Tòng nhị phẩm' },
      { title: 'Tả, Hữu Tham chính', rank: 'Tòng tam phẩm' },
      { title: 'Tham nghị', rank: 'Tòng tứ phẩm' },
    ],
  },
  {
    name: 'Cấp Tỉnh — Án Sát Sứ Ty (Hình ngục, giám sát)',
    color: '#c8a6d8',
    desc: 'Quản lý pháp luật, hình ngục, giám sát quan lại trong tỉnh.',
    roles: [
      { title: 'Án sát sứ', rank: 'Chính tam phẩm' },
      { title: 'Phó sứ', rank: 'Chính tứ phẩm' },
      { title: 'Thiêm sự', rank: 'Chính ngũ phẩm' },
    ],
  },
  {
    name: 'Phủ · Châu · Huyện',
    color: '#9cc8e2',
    desc: 'Các cấp hành chính dưới tỉnh.',
    roles: [
      { title: 'Phủ: Tri phủ (T4) · Đồng tri (T5) · Thông phán (C6)', rank: 'T4 → C6' },
      { title: 'Châu: Tri châu', rank: 'Chính ngũ phẩm' },
      { title: 'Huyện: Tri huyện (C7) · Huyện thừa (T7) · Chủ bộ (T8) · Điển sử (C9)', rank: 'C7 → C9' },
    ],
  },
  {
    name: 'Học quan, Nha môn nhỏ & Vị nhập lưu',
    color: '#a8a293',
    desc: 'Các chức sự cơ sở tại địa phương và nha môn.',
    roles: [
      { title: 'Giáo dụ (Huyện học) · Tri sự (nha môn)', rank: 'Chính bát phẩm' },
      { title: 'Huấn đạo', rank: 'Tòng bát phẩm' },
      { title: 'Tư ngục (nhà giam)', rank: 'Chính cửu phẩm' },
      { title: 'Điển bạ · Dịch thừa (trạm dịch)', rank: 'Tòng cửu phẩm' },
      { title: 'Lại viên, thông sự trong nha môn', rank: 'Vị nhập lưu (chưa có phẩm)' },
    ],
  },
];

export const LOCAL_MILITARY_TABLE = [
  { level: 'Trung ương (Võ)', unit: 'Ngũ Quân Đô Đốc Phủ', head: 'Tả, Hữu Đô đốc', rank: 'Chính nhất phẩm', scope: 'Chỉ huy toàn bộ vệ sở cả nước' },
  { level: 'Kinh đô', unit: 'Kinh thành (Trực Lệ)', head: 'Phủ Doãn', rank: 'Chính tứ phẩm', scope: 'Quản lý kinh đô Thượng Kinh' },
  { level: 'Cấp Tỉnh (Dân)', unit: 'Bố Chính Sứ Ty', head: 'Bố chính sứ', rank: 'Tòng nhị phẩm', scope: 'Dân chính, thuế, ruộng đất tỉnh' },
  { level: 'Cấp Tỉnh (Hình)', unit: 'Án Sát Sứ Ty', head: 'Án sát sứ', rank: 'Chính tam phẩm', scope: 'Hình ngục, giám sát tỉnh' },
  { level: 'Cấp Tỉnh (Quân)', unit: 'Đô Chỉ Huy Sứ Ty', head: 'Đô chỉ huy sứ', rank: 'Tòng tam phẩm', scope: 'Quân sự cấp tỉnh / khu vực' },
  { level: 'Đơn vị quân sự', unit: 'Vệ Sở', head: 'Chỉ huy sứ → Tổng kỳ', rank: 'C4 → T9', scope: 'Vệ (C4) → Thiên hộ (C5) → Bách hộ (C7) → Tổng kỳ (T9)' },
  { level: 'Cấp Phủ / Châu', unit: 'Phủ · Châu', head: 'Tri phủ / Tri châu', rank: 'Tòng tứ / Chính ngũ', scope: 'Quản lý hành chính cấp phủ, châu' },
  { level: 'Cấp Huyện', unit: 'Huyện & Nha môn nhỏ', head: 'Tri huyện → Dịch thừa', rank: 'C7 → T9 (+ Vị nhập lưu)', scope: 'Hành chính cơ sở, học đường, nhà giam, trạm dịch' },
];

/* ==================== 3. ĐÔNG CUNG & VƯƠNG PHỦ ==================== */
export const DONG_CUNG_DATA = {
  units: [
    { name: 'Đông cung Tam Sư (Vinh dự)', items: ['Thái tử Thái sư, Thái phó, Thái bảo (Tòng nhất phẩm)', 'Thái tử Thiếu sư, Thiếu phó, Thiếu bảo (Chính nhị phẩm)'] },
    { name: 'Chiêm Sự Phủ (Quản lý chung)', items: ['Chiêm sự (Chính tam phẩm)', 'Thiếu Chiêm sự (Chính tứ phẩm)', 'Chủ bộ (Chính bát phẩm)'] },
    { name: 'Tả Xuân Phường (Giảng dạy, tham mưu)', items: ['Đại học sĩ (C5) · Tả Dụ đức (T5)', 'Tả Trung doãn (C6) · Tả Tán thiện (T6)', 'Tư Trực lang (C7) · Thanh Kỷ lang (T7)'] },
    { name: 'Hữu Xuân Phường (Soạn chiếu, văn thư)', items: ['Cơ cấu và phẩm giống Tả Xuân Phường, đổi "Tả" thành "Hữu".'] },
    { name: 'Tư Kinh Cục (Thư tịch, kinh sách)', items: ['Tẩy mã (Tòng ngũ phẩm)', 'Hiệu thư (Chính bát phẩm) · Chính tự (Tòng bát phẩm)'] },
    { name: 'Đông cung Thị vệ', items: ['Thống lĩnh (Chính tứ phẩm — võ)', 'Phó thống lĩnh (Chính ngũ phẩm — võ)'] },
  ],
  rules: [
    'Hoàng đế bổ nhiệm, Trữ quân có quyền đề cử.',
    'Quan viên Đông cung phải trung thành với Trữ quân và Hoàng đế, không được lôi kéo bè phái.',
    'Việc Trữ quân phạm lỗi, Tam Sư và Chiêm sự có trách nhiệm can gián.',
    'Nếu Trữ quân bị phế, quan viên Đông cung được điều chuyển, không bị liên đới nếu đã can gián.',
  ],
};

export const VUONG_PHU_DATA = {
  intro: 'Vương phủ là nơi ở và làm việc của Thân vương, Quận vương… Quan viên do triều đình bổ nhiệm, vừa phục vụ Vương gia, vừa được triều đình sai giám sát.',
  units: [
    { name: 'Trường Sử Ty (Quản lý chung)', items: ['Tả, Hữu Trường sử (Chính ngũ phẩm)', 'Điển bạ (Chính cửu phẩm)'] },
    { name: 'Thẩm Lý Sở & Phụng Từ Sở', items: ['Thẩm lý chính (C6), phó (C7) — hình ngục, kiện tụng trong phủ', 'Phụng từ chính (C6), phó (C7) — tế tự, lễ nghi trong phủ'] },
    { name: 'Công Chính Sở & Hộ Vệ Ty', items: ['Công chính (C6) — xây dựng, tu sửa', 'Chỉ huy hộ vệ (C5 — võ) — canh gác phủ đệ'] },
    { name: 'Các sở chuyên trách (Bát phẩm)', items: ['Điển Bảo (C8 — giữ ấn/bảo vật) · Điển Thiện (C8 — yến tiệc) · Lương Y chính (C8 — thầy thuốc)', 'Kỷ Thiện Sở: Kỷ thiện (T8 — dạy học, can gián)'] },
    { name: 'Phủ Công / Hầu / Bá / Tử', items: ['Trường sử (C6) · Hộ vệ (C6 — võ)', 'Lương y (C8) · Kỷ thiện (T8) · Điển bạ (C9)'] },
  ],
  rules: [
    'Triều đình bổ nhiệm, Vương gia không tự ý bổ nhiệm hay cách chức.',
    'Quan viên vương phủ không được kết bè với tông thất ngoài mệnh lệnh.',
    'Việc Vương gia vi phạm, Trường sử có trách nhiệm can gián, nếu im lặng bị liên đới.',
    'Hộ vệ chỉ canh phủ, không được mang quân ra ngoài.',
  ],
};

export const PALACE_COMPARE_TABLE = [
  { aspect: 'Đối tượng phục vụ', dongCung: 'Thái tử / Hoàng Thái nữ (Trữ quân)', vuongPhu: 'Thân vương, Quận vương (và Phủ Công/Hầu/Bá/Tử)' },
  { aspect: 'Ai bổ nhiệm?', dongCung: 'Hoàng đế bổ nhiệm (Trữ quân được đề cử)', vuongPhu: 'Triều đình bổ nhiệm (Vương gia không tự bổ nhiệm/cách chức)' },
  { aspect: 'Người đứng đầu hành chính', dongCung: 'Chiêm sự (Chính tam phẩm)', vuongPhu: 'Tả, Hữu Trường sử (C5; Phủ Công–Tử là C6)' },
  { aspect: 'Lực lượng bảo vệ', dongCung: 'Đông cung Thị vệ (Thống lĩnh C4 · Phó C5)', vuongPhu: 'Hộ Vệ Ty (C5; chỉ canh phủ, cấm mang quân ra ngoài)' },
  { aspect: 'Trách nhiệm can gián', dongCung: 'Tam Sư & Chiêm sự (đã can gián thì không liên đới nếu phế)', vuongPhu: 'Trường sử (im lặng khi Vương gia vi phạm sẽ bị liên đới)' },
  { aspect: 'Tính vào hạn mức gia tộc?', dongCung: 'Có — tính như quan thường', vuongPhu: 'Có — tính như quan thường' },
];

/* ==================== 4. TRANG PHỤC QUAN VIÊN ==================== */
export const TRANG_PHUC_QUAN_RULES = [
  'Triều phục có 3 dấu hiệu nhận diện phẩm: Màu áo, Bổ tử (thêu chim cho Văn / thú cho Võ), Mũ Lương quan & Đai.',
  'Quan Đông cung mặc theo phẩm, thêm đai lưng thêu hoa văn riêng của Đông cung.',
  'Quan Vương phủ mặc theo phẩm, thêm huy hiệu vương phủ ở ngực.',
  'Thường phục: màu áo theo phẩm, hoa văn đơn giản, không dùng bổ tử; có thể đội khăn vấn thay mũ.',
  'Cấm kỵ: Màu vàng & long văn chỉ Hoàng đế; mãng văn chỉ tông thất cao phẩm. Dùng vượt phẩm bị cách chức, nặng bị trị tội.',
  'Có tang: bỏ bổ tử, mặc áo trắng hoặc vải thô.',
];

export const TRANG_PHUC_QUAN_TABLE = [
  { grade: 'Nhất phẩm', robe: 'Đỏ (Xích)', robeColor: '#d96b6b', hat: '7 lương', belt: 'Đai ngọc', civil: 'Tiên hạc', military: 'Sư tử' },
  { grade: 'Nhị phẩm', robe: 'Đỏ (Xích)', robeColor: '#d96b6b', hat: '6 lương', belt: 'Đai tê giác', civil: 'Cẩm kê', military: 'Sư tử' },
  { grade: 'Tam phẩm', robe: 'Đỏ (Xích)', robeColor: '#d96b6b', hat: '5 lương', belt: 'Đai vàng', civil: 'Khổng tước', military: 'Hổ' },
  { grade: 'Tứ phẩm', robe: 'Đỏ (Xích)', robeColor: '#d96b6b', hat: '4 lương', belt: 'Đai vàng', civil: 'Vân nhạn', military: 'Báo' },
  { grade: 'Ngũ phẩm', robe: 'Xanh', robeColor: '#6ea8d6', hat: '3 lương', belt: 'Đai bạc thoa', civil: 'Bạch nhàn', military: 'Gấu' },
  { grade: 'Lục phẩm', robe: 'Xanh', robeColor: '#6ea8d6', hat: '2 lương', belt: 'Đai bạc', civil: 'Lộ tự (cò)', military: 'Bưu (hổ nhỏ)' },
  { grade: 'Thất phẩm', robe: 'Xanh', robeColor: '#6ea8d6', hat: '2 lương', belt: 'Đai bạc', civil: 'Khê xích (uyên ương)', military: 'Bưu (hổ nhỏ)' },
  { grade: 'Bát phẩm', robe: 'Lục', robeColor: '#76b593', hat: '1 lương', belt: 'Đai sừng đen', civil: 'Hoàng ly', military: 'Tê ngưu' },
  { grade: 'Cửu phẩm', robe: 'Lục', robeColor: '#76b593', hat: '1 lương', belt: 'Đai sừng đen', civil: 'Bùi thước', military: 'Hải mã' },
];

/* ==================== 5. TẢN QUAN · HƯ HÀM · TƯỚC ==================== */
export const TAN_QUAN_TABLE = [
  { grade: 'Nhất phẩm', chinhVan: 'Quang lộc đại phu', tongVan: 'Vinh lộc đại phu', vo: 'Phiêu kỵ đại tướng quân', anTang: 'Phu nhân' },
  { grade: 'Nhị phẩm', chinhVan: 'Tư thiện đại phu', tongVan: 'Tư chính đại phu', vo: 'Kim ngô tướng quân', anTang: 'Phu nhân' },
  { grade: 'Tam phẩm', chinhVan: 'Gia nghị đại phu', tongVan: 'Trung hiến đại phu', vo: 'Chấn uy tướng quân', anTang: 'Thục nhân' },
  { grade: 'Tứ phẩm', chinhVan: 'Trung thuận đại phu', tongVan: 'Triều liệt đại phu', vo: 'Chiêu nghị tướng quân', anTang: 'Cung nhân' },
  { grade: 'Ngũ phẩm', chinhVan: 'Phụng chính đại phu', tongVan: 'Phụng trực đại phu', vo: 'Hiển vũ tướng quân', anTang: 'Nghi nhân' },
  { grade: 'Lục phẩm', chinhVan: 'Thừa đức lang', tongVan: 'Nho lâm lang', vo: 'Dương uy đô úy', anTang: 'An nhân' },
  { grade: 'Thất phẩm', chinhVan: 'Văn lâm lang', tongVan: 'Thừa sự lang', vo: 'Hiệu úy', anTang: 'Nhụ nhân' },
  { grade: 'Bát phẩm', chinhVan: 'Tuyên nghĩa lang', tongVan: 'Tu chức lang', vo: 'Hiển tiết lang', anTang: '—' },
  { grade: 'Cửu phẩm', chinhVan: 'Đăng sĩ lang', tongVan: 'Tương sĩ lang', vo: 'Tuyên tiết lang', anTang: '—' },
];

export const TAN_QUAN_RULES = [
  'Tản quan là danh hiệu cá nhân gắn với phẩm bậc, viết trước chức thực (VD: "Quang lộc đại phu, Thượng thư Lại Bộ").',
  'Khi bổ nhiệm: nhận chức thực kèm tản quan tương ứng. Thăng tản quan không thăng chức gọi là "Gia tản" (vinh dự do Hoàng đế ban).',
  'Khi giáng chức: tản quan giảm theo phẩm mới (trừ khi Hoàng đế cho giữ).',
  'Trí sĩ (nghỉ hưu): giữ tản quan, bỏ chức thực, hưởng nửa bổng. Bãi chức (không tội nặng): mất chức thực, giữ tản quan. Cách chức (có tội): mất cả hai.',
  'Tản quan không có quyền ra lệnh, không truyền nối. Quan văn kiêm võ nhận tản quan của ngạch chính.',
];

export const HU_HAM_LIST = [
  { name: 'Đông cung Tam Sư (gia hàm)', desc: 'Kiêm hàm Thái sư/phó/bảo hoặc Thiếu sư/phó/bảo Đông cung nhưng không giữ chức thực. Chỉ Đại gia tộc được giữ.' },
  { name: 'Điện Các Đại học sĩ hàm', desc: 'Ban cho quan Chính nhị phẩm+ có công văn trị (Văn Uyên Các · Đông Các · Hoa Cái Điện). Dự Nội các khi mời, không soạn chỉ dụ.' },
  { name: 'Đồng Tri Cơ Mật', desc: 'Được dự bàn việc cơ mật dù không thuộc Nội các hay Thượng thư. Toàn triều tối đa 3 người.' },
  { name: 'Gia Thượng thư hàm', desc: 'Ban cho Thị lang trở lên có công: hưởng nghi lễ Thượng thư khi dự triều hội, không có quyền Thượng thư.' },
  { name: 'Gia cấp ("Gia nhất cấp")', desc: 'Nâng nghi lễ lên 1 bậc (mũ, ngồi, đón tiếp), không đổi bổng, không đổi chức.' },
  { name: 'Truy tặng', desc: 'Ban sau khi qua đời để tưởng niệm công lao (VD: "Truy tặng Thái sư"), không kèm tước, không truyền nối.' },
];

export const HU_HAM_RULES = [
  'Không có thực quyền, không có bổng riêng, không tính vào hạn mức quan viên gia tộc.',
  'Hoàng đế ban bằng chiếu chỉ, ghi vào Tộc Phổ; có thể thu hồi nếu phạm tội, thất sủng, phản bội.',
  'Không thế tập (người mất thì chấm dứt, trừ Truy tặng). Ân tặng thân quyến (Phu nhân → Nhụ nhân) chỉ giữ khi người nhận còn sống.',
];

export const TUOC_QUAN_TABLE = [
  { title: 'Hầu', color: '#e6cc98', ceremony: 'Chính nhị phẩm', eligible: 'Quan Nhất – Nhị phẩm có đại công', limit: 'Tối đa 2 người', badge: 'Vàng khảm ngọc', call: 'Hầu gia / Bổn hầu / Hầu phu nhân' },
  { title: 'Bá', color: '#e0b872', ceremony: 'Tòng nhị phẩm', eligible: 'Quan Nhị – Tam phẩm có công lớn', limit: 'Tối đa 4 người', badge: 'Vàng', call: 'Bá gia / Bổn bá / Bá phu nhân' },
  { title: 'Tử', color: '#8ec4a8', ceremony: 'Chính tam phẩm', eligible: 'Quan Tam – Tứ phẩm có công', limit: 'Tối đa 6 người', badge: 'Bạc mạ vàng', call: 'Tử gia / Bổn tử / Tử phu nhân' },
  { title: 'Nam', color: '#9cc8e2', ceremony: 'Tòng tam phẩm', eligible: 'Quan Tứ – Ngũ phẩm có công', limit: 'Tối đa 8 người', badge: 'Bạc', call: 'Nam gia / Bổn nam / Nam phu nhân' },
];

export const TUOC_QUAN_RULES = [
  'Vinh dự cá nhân: KHÔNG thế tập, KHÔNG đất phong (chỉ hưởng lộc bạc/lụa). Người nhận mất thì tước chấm dứt.',
  'Chỉ Hoàng đế ban bằng chiếu chỉ khi có công cụ thể trong mạch role (dẹp loạn, cứu giá, hiến kế định quốc). Kèm phong hiệu (VD: Trấn Viễn Hầu).',
  'Mỗi người chỉ giữ 1 tước; thăng từng bậc: Nam → Tử → Bá → Hầu.',
  'Mỗi gia tộc tối đa 1 người có tước (Quốc Tộc Thế Gia & Công Huân Thế Tộc tối đa 2). Không tính vào hạn mức quan viên, không tăng quan phẩm.',
  'Lễ nghi: hưởng mức CAO HƠN giữa quan phẩm và phẩm tương đương của tước (gặp Hoàng đế/Thái tử/Vương gia vẫn theo quan phẩm).',
  'Trang phục: mặc bổ phục theo quan phẩm + đeo thêm "Tước bài". Không dùng đai/hoa văn vượt quan phẩm.',
];

/* ==================== 6. LỄ NGHI & XƯNG HÔ QUAN VIÊN ==================== */
export const LE_NGHI_QUAN_LIST = [
  { name: 'Cửu Khấu Triều Thiên Lễ', desc: 'Đại lễ với Hoàng đế trong đại triều, đại điển.' },
  { name: 'Phủ Phục Bái Kiến Lễ', desc: 'Quỳ, dập đầu một cái. Dùng khi yết kiến Hoàng đế thường triều.' },
  { name: 'Đơn Tất Lễ', desc: 'Quỳ một gối. Quan nhị phẩm trở lên gặp Thái tử, Trữ quân, Thân vương.' },
  { name: 'Tham Bái Lễ', desc: 'Quan nhỏ lạy quan lớn (hơn từ 3 phẩm), vào đầu tháng và dịp lễ.' },
  { name: 'Tham Kiến Lễ', desc: 'Chắp tay, hạ gối nhẹ, cúi đầu. Gặp cấp trên (hơn 1–2 phẩm) ngày thường.' },
  { name: 'Công Đường Lễ', desc: 'Đứng chắp tay trên công đường, cúi đầu nghe lệnh trong nha môn.' },
  { name: 'Đồng Liêu Lễ', desc: 'Cùng chắp tay ngang nhau cho người ngang phẩm.' },
  { name: 'Lập Ban Lễ', desc: 'Đứng theo hàng ban triều hội: võ quan bên phải, văn quan bên trái, xếp theo phẩm.' },
  { name: 'Nghênh Tống Lễ', desc: 'Ra cửa đón và tiễn quan trên.' },
  { name: 'Tạ Ân Lễ', desc: 'Quỳ hướng cung của người ban ân, dập đầu ba cái.' },
  { name: 'Nhượng Lộ Lễ', desc: 'Nép sang bên nhường đường (kém từ 2 phẩm trở lên khi gặp ngoài đường).' },
];

export const XUNG_HO_QUAN_DATA = {
  self: [
    { target: 'Hoàng đế, Trữ quân, Vương gia', call: 'Thần (từ Ngũ phẩm trở xuống: Vi thần)' },
    { target: 'Cấp trên', call: 'Hạ quan (từ Thất phẩm trở xuống: Ti chức)' },
    { target: 'Đồng liêu (ngang hàng)', call: 'Tại hạ' },
    { target: 'Dân thường', call: 'Bổn quan (Tam phẩm trở lên: Bổn đường)' },
  ],
  callOfficials: [
    { role: 'Chính nhất phẩm (Tam công)', call: 'Thái sư / Thái phó / Thái bảo, hoặc "X công"' },
    { role: 'Tòng nhất phẩm (Tam cô)', call: 'Thiếu sư đại nhân, hoặc "X công"' },
    { role: 'Nội các Thủ phụ', call: 'Các lão · Thủ phụ đại nhân' },
    { role: 'Thượng thư', call: 'Thượng thư đại nhân · "X đường"' },
    { role: 'Nhị – Tam phẩm', call: 'Đại nhân · "X đại nhân"' },
    { role: 'Tứ – Ngũ phẩm', call: 'Đại nhân · "X lão gia"' },
    { role: 'Lục phẩm trở xuống', call: 'Lão gia · "X lão gia"' },
    { role: 'Võ quan', call: 'Thêm chức: Đô đốc đại nhân, Thiên hộ đại nhân' },
    { role: 'Quan Đông cung / Vương phủ', call: 'Chiêm sự đại nhân, Điện hạ thị độc / Trường sử đại nhân, Kỷ thiện đại nhân' },
  ],
  wives: [
    { rank: 'Vợ quan Nhất – Nhị phẩm', call: 'Cáo mệnh phu nhân' },
    { rank: 'Vợ quan Tam – Ngũ phẩm', call: 'Phu nhân' },
    { rank: 'Vợ quan Lục phẩm trở xuống', call: 'Thái thái' },
  ],
};

export const LE_NGHI_QUICK_TABLE = [
  { meet: 'Hoàng đế (Đại triều)', ritual: 'Cửu Khấu Triều Thiên Lễ + Lập Ban Lễ', self: 'Thần / Vi thần', note: 'Chờ "Bình thân" mới đứng dậy' },
  { meet: 'Hoàng đế (Thường triều)', ritual: 'Phủ Phục Bái Kiến Lễ', self: 'Thần / Vi thần', note: 'Chính nhất phẩm có thể được ban "Miễn quỳ"' },
  { meet: 'Thái tử / Hoàng Thái nữ', ritual: 'Nhị phẩm+: Đơn Tất · Tam phẩm− & quan Đông cung: Phủ Phục', self: 'Thần / Vi thần', note: 'Gọi Điện hạ' },
  { meet: 'Vương gia (không phải của mình)', ritual: 'Nhị phẩm+: Tham Kiến · Tam phẩm−: Đơn Tất', self: 'Thần / Vi thần', note: 'Gọi Vương gia' },
  { meet: 'Chính Vương gia của mình', ritual: 'Phủ Phục Bái Kiến Lễ', self: 'Thần / Vi thần', note: 'Áp dụng cho quan viên Vương phủ' },
  { meet: 'Tông thất ngoài Vương', ritual: 'Nhị phẩm+: Tham Kiến · Tam phẩm−: Đơn Tất', self: 'Hạ quan / Thần', note: 'Gặp tướng quân tông thất: Đồng Liêu Lễ' },
  { meet: 'Quan ngang phẩm', ritual: 'Đồng Liêu Lễ', self: 'Tại hạ', note: 'Chắp tay ngang nhau' },
  { meet: 'Quan trên (hơn 1–2 phẩm)', ritual: 'Tham Kiến Lễ', self: 'Hạ quan / Ti chức', note: 'Ngoài đường kém ≥ 2 phẩm: Nhượng Lộ Lễ' },
  { meet: 'Quan trên (hơn ≥ 3 phẩm)', ritual: 'Tham Bái Lễ (đầu tháng / dịp lễ)', self: 'Hạ quan / Ti chức', note: 'Trong nha môn nhận lệnh: Công Đường Lễ' },
];
