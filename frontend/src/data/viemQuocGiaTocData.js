export const GIA_TOC_INTRO = [
  'Gia tộc là nền móng của thiên hạ: nuôi dưỡng quan viên, thương nhân, tướng sĩ, văn nhân. Cấp bậc gia tộc quyết định tiếng nói, quyền lợi và quan hệ liên hôn.',
  'Mỗi gia tộc ghi tên vào Tộc Phổ do Tộc Phổ Viện quản lý.',
  'Tông thất (hoàng tộc) nằm ngoài hệ thống này.',
  'Cấp bậc đánh giá trên ba mặt: QUYỀN (chức quan, thế lực), TÀI (của cải, đất đai), DANH (học vấn, uy tín).',
];

export const GIA_TOC_RANKS = [
  {
    grade: 'Chính nhất phẩm',
    tier: 'Đại gia tộc',
    name: 'Quốc Tộc Thế Gia',
    color: '#c9a66b',
    desc: [
      'Nhiều đời làm trụ cột quốc gia: sản sinh ra tể tướng, ra hoàng hậu, giữ trọng trách.',
      'Thế lực khắp triều đình và địa phương, của cải khó đo.',
    ],
    perk: 'Tộc trưởng có thể được phong Hầu theo quy định tước quan viên, được dự triều hội, con cháu vào Quốc Tử Giám, được liên hôn với hoàng thất.',
  },
  {
    grade: 'Tòng nhất phẩm',
    tier: 'Đại gia tộc',
    name: 'Công Huân Thế Tộc',
    color: '#d49d6a',
    desc: ['Khai quốc công thần, nhiều đời giữ chức tướng quân hoặc đại thần.'],
    perk: 'Tộc trưởng có thể được phong Bá theo quy định tước vị quan viên, con cháu được ưu tiên nhập quân, được ban ruộng.',
  },
  {
    grade: 'Chính nhị phẩm',
    tier: 'Đại gia tộc',
    name: 'Danh Môn Vọng Tộc',
    color: '#d87e85',
    desc: ['Nhiều đời quan lại, có người nhậm nhị phẩm trở lên, uy tín cao trong sĩ lâm.'],
    perk: 'Con cháu được tiến cử vào quan trường, được hưởng ân tứ khi quốc lễ.',
  },
  {
    grade: 'Tòng nhị phẩm',
    tier: 'Trung gia tộc',
    name: 'Hoàng Thương Đại Tộc',
    color: '#e0b872',
    desc: ['Phú thương cung ứng cho triều đình, giàu có bậc nhất, độc quyền một ngành (lụa, muối, trà, ngọc...).'],
    perk: 'Được cấp "Hoàng Thương Lệnh", được dự quốc yến, con cháu được thi cử.',
  },
  {
    grade: 'Chính tam phẩm',
    tier: 'Trung gia tộc',
    name: 'Thư Hương Thế Gia',
    color: '#7ab59c',
    desc: ['Nhiều đời khoa bảng, có người đỗ đại khoa, mở học đường nổi tiếng.'],
    perk: 'Được dạy học cho con em quan lại, được tiến cử vào Hàn Lâm Viện.',
  },
  {
    grade: 'Tòng tam phẩm',
    tier: 'Trung gia tộc',
    name: 'Địa Phương Hào Tộc',
    color: '#8cc0a4',
    desc: ['Hào cường một châu hoặc quận, nhiều ruộng đất, nhiều người làm thuê.'],
    perk: 'Tộc trưởng được cử làm lý trưởng, hương trưởng, được lập tư thục.',
  },
  {
    grade: 'Chính tứ phẩm',
    tier: 'Tiểu gia tộc',
    name: 'Danh Thương Tân Tộc',
    color: '#7da8c9',
    desc: ['Thương nhân giàu mới nổi hoặc gia tộc quan nhỏ vừa nổi tiếng.'],
    perk: 'Được mở cửa hiệu lớn, được thông thương liên tỉnh.',
  },
  {
    grade: 'Tòng tứ phẩm',
    tier: 'Tiểu gia tộc',
    name: 'Tiểu Môn Lương Hộ',
    color: '#95b6cf',
    desc: ['Gia đình khá giả có nghề riêng, ruộng đất vừa đủ.'],
    perk: 'Được dự thi tuyển, được vào tộc học địa phương.',
  },
  {
    grade: 'Chính ngũ phẩm',
    tier: 'Tiểu gia tộc',
    name: 'Hàn Môn Bình Tộc',
    color: '#a8a293',
    desc: ['Dân thường, nghèo nhưng có gốc gác rõ ràng.'],
    perk: 'Được đăng ký Tộc Phổ, lập nghiệp, đi thi.',
  },
];

