import { useEffect, useState } from 'react';
import {
  CAREER_PLAN_STAGES,
  CAREER_SUMMARY_TABLE,
  CHARACTER_PROFILE,
} from '../data/viemQuocCharacterData.js';
import {
  EMPTY_SCRIPT_TEMPLATE,
  HI_KICH_TAGS,
  INITIAL_SAMPLE_SCRIPTS,
} from '../data/viemQuocTichTanHienData.js';
import './ViemQuocQuyQuoc.css';

const PLAN_STORAGE_KEY = 'viem_quoc_hy_trac_plan_v1';
const SCRIPTS_STORAGE_KEY = 'viem_quoc_tich_tan_hien_scripts_v1';

const PERSONAS = [
  { id: 'hy-trac', label: 'Vương Hy Trác' },
  { id: 'tich-tan-hien', label: 'Tích Tân Hiên' },
];

const SUB_TABS_BY_PERSONA = {
  'hy-trac': [
    { id: 'ho-so', label: 'Hồ sơ Nhân vật' },
    { id: 'ke-hoach', label: 'Kế hoạch: Hình Bộ Thượng Thư (C2)' },
  ],
  'tich-tan-hien': [
    { id: 'thu-kho', label: 'Thư khố Hí kịch' },
    { id: 'ban-in', label: 'Bản in ấn Hí kịch' },
  ],
};

function formatPrintedScript(s) {
  return [
    `━━━━━━━━━ 【 TÍCH TÂN HIÊN · KHẮC BẢN 】 ━━━━━━━━━`,
    `✦ HÍ MỤC: ${s.title || '(Chưa đặt tên)'}`,
    `✦ THỂ LOẠI: ${(s.tags || []).join(' · ') || '—'}`,
    `✦ BÚT DANH: ${s.penName || 'Tích Tân Hiên Chủ Nhân'}   |   ${s.chapter || ''}`,
    `✦ ẤN HÀNH: ${s.printDate || ''} · ${s.venue || ''} (${s.secrecy || 'Lưu hành kín'})`,
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    `【 KHAI TRƯỜNG TỪ 】`,
    s.openingVerse || '(Chưa điền)',
    ``,
    `【 NHÂN VẬT BIỂU 】`,
    s.roles || '(Chưa điền)',
    ``,
    `【 CẢNH TRÍ & ĐẠO CỤ 】`,
    s.setting || '(Chưa điền)',
    ``,
    `【 CHÍNH VĂN 】`,
    s.spoken ? `▸ Bạch (Lời thoại / Dẫn):\n${s.spoken}` : '',
    s.sung ? `\n▸ Xướng (Lời ca):\n${s.sung}` : '',
    s.stageAction ? `\n▸ Khoa (Động tác sân khấu):\n${s.stageAction}` : '',
    ``,
    `【 VÃN TỪ · HẠ TRƯỜNG THI 】`,
    s.closingVerse || '(Chưa điền)',
    `━━━━━━━━━━━ 【 TÍCH TÂN ẤN · 惜薪 】 ━━━━━━━━━━━`,
  ]
    .filter((line) => line !== null && line !== undefined)
    .join('\n');
}

