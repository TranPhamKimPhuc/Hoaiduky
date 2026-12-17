export const CHARACTER_PROFILE = {
  name: 'Vương Hy Trác',
  age: '16 tuổi',
  residence: 'Vương phủ (Kinh kỳ — Thượng Kinh)',
  title: 'Tam thiếu gia nhị phòng Vương thị',
  clan: 'Vương Thị (Đại tộc sĩ tộc phương Bắc · Phe Lục Hoàng tử)',
  branch: 'Gia Tộc',
  penName: 'Tích Tân Hiên (Bí mật tuyệt đối)',
  targetGoal: 'Chính nhị phẩm · Hình Bộ Thượng Thư',
  targetDetails: 'Tản quan: Tư thiện đại phu · Áo đỏ · Mũ 6 lương · Đai tê giác · Bổ tử Cẩm kê',
  summaryPills: [
    { label: 'Thân phận', value: 'Đích trưởng tử nhị phòng · Xếp thứ 3 (sau bào tỷ 1 khắc)' },
    { label: 'Bí mật chí mạng', value: 'Bút danh "Tích Tân Hiên" — viết & khắc in hí khúc khắp kinh thành' },
    { label: 'Chí hướng', value: 'Tu thân → Tề gia (lo hôn sự tỷ muội nhị phòng) → Hình Bộ Thượng Thư (C2)' },
  ],
  bioParagraphs: [
    'Hy Trác là đích trưởng tử của nhị phòng, do nhị gia cùng chính thất sinh hạ. Tuy là nam đinh đầu tiên, nhưng trong nhị viện hắn chỉ xếp hàng thứ ba, bởi chậm hơn bào tỷ đúng một khắc.',
    'Hắn lớn lên chốn khuê viện, bên gối mẫu thân cùng các tỷ muội, sớm thấm nhuần nếp nhà lễ nghĩa. Tính tình ôn hòa, mày mắt phảng phất nét xa cách, khiến người khó lòng thân cận. Ngày thường hắn vùi mình trong đèn sách, giữ trọn bổn phận thi thư truyền gia. Lúc nhàn rỗi mới học thuật họa mi, điểm nhãn của nữ tử. Hiếm khi bước chân ra ngoài giao du.',
    'Đường học vấn của hắn chẳng mấy thuận lợi, song trong đầu lại chứa đầy kỳ tứ. Hắn mượn bút danh "Tích Tân Hiên", soạn mấy bản hí khúc, khắc in rồi lặng lẽ lưu truyền khắp kinh thành. Biết nếp nhà trọng kinh sử, chẳng dung trò ca xướng đàn sáo, hắn giấu kín việc này, định mang xuống tuyền đài để khỏi mang tiếng cho gia phong.',
    'Nói đến quan trường, từ nhỏ hắn đã nhìn bá phụ ở đại phòng mà lớn lên, trong lòng nảy mầm chí hướng nơi ấy. Theo gia huấn, tu thân tề gia rồi mới nói đến trung quân ái quốc, nên hắn mong có ngày thay thánh thượng chia sẻ việc nước, rạng danh gia tộc, lại tự tay lo liệu hôn sự cho các tỷ muội nhị phòng, để họ được gả đi yên ổn.',
  ],
  risksAndAdvantages: [
    {
      title: 'Lợi thế nền tảng (Vương Thị)',
      accent: '#8ec4a8',
      items: [
        'Vương thị là đại tộc phương Bắc, Gia chủ giữ Ngự Sử Đại Phu (Đô Sát Viện) → dễ xin người bảo lãnh thi cử (quan ≥ ngũ phẩm) và suất Ấm sinh vào Quốc Tử Giám.',
        'Đi nhánh Hình Bộ / Đại Lý Tự tránh đụng trần "tối đa 2 người cùng cơ quan" với đại phòng đang giữ Đô Sát Viện.',
        'Đích trưởng tử nhị phòng, am hiểu lễ pháp, có tài văn chương ("kỳ tứ") để chuyển hóa thành bản án & tấu sớ sắc bén.',
      ],
    },
    {
      title: 'Rủi ro & Điểm yếu cần quản trị',
      accent: '#e08e93',
      items: [
        'Bút danh "Tích Tân Hiên": nếu Tạ Thị (thù địch trực diện) hoặc Ngự Sử Đài lần ra dấu vết khắc in hí khúc trong mạch role → gây tổn hại gia phong Vương thị và cản đường thăng tiến.',
        'Đường học vấn ban đầu không thuận lợi + ít giao du ngoài → cần chủ động mở mạch ôn thi, kết giao đồng môn để có nhân mạch khi vào quan trường.',
        'Cạnh tranh với phe Đông cung (Tạ Thị mạnh ở Lục Bộ & Hàn Lâm Viện) → phải lấy thực tài xử án & liêm chính làm khiên chắn.',
      ],
    },
  ],
};

