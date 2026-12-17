export const TONG_THAT_INTRO = [
  'Tông thất là những người mang huyết thống hoàng tộc: con cháu hoàng đế, huynh đệ của hoàng đế và các chi nhánh đời xa. Tông Chính Tự quản lý, ghi tên vào Ngọc Điệp.',
  'Chưa có tên trong Ngọc Điệp thì không được coi là tông thất.',
  'Tước vị truyền cho con cháu, mỗi đời giáng một bậc.',
  'Có đại công thì hoàng đế ban "thế tập võng thế" (truyền đời không giáng).',
];

export const TONG_THAT_RANKS = [
  { grade: 'Chính nhất phẩm', male: 'Thân vương', female: 'Vương nữ', color: '#7a4b94', colorName: 'Tía thẫm' },
  { grade: 'Tòng nhất phẩm', male: 'Quận vương', female: 'Vương cơ', color: '#a16ca8', colorName: 'Tía nhạt' },
  { grade: 'Chính nhị phẩm', male: 'Quốc công', female: 'Vương chúa', color: '#a83c3c', colorName: 'Đỏ thẫm' },
  { grade: 'Tòng nhị phẩm', male: 'Quận công', female: 'Quận chúa', color: '#d46a6a', colorName: 'Đỏ tươi' },
  { grade: 'Chính tam phẩm', male: 'Công', female: 'Tông cơ', color: '#3b7a5e', colorName: 'Lục thẫm' },
  { grade: 'Tòng tam phẩm', male: 'Hầu', female: 'Quận quân', color: '#6ba888', colorName: 'Lục nhạt' },
  { grade: 'Chính tứ phẩm', male: 'Bá', female: 'Hương quân', color: '#476e99', colorName: 'Lam chàm' },
  { grade: 'Chính ngũ phẩm', male: 'Tử', female: 'Doanh', color: '#b8a992', colorName: 'Nâu ngà' },
];

export const TONG_THAT_OUTSIDE_RANKS = [
  { title: 'Thái tử / Thái nữ', desc: 'Người kế vị đã được lập, đứng trên Thân vương.' },
  { title: 'Hoàng tử', desc: 'Con trai hoàng đế, chưa phong tước.' },
  { title: 'Công chúa', desc: 'Con gái hoàng đế, chưa phong tước.' },
  { title: 'Phò mã', desc: 'Chồng công chúa, ngang Quốc công.' },
];

export const LE_NGHI_LIST = [
  { name: 'Cửu Khấu Triều Thiên Lễ', desc: 'Quỳ ba lần, mỗi lần dập đầu ba cái. Đại lễ cao nhất, dùng trong đại điển, tế tự, Tết.' },
  { name: 'Phủ Phục Bái Kiến Lễ', desc: 'Quỳ hẳn, dập đầu một cái. Dùng khi yết kiến bậc chí tôn ngày thường.' },
  { name: 'Đơn Tất Lễ', desc: 'Quỳ một gối, hai tay chắp trước ngực.' },
  { name: 'Vạn Phúc Lễ (nữ)', desc: 'Hai tay đặt bên hông, khuỵu gối nhẹ, cúi đầu.' },
  { name: 'Khuất Cung Lễ (nam)', desc: 'Chắp tay, khom lưng, cúi đầu.' },
  { name: 'Đồng Kính Lễ', desc: 'Hai bên cùng hành nửa lễ, dành cho người ngang phẩm.' },
  { name: 'Thỉnh An Lễ', desc: 'Hành lễ rồi hỏi thăm sức khỏe, dùng với bậc trưởng bối mỗi buổi sáng.' },
  { name: 'Nhượng Lộ Lễ', desc: 'Đứng nép sang một bên, cúi đầu nhường đường.' },
  { name: 'Tị Hiềm Lễ', desc: 'Nam tông thất gặp phi tần: đứng cách xa, mắt nhìn xuống, không nói chuyện riêng.' },
  { name: 'Tạ Ân Lễ', desc: 'Quỳ hướng về cung hoặc người ban ân, dập đầu ba cái.' },
];

