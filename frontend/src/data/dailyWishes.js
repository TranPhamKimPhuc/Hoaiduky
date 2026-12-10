// 30 câu cổ phong: chúc phúc bình an, lời nhắc nhở từ Kinh điển, Luận Ngữ, Thái Căn Đàm và ca dao cổ phong.
// Không trùng lặp - mỗi ngày random 1 câu, xoay hết 30 ngày mới lặp chu kỳ mới.
export const DAILY_WISHES = [
  '“Tâm tĩnh tự nhiên lương.” — Giữa chốn bụi hồng, giữ lòng an tĩnh ắt thấy gió mát trăng thanh.',
  '“Tri túc thường lạc.” — Biết đủ lòng thường vui, nguyện hôm nay của người nhẹ nhõm bình an.',
  '“Quân tử thản đãng đãng.” (Luận Ngữ) — Lòng ngay thẳng thì sớm tối đều thênh thang, tự tại.',
  '“Thượng thiện nhược thủy.” (Đạo Đức Kinh) — Mềm mại như nước mà chẳng tranh, vạn sự tự khắc thuận hòa.',
  '“Học nhi thời tập chi, bất diệc duyệt hồ.” (Luận Ngữ) — Mỗi ngày gom một chút tinh tấn, lòng ắt sinh hỷ lạc.',
  '“Nhược vô nhàn sự quải tâm đầu, tiện thị nhân gian hảo thời tiết.” — Lòng không vướng bận, ngày nào cũng là tiết đẹp nhân gian.',
  '“Dục tốc tắc bất đạt.” (Luận Ngữ) — Chớ vội vã đường xa, cứ thong dong từng bước mà đi.',
  '“Nhất niệm thanh tịnh, nhất niệm bình an.” — Giữ một niệm sáng trong, trọn ngày đều đượm phúc lành.',
  '“Sủng nhục bất kinh, khán đình tiền hoa khai hoa lạc.” (Thái Căn Đàm) — Thản nhiên nhìn hoa trước sân nở rồi tàn, lòng chẳng gợn sóng.',
  '“Kỷ sở bất dục, vật thi ư nhân.” (Luận Ngữ) — Giữ lòng nhân hậu đãi người, phúc đức tự nhiên theo bước.',
  '“Đạm bạc dĩ minh chí, ninh tĩnh dĩ trí viễn.” — Đạm bạc để sáng chí, tĩnh lặng để đi đường dài.',
  '“Bầu ơi thương lấy bí cùng…” — Giữ lấy tấm lòng ấm áp với đời, đời ắt dịu dàng với người.',
  '“Hành đáo thủy cùng xứ, tọa khán vân khởi thời.” (Vương Duy) — Đi đến tận nguồn nước, ngồi lặng ngắm mây bay.',
  '“Ôn cố nhi tri tân.” (Luận Ngữ) — Ngoái nhìn chuyện cũ để thấu lẽ mới, hôm nay ắt thêm phần vững chãi.',
  '“Tâm an tắc quốc độ an.” — Chỉ cần cõi lòng yên ổn, đi tới phương trời nào cũng là chốn bình an.',
  '“Chớ thấy sóng cả mà ngã tay chèo.” — Vững tâm qua ngày gió lớn, phía trước nhất định trời quang mây tạnh.',
  '“Vạn vật tĩnh quan giai tự đắc.” — Lặng ngắm cỏ cây sông núi, thấy lòng tự nhiên thong thả, đủ đầy.',
  '“Hòa nhi bất đồng.” (Luận Ngữ) — Ôn hòa với thế gian mà vẫn giữ trọn bản sắc thanh cao của riêng mình.',
  '“Bất dĩ vật hỷ, bất dĩ kỷ bi.” (Phạm Trọng Yêm) — Chẳng vì được mất mà rối lòng, giữ tâm quân bình qua năm tháng.',
  '“Nguyệt đáo thiên tâm xứ, phong lai thủy diện thời.” — Trăng lên đỉnh trời, gió lướt mặt nước; chúc người một ngày thanh khiết như thơ.',
  '“Nhất nhật tam tỉnh ngô thân.” (Luận Ngữ) — Mỗi ngày dừng lại soi lòng một chút, sống trọn vẹn và không thẹn với mình.',
  '“Còn non còn nước còn dài…” — Đường đời còn rộng, chớ quên chăm sóc thân tâm luôn khỏe mạnh bình an.',
  '“Tĩnh tọa thường tư kỷ quá, nhàn đàm mạc luận nhân phi.” — Ngồi yên ngẫm lại mình, chuyện trò giữ lời êm, lòng khắc thanh thản.',
  '“Khứ lưu vô ý, mạn tùy thiên ngoại vân quyển vân thư.” (Thái Căn Đàm) — Tùy duyên ngắm mây ngoài trời cuốn rồi tan, lòng chẳng nặng ưu tư.',
  '“Nhân bất tri nhi bất uẩn, bất diệc quân tử hồ.” (Luận Ngữ) — Người chưa hiểu cũng chẳng phiền lòng, giữ mãi phong thái ung dung.',
  '“Gió đưa cành trúc la đà…” — Chúc người một ngày êm ả như tiếng chuông sớm, lòng nhẹ tựa khói sương.',
  '“Xuân hữu bách hoa thu hữu nguyệt.” — Xuân có trăm hoa, thu có ánh trăng; mong người luôn nhận ra vẻ đẹp dịu dàng của hôm nay.',
  '“Thiện giả ngô thiện chi.” (Đạo Đức Kinh) — Lấy điều lành làm gốc, sớm tối đều được mây lành che chở.',
  '“Tuế nguyệt tĩnh hảo, hiện thế an ổn.” — Nguyện năm tháng lặng êm, hiện tại bình an, vạn điều như ý.',
  '“Trường lạc vị ương, tuế nguyệt bình an.” — Chúc người niềm vui dài lâu chẳng dứt, đi qua bao mùa vẫn trọn vẹn an nhiên.',
];

const STORAGE_KEY = 'nhatky_gha_daily_wish_v3';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayWish(date = new Date()) {
  const today = getTodayKey(date);
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && saved.date === today && typeof saved.index === 'number') {
      return DAILY_WISHES[saved.index] || DAILY_WISHES[0];
    }

    let queue = Array.isArray(saved?.queue) ? saved.queue : [];
    if (!queue.length) {
      const indices = DAILY_WISHES.map((_, i) => i);
      queue = shuffle(indices);
      if (saved && queue[0] === saved.index && queue.length > 1) {
        [queue[0], queue[queue.length - 1]] = [queue[queue.length - 1], queue[0]];
      }
    }

    const [index, ...rest] = queue;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: today, index, queue: rest }));
    return DAILY_WISHES[index];
  } catch {
    const dayNum = Math.floor(date.getTime() / 86400000);
    return DAILY_WISHES[dayNum % DAILY_WISHES.length];
  }
}
