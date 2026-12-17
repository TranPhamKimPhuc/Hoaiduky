import { useState } from 'react';
import ViemQuocCharacter from '../components/ViemQuocCharacter.jsx';
import ViemQuocLoreMap from '../components/ViemQuocLoreMap.jsx';
import ViemQuocMap3D from '../components/ViemQuocMap3D.jsx';
import ViemQuocQuyGia from '../components/ViemQuocQuyGia.jsx';
import ViemQuocQuyQuoc from '../components/ViemQuocQuyQuoc.jsx';
import ViemQuocTimeline from '../components/ViemQuocTimeline.jsx';
import './NationalInfo.css';

// Chỉ hiển thị nhóm Nhân vật / Câu chuyện / Bằng chứng khi chạy local (ẩn hoàn toàn trên bản deploy công khai)
const SHOW_PRIVATE_TABS = import.meta.env.DEV;

const NATION_TABS = [
  { id: '01', code: '01.', label: 'Viêm • 炎', hanzi: '炎' },
  { id: '02', code: '02.', label: '', hanzi: '' },
  { id: '03', code: '03.', label: '', hanzi: '' },
  { id: '04', code: '04.', label: '', hanzi: '' },
];

const TOPIC_GROUPS = [
  {
    key: 'world',
    items: [
      { id: 'lore', label: 'Bối cảnh' },
      { id: 'timeline', label: 'Dòng thời gian' },
      { id: 'map', label: 'Map' },
    ],
  },
  {
    key: 'rules',
    items: [
      { id: 'quy-quoc', label: 'Quy quốc' },
      { id: 'quy-gia', label: 'Quy gia' },
    ],
  },
  ...(SHOW_PRIVATE_TABS
    ? [
        {
          key: 'people',
          items: [
            { id: 'nhan-vat', label: 'Nhân vật đảm nhận' },
            { id: 'cau-chuyen', label: 'Câu chuyện nhân vật xung quanh' },
            { id: 'bang-chung', label: 'Bằng chứng' },
          ],
        },
      ]
    : []),
];

export default function NationalInfo() {
  const [activeNationId, setActiveNationId] = useState('01');
  const [activeTopicId, setActiveTopicId] = useState('map');

  const activeNation = NATION_TABS.find((t) => t.id === activeNationId) || NATION_TABS[0];

  return (
    <div className="ni-page">
      <div className="ni-bg" aria-hidden="true" />

      {/* Dấu ấn Hán tự chìm nhẹ ở góc phải dưới tạo chiều sâu cổ phong */}
      {activeNation.hanzi && (
        <span className="ni-ambient-hanzi" aria-hidden="true">
          {activeNation.hanzi}
        </span>
      )}

      {/* Navbar dọc sát mép trái: Các Quốc */}
      <nav className="ni-glass-nav" role="tablist" aria-label="Danh sách các quốc">
        <div className="ni-nav-head">
          <span className="ni-nav-kicker">
            <span className="ni-nav-star" aria-hidden="true">✦</span>
            QUỐC CHÍ
          </span>
          <span className="ni-nav-count">{activeNationId} / 04</span>
        </div>

        <div className="ni-nav-list">
          {NATION_TABS.map((tab) => {
            const isActive = tab.id === activeNationId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ni-nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveNationId(tab.id)}
              >
                <span className="ni-nav-code">{tab.code}</span>
                <span className="ni-nav-label">{tab.label || '—'}</span>
                <span className="ni-nav-dot" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div className="ni-nav-foot" aria-hidden="true">
          <span className="ni-foot-line" />
          <span className="ni-foot-mark">GHA · ARCHIVE</span>
        </div>
      </nav>

      {/* Ba cụm mini navbar kính khói nổi thẳng hàng với mép trên cột trái */}
      <header className="ni-top-bar" aria-label="Chuyên mục thông tin quốc">
        {TOPIC_GROUPS.map((group) => (
          <nav key={group.key} className="ni-top-pill" role="tablist">
            {group.items.map((item) => {
              const isActive = item.id === activeTopicId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ni-top-item ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTopicId(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        ))}
      </header>
      {/* Nội dung cho 01. Viêm • 炎 */}
      {activeNationId === '01' && activeTopicId === 'lore' && <ViemQuocLoreMap />}
      {activeNationId === '01' && activeTopicId === 'timeline' && <ViemQuocTimeline />}
      {activeNationId === '01' && activeTopicId === 'map' && <ViemQuocMap3D />}
      {activeNationId === '01' && activeTopicId === 'quy-quoc' && <ViemQuocQuyQuoc />}
      {activeNationId === '01' && activeTopicId === 'quy-gia' && <ViemQuocQuyGia />}
      {SHOW_PRIVATE_TABS && activeNationId === '01' && activeTopicId === 'nhan-vat' && <ViemQuocCharacter />}
    </div>
  );
}