export const GIA_TOC_EXTRA_RULES = [
  {
    title: 'Phủ vệ & Tư binh',
    accent: '#e08e93',
    items: [
      'Gia tộc chỉ được nuôi gia đinh, hộ viện trông coi phủ đệ, số lượng vừa phải theo cấp.',
      'Nuôi tư binh là TỘI. Triều đình không công nhận và không cho phép ở bất cứ cấp nào.',
      'Gia tộc muốn nuôi tư binh phải làm LÉN, giấu hoàn toàn. Bị phát hiện là mưu phản.',
    ],
  },
  {
    title: 'Ân sủng Ngoại thích',
    accent: '#e6cc98',
    items: [
      'Gia tộc có người làm Hoàng hậu: tạm nâng một bậc.',
      'Mất ân sủng này khi Hoàng hậu bị phế hoặc qua đời mà gia tộc không còn người nối.',
    ],
  },
  {
    title: 'Hôn nhân giữa các gia tộc',
    accent: '#9cc8e2',
    items: [
      'Kết thân cách tối đa 1 bậc: tự do.',
      'Cách 2 bậc trở lên: cần chủ hôn (người ban hôn có thế lực) hoặc chiếu chỉ.',
      'Gia tộc cấp thấp cưới vào cấp cao: cần tộc trưởng cấp cao đồng ý.',
    ],
  },
];

export const THANG_CAP_DATA = {
  principles: [
    'Thăng cấp dựa vào những gì tộc nhân đã làm trong mạch role.',
    'Gia tộc phải có gia chủ là nhân vật đang hoạt động.',
    'Mỗi lần chỉ thăng 1 bậc. Nếu muốn thăng tiếp cần phải đợi 4 tiếng sau khi thăng.',
    'Điều kiện bao gồm cả ba mặt: Quyền, Tài, Danh.',
  ],
  process: [
    'Tộc trưởng dâng "Tấu Thỉnh Thăng Cấp", trình bày những gì gia tộc đã làm.',
    'Tộc Phổ Viện xem xét dựa trên các bài role đã đăng.',
    'Từ Chính tam phẩm trở lên cần một quan lớn bảo cử trong mạch role (có thể là quan lớn trong gia tộc).',
    'Từ Tòng nhất phẩm cần chiếu chỉ Hoàng đế.',
    'Được duyệt: ghi vào Tộc Phổ.',
  ],
  special: [
    'Hoàng đế có thể ban ân thăng tối đa 2 bậc khi gia tộc lập công lớn, cứu giá, hoặc có người ra hoàng hậu.',
    'Cấp thăng đặc biệt ghi rõ "ân thưởng" trong Tộc Phổ.',
  ],
  milestones: [
    {
      target: 'Chính ngũ phẩm · Hàn Môn Bình Tộc',
      color: '#a8a293',
      reqs: ['Có tên trong Tộc Phổ và gốc gác rõ ràng trong xuyên suốt mạch role của group (đăng bài họp mặt hoặc một bài bất kỳ đánh dấu sự debut của gia tộc).'],
    },
    {
      target: 'Tòng tứ phẩm · Tiểu Môn Lương Hộ',
      color: '#95b6cf',
      reqs: [
        'Quyền: có người nhậm chức nhỏ hoặc làm nghề có tiếng.',
        'Tài: có sản nghiệp riêng.',
        'Danh: được xóm làng biết đến (đăng bài bất kỳ kết giao hoặc có sự tham gia của người khác không phải tộc nhân).',
      ],
    },
    {
      target: 'Chính tứ phẩm · Danh Thương Tân Tộc',
      color: '#7da8c9',
      reqs: [
        'Tài: mở cửa hiệu hoặc thương hội lớn.',
        'Quyền: kết giao được với quan lại.',
        'Danh: được người trong vùng nể trọng (đăng bài đánh bóng tên tuổi…).',
      ],
    },
    {
      target: 'Tòng tam phẩm · Địa Phương Hào Tộc',
      color: '#8cc0a4',
      reqs: [
        'Tài: có ruộng đất, nhân công đáng kể.',
        'Quyền: nắm một chức hương trưởng hoặc lý trưởng.',
        'Danh: có tiếng nói trong vùng.',
      ],
    },
    {
      target: 'Chính tam phẩm · Thư Hương Thế Gia',
      color: '#7ab59c',
      reqs: [
        'Danh: có người đỗ đại khoa hoặc mở học đường nổi tiếng.',
        'Quyền: có người nhậm quan từ ngũ phẩm trở lên.',
        'Tài: đủ lo cho học đường.',
      ],
    },
    {
      target: 'Tòng nhị phẩm · Hoàng Thương Đại Tộc',
      color: '#e0b872',
      reqs: [
        'Tài: độc quyền một ngành, được triều đình ghi nhận.',
        'Quyền: có người bảo hộ trong triều.',
        'Danh: uy tín thương trường rộng khắp.',
      ],
    },
    {
      target: 'Chính nhị phẩm · Danh Môn Vọng Tộc',
      color: '#d87e85',
      reqs: [
        'Quyền: có người nhậm quan từ tam phẩm trở lên.',
        'Danh: nhiều đời nổi tiếng, được sĩ lâm kính trọng.',
        'Tài: sản nghiệp vững chắc.',
      ],
    },
    {
      target: 'Tòng nhất phẩm · Công Huân Thế Tộc',
      color: '#d49d6a',
      reqs: [
        'Quyền: lập đại công với triều đình (dẹp loạn, cứu giá).',
        'Danh: được tuyên dương trước triều.',
        'Cần chiếu chỉ ban thưởng của Hoàng đế.',
      ],
    },
    {
      target: 'Chính nhất phẩm · Quốc Tộc Thế Gia',
      color: '#c9a66b',
      reqs: [
        'Quyền: nhiều đời nắm trọng trách quốc gia.',
        'Tài: giàu có khó đo.',
        'Danh: vang danh khắp nước.',
        'Cần Hoàng đế phê chuẩn, thường kèm đại sự kiện (ra hoàng hậu, khai quốc...).',
      ],
    },
  ],
};