export const CAREER_PLAN_STAGES = [
  {
    id: 'stage-1',
    phase: 'Giai đoạn 1',
    title: 'Tu thân · Khởi đầu Học đường & Vượt Đồng thí',
    targetRank: 'Đồng sinh → Tú tài (16–17 tuổi)',
    color: '#95b6cf',
    tasks: [
      { id: 's1-1', text: 'Chọn người bảo lãnh dự thi (thầy dạy hoặc quan ≥ ngũ phẩm trong Vương thị) và đăng bài "Đăng Ký Dự Thi" Đồng thí (Tháng 2 hoặc Tháng 8, phí 1 lượng).' },
      { id: 's1-2', text: 'Viết 1–2 bài role ôn thi / vào trường thi để hợp lý hóa việc vượt qua trở ngại học vấn ban đầu; nộp bài thi 150–300 chữ trong 3 ngày → đỗ Tú tài (miễn thuế 5 mẫu).' },
      { id: 's1-3', text: 'Xin vào Huyện/Phủ học (hướng tới Lẫm thiện sinh 10 lượng/tháng) hoặc tận dụng suất Ấm sinh vào Quốc Tử Giám để mở rộng quan hệ đồng môn.' },
      { id: 's1-4', text: 'Khóa kín dấu vết bút danh "Tích Tân Hiên": không để thư từ, bản thảo hay sổ sách nhà in lọt ra ngoài mạch role.' },
    ],
  },
  {
    id: 'stage-2',
    phase: 'Giai đoạn 2',
    title: 'Khoa cử Văn · Chinh phục Hương thí → Hội thí → Điện thí',
    targetRank: 'Cử nhân → Tiến sĩ (Tam giáp)',
    color: '#7ab59c',
    tasks: [
      { id: 's2-1', text: 'Dự Hương thí (Tháng 10, Bố Chính Sứ Ty, phí 3 lượng) → đỗ Cử nhân (miễn thuế 20 mẫu, ghi Quế Bảng nếu đỗ Giải nguyên).' },
      { id: 's2-2', text: 'Dự Hội thí (Tháng 3, Lễ Bộ, phí 10 lượng) → đỗ Cống sĩ; tiếp tục dự Điện thí ngay trong Tháng 3 (Hoàng đế chấm) → đỗ Tiến sĩ.' },
      { id: 's2-3', text: 'Tận dụng quyền "miễn hạn mức gia tộc cho chức bổ nhiệm đầu tiên": nếu Nhị giáp chọn Lục Bộ Chủ sự (C6 — xin vào Hình Bộ) hoặc Tri huyện (C7); nếu Tam giáp chọn Đại Lý Tự Bình sự (C7) để đi đúng tuyến hình án.' },
      { id: 's2-4', text: 'Tham dự Quỳnh Lâm Yến, Du Nhai, Nhạn Tháp Đề Danh để tạo danh tiếng sĩ lâm (bổ trợ điều kiện "Danh" cho Vương thị).' },
    ],
  },
  {
    id: 'stage-3',
    phase: 'Giai đoạn 3',
    title: 'Nhập Hình Bộ · Xây dựng thực tích Hình án (Lục phẩm → Ngũ phẩm)',
    targetRank: 'Hình Bộ Chủ sự (C6) → Lang trung (C5)',
    color: '#e0b872',
    tasks: [
      { id: 's3-1', text: 'Xử lý dứt điểm 2–3 vụ án nổi bật (quán ngầm, buôn lậu không Dẫn, án oan gia tộc…) trong mạch role để Lại Bộ (Khảo Công Ty) chấm công trạng.' },
      { id: 's3-2', text: 'Thăng Viên ngoại lang (Tòng ngũ phẩm) → Lang trung (Chính ngũ phẩm), đứng đầu Hình Danh Ty (pháp luật, xét xử) hoặc Điển Ngục Ty (hình ngục).' },
      { id: 's3-3', text: 'Kiểm tra hạn mức quan viên Vương thị trước khi thăng chức lần 2 (đảm bảo còn slot Chính ngũ phẩm và không vượt quá 2 người Vương thị trong Hình Bộ).' },
      { id: 's3-4', text: 'Lưu ý giới hạn quyền lực: vụ án liên quan đến Tông thất KHÔNG được tự ý bắt — phải phối hợp Tông Chính Tự & xin chiếu chỉ (giam tại Cao Tường Viện).' },
    ],
  },
  {
    id: 'stage-4',
    phase: 'Giai đoạn 4',
    title: 'Tề gia & Thăng Tam phẩm · Hình Bộ Tả/Hữu Thị Lang',
    targetRank: 'Chính tam phẩm (Gia nghị đại phu)',
    color: '#d87e85',
    tasks: [
      { id: 's4-1', text: 'Chủ trì hoặc phối hợp Tam Pháp Ty (Hình Bộ + Đại Lý Tự + Đô Sát Viện) phá một đại án triều đình, tạo tiếng vang trực tiếp trước Hoàng đế và Đông cung.' },
      { id: 's4-2', text: 'Thăng Hình Bộ Tả/Hữu Thị lang (Chính tam phẩm — áo đỏ, mũ 5 lương, đai vàng, bổ tử Khổng tước) hoặc luân chuyển làm Án Sát Sứ cấp tỉnh (C3) rồi điều về Kinh.' },
      { id: 's4-3', text: 'Hoàn thành tâm nguyện Tề gia: tự tay chọn mối, lo liệu hôn sự yên ổn cho các tỷ muội nhị phòng (chú ý quy tắc môn đăng hộ đối: cách ≤ 1 bậc tự do, ≥ 2 bậc cần chủ hôn/chiếu chỉ).' },
      { id: 's4-4', text: 'Xin Gia Thượng thư hàm (hư hàm) nếu có đại công để hưởng nghi lễ Thượng thư trước khi lên chính thức.' },
    ],
  },
  {
    id: 'stage-5',
    phase: 'Giai đoạn 5',
    title: 'Chạm đích Chính nhị phẩm · Hình Bộ Thượng Thư',
    targetRank: 'Chính nhị phẩm (Tư thiện đại phu)',
    color: '#c9a66b',
    tasks: [
      { id: 's5-1', text: 'Đảm bảo Vương thị giữ cấp Danh Môn Vọng Tộc (C2) hoặc Quốc Tộc Thế Gia (C1) để có slot Chính nhị phẩm (hoặc dùng Đặc ân Hoàng đế +1 slot).' },
      { id: 's5-2', text: 'Giữ thế cân bằng khéo léo giữa Đế quyền (Hoằng Nhân Đế), Đông cung (Vĩnh Diên) và phe Lục Hoàng tử; không để Tạ Thị bắt thóp sai phạm hay lộ "Tích Tân Hiên".' },
      { id: 's5-3', text: 'Lập công định quốc / giữ vững pháp độ trong đại biến triều đình → Hoàng đế hạ chiếu bổ nhiệm Hình Bộ Thượng Thư (Chính nhị phẩm).' },
      { id: 's5-4', text: 'Hoàn thiện nghi lễ & đãi ngộ đỉnh cao: áo đỏ, mũ 6 lương, đai tê giác, bổ tử Cẩm kê, xưng "Thượng thư đại nhân / Hình đường", có thể tiến tới xin tước Bá/Hầu hoặc Đồng Tri Cơ Mật.' },
    ],
  },
];