export default function ViemQuocCharacter() {
  const [personaId, setPersonaId] = useState('hy-trac');
  const [subTab, setSubTab] = useState('ke-hoach');

  // Checklist Vương Hy Trác
  const [checkedMap, setCheckedMap] = useState(() => {
    try {
      const raw = localStorage.getItem(PLAN_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Thư khố hí kịch Tích Tân Hiên
  const [scripts, setScripts] = useState(() => {
    try {
      const raw = localStorage.getItem(SCRIPTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : INITIAL_SAMPLE_SCRIPTS;
    } catch {
      return INITIAL_SAMPLE_SCRIPTS;
    }
  });
  const [selectedTag, setSelectedTag] = useState('Tất cả');
  const [draft, setDraft] = useState(() => ({ ...EMPTY_SCRIPT_TEMPLATE }));
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore
    }
  }, [checkedMap]);

  useEffect(() => {
    try {
      localStorage.setItem(SCRIPTS_STORAGE_KEY, JSON.stringify(scripts));
    } catch {
      // ignore
    }
  }, [scripts]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  const handleSelectPersona = (nextId) => {
    setPersonaId(nextId);
    const nextTabs = SUB_TABS_BY_PERSONA[nextId];
    if (nextTabs && nextTabs.length > 0) {
      setSubTab(nextTabs[0].id);
    }
  };

  const allTasks = CAREER_PLAN_STAGES.flatMap((s) => s.tasks);
  const doneCount = allTasks.filter((t) => checkedMap[t.id]).length;
  const totalCount = allTasks.length;
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const toggleTask = (id) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Tích Tân Hiên handlers
  const filteredScripts =
    selectedTag === 'Tất cả'
      ? scripts
      : scripts.filter((sc) => (sc.tags || []).includes(selectedTag));

  const toggleDraftTag = (tag) => {
    setDraft((prev) => {
      const has = prev.tags.includes(tag);
      return {
        ...prev,
        tags: has ? prev.tags.filter((t) => t !== tag) : [...prev.tags, tag],
      };
    });
  };

  const handleSaveDraft = () => {
    if (!draft.title.trim()) {
      showToast('Vui lòng nhập Tên vở kịch (Hí mục) trước khi lưu.');
      return;
    }
    const id = draft.id || `script-${Date.now()}`;
    const saved = { ...draft, id };
    setScripts((prev) => {
      const exists = prev.some((s) => s.id === id);
      return exists ? prev.map((s) => (s.id === id ? saved : s)) : [saved, ...prev];
    });
    setDraft(saved);
    showToast('Đã lưu bản in vào Thư khố Tích Tân Hiên ✓');
  };

  const handleNewDraft = () => {
    setDraft({ ...EMPTY_SCRIPT_TEMPLATE });
    setSubTab('ban-in');
  };

  const handleEditScript = (sc) => {
    setDraft({ ...EMPTY_SCRIPT_TEMPLATE, ...sc });
    setSubTab('ban-in');
  };

  const handleDeleteScript = (id) => {
    setScripts((prev) => prev.filter((s) => s.id !== id));
    if (draft.id === id) setDraft({ ...EMPTY_SCRIPT_TEMPLATE });
    showToast('Đã xóa bản hí kịch khỏi Thư khố.');
  };

  const handleCopyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || 'Đã sao chép ✓');
    } catch {
      showToast('Không thể sao chép tự động — hãy bôi đen để copy.');
    }
  };

  const subTabs = SUB_TABS_BY_PERSONA[personaId] || [];

  return (
    <div className="vqq-shell">
      <header className="vqq-subbar">
        <div className="vqq-branches" role="tablist" aria-label="Bản thể nhân vật">
          {PERSONAS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={personaId === p.id}
              className={`vqq-branch-btn ${personaId === p.id ? 'is-active' : ''}`}
              onClick={() => handleSelectPersona(p.id)}
            >
              ✦ {p.label}
            </button>
          ))}
        </div>

        <div className="vqq-subtabs" role="tablist" aria-label="Mục nhân vật">
          {subTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={subTab === t.id}
              className={`vqq-stab ${subTab === t.id ? 'is-active' : ''}`}
              onClick={() => setSubTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      {toast && <div className="vqq-toast">{toast}</div>}

      <section className="vqq-panel">
        <div className="vqq-scroll">
          {/* ==================== BẢN THỂ 1: VƯƠNG HY TRÁC ==================== */}
          {personaId === 'hy-trac' && subTab === 'ho-so' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                {CHARACTER_PROFILE.summaryPills.map((p) => (
                  <div key={p.label} className="vqq-tldr-item">
                    <span>{p.label}</span>
                    <strong>{p.value}</strong>
                  </div>
                ))}
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Hồ sơ định danh</h3>
                    <div className="vqq-fam-grid">
                      <div className="vqq-fam-row">
                        <span>Danh</span>
                        <strong>{CHARACTER_PROFILE.name}</strong>
                      </div>
                      <div className="vqq-fam-row">
                        <span>Tuổi</span>
                        <strong>{CHARACTER_PROFILE.age}</strong>
                      </div>
                      <div className="vqq-fam-row">
                        <span>Nơi ở hiện tại</span>
                        <strong>{CHARACTER_PROFILE.residence}</strong>
                      </div>
                      <div className="vqq-fam-row">
                        <span>Mảng</span>
                        <strong>{CHARACTER_PROFILE.branch}</strong>
                      </div>
                      <div className="vqq-fam-row">
                        <span>Chức vụ</span>
                        <strong>{CHARACTER_PROFILE.title}</strong>
                      </div>
                      <div className="vqq-fam-row">
                        <span>Gia tộc</span>
                        <strong>{CHARACTER_PROFILE.clan}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Mục tiêu Quan trường & Bí mật</h3>
                    <p>✦ <strong>Đích đến:</strong> {CHARACTER_PROFILE.targetGoal}</p>
                    <p>✦ <strong>Chuẩn phục sức & tản quan:</strong> {CHARACTER_PROFILE.targetDetails}</p>
                    <p>✦ <strong>Bút danh ẩn:</strong> {CHARACTER_PROFILE.penName}</p>
                  </div>

                  {CHARACTER_PROFILE.risksAndAdvantages.map((blk) => (
                    <div key={blk.title} className="vqq-block" style={{ '--b-accent': blk.accent }}>
                      <h3>{blk.title}</h3>
                      {blk.items.map((it) => (
                        <p key={it}>✦ {it}</p>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#9cc8e2' }}>
                    <h3>Kịch bản & Tiểu sử nhân vật</h3>
                    {CHARACTER_PROFILE.bioParagraphs.map((para, i) => (
                      <p key={i} className="vqq-bio-para">{para}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {personaId === 'hy-trac' && subTab === 'ke-hoach' && (
            <div className="vqq-stack">
              <div className="vqq-progress-card">
                <div className="vqq-progress-head">
                  <div>
                    <span className="vqq-progress-kicker">LỘ TRÌNH THĂNG TIẾN · VƯƠNG HY TRÁC</span>
                    <h3>Mục tiêu: {CHARACTER_PROFILE.targetGoal}</h3>
                  </div>
                  <div className="vqq-progress-stat">
                    <strong>{doneCount}/{totalCount}</strong>
                    <span>{progressPct}% hoàn thành</span>
                  </div>
                </div>
                <div className="vqq-progress-bar">
                  <div className="vqq-progress-fill" style={{ width: `${progressPct}%` }} />
                </div>
                <p className="vqq-progress-sub">
                  {CHARACTER_PROFILE.targetDetails} · Tích chọn từng đầu việc để lưu tiến độ mạch role trên máy.
                </p>
              </div>

              <div className="vqq-garment-grid">
                {CAREER_PLAN_STAGES.map((stage) => {
                  const stageDone = stage.tasks.filter((t) => checkedMap[t.id]).length;
                  return (
                    <article key={stage.id} className="vqq-gcard" style={{ '--g-color': stage.color }}>
                      <div className="vqq-gcard-head">
                        <span className="vqq-gcard-dot" />
                        <h4>{stage.phase}: {stage.title}</h4>
                      </div>
                      <div className="vqq-gt-head" style={{ marginBottom: 6 }}>
                        <span className="vqq-badge is-gold">{stage.targetRank}</span>
                        <span className="vqq-badge is-soft">{stageDone}/{stage.tasks.length} xong</span>
                      </div>
                      <div className="vqq-checklist">
                        {stage.tasks.map((task) => {
                          const isDone = Boolean(checkedMap[task.id]);
                          return (
                            <label
                              key={task.id}
                              className={`vqq-check-item ${isDone ? 'is-done' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={isDone}
                                onChange={() => toggleTask(task.id)}
                              />
                              <span>{task.text}</span>
                            </label>
                          );
                        })}
                      </div>
                    </article>
                  );
                })}
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp kế hoạch đạt Chính nhị phẩm · Hình Bộ Thượng Thư</h3>
                  <span>Bám sát toàn bộ quy định Học đường, Khoa cử, Lục Bộ và Hạn mức Gia tộc Viêm Quốc</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Giai đoạn</th>
                        <th>Mốc phẩm / chức</th>
                        <th>Hành động cốt lõi trong mạch role</th>
                        <th>Điều kiện & Rủi ro cần giữ</th>
                        <th>Thành quả đạt được</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CAREER_SUMMARY_TABLE.map((row) => (
                        <tr key={row.stage}>
                          <td className="vqq-td-strong">{row.stage}</td>
                          <td className="vqq-td-strong">{row.rank}</td>
                          <td>{row.action}</td>
                          <td>{row.requirement}</td>
                          <td>{row.milestone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ==================== BẢN THỂ 2: TÍCH TÂN HIÊN ==================== */}
          {personaId === 'tich-tan-hien' && subTab === 'thu-kho' && (
            <div className="vqq-stack">
              {/* Đầu trang tối giản không đóng khung thừa */}
              <div className="tth-masthead">
                <div className="tth-mast-left">
                  <div className="tth-seal" aria-hidden="true">惜薪</div>
                  <div>
                    <h2 className="tth-title">Tích Tân Hiên <span>惜薪軒</span></h2>
                    <p className="tth-subtitle">
                      Mộc bản kín kinh thành · {scripts.length} bản khắc in
                    </p>
                  </div>
                </div>
                <button type="button" className="tth-primary-btn" onClick={handleNewDraft}>
                  + Khắc bản mới
                </button>
              </div>

              {/* Thanh lọc tag mảnh */}
              <div className="tth-filter-bar">
                {['Tất cả', ...HI_KICH_TAGS].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={`tth-filter-tab ${selectedTag === tag ? 'is-active' : ''}`}
                    onClick={() => setSelectedTag(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {filteredScripts.length === 0 ? (
                <div className="tth-empty">
                  <span className="tth-empty-hanzi" aria-hidden="true">戲</span>
                  <p>Chưa có bản khắc in</p>
                </div>
              ) : (
                <div className="tth-folio-grid">
                  {filteredScripts.map((sc) => (
                    <article key={sc.id} className="tth-folio-card">
                      <span className="tth-folio-watermark" aria-hidden="true">戲</span>
                      <div className="tth-folio-top">
                        <div>
                          <span className="tth-folio-chapter">
                            {sc.chapter || 'Khai quyển'} · {sc.secrecy || 'Lưu hành kín'}
                          </span>
                          <h3 className="tth-folio-title">{sc.title}</h3>
                        </div>
                        <span className="tth-mini-seal" aria-hidden="true">惜薪</span>
                      </div>

                      <div className="tth-folio-tags">
                        {(sc.tags || []).map((t) => (
                          <span key={t} className="tth-folio-tag">✦ {t}</span>
                        ))}
                      </div>

                      <blockquote className="tth-folio-verse">
                        {sc.openingVerse || '(Chưa có khai trường từ)'}
                      </blockquote>

                      <div className="tth-folio-foot">
                        <span className="tth-folio-meta">
                          {sc.printDate} · {sc.venue}
                        </span>
                        <div className="tth-folio-actions">
                          <button type="button" onClick={() => handleEditScript(sc)}>
                            Mở bản in
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopyText(formatPrintedScript(sc), 'Đã sao chép bản in hí kịch ✓')}
                          >
                            Sao chép
                          </button>
                          <button
                            type="button"
                            className="is-danger"
                            onClick={() => handleDeleteScript(sc.id)}
                          >
                            Xóa
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {personaId === 'tich-tan-hien' && subTab === 'ban-in' && (
            <div className="tth-studio-grid">
              {/* Cột trái: Trình soạn thảo tinh gọn, không đóng hộp nặng nề */}
              <div className="tth-composer">
                <div className="tth-comp-section">
                  <div className="tth-comp-head">
                    <span>I</span>
                    <h3>Ấn ký & Thể loại</h3>
                  </div>

                  <label className="tth-input-group">
                    <span>Hí mục (Tên vở kịch)</span>
                    <input
                      type="text"
                      className="tth-input-title"
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      placeholder="Nhập tên vở kịch… (VD: Phượng Đậu Cành Ngô)"
                    />
                  </label>

                  <div className="tth-input-group">
                    <span>Thể loại hí kịch</span>
                    <div className="tth-chip-row">
                      {HI_KICH_TAGS.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          className={`tth-chip ${draft.tags.includes(tag) ? 'is-active' : ''}`}
                          onClick={() => toggleDraftTag(tag)}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-form-row">
                    <label className="tth-input-group">
                      <span>Bút danh ấn hành</span>
                      <input
                        type="text"
                        value={draft.penName}
                        onChange={(e) => setDraft({ ...draft, penName: e.target.value })}
                      />
                    </label>
                    <label className="tth-input-group">
                      <span>Hồi · Chiết</span>
                      <input
                        type="text"
                        value={draft.chapter}
                        onChange={(e) => setDraft({ ...draft, chapter: e.target.value })}
                      />
                    </label>
                  </div>

                  <div className="vqq-form-row">
                    <label className="tth-input-group">
                      <span>Ngày khắc in</span>
                      <input
                        type="text"
                        value={draft.printDate}
                        onChange={(e) => setDraft({ ...draft, printDate: e.target.value })}
                      />
                    </label>
                    <label className="tth-input-group">
                      <span>Độ ẩn mật</span>
                      <select
                        value={draft.secrecy}
                        onChange={(e) => setDraft({ ...draft, secrecy: e.target.value })}
                      >
                        <option value="Lưu hành kín">Lưu hành kín</option>
                        <option value="Ẩn dụ triều cục">Ẩn dụ triều cục</option>
                        <option value="Tuyệt mật (giữ riêng)">Tuyệt mật (giữ riêng)</option>
                      </select>
                    </label>
                  </div>

                  <label className="tth-input-group">
                    <span>Nơi lưu truyền</span>
                    <input
                      type="text"
                      value={draft.venue}
                      onChange={(e) => setDraft({ ...draft, venue: e.target.value })}
                    />
                  </label>
                </div>

                <div className="tth-comp-section">
                  <div className="tth-comp-head">
                    <span>II</span>
                    <h3>Mở màn · Phân vai · Cảnh trí</h3>
                  </div>

                  <label className="tth-input-group">
                    <span>Khai trường từ (2–4 câu thơ mở màn)</span>
                    <textarea
                      rows={3}
                      value={draft.openingVerse}
                      onChange={(e) => setDraft({ ...draft, openingVerse: e.target.value })}
                      placeholder="Đề 2–4 câu thơ mở đầu định tông cho vở kịch…"
                    />
                  </label>

                  <label className="tth-input-group">
                    <span>Nhân vật biểu (Sinh · Đán · Tịnh · Sửu)</span>
                    <textarea
                      rows={4}
                      value={draft.roles}
                      onChange={(e) => setDraft({ ...draft, roles: e.target.value })}
                    />
                  </label>

                  <label className="tth-input-group">
                    <span>Cảnh trí · Thời khắc · Đạo cụ</span>
                    <textarea
                      rows={2}
                      value={draft.setting}
                      onChange={(e) => setDraft({ ...draft, setting: e.target.value })}
                      placeholder="Canh giờ, thời tiết, đạo cụ đặt trên sân khấu…"
                    />
                  </label>
                </div>

                <div className="tth-comp-section">
                  <div className="tth-comp-head">
                    <span>III</span>
                    <h3>Chính văn & Vãn từ</h3>
                  </div>

                  <label className="tth-input-group">
                    <span>Bạch · Lời thoại / Độc bạch</span>
                    <textarea
                      rows={4}
                      value={draft.spoken}
                      onChange={(e) => setDraft({ ...draft, spoken: e.target.value })}
                      placeholder="Lời thoại, độc bạch hoặc đối đáp nhân vật…"
                    />
                  </label>

                  <label className="tth-input-group">
                    <span>Xướng · Lời ca / Điệu khúc</span>
                    <textarea
                      rows={4}
                      value={draft.sung}
                      onChange={(e) => setDraft({ ...draft, sung: e.target.value })}
                      placeholder="Đoạn xướng từ (VD: Điệu Thanh Bình Nhạc, Lâm Giang Tiên)…"
                    />
                  </label>

                  <label className="tth-input-group">
                    <span>Khoa · Động tác sân khấu & Nhạc đệm</span>
                    <textarea
                      rows={2}
                      value={draft.stageAction}
                      onChange={(e) => setDraft({ ...draft, stageAction: e.target.value })}
                      placeholder="Tiếng trống canh, phất tay áo, ánh đèn…"
                    />
                  </label>

                  <label className="tth-input-group">
                    <span>Vãn từ · Hạ trường thi</span>
                    <textarea
                      rows={2}
                      value={draft.closingVerse}
                      onChange={(e) => setDraft({ ...draft, closingVerse: e.target.value })}
                      placeholder="2–4 câu thơ kết màn lắng đọng hoặc châm biếm…"
                    />
                  </label>
                </div>
              </div>

              {/* Cột phải: Bản khắc in mộc bản cố định (sticky) kèm thanh thao tác nhanh */}
              <div className="tth-preview-col">
                <div className="tth-preview-bar">
                  <span className="tth-preview-label">Bản khắc in xem trước</span>
                  <div className="tth-preview-actions">
                    <button type="button" className="tth-primary-btn" onClick={handleSaveDraft}>
                      ✦ Lưu Thư khố
                    </button>
                    <button
                      type="button"
                      className="tth-ghost-btn"
                      onClick={() => handleCopyText(formatPrintedScript(draft), 'Đã sao chép Bản in ấn Hí kịch ✓')}
                    >
                      Sao chép
                    </button>
                    <button type="button" className="tth-ghost-btn" onClick={handleNewDraft}>
                      Mới
                    </button>
                  </div>
                </div>

                <article className="tth-folio-sheet">
                  <div className="tth-sheet-inner">
                    <span className="tth-sheet-seal" aria-hidden="true">惜薪</span>

                    <header className="tth-sheet-header">
                      <span className="tth-sheet-kicker">TÍCH TÂN HIÊN · MỘC BẢN ẤN HÀNH</span>
                      <h2 className="tth-sheet-title">
                        {draft.title.trim() || 'Vô Đề Hí Khúc'}
                      </h2>
                      <div className="tth-sheet-ornament" aria-hidden="true">
                        <i /><span>✦</span><i />
                      </div>
                      <p className="tth-sheet-meta">
                        {draft.penName || 'Tích Tân Hiên Chủ Nhân'}
                        {' · '}
                        {draft.chapter || 'Hồi thứ nhất'}
                        {' · '}
                        <em>{draft.secrecy}</em>
                      </p>
                      {(draft.tags || []).length > 0 && (
                        <div className="tth-sheet-tags">
                          {draft.tags.map((t) => (
                            <span key={t}>✦ {t}</span>
                          ))}
                        </div>
                      )}
                    </header>

                    <div className="tth-sheet-body">
                      <section className="tth-sheet-sec">
                        <h4>Khai Trường Từ</h4>
                        <pre className="is-verse">
                          {draft.openingVerse.trim() || 'Chưa đề thơ mở màn…'}
                        </pre>
                      </section>

                      <section className="tth-sheet-sec">
                        <h4>Nhân Vật Biểu</h4>
                        <pre>{draft.roles.trim() || 'Chưa phân vai…'}</pre>
                      </section>

                      {draft.setting.trim() && (
                        <section className="tth-sheet-sec">
                          <h4>Cảnh Trí & Đạo Cụ</h4>
                          <pre>{draft.setting}</pre>
                        </section>
                      )}

                      <section className="tth-sheet-sec">
                        <h4>Chính Văn</h4>
                        {draft.spoken.trim() && (
                          <div className="tth-sheet-part">
                            <span>Bạch</span>
                            <pre>{draft.spoken}</pre>
                          </div>
                        )}
                        {draft.sung.trim() && (
                          <div className="tth-sheet-part">
                            <span>Xướng</span>
                            <pre className="is-verse">{draft.sung}</pre>
                          </div>
                        )}
                        {draft.stageAction.trim() && (
                          <div className="tth-sheet-part">
                            <span>Khoa</span>
                            <pre className="is-stage">{draft.stageAction}</pre>
                          </div>
                        )}
                        {!draft.spoken.trim() && !draft.sung.trim() && !draft.stageAction.trim() && (
                          <pre className="is-muted">Bạch · Xướng · Khoa sẽ hiện tại đây khi bạn viết…</pre>
                        )}
                      </section>

                      <section className="tth-sheet-sec">
                        <h4>Vãn Từ · Hạ Trường Thi</h4>
                        <pre className="is-verse">
                          {draft.closingVerse.trim() || 'Chưa đề thơ hạ màn…'}
                        </pre>
                      </section>
                    </div>

                    <footer className="tth-sheet-foot">
                      <span>{draft.printDate}</span>
                      <span>{draft.venue}</span>
                    </footer>
                  </div>
                </article>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