export const GIANG_CAP_DATA = {
  coreRule: 'Giáng cấp xảy ra trong mạch role: có người tố cáo, có điều tra, có phán xét. Không ai bị giáng chỉ vì thông tin ngoài mạch role!',
  reasons: [
    {
      name: 'Suy yếu',
      items: [
        'Mất gia chủ, không có người nối.',
        'Thương hội sụp đổ, tài sản bị tịch thu hoặc phá sản.',
        'Lâu không xuất hiện trong mạch role, bị coi là suy tàn.',
      ],
    },
    {
      name: 'Phạm tội',
      items: [
        'Tộc nhân phạm tội, gia chủ bao che.',
        'Tham ô, buôn lậu, mua quan bán chức.',
        'Cấu kết nội gián, phạm thượng.',
      ],
    },
    {
      name: 'Nội loạn',
      items: [
        'Anh em tranh đoạt gia sản, gia chủ bị lật.',
        'Tộc nhân bỏ đi theo gia tộc khác.',
      ],
    },
    {
      name: 'Thất sủng',
      items: [
        'Mất ân sủng của Hoàng đế (bị khiển trách trước triều).',
        'Hoàng hậu của gia tộc bị phế.',
      ],
    },
    {
      name: 'Mưu phản',
      items: [
        'Cấu kết ngoại bang, mưu hại hoàng thất.',
        'Nuôi tư binh lén (xem quy định riêng).',
      ],
    },
  ],
  privateArmy: [
    'Tư binh luôn là bí mật. Triều đình không công nhận.',
    'Phải có mạch role che giấu hợp lý: nơi luyện binh, nguồn lương, nguồn vũ khí, ai biết ai không biết.',
    'Không được dùng thông tin ngoài luồng (không có trong mạch role) để né điều tra, và người điều tra cũng không được dùng thông tin ngoài luồng để buộc tội. Cần có manh mối RP (có người nhìn thấy, có thư từ, có sổ sách).',
    'Bị phát hiện bằng mạch role: coi là mưu phản. Mức phạt từ giáng nhiều bậc đến Tịch Tộc, tùy quy mô và ý đồ.',
    'Gia tộc cấp càng cao, bị phát hiện càng nặng vì được kỳ vọng càng nhiều.',
  ],
  levels: [
    { name: 'Khiển trách', color: '#e6cc98', desc: 'Cảnh cáo, ghi vào Tộc Phổ nhưng giữ cấp. Dùng khi vi phạm nhẹ.' },
    { name: 'Giáng một bậc', color: '#e0b07a', desc: 'Mất 1 cấp và quyền lợi cấp trên. Dùng khi vi phạm vừa hoặc suy yếu rõ.' },
    { name: 'Giáng hai bậc trở lên', color: '#dd9178', desc: 'Dùng khi phạm tội nặng hoặc suy yếu nghiêm trọng.' },
    { name: 'Tước Tộc', color: '#dc787e', desc: 'Xóa phẩm cấp, gia tộc về hàng Bình dân. Dùng khi phạm trọng tội nhưng chưa đến mức tru di.' },
    { name: 'Tịch Tộc', color: '#cf5c68', desc: 'Xóa tên khỏi Tộc Phổ, toàn bộ gia sản sung công. Dùng khi mưu phản, đại nghịch. Chỉ Hoàng đế ban chiếu.' },
  ],
  process: [
    'Có người tố cáo hoặc quan chức phát hiện, trong mạch role.',
    'Điều tra bằng mạch role đã xuất hiện trước đó.',
    'Giáng 1 bậc trở xuống: Tộc Phổ Viện quyết.',
    'Giáng từ 2 bậc trở lên, Tước Tộc: cần chiếu chỉ Hoàng đế.',
    'Tịch Tộc: Hoàng đế ban chiếu, công bố toàn group.',
    'Gia tộc có quyền "Kháng Cáo" qua một bài đăng, kèm chứng cứ trong bài đăng ấy.',
  ],
  recovery: [
    'Gia tộc bị giáng có thể thăng lại, theo quy trình thăng cấp thông thường.',
    'Lập công chuộc tội (dẹp loạn, cứu giá, hiến tài sản) có thể rút ngắn.',
    'Tước Tộc: lập lại sau khi tua mạch role, bắt đầu từ Chính ngũ phẩm.',
    'Tịch Tộc: không khôi phục. Người sống sót có thể lập gia tộc mới (đổi họ, Chính ngũ phẩm).',
  ],
  collectiveLiability: [
    'Tộc nhân phạm tội nhẹ: chỉ người phạm chịu phạt.',
    'Phạm trọng tội: liên đới gia chủ.',
    'Tịch Tộc: liên đới toàn tộc, trừ người đã tách tộc hoặc đã tố cáo.',
  ],
};