export const LE_NGHI_SITUATIONS = [
  {
    title: 'Gặp Hoàng đế / Thái hậu',
    accent: '#f0cf8e',
    rules: [
      'Đại điển: tất cả hành Cửu Khấu Triều Thiên Lễ.',
      'Ngày thường: Phủ Phục Bái Kiến Lễ.',
      'Chính nhất phẩm và Thái tử: Đơn Tất Lễ.',
      'Phải chờ phán "Bình thân" mới đứng dậy. Phán "Miễn lễ" thì khỏi hành lễ.',
    ],
  },
  {
    title: 'Gặp Hoàng hậu',
    accent: '#eba8b4',
    rules: [
      'Đại điển: Phủ Phục Bái Kiến Lễ.',
      'Ngày thường, nhất phẩm / thái tử: Vạn Phúc Lễ (nữ), Khuất Cung Lễ (nam).',
      'Từ nhị phẩm trở xuống: Đơn Tất Lễ (nam), Vạn Phúc Lễ (nữ).',
    ],
  },
  {
    title: 'Gặp Phi tần',
    accent: '#c8a6d8',
    rules: [
      'Phi vị trở lên: Nhất phẩm hành Đồng Kính Lễ; từ nhị phẩm trở xuống hành Vạn Phúc Lễ hoặc Khuất Cung Lễ.',
      'Dưới Phi vị: Nhất phẩm thì phi tần hành lễ trước; từ nhị phẩm trở xuống hành Đồng Kính Lễ.',
      'Nam tông thất luôn kèm Tị Hiềm Lễ.',
    ],
  },
  {
    title: 'Giữa Tông thất với nhau',
    accent: '#8fd6b2',
    rules: [
      'Ngang phẩm: Đồng Kính Lễ.',
      'Hơn 1 bậc: bên thấp hành Vạn Phúc Lễ / Khuất Cung Lễ, bên cao gật đầu đáp.',
      'Hơn 2 bậc: hành lễ đủ, chờ "Miễn lễ".',
      'Hơn 4 bậc hoặc ngày đại tiết: Đơn Tất Lễ.',
      'Gặp ngoài đường: bên thấp từ 2 bậc trở xuống hành Nhượng Lộ Lễ.',
      'Gặp trưởng bối lớn vai vế dù thấp phẩm hơn: người nhỏ vẫn hành Thỉnh An Lễ trước.',
    ],
  },
];

export const XUNG_HO_DATA = {
  superiors: [
    'Trước Hoàng đế, Thái hậu, Hoàng hậu: Nam xưng "thần" (hoàng tử xưng "nhi thần"); Nữ xưng "thần nữ" (công chúa xưng "nhi thần").',
    'Gọi Hoàng đế: Bệ hạ, Hoàng thượng, Quan gia.',
    'Gọi Thái hậu: Thái hậu nương nương.',
    'Gọi Hoàng hậu: Hoàng hậu nương nương.',
    'Gọi phi tần: nương nương (Phi vị trở lên), hoặc X tần, X quý nhân, X tiểu chủ.',
  ],
  family: [
    { role: 'Cha', call: 'Phụ hoàng' },
    { role: 'Mẹ ruột', call: 'Mẫu phi' },
    { role: 'Mẹ cả (Hoàng hậu)', call: 'Mẫu hậu' },
    { role: 'Anh em ruột', call: 'Hoàng huynh, Hoàng đệ' },
    { role: 'Chị em ruột', call: 'Hoàng tỷ, Hoàng muội' },
    { role: 'Chú bác', call: 'Hoàng thúc, Hoàng bá' },
    { role: 'Cháu', call: 'Hoàng điệt (trai), Hoàng điệt nữ (gái)' },
  ],
  male: [
    { title: 'Thái tử', called: 'Điện hạ', self: 'Cô' },
    { title: 'Thân vương', called: 'Vương gia', self: 'Bổn vương' },
    { title: 'Quận vương', called: 'Vương gia', self: 'Bổn vương' },
    { title: 'Công / Hầu / Bá / Tử', called: 'Tước + gia', self: 'Bổn + tước' },
    { title: 'Hoàng tử', called: 'Điện hạ', self: 'Bổn hoàng tử' },
    { title: 'Phò mã', called: 'Phò mã gia', self: 'Bổn phò mã' },
  ],
  female: [
    { title: 'Công chúa', called: 'Công chúa điện hạ', self: 'Bổn cung' },
    { title: 'Vương nữ', called: 'Vương nữ điện hạ', self: 'Bổn cung' },
    { title: 'Vương cơ', called: 'Vương cơ điện hạ', self: 'Bổn cung' },
    { title: 'Vương chúa', called: 'Vương chúa', self: 'Bổn chúa' },
    { title: 'Quận chúa', called: 'Quận chúa', self: 'Bổn chúa' },
    { title: 'Tông cơ', called: 'Tông cơ', self: 'Bổn cơ' },
    { title: 'Quận quân', called: 'Quận quân', self: 'Bổn quân' },
    { title: 'Hương quân', called: 'Hương quân', self: 'Bổn quân' },
    { title: 'Doanh', called: 'Doanh nương', self: 'Ta' },
  ],
};

