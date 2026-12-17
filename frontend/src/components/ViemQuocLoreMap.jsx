import { useState } from 'react';
import {
  HISTORY_TIMELINE,
  POLITICAL_FACTIONS,
  VUONG_THI_ANALYSIS,
} from '../data/viemQuocLoreData.js';
import './ViemQuocLoreMap.css';

const TABS = [
  { id: 'vuong', label: 'Vị thế Vương Thị' },
  { id: 'faction', label: 'Chi tiết phe' },
  { id: 'history', label: 'Chính sử 40 năm' },
];

const COLUMNS = [
  {
    key: 'hostile',
    title: 'Phe Đông Cung · Đối đầu',
    tone: 'is-hostile',
    ids: ['dong-cung', 'ta-thi', 'tieu-thi'],
  },
  {
    key: 'balance',
    title: 'Trung Lập · Cân Bằng',
    tone: 'is-balance',
    ids: ['ly-thi'],
  },
  {
    key: 'ally',
    title: 'Phe Lục Hoàng Tử · Đồng Minh',
    tone: 'is-ally',
    ids: ['luc-hoang-tu', 'vuong-thi', 'co-thi', 'phu-thi-phu'],
  },
];

export default function ViemQuocLoreMap() {
  const [selectedId, setSelectedId] = useState('vuong-thi');
  const [tab, setTab] = useState('vuong');

  const getFaction = (id) => POLITICAL_FACTIONS.find((f) => f.id === id);
  const emperor = getFaction('hoang-de');
  const selected = getFaction(selectedId) || getFaction('vuong-thi');

  const pickFaction = (id) => {
    setSelectedId(id);
    setTab(id === 'vuong-thi' ? 'vuong' : 'faction');
  };

  return (
    <div className="vql-shell">
      {/* CỘT TRÁI: SƠ ĐỒ 3 CỘT RÕ RÀNG KHÔNG CHỒNG CHỮ */}
      <section className="vql-panel vql-map-panel" aria-label="Bản đồ cục diện quyền lực Viêm Triều">
        <header className="vql-head">
          <div>
            <span className="vql-kicker">CHIÊU HOẰNG NĂM THỨ 13 · CỤC DIỆN TRIỀU ĐÌNH</span>
            <h2>Bản Đồ Phe Phái Viêm Triều</h2>
          </div>
          <span className="vql-hint">Bấm từng gia tộc để xem chi tiết</span>
        </header>

        <div className="vql-board-scroll">
          {/* Đỉnh: Long Đình · Hoằng Nhân Đế */}
          {emperor && (
            <div className="vql-crown-wrap">
              <button
                type="button"
                className={`vql-card vql-crown-card ${selectedId === emperor.id ? 'is-selected' : ''}`}
                style={{ '--card-accent': emperor.accent }}
                onClick={() => pickFaction(emperor.id)}
              >
                <span className="vql-card-tag">{emperor.tag}</span>
                <strong className="vql-card-name">{emperor.name}</strong>
                <span className="vql-card-sub">
                  Giữ quyền chuẩn thuận quân đội · trọng thần · quốc sách
                </span>
              </button>
              <div className="vql-crown-branch" aria-hidden="true" />
            </div>
          )}

          {/* 3 cột đối lập trực quan */}
          <div className="vql-cols">
            {COLUMNS.map((col) => (
              <div key={col.key} className={`vql-col ${col.tone}`}>
                <div className="vql-col-head">
                  <i className="vql-col-dot" />
                  <span>{col.title}</span>
                </div>

                <div className="vql-col-list">
                  {col.ids.map((id) => {
                    const f = getFaction(id);
                    if (!f) return null;
                    const isSel = selectedId === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        className={`vql-card ${isSel ? 'is-selected' : ''} ${f.isUser ? 'is-user' : ''}`}
                        style={{ '--card-accent': f.accent }}
                        onClick={() => pickFaction(f.id)}
                      >
                        <span className="vql-card-tag">{f.tag}</span>
                        <strong className="vql-card-name">{f.name}</strong>
                        <span className="vql-card-sub">{f.leader}</span>
                      </button>
                    );
                  })}

                  {col.key === 'balance' && (
                    <div className="vql-vs-box" aria-hidden="true">
                      <span className="vql-vs-title">TRỤC ĐỐI ĐẦU CHÍNH</span>
                      <div className="vql-vs-row">
                        <em className="vs-red">Tạ Thị</em>
                        <span>⚔</span>
                        <em className="vs-green">Vương Thị</em>
                      </div>
                      <p>Tạ Thị phò Đông cung & ép ngoại thích; Vương Thị bảo lưu Lục Hoàng tử.</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CỘT PHẢI: PHÂN TÍCH VƯƠNG THỊ + CHI TIẾT PHE + CHÍNH SỬ */}
      <aside className="vql-panel vql-info-panel" aria-label="Phân tích cục diện và chính sử">
        <div className="vql-tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`vql-tab ${tab === t.id ? 'is-active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="vql-scroll">
          {tab === 'vuong' && (
            <div className="vql-section">
              <div className="vql-block is-self">
                <h3>Vị thế Vương Thị (Phe của bạn)</h3>
                <p>
                  <strong>Phe Lục Hoàng Tử (Ngoại thích · Chính thống nam trữ)</strong> — nhưng đang{' '}
                  <strong>án binh bất động</strong> vì Lục Hoàng tử mới 9 tuổi, thời cơ chưa chín, thế lực chưa thành.
                </p>
                <p>
                  ✦ Gia chủ: <strong>Ngự Sử Đại Phu</strong> · Căn cơ: <strong>Ngự Sử Đài & Trung Thư Tỉnh</strong> (sĩ tộc phương Bắc dời về kinh kỳ).
                </p>
              </div>

              <div className="vql-block is-ally">
                <h3>Đồng minh & Phe có thể liên kết</h3>
                {VUONG_THI_ANALYSIS.allies.map((a) => (
                  <p key={a}>✦ {a}</p>
                ))}
              </div>

              <div className="vql-block is-hostile">
                <h3>Thù địch trực diện & Đối thủ</h3>
                {VUONG_THI_ANALYSIS.enemies.map((h) => (
                  <p key={h}>✕ {h}</p>
                ))}
              </div>
            </div>
          )}

          {tab === 'faction' && (
            <div className="vql-section">
              <div className="vql-fhead" style={{ '--f-accent': selected.accent }}>
                <span>{selected.tag}</span>
                <h3>{selected.name}</h3>
                {selected.leader && <p className="vql-fmeta">{selected.leader} · {selected.base}</p>}
              </div>

              <div className="vql-block" style={{ '--b-accent': selected.accent }}>
                <h3>Thực quyền & Vị thế</h3>
                <p>{selected.power}</p>
              </div>

              <div className="vql-block" style={{ '--b-accent': selected.accent }}>
                <h3>Hiện trạng Chiêu Hoằng năm 13</h3>
                <p>{selected.status}</p>
              </div>

              <div className="vql-block" style={{ '--b-accent': selected.accent }}>
                <h3>Quan hệ với Vương Thị</h3>
                <p>{selected.relationToVuong}</p>
              </div>
            </div>
          )}

          {tab === 'history' && (
            <div className="vql-section">
              <div className="vql-timeline">
                {HISTORY_TIMELINE.map((item) => (
                  <div key={item.era} className="vql-tl-item">
                    <span className="vql-tl-era">{item.era}</span>
                    <strong>{item.title}</strong>
                    <p>{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