export const TOC_PHO_VIEN_DATA = {
  intro: [
    'Tộc Phổ Viện là cơ quan quản lý toàn bộ gia tộc trong thiên hạ (không gồm tông thất). Trực thuộc Lễ Bộ, khi cần thì tâu thẳng lên Hoàng đế.',
    'Cơ quan này giữ Tộc Phổ: cuốn sổ ghi tên, phẩm cấp, lịch sử mọi gia tộc. Gia tộc nào không có tên trong Tộc Phổ thì không được triều đình công nhận.',
  ],
  positions: [
    { title: 'Tộc Phổ Viện Chính Khanh', rank: 'Chính tam phẩm', desc: 'Người đứng đầu. Quyết định chung, chủ trì phiên họp, ký xác nhận thăng giáng.' },
    { title: 'Tộc Phổ Viện Thiếu Khanh', rank: 'Tòng tam phẩm', desc: 'Phó Chính Khanh. Thay mặt khi Chính Khanh vắng, phụ trách kháng cáo.' },
    { title: 'Tộc Phổ Sử', rank: 'Chính tứ phẩm', desc: 'Ghi chép Tộc Phổ: sinh, tử, hôn, thăng, giáng. Giữ sổ gốc.' },
    { title: 'Thẩm Hạch Sử', rank: 'Tòng tứ phẩm', desc: 'Thẩm tra thăng cấp, kiểm chứng điều kiện Quyền, Tài, Danh của từng gia tộc.' },
    { title: 'Điều Tra Sử', rank: 'Tòng tứ phẩm', desc: 'Điều tra khi có tố cáo: tìm manh mối, lấy lời khai, báo kết quả.' },
    { title: 'Thư Lại', rank: 'Chính ngũ phẩm', desc: 'Giữ hồ sơ, soạn tấu thỉnh, chuyển công văn.' },
  ],
  powers: [
    {
      name: 'Ghi chép',
      items: ['Ghi tên gia tộc mới vào Tộc Phổ.', 'Ghi mọi thay đổi: thăng, giáng, hôn nhân, người nối dõi.'],
    },
    {
      name: 'Thăng cấp',
      items: [
        'Xét duyệt Tấu Thỉnh Thăng Cấp.',
        'Tộc Phổ Viện quyết thăng đến Chính tam phẩm.',
        'Từ Chính nhị phẩm trở lên: cần quan lớn bảo cử; từ Tòng nhất phẩm cần chiếu chỉ Hoàng đế (Viện chỉ trình tấu).',
      ],
    },
    {
      name: 'Giáng cấp',
      items: [
        'Điều tra và quyết định khiển trách, giáng một bậc.',
        'Giáng từ hai bậc, Tước Tộc, Tịch Tộc: Viện soạn tấu, Hoàng đế quyết.',
      ],
    },
    {
      name: 'Kháng cáo',
      items: [
        'Tiếp nhận kháng cáo, xem xét lại trong một chương cốt truyện.',
        'Thiếu Khanh phụ trách. Nếu Viện đã quyết mà kháng cáo bị bác, có thể tâu lên Hoàng đế.',
      ],
    },
    {
      name: 'Hôn nhân',
      items: [
        'Xác nhận hôn sự giữa gia tộc cách từ hai bậc trở lên khi có chủ hôn hoặc chiếu chỉ.',
        'Ghi hôn thư vào Tộc Phổ.',
      ],
    },
    {
      name: 'Giám sát',
      items: [
        'Kiểm tra gia tộc có dùng đồ vật, trang phục vượt phẩm.',
        'Theo dõi dấu hiệu nuôi tư binh khi có manh mối trong mạch role.',
      ],
    },
  ],
  workflow: [
    'Tiếp nhận: Thư Lại nhận tấu thỉnh hoặc đơn tố cáo.',
    'Thẩm tra: Thẩm Hạch Sử hoặc Điều Tra Sử tra xét bằng mạch role đã diễn ra.',
    'Họp Viện: Chính Khanh, Thiếu Khanh và các Sử cùng bàn, nghe lời khai.',
    'Quyết định: Chính Khanh ký, Tộc Phổ Sử ghi vào sổ.',
    'Công bố: đăng thông báo toàn group, đồng thời gửi gia tộc liên quan. (Mỗi vụ việc xử lý trong 1–2 bài đăng, không kéo dài vô hạn.)',
  ],
  rules: [
    { name: 'Tị hiềm', desc: 'Viện quan có gia tộc bị xét, hoặc có quan hệ thân thiết (hôn nhân, thù oán) phải bỏ qua vụ việc đó, nhường người khác.' },
    { name: 'Liêm chính', desc: 'Nhận hối lộ, bao che, làm giả hồ sơ: bị cách chức, giáng cấp, tùy mức độ. Bị tố cáo qua Ngự Sử Đài (cơ quan giám sát quan lại).' },
    { name: 'Bí mật', desc: 'Nội dung điều tra chưa kết luận không được tiết lộ. Chỉ công bố khi có quyết định cuối.' },
    { name: 'Không được làm Tộc trưởng', desc: 'Người giữ chức Chính Khanh, Thiếu Khanh không đồng thời làm tộc trưởng một gia tộc. Các Sử, Thư Lại có thể có gia tộc nhưng phải tuân tị hiềm.' },
    { name: 'Vai trò khi thiếu người', desc: 'Chưa có người chơi giữ chức nào thì quản trị viên đảm nhận qua nhân vật phụ, đến khi có người nhận.' },
  ],
  join: [
    'Do Lễ Bộ Thượng thư tiến cử hoặc Hoàng đế bổ nhiệm.',
    'Nhân vật phải có học thức, thanh danh tốt, không dính án.',
  ],
};