export const CAREER_SUMMARY_TABLE = [
  {
    stage: 'GĐ 1 · Khởi đầu',
    rank: 'Đồng sinh → Tú tài',
    action: 'Đăng ký Đồng thí (T2/T8), viết role ôn thi, vào Huyện học hoặc Ấm sinh Quốc Tử Giám',
    requirement: 'Người bảo lãnh (≥ C5) · Khảo phí 1 lượng · Giấu kín "Tích Tân Hiên"',
    milestone: 'Tú tài · Miễn thuế 5 mẫu',
  },
  {
    stage: 'GĐ 2 · Khoa cử',
    rank: 'Cử nhân → Tiến sĩ',
    action: 'Qua Hương thí (T10) → Hội thí (T3) → Điện thí (T3)',
    requirement: 'Bài thi 150–300 chữ/3 ngày · Không gian lận · Không để tang',
    milestone: 'Chức đầu miễn hạn mức: Hình Bộ Chủ sự (C6) / Đại Lý Tự Bình sự (C7)',
  },
  {
    stage: 'GĐ 3 · Thực tích',
    rank: 'Chủ sự (C6) → Lang trung (C5)',
    action: 'Phá án quán ngầm / tham ô / án oan; đứng đầu Hình Danh Ty hoặc Điển Ngục Ty',
    requirement: 'Tính vào hạn mức Vương thị · Tối đa 2 người/tộc cùng Hình Bộ',
    milestone: 'Lang trung (C5) · Áo xanh · Mũ 3 lương · Đai bạc thoa · Bạch nhàn',
  },
  {
    stage: 'GĐ 4 · Tề gia & Tam phẩm',
    rank: 'Hình Bộ Tả/Hữu Thị lang (C3)',
    action: 'Phá đại án liên bộ (Tam Pháp Ty); lo hôn sự các tỷ muội nhị phòng',
    requirement: 'Khảo Công Ty (Lại Bộ) duyệt · Có thể xin Gia Thượng thư hàm',
    milestone: 'Chính tam phẩm · Gia nghị đại phu · Áo đỏ · Mũ 5 lương · Khổng tước',
  },
  {
    stage: 'GĐ 5 · Đích đến',
    rank: 'Hình Bộ Thượng Thư (C2)',
    action: 'Lập đại công giữ pháp độ triều đình, vượt chèn ép từ Tạ Thị → nhận chiếu chỉ',
    requirement: 'Vương thị có slot C2 (Quốc Tộc C1 / Danh Môn C2) hoặc Đặc ân Hoàng đế',
    milestone: 'Chính nhị phẩm · Tư thiện đại phu · Mũ 6 lương · Đai tê giác · Cẩm kê',
  },
];