export const TRANG_PHUC_RULES = [
  'Sắc vàng (hoàng sắc) chỉ dành cho Hoàng đế, Trữ quân được phép mặc màu vàng sẫm. Tông thất mặc vàng là phạm thượng.',
  'Màu áo định phẩm cấp từ cao xuống thấp: Tía → Đỏ → Lục → Lam → Nâu ngà.',
  'Hoa văn rồng chỉ dành cho Hoàng đế, Trữ quân. Tông thất cao phẩm dùng mãng văn, thấp hơn dùng hoa lá, mây.',
  'Phượng văn chỉ dành cho Hoàng hậu và Thái hậu.',
  'Lễ phục (đại điển, tế tự): áo viên lĩnh cổ tròn, thêm khăn choàng, mũ hoặc mão theo phẩm. Thường phục: áo giao lĩnh hoặc tràng vạt, váy lụa buông.',
  'Có tang mặc trắng, bỏ trang sức. Quốc tang toàn bộ tông thất mặc tố phục. Mặc vượt phẩm: nhẹ khiển trách, nặng giáng tước.',
];

export const TRANG_PHUC_FEMALE = [
  {
    rank: 'Ngoài phẩm trật · Công chúa',
    color: '#7a4b94',
    items: ['Giao lĩnh tía, thêu hoa văn tương đương Vương nữ; riêng đại điển được ban thêm khăn choàng gấm.'],
  },
  {
    rank: 'Chính nhất phẩm · Vương nữ',
    color: '#7a4b94',
    items: [
      'Áo: giao lĩnh tía thẫm (hoặc màu khác trừ vàng), gấm thêu mãng văn kim tuyến, vạt dài chấm đất.',
      'Váy / khăn choàng: lụa tía (trừ đỏ - vàng), viền vàng nhạt.',
      'Búi tóc & trang sức: búi cao cài mão kim ngọc, trâm vàng khảm ngọc; vòng ngọc, hạt châu, bộ đủ 3 món vàng.',
      'Lễ phục: viên lĩnh tía, mũ phù dung kim tuyến.',
    ],
  },
  {
    rank: 'Tòng nhất phẩm · Vương cơ',
    color: '#a16ca8',
    items: [
      'Áo: giao lĩnh tía nhạt / tử hồng (trừ vàng, tía thẫm), gấm thêu hoa mẫu đơn.',
      'Váy: lụa trơn đồng sắc, viền bạc.',
      'Búi tóc & trang sức: trâm vàng, kim cài; ngọc bích, vòng vàng.',
      'Lễ phục: viên lĩnh tía nhạt, mũ phù dung đính ngọc.',
    ],
  },
  {
    rank: 'Chính nhị phẩm · Vương chúa',
    color: '#a83c3c',
    items: [
      'Áo: giao lĩnh đỏ thẫm (trừ vàng, tía thẫm, tía nhạt), thêu mây và hoa sen.',
      'Váy: lụa đồng sắc, bỏ viền kim tuyến.',
      'Búi tóc & trang sức: trâm bạc mạ vàng; vòng ngọc, một chuỗi hạt châu.',
      'Lễ phục: viên lĩnh đỏ, khăn vấn nhung đỏ.',
    ],
  },
  {
    rank: 'Tòng nhị phẩm · Quận chúa',
    color: '#d46a6a',
    items: [
      'Áo: giao lĩnh đỏ tươi / hồng đào (trừ vàng, tía, đỏ thẫm), thêu hoa mai và chim én.',
      'Váy: lụa thường, viền bạc.',
      'Búi tóc & trang sức: trâm bạc; ngọc nhỏ, khuyên tai bạc.',
      'Lễ phục: viên lĩnh đỏ, khăn nhung.',
    ],
  },
  {
    rank: 'Chính tam phẩm · Tông cơ',
    color: '#3b7a5e',
    items: [
      'Áo: giao lĩnh lục thẫm (trừ vàng, tía, đỏ), thêu hoa cúc.',
      'Váy: lụa trơn một màu.',
      'Búi tóc & trang sức: trâm bạc, lược ngà; vòng bạc, vòng ngọc đơn giản.',
    ],
  },
  {
    rank: 'Tòng tam phẩm · Quận quân',
    color: '#6ba888',
    items: [
      'Áo: giao lĩnh lục nhạt (trừ vàng, tía, đỏ thẫm), thêu hoa lan.',
      'Váy: lụa trơn.',
      'Búi tóc & trang sức: trâm đồng mạ bạc; vòng bạc.',
    ],
  },
  {
    rank: 'Chính tứ phẩm · Hương quân',
    color: '#476e99',
    items: [
      'Áo: giao lĩnh lam chàm (trừ vàng, tía, đỏ), ít thêu.',
      'Váy: vải mịn.',
      'Búi tóc & trang sức: trâm đồng, lược gỗ quý; vòng bạc trơn.',
    ],
  },
  {
    rank: 'Chính ngũ phẩm · Doanh',
    color: '#b8a992',
    items: [
      'Áo: tràng vạt nâu ngà hoặc trắng ngà / màu nhạt, không thêu hoa văn.',
      'Váy: vải mộc.',
      'Búi tóc & trang sức: trâm gỗ, khăn vấn đơn giản; không dùng vàng ngọc, chỉ dùng đồng/bạc nhỏ.',
    ],
  },
];