export const HAN_MUC_QUAN_VIEN_DATA = {
  tiers: [
    {
      tierName: 'Đại gia tộc',
      accent: '#e6cc98',
      families: [
        {
          name: 'Quốc Tộc Thế Gia',
          grade: 'Chính nhất phẩm',
          max: 'Tối đa 6 người',
          note: '',
          slots: ['1 Chính nhất phẩm', '1 Chính nhị phẩm', '1 Chính tam phẩm', '1 Chính tứ phẩm', '1 Chính lục phẩm', '1 Chính bát phẩm'],
        },
        {
          name: 'Công Huân Thế Tộc',
          grade: 'Tòng nhất phẩm',
          max: 'Tối đa 5 người',
          note: 'Ưu tiên võ quan',
          slots: ['1 Tòng nhất phẩm', '1 Tòng nhị phẩm', '1 Tòng tam phẩm', '1 Tòng ngũ phẩm', '1 Tòng thất phẩm'],
        },
        {
          name: 'Danh Môn Vọng Tộc',
          grade: 'Chính nhị phẩm',
          max: 'Tối đa 5 người',
          note: '',
          slots: ['1 Chính nhị phẩm', '1 Tòng tam phẩm', '1 Chính ngũ phẩm', '1 Chính lục phẩm', '1 Chính bát phẩm'],
        },
      ],
    },
    {
      tierName: 'Trung gia tộc',
      accent: '#8ec4a8',
      families: [
        {
          name: 'Hoàng Thương Đại Tộc',
          grade: 'Tòng nhị phẩm',
          max: 'Tối đa 3 người',
          note: '',
          slots: ['1 Chính tứ phẩm', '1 Chính lục phẩm', '1 Chính bát phẩm'],
        },
        {
          name: 'Thư Hương Thế Gia',
          grade: 'Chính tam phẩm',
          max: 'Tối đa 4 người',
          note: 'Ưu tiên văn quan',
          slots: ['1 Tòng tam phẩm', '1 Chính ngũ phẩm', '1 Chính lục phẩm', '1 Chính bát phẩm'],
        },
        {
          name: 'Địa Phương Hào Tộc',
          grade: 'Tòng tam phẩm',
          max: 'Tối đa 3 người',
          note: 'Ưu tiên quan địa phương',
          slots: ['1 Chính lục phẩm', '1 Chính thất phẩm', '1 Tòng bát phẩm'],
        },
      ],
    },
    {
      tierName: 'Tiểu gia tộc',
      accent: '#9cc8e2',
      families: [
        {
          name: 'Danh Thương Tân Tộc',
          grade: 'Chính tứ phẩm',
          max: 'Tối đa 2 người',
          note: '',
          slots: ['1 Chính thất phẩm', '1 Chính cửu phẩm'],
        },
        {
          name: 'Tiểu Môn Lương Hộ',
          grade: 'Tòng tứ phẩm',
          max: 'Tối đa 2 người',
          note: '',
          slots: ['1 Tòng bát phẩm', '1 Chính cửu phẩm'],
        },
        {
          name: 'Hàn Môn Bình Tộc',
          grade: 'Chính ngũ phẩm',
          max: 'Tối đa 1 người',
          note: '',
          slots: ['1 Tòng cửu phẩm'],
        },
      ],
    },
  ],
  rules: [
    'Hạn mức là TỐI ĐA, không bắt buộc phải đủ.',
    'Mỗi vị trí dành cho một người. Có thể dùng vị trí để bổ nhiệm người có phẩm THẤP HƠN hoặc BẰNG, không được cao hơn.',
    'Mỗi người chỉ giữ một chức.',
    'Tối đa 2 người của một gia tộc cùng một cơ quan. Cha con, anh em ruột không cùng đứng đầu một cơ quan. (Ví dụ: Cha làm Lễ Bộ Thượng thư thì con không được phép làm Lễ Bộ Thị lang.)',
    'Quan viên Vương phủ và Đông cung tính vào hạn mức gia tộc như quan thường.',
    'Chức vinh dự (Tam công, Tam cô, Tam Sư Đông cung) chỉ Đại gia tộc mới được giữ.',
  ],
  ngoaiThich: [
    'Gia tộc có người làm Hoàng hậu: thêm 2 vị trí, phẩm tối đa Chính tam phẩm.',
    'Gia tộc có phi vị từ Tứ phẩm trở lên: thêm 1 vị trí, phẩm tối đa Chính tứ phẩm.',
    'Mất ân sủng khi Hoàng hậu, phi tần bị phế hoặc qua đời mà gia tộc không còn người nối.',
  ],
  dacAn: [
    'Hoàng đế có thể ban thêm tối đa 1 vị trí vượt hạn mức, ghi rõ "Đặc ân" trong Tộc Phổ.',
    'Mất khi quan viên đó bị cách hoặc qua đời.',
  ],
  onChange: [
    'Gia tộc thăng cấp: hạn mức mới có hiệu lực từ lúc được duyệt.',
    'Gia tộc bị giáng cấp: quan viên vượt hạn mức phải từ chức, điều chuyển hoặc bị cách trong mạch role.',
    'Gia tộc bị Tước Tộc, Tịch Tộc: toàn bộ quan viên bị cách chức.',
  ],
  supervisor: 'Tộc Phổ Viện phối hợp Lại Bộ kiểm tra hạn mức. Gia tộc cố tình vượt hạn mức bị khiển trách hoặc giáng cấp.',
};

/* Bảng tổng hợp nhanh đặt bên dưới từng mục cho dễ tra cứu */
export const GIA_TOC_MASTER_TABLE = [
  { grade: 'Chính nhất phẩm', tier: 'Đại', name: 'Quốc Tộc Thế Gia', color: '#c9a66b', perk: 'Phong Hầu, dự triều hội, Quốc Tử Giám, liên hôn hoàng thất', maxQuan: '6 (cao nhất C1)', approve: 'Hoàng đế phê chuẩn' },
  { grade: 'Tòng nhất phẩm', tier: 'Đại', name: 'Công Huân Thế Tộc', color: '#d49d6a', perk: 'Phong Bá, ưu tiên nhập quân, ban ruộng', maxQuan: '5 (cao nhất T1 · võ)', approve: 'Chiếu chỉ Hoàng đế' },
  { grade: 'Chính nhị phẩm', tier: 'Đại', name: 'Danh Môn Vọng Tộc', color: '#d87e85', perk: 'Tiến cử quan trường, hưởng ân tứ quốc lễ', maxQuan: '5 (cao nhất C2)', approve: 'Quan lớn bảo cử + Viện' },
  { grade: 'Tòng nhị phẩm', tier: 'Trung', name: 'Hoàng Thương Đại Tộc', color: '#e0b872', perk: 'Hoàng Thương Lệnh, dự quốc yến, con cháu thi cử', maxQuan: '3 (cao nhất C4)', approve: 'Quan lớn bảo cử + Viện' },
  { grade: 'Chính tam phẩm', tier: 'Trung', name: 'Thư Hương Thế Gia', color: '#7ab59c', perk: 'Dạy con em quan lại, tiến cử Hàn Lâm Viện', maxQuan: '4 (cao nhất T3 · văn)', approve: 'Quan lớn bảo cử + Viện' },
  { grade: 'Tòng tam phẩm', tier: 'Trung', name: 'Địa Phương Hào Tộc', color: '#8cc0a4', perk: 'Cử lý trưởng / hương trưởng, lập tư thục', maxQuan: '3 (cao nhất C6 · địa phương)', approve: 'Tộc Phổ Viện duyệt' },
  { grade: 'Chính tứ phẩm', tier: 'Tiểu', name: 'Danh Thương Tân Tộc', color: '#7da8c9', perk: 'Mở cửa hiệu lớn, thông thương liên tỉnh', maxQuan: '2 (cao nhất C7)', approve: 'Tộc Phổ Viện duyệt' },
  { grade: 'Tòng tứ phẩm', tier: 'Tiểu', name: 'Tiểu Môn Lương Hộ', color: '#95b6cf', perk: 'Dự thi tuyển, vào tộc học địa phương', maxQuan: '2 (cao nhất T8)', approve: 'Tộc Phổ Viện duyệt' },
  { grade: 'Chính ngũ phẩm', tier: 'Tiểu', name: 'Hàn Môn Bình Tộc', color: '#a8a293', perk: 'Đăng ký Tộc Phổ, lập nghiệp, đi thi', maxQuan: '1 (cao nhất T9)', approve: 'Tộc Phổ Viện ghi sổ' },
];