export const TRANG_PHUC_MALE = [
  {
    rank: 'Thái tử',
    color: '#c9a648',
    items: ['Áo: viên lĩnh tía thẫm, thêu mãng văn vàng nhạt/sẫm (khác sắc vàng Hoàng đế).', 'Mũ kim quan tua ngọc · Đai ngọc.'],
  },
  {
    rank: 'Chính nhất phẩm · Thân vương',
    color: '#7a4b94',
    items: ['Áo: viên lĩnh tía, thêu mãng văn kim tuyến.', 'Mũ kim quan · Đai ngọc bích · Hài gấm.'],
  },
  {
    rank: 'Tòng nhất phẩm · Quận vương',
    color: '#a16ca8',
    items: ['Áo: viên lĩnh tía nhạt, thêu hoa mẫu đơn và mãng ẩn.', 'Mũ ngọc quan · Đai vàng.'],
  },
  {
    rank: 'Chính nhị phẩm · Quốc công',
    color: '#a83c3c',
    items: ['Áo: viên lĩnh đỏ thẫm, thêu mây.', 'Mũ phốc đầu cánh chuồn mạ vàng · Đai ngọc trơn.'],
  },
  {
    rank: 'Tòng nhị phẩm · Quận công',
    color: '#d46a6a',
    items: ['Áo: viên lĩnh đỏ tươi, thêu hoa mai.', 'Mũ phốc đầu cánh chuồn mạ bạc · Đai vàng mỏng.'],
  },
  {
    rank: 'Chính tam phẩm · Công',
    color: '#3b7a5e',
    items: ['Áo: viên lĩnh lục thẫm, thêu hoa cúc.', 'Mũ phốc đầu · Đai bạc.'],
  },
  {
    rank: 'Tòng tam phẩm · Hầu',
    color: '#6ba888',
    items: ['Áo: viên lĩnh lục nhạt.', 'Mũ phốc đầu · Đai bạc trơn.'],
  },
  {
    rank: 'Chính tứ phẩm · Bá',
    color: '#476e99',
    items: ['Áo: viên lĩnh lam chàm, ít thêu.', 'Khăn vấn đầu · Đai đồng.'],
  },
  {
    rank: 'Chính ngũ phẩm · Tử',
    color: '#b8a992',
    items: ['Áo: tràng vạt nâu ngà, không thêu.', 'Khăn vấn đơn giản · Đai vải.'],
  },
];

export const VO_PHUC_NOTE =
  'Võ phục / giáp: tông thất cầm quân mặc giáp theo phẩm. Chỉ Thân vương và Quận vương mới được dùng giáp tía hoặc giáp có kim tuyến.';