export const THANG_CAP_SUMMARY_TABLE = [
  { target: 'Chính ngũ phẩm', quyen: 'Gốc gác rõ ràng', tai: '—', danh: 'Bài họp mặt / debut', approve: 'Tộc Phổ Viện' },
  { target: 'Tòng tứ phẩm', quyen: 'Chức nhỏ / nghề có tiếng', tai: 'Có sản nghiệp riêng', danh: 'Kết giao người ngoài tộc', approve: 'Tộc Phổ Viện' },
  { target: 'Chính tứ phẩm', quyen: 'Kết giao quan lại', tai: 'Cửa hiệu / thương hội lớn', danh: 'Bài đánh bóng tên tuổi', approve: 'Tộc Phổ Viện' },
  { target: 'Tòng tam phẩm', quyen: 'Hương trưởng / Lý trưởng', tai: 'Ruộng đất, nhân công lớn', danh: 'Có tiếng nói trong vùng', approve: 'Tộc Phổ Viện' },
  { target: 'Chính tam phẩm', quyen: 'Quan từ ngũ phẩm trở lên', tai: 'Đủ nuôi học đường', danh: 'Đỗ đại khoa / học đường nổi tiếng', approve: 'Quan lớn bảo cử + Viện' },
  { target: 'Tòng nhị phẩm', quyen: 'Có người bảo hộ trong triều', tai: 'Độc quyền 1 ngành', danh: 'Uy tín thương trường rộng khắp', approve: 'Quan lớn bảo cử + Viện' },
  { target: 'Chính nhị phẩm', quyen: 'Quan từ tam phẩm trở lên', tai: 'Sản nghiệp vững chắc', danh: 'Nhiều đời nổi tiếng sĩ lâm', approve: 'Quan lớn bảo cử + Viện' },
  { target: 'Tòng nhất phẩm', quyen: 'Lập đại công (dẹp loạn, cứu giá)', tai: '—', danh: 'Tuyên dương trước triều', approve: 'Chiếu chỉ Hoàng đế' },
  { target: 'Chính nhất phẩm', quyen: 'Nhiều đời giữ trọng trách', tai: 'Giàu có khó đo', danh: 'Vang danh khắp nước (đại sự kiện)', approve: 'Hoàng đế phê chuẩn' },
];

export const GIANG_CAP_SUMMARY_TABLE = [
  { level: 'Khiển trách', color: '#e6cc98', effect: 'Cảnh cáo, ghi Tộc Phổ, giữ nguyên cấp', authority: 'Tộc Phổ Viện', liability: 'Cá nhân vi phạm nhẹ', recovery: 'Không cần thăng lại' },
  { level: 'Giáng 1 bậc', color: '#e0b07a', effect: 'Mất 1 cấp & quyền lợi cấp trên', authority: 'Tộc Phổ Viện', liability: 'Liên đới gia chủ nếu nặng', recovery: 'Thăng lại theo quy trình' },
  { level: 'Giáng ≥ 2 bậc', color: '#dd9178', effect: 'Giáng nhiều bậc, cắt giảm hạn mức quan', authority: 'Chiếu chỉ Hoàng đế', liability: 'Liên đới gia chủ', recovery: 'Thăng lại (lập công rút ngắn)' },
  { level: 'Tước Tộc', color: '#dc787e', effect: 'Về hàng Bình dân, cách chức toàn bộ quan', authority: 'Chiếu chỉ Hoàng đế', liability: 'Gia chủ & quan viên tộc', recovery: 'Lập lại sau tua từ Chính ngũ phẩm' },
  { level: 'Tịch Tộc', color: '#cf5c68', effect: 'Xóa khỏi Tộc Phổ, sung công toàn bộ gia sản', authority: 'Chiếu chỉ Hoàng đế (công bố toàn group)', liability: 'Toàn tộc (trừ người tách tộc / tố cáo)', recovery: 'Không khôi phục (chỉ đổi họ lập mới C5)' },
];

export const HAN_MUC_SUMMARY_TABLE = [
  { tier: 'Đại', name: 'Quốc Tộc Thế Gia (C1)', max: '6', highest: 'Chính nhất phẩm', slots: '1 C1 · 1 C2 · 1 C3 · 1 C4 · 1 C6 · 1 C8', note: 'Được giữ Tam công / Tam cô / Tam Sư' },
  { tier: 'Đại', name: 'Công Huân Thế Tộc (T1)', max: '5', highest: 'Tòng nhất phẩm', slots: '1 T1 · 1 T2 · 1 T3 · 1 T5 · 1 T7', note: 'Ưu tiên võ quan · Được giữ chức vinh dự' },
  { tier: 'Đại', name: 'Danh Môn Vọng Tộc (C2)', max: '5', highest: 'Chính nhị phẩm', slots: '1 C2 · 1 T3 · 1 C5 · 1 C6 · 1 C8', note: 'Được giữ chức vinh dự' },
  { tier: 'Trung', name: 'Hoàng Thương Đại Tộc (T2)', max: '3', highest: 'Chính tứ phẩm', slots: '1 C4 · 1 C6 · 1 C8', note: '—' },
  { tier: 'Trung', name: 'Thư Hương Thế Gia (C3)', max: '4', highest: 'Tòng tam phẩm', slots: '1 T3 · 1 C5 · 1 C6 · 1 C8', note: 'Ưu tiên văn quan' },
  { tier: 'Trung', name: 'Địa Phương Hào Tộc (T3)', max: '3', highest: 'Chính lục phẩm', slots: '1 C6 · 1 C7 · 1 T8', note: 'Ưu tiên quan địa phương' },
  { tier: 'Tiểu', name: 'Danh Thương Tân Tộc (C4)', max: '2', highest: 'Chính thất phẩm', slots: '1 C7 · 1 C9', note: '—' },
  { tier: 'Tiểu', name: 'Tiểu Môn Lương Hộ (T4)', max: '2', highest: 'Tòng bát phẩm', slots: '1 T8 · 1 C9', note: '—' },
  { tier: 'Tiểu', name: 'Hàn Môn Bình Tộc (C5)', max: '1', highest: 'Tòng cửu phẩm', slots: '1 T9', note: '—' },
];

