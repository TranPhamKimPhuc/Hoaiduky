import { useRef, useState } from 'react';
import {
  LO_DAN_NOTES,
  ROLEPLAY_NOTES,
  TRAVEL_DISTANCES,
  TRAVEL_EXAMPLES,
  TRAVEL_SPEEDS,
  VIEM_LAKES,
  VIEM_LANDMARKS,
  VIEM_MOUNTAINS,
  VIEM_NEIGHBORS,
  VIEM_OVERVIEW,
  VIEM_PROVINCES,
  VIEM_RIVERS,
} from '../data/viemQuocMapData.js';
import {
  CLIMATE_ROLE_NOTES,
  CLIMATE_ZONES,
  SEASONS,
  WEATHER_PHENOMENA,
} from '../data/viemQuocSeasonData.js';
import './ViemQuocMap3D.css';

const PANEL_TABS = [
  { id: 'region', label: 'Địa phận' },
  { id: 'overview', label: 'Tổng quan' },
  { id: 'neighbors', label: 'Lân bang' },
  { id: 'travel', label: 'Đường đi' },
];

const SEASON_KEYS = [
  { key: 'xuan', label: 'Xuân' },
  { key: 'ha', label: 'Hạ' },
  { key: 'thu', label: 'Thu' },
  { key: 'dong', label: 'Đông' },
];

const PROVINCE_CLIMATE_MAP = {
  'soc-phuong': 'han-doi-kho',
  'luong-chau': 'hoang-mac',
  'truc-le': 'on-doi-gio-mua',
  'ha-bac': 'on-doi-gio-mua',
  'tan-chau': 'on-doi-gio-mua',
  'dinh-xuyen': 'on-doi-gio-mua',
  'te-lo': 'on-doi-gio-mua',
  'giang-lang': 'can-nhiet-doi-am',
  'giang-nam': 'can-nhiet-doi-am',
  'thuc-xuyen': 'can-nhiet-doi-am',
  'man-viet': 'can-nhiet-doi-am',
  'linh-nam': 'nhiet-doi-cao-nguyen',
  'dien-nam': 'nhiet-doi-cao-nguyen',
};

const PROVINCE_PHENOMENA_MAP = {
  'truc-le': ['dong-bang'],
  'soc-phuong': ['hoang-phong', 'bao-tuyet'],
  'ha-bac': ['hoang-ha-lu', 'hoang-phong', 'dong-bang', 'han-han'],
  'luong-chau': ['hoang-phong', 'bao-tuyet', 'han-han'],
  'tan-chau': ['hoang-ha-lu', 'han-han'],
  'dinh-xuyen': ['hoang-ha-lu'],
  'te-lo': ['hoang-ha-lu'],
  'thuc-xuyen': ['suong-mu'],
  'giang-lang': ['mai-vu', 'suong-mu'],
  'giang-nam': ['mai-vu', 'bao-bien'],
  'man-viet': ['bao-bien'],
  'linh-nam': ['bao-bien'],
  'dien-nam': [],
};

const SEASON_ALERT_PROVINCES = {
  xuan: ['luong-chau', 'soc-phuong', 'ha-bac', 'tan-chau'],
  ha: ['dinh-xuyen', 'te-lo', 'ha-bac', 'tan-chau', 'giang-lang', 'giang-nam', 'man-viet', 'linh-nam'],
  thu: ['man-viet', 'linh-nam', 'giang-nam'],
  dong: ['soc-phuong', 'luong-chau', 'ha-bac', 'truc-le'],
};

export default function ViemQuocMap3D() {
  const [selectedProvinceId, setSelectedProvinceId] = useState('truc-le');
  const [selectedNeighborId, setSelectedNeighborId] = useState(null);
  const [panelTab, setPanelTab] = useState('region');
  const [activeSeason, setActiveSeason] = useState('all');

  // Trạng thái góc nhìn 3D (kéo chuột để nghiêng/xoay bản đồ địa hình)
  const [is3D, setIs3D] = useState(true);
  const [rotX, setRotX] = useState(32);
  const [rotZ, setRotZ] = useState(-4);
  const [zoom, setZoom] = useState(0.95);

  // Bộ tính đường đi
  const [calcDestIdx, setCalcDestIdx] = useState(0);
  const [calcSpeedId, setCalcSpeedId] = useState('khoai-ma');
  const [roughTerrain, setRoughTerrain] = useState(false);

  const dragRef = useRef(null);

  const selectedProvince =
    VIEM_PROVINCES.find((p) => p.id === selectedProvinceId) || VIEM_PROVINCES[0];
  const selectedNeighbor =
    VIEM_NEIGHBORS.find((n) => n.id === selectedNeighborId) || null;
  const selectedClimateZone =
    CLIMATE_ZONES.find((z) => z.id === PROVINCE_CLIMATE_MAP[selectedProvince.id]) || null;
  const selectedPhenomena = (PROVINCE_PHENOMENA_MAP[selectedProvince.id] || [])
    .map((pid) => WEATHER_PHENOMENA.find((p) => p.id === pid))
    .filter(Boolean);
  const seasonAlertList = activeSeason === 'all' ? [] : SEASON_ALERT_PROVINCES[activeSeason] || [];

  const handlePointerDown = (e) => {
    if (e.target.closest('button') || e.target.closest('[data-clickable="true"]')) return;
    dragRef.current = { x: e.clientX, y: e.clientY, rotX, rotZ };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setRotZ(Math.max(-36, Math.min(36, dragRef.current.rotZ + dx * 0.2)));
    setRotX(Math.max(0, Math.min(58, dragRef.current.rotX - dy * 0.2)));
    if (!is3D) setIs3D(true);
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const toggleMode = () => {
    if (is3D) {
      setIs3D(false);
      setRotX(0);
      setRotZ(0);
    } else {
      setIs3D(true);
      setRotX(32);
      setRotZ(-4);
    }
  };

  const resetView = () => {
    setIs3D(true);
    setRotX(32);
    setRotZ(-4);
    setZoom(0.95);
  };

  const pickProvince = (id) => {
    setSelectedProvinceId(id);
    setSelectedNeighborId(null);
    setPanelTab('region');
  };

  const pickNeighbor = (id) => {
    setSelectedNeighborId(id);
    setPanelTab('region');
  };

  const activeSpeed = TRAVEL_SPEEDS.find((s) => s.id === calcSpeedId) || TRAVEL_SPEEDS[0];
  const activeDest = TRAVEL_DISTANCES[calcDestIdx] || TRAVEL_DISTANCES[0];
  const effectiveSpeed = roughTerrain ? activeSpeed.speed / 2 : activeSpeed.speed;
  const estDays = Math.max(0.5, activeDest.li / effectiveSpeed);

  return (
    <div className="vq-map-shell">
      {/* BÊN TRÁI: BẢN ĐỒ ĐỊA HÌNH 3D TƯƠNG TÁC */}
      <section
        className="vq-viewport"
        aria-label="Bản đồ 3D Viêm Quốc"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* Thanh chọn mùa ngay góc trên trái bản đồ 3D */}
        <div className="vq-season-bar" role="tablist" aria-label="Chọn mùa trên bản đồ">
          {SEASONS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeSeason === s.id}
              className={`vq-sbtn ${activeSeason === s.id ? 'is-active' : ''}`}
              onClick={() => setActiveSeason(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="vq-perspective">
          <div
            className="vq-board-3d"
            style={{
              transform: `scale(${zoom}) rotateX(${rotX}deg) rotateZ(${rotZ}deg)`,
            }}
          >
            {/* Bóng đổ địa hình nổi 3D mềm mại, không đóng khung hộp cứng */}
            <div className="vq-slab-shadow" aria-hidden="true" />

            {/* Lớp bản đồ chính SVG nổi lên khỏi mặt nền */}
            <svg
              viewBox="0 0 560 790"
              className="vq-svg-map"
              role="img"
              aria-label="Bản đồ 13 tỉnh Viêm Quốc và 7 nước lân bang"
            >
              <defs>
                <filter id="vqGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="vqLiftShadow" x="-25%" y="-25%" width="150%" height="160%">
                  <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.68" />
                </filter>
                <linearGradient id="vqRiverGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8ce0ff" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#3c9fd4" stopOpacity="0.82" />
                </linearGradient>
                <linearGradient id="vqTerrainSheen" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
                  <stop offset="48%" stopColor="#ffffff" stopOpacity="0.02" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
                </linearGradient>
                <radialGradient id="vqCapitalAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#f5b0b0" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#f5b0b0" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Vòng tròn kinh độ và la bàn cổ phong chìm nhẹ */}
              <g className="vq-compass-bg" opacity="0.18" pointerEvents="none">
                <circle cx="300" cy="395" r="245" fill="none" stroke="#cfe2ee" strokeWidth="0.7" strokeDasharray="3 7" />
                <circle cx="300" cy="395" r="168" fill="none" stroke="#cfe2ee" strokeWidth="0.5" strokeDasharray="2 8" />
                <line x1="300" y1="120" x2="300" y2="670" stroke="#cfe2ee" strokeWidth="0.5" strokeDasharray="2 9" />
                <line x1="65" y1="395" x2="535" y2="395" stroke="#cfe2ee" strokeWidth="0.5" strokeDasharray="2 9" />
              </g>

              {/* La bàn cổ ở góc phải trên */}
              <g className="vq-compass-rose" transform="translate(492, 92)" pointerEvents="none" opacity="0.55">
                <circle cx="0" cy="0" r="22" fill="none" stroke="rgba(220,234,240,0.35)" strokeWidth="0.8" />
                <polygon points="0,-20 3.5,-4 0,-7 -3.5,-4" fill="#e8cfa0" />
                <polygon points="0,20 3.5,4 0,7 -3.5,4" fill="rgba(220,234,240,0.45)" />
                <polygon points="20,0 4,3.5 7,0 4,-3.5" fill="rgba(220,234,240,0.45)" />
                <polygon points="-20,0 -4,3.5 -7,0 -4,-3.5" fill="rgba(220,234,240,0.45)" />
                <text x="0" y="-26" textAnchor="middle" fill="#e8cfa0" fontSize="8" letterSpacing="1">BẮC</text>
              </g>

              {/* Tên 3 vùng biển */}
              <g className="vq-seas">
                <text x="456" y="156">Bắc Hải</text>
                <text x="486" y="458">Đông Hải</text>
                <text x="452" y="668">Nam Hải</text>
              </g>

              {/* 7 nước lân bang có thể bấm chọn */}
              <g className="vq-neighbors-layer">
                {VIEM_NEIGHBORS.map((n) => {
                  const isSel = selectedNeighborId === n.id;
                  return (
                    <g
                      key={n.id}
                      data-clickable="true"
                      className={`vq-neighbor-pin ${isSel ? 'is-selected' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        pickNeighbor(n.id);
                      }}
                    >
                      <text x={n.pos[0]} y={n.pos[1]} textAnchor="middle">
                        {n.name}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* 2 tầng khối nổi 3D (extrusion) tạo độ dày địa hình điêu khắc */}
              <g className="vq-extrusion-deep" transform="translate(0, 14)" opacity="0.78" pointerEvents="none">
                {VIEM_PROVINCES.map((prov) => (
                  <polygon key={`ext2-${prov.id}`} points={prov.points} fill="#050809" />
                ))}
              </g>
              <g className="vq-extrusion" transform="translate(0, 7)" opacity="0.92" pointerEvents="none">
                {VIEM_PROVINCES.map((prov) => (
                  <polygon
                    key={`ext-${prov.id}`}
                    points={prov.points}
                    fill="#141e22"
                    stroke="rgba(166, 198, 212, 0.22)"
                    strokeWidth="0.9"
                  />
                ))}
              </g>

              {/* 13 tỉnh thành Viêm Quốc (tỉnh đang chọn tự nhô cao lên) */}
              <g className="vq-provinces-layer">
                {VIEM_PROVINCES.map((prov) => {
                  const isSel = !selectedNeighborId && selectedProvinceId === prov.id;
                  const hasWeatherAlert = seasonAlertList.includes(prov.id);
                  return (
                    <g
                      key={prov.id}
                      data-clickable="true"
                      className={`vq-province ${isSel ? 'is-selected' : ''} ${prov.isCapital ? 'is-capital' : ''} ${hasWeatherAlert ? 'has-weather' : ''}`}
                      filter={isSel ? 'url(#vqLiftShadow)' : undefined}
                      onClick={(e) => {
                        e.stopPropagation();
                        pickProvince(prov.id);
                      }}
                    >
                      <polygon
                        points={prov.points}
                        fill={prov.color}
                        stroke={
                          isSel
                            ? prov.accent
                            : hasWeatherAlert
                              ? '#f2cf8d'
                              : 'rgba(218, 236, 242, 0.34)'
                        }
                        strokeWidth={isSel ? 2.4 : hasWeatherAlert ? 1.5 : 1}
                      />
                      <polygon
                        points={prov.points}
                        fill="url(#vqTerrainSheen)"
                        pointerEvents="none"
                      />
                    </g>
                  );
                })}
              </g>

              {/* Tuyến đường dịch trạm phát sáng từ Thượng Kinh đến tỉnh đang chọn */}
              {!selectedNeighborId && selectedProvince.id !== 'truc-le' && (
                <path
                  d={`M 358,228 Q ${(358 + selectedProvince.labelPos[0]) / 2 - 24},${(228 + selectedProvince.labelPos[1]) / 2} ${selectedProvince.labelPos[0]},${selectedProvince.labelPos[1]}`}
                  className="vq-route-arc"
                  fill="none"
                  pointerEvents="none"
                />
              )}

              {/* Hào quang kinh đô Thượng Kinh */}
              <circle cx="358" cy="228" r="34" fill="url(#vqCapitalAura)" pointerEvents="none" />

              {/* Hải đảo: Bình Hải Đảo & Quỳnh Châu Đảo */}
              <g className="vq-islands">
                <ellipse cx="446" cy="540" rx="5" ry="11" fill="#2c3f46" stroke="rgba(220,236,240,0.5)" strokeWidth="1" />
                <text x="458" y="544">Bình Hải</text>
                <ellipse cx="348" cy="706" rx="13" ry="8" fill="#2b3d38" stroke="rgba(220,236,240,0.5)" strokeWidth="1" />
                <text x="368" y="710">Quỳnh Châu</text>
              </g>

              {/* Sông & Đại Vận Hà */}
              <g className="vq-rivers-layer" pointerEvents="none">
                {VIEM_RIVERS.map((r) => (
                  <path
                    key={r.id}
                    d={r.d}
                    fill="none"
                    stroke="url(#vqRiverGrad)"
                    strokeWidth={r.id === 'hoang-ha' || r.id === 'truong-giang' ? 2.5 : 1.5}
                    strokeDasharray={r.dashed ? '5 4' : undefined}
                    strokeLinecap="round"
                    filter="url(#vqGlow)"
                  />
                ))}
                {VIEM_LAKES.map((lk) => (
                  <ellipse
                    key={lk.id}
                    cx={lk.cx}
                    cy={lk.cy}
                    rx={lk.rx}
                    ry={lk.ry}
                    fill="rgba(116, 206, 242, 0.45)"
                    stroke="#8ce0ff"
                    strokeWidth="1.2"
                  />
                ))}
              </g>

              {/* Núi (▲) & Danh thắng (◆) */}
              <g className="vq-markers-layer" pointerEvents="none">
                {VIEM_MOUNTAINS.map((m) => (
                  <g key={m.name} transform={`translate(${m.x}, ${m.y})`}>
                    <polygon points="0,-5 4.5,3.5 -4.5,3.5" fill="#d8be86" stroke="#181510" strokeWidth="0.6" />
                    <text x="7" y="3" className="vq-mtn-lbl">{m.name}</text>
                  </g>
                ))}
                {VIEM_LANDMARKS.map((lm) => (
                  <g key={lm.name} transform={`translate(${lm.x}, ${lm.y})`}>
                    <polygon points="0,-4.5 4,0 0,4.5 -4,0" fill="#7cd8b4" stroke="#0d1c16" strokeWidth="0.6" />
                    <text x="7" y="3" className="vq-lm-lbl">{lm.name}</text>
                  </g>
                ))}
              </g>

              {/* Tên 13 tỉnh thành nổi trên cùng */}
              <g className="vq-labels-layer" pointerEvents="none">
                {VIEM_PROVINCES.map((prov) => {
                  const isSel = !selectedNeighborId && selectedProvinceId === prov.id;
                  return (
                    <g key={`lbl-${prov.id}`} transform={`translate(${prov.labelPos[0]}, ${prov.labelPos[1]})`}>
                      {prov.isCapital && (
                        <circle cx="0" cy="-12" r="3.5" fill="#f7c4c4" filter="url(#vqGlow)" />
                      )}
                      <text
                        x="0"
                        y="0"
                        textAnchor="middle"
                        className={`vq-prov-label ${isSel ? 'is-selected' : ''} ${prov.isCapital ? 'is-capital' : ''}`}
                      >
                        {prov.shortName}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>

        {/* Chú giải & nút điều khiển góc nhìn 3D */}
        <div className="vq-controls">
          <div className="vq-legend">
            <span><i className="leg-dot cap" /> Thủ phủ</span>
            <span><i className="leg-tri" /> Núi</span>
            <span><i className="leg-dia" /> Danh thắng</span>
            <span><i className="leg-line" /> Sông / Kênh</span>
          </div>

          <div className="vq-ctrl-btns">
            <button type="button" onClick={toggleMode}>
              {is3D ? '2D Phẳng' : '3D Nổi'}
            </button>
            <button type="button" onClick={() => setZoom((z) => Math.min(1.38, +(z + 0.12).toFixed(2)))} aria-label="Phóng to">
              +
            </button>
            <button type="button" onClick={() => setZoom((z) => Math.max(0.76, +(z - 0.12).toFixed(2)))} aria-label="Thu nhỏ">
              −
            </button>
            <button type="button" onClick={resetView}>
              Đặt lại
            </button>
          </div>
        </div>
      </section>

      {/* BÊN PHẢI: HỒ SƠ ĐỊA DƯ KÍNH KHÓI LIQUID GLASS */}
      <aside
        className="vq-dossier"
        aria-label="Chi tiết bản đồ Viêm Quốc"
        style={{ '--prov-accent': selectedNeighbor ? '#d8c49a' : selectedProvince.accent }}
      >
        <div className="vq-dossier-tabs" role="tablist">
          {PANEL_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={panelTab === t.id}
              className={`vq-dtab ${panelTab === t.id ? 'is-active' : ''}`}
              onClick={() => setPanelTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="vq-dossier-scroll">
          {panelTab === 'region' && !selectedNeighbor && (
            <div className="vq-section">
              <div className="vq-head">
                <span className="vq-kicker">
                  {selectedProvince.isCapital ? 'KINH ĐÔ · TRỰC LỆ' : 'ĐỊA PHẬN VIÊM QUỐC'}
                </span>
                <h2>{selectedProvince.name}</h2>
                <div className="vq-stat-chips">
                  <span>Diện tích: {selectedProvince.area}</span>
                  <span>Thủ phủ: {selectedProvince.capital}</span>
                  {selectedProvince.distance > 0 && (
                    <span>Cách Thượng Kinh: {selectedProvince.distance.toLocaleString('vi-VN')} dặm</span>
                  )}
                </div>
              </div>

              <div className="vq-block">
                <h3>Hành chính</h3>
                <p>✦ {selectedProvince.divisions.phu}</p>
                <p>✦ {selectedProvince.divisions.chau}</p>
                <p>✦ {selectedProvince.divisions.huyen}</p>
              </div>

              {selectedProvince.terrain && (
                <div className="vq-block">
                  <h3>Địa hình</h3>
                  <p>{selectedProvince.terrain}</p>
                </div>
              )}

              {selectedProvince.water && (
                <div className="vq-block">
                  <h3>Sông · Hồ</h3>
                  <p>{selectedProvince.water}</p>
                </div>
              )}

              {selectedProvince.passes && (
                <div className="vq-block">
                  <h3>Ải & Biên phòng</h3>
                  <p>{selectedProvince.passes}</p>
                </div>
              )}

              {selectedProvince.climate && (
                <div className="vq-block">
                  <h3>
                    Khí hậu {selectedClimateZone ? `· ${selectedClimateZone.name}` : ''}
                  </h3>
                  <p>{selectedProvince.climate}</p>
                  {selectedClimateZone && (
                    <div className="vq-mini-seasons">
                      {SEASON_KEYS.map(({ key, label }) => {
                        const isHi = activeSeason === key;
                        const isDim = activeSeason !== 'all' && activeSeason !== key;
                        return (
                          <div
                            key={key}
                            className={`vq-ms-row ${isHi ? 'is-active' : ''} ${isDim ? 'is-dimmed' : ''}`}
                          >
                            <span>{label}</span>
                            <span>{selectedClimateZone.seasons[key]}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {selectedClimateZone?.note && (
                    <p className="vq-season-note">✦ {selectedClimateZone.note}</p>
                  )}
                </div>
              )}

              {selectedPhenomena.length > 0 && (
                <div className="vq-block">
                  <h3>Hiện tượng thời tiết đặc biệt</h3>
                  {selectedPhenomena.map((p) => {
                    const isMatch = activeSeason !== 'all' && p.activeIn.includes(activeSeason);
                    const isDim = activeSeason !== 'all' && !isMatch;
                    return (
                      <div
                        key={p.id}
                        className={`vq-ms-phenom ${isMatch ? 'is-match' : ''} ${isDim ? 'is-dimmed' : ''}`}
                      >
                        <div className="vq-phenom-head">
                          <strong>{p.name}</strong>
                          <span className="vq-phenom-pill">{p.timing}</span>
                        </div>
                        <p>{p.effect}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {selectedProvince.landmarks && (
                <div className="vq-block">
                  <h3>Địa danh nổi tiếng</h3>
                  <p className="vq-pre">{selectedProvince.landmarks}</p>
                </div>
              )}

              {selectedProvince.specialties && (
                <div className="vq-block">
                  <h3>Đặc sản</h3>
                  <p>{selectedProvince.specialties}</p>
                </div>
              )}

              {selectedProvince.role && (
                <div className="vq-block">
                  <h3>Vai trò & Đặc điểm</h3>
                  <p>{selectedProvince.role}</p>
                </div>
              )}
            </div>
          )}

          {panelTab === 'region' && selectedNeighbor && (
            <div className="vq-section">
              <div className="vq-head">
                <span className="vq-kicker">NƯỚC LÂN BANG {selectedNeighbor.num} · {selectedNeighbor.direction}</span>
                <h2>{selectedNeighbor.name}</h2>
                <div className="vq-stat-chips">
                  <span>{selectedNeighbor.border}</span>
                </div>
              </div>

              <div className="vq-block">
                <h3>Thể chế</h3>
                <p>{selectedNeighbor.regime}</p>
              </div>
              <div className="vq-block">
                <h3>Kinh tế</h3>
                <p>{selectedNeighbor.economy}</p>
              </div>
              <div className="vq-block">
                <h3>Quân sự</h3>
                <p>{selectedNeighbor.military}</p>
              </div>
              <div className="vq-block">
                <h3>Quan hệ ngoại giao</h3>
                <p>{selectedNeighbor.relation}</p>
              </div>
            </div>
          )}

          {panelTab === 'overview' && (
            <div className="vq-section">
              <div className="vq-head">
                <span className="vq-kicker">TỔNG QUAN VIÊM QUỐC</span>
                <h2>Kinh đô: {VIEM_OVERVIEW.capital}</h2>
                <p className="vq-lead">{VIEM_OVERVIEW.summary}</p>
              </div>

              <div className="vq-totals-grid">
                {VIEM_OVERVIEW.totals.map((t) => (
                  <div key={t.label} className="vq-total-box">
                    <strong>{t.value}</strong>
                    <span>{t.label}</span>
                  </div>
                ))}
              </div>

              <div className="vq-block">
                <h3>Kích thước & Quy đổi</h3>
                <p>✦ Bắc – Nam: {VIEM_OVERVIEW.spanNS}</p>
                <p>✦ Đông – Tây: {VIEM_OVERVIEW.spanEW}</p>
                <p>✦ Tổng diện tích: {VIEM_OVERVIEW.area}</p>
                <p>✦ {VIEM_OVERVIEW.unitNote}</p>
              </div>

              <div className="vq-block">
                <h3>Sông · Núi · Hồ chính</h3>
                {VIEM_OVERVIEW.geography.rivers.map((r) => (
                  <p key={r}>✦ {r}</p>
                ))}
                <p><strong>Núi:</strong> {VIEM_OVERVIEW.geography.mountains}</p>
                <p><strong>Hồ:</strong> {VIEM_OVERVIEW.geography.lakes}</p>
              </div>

              <div className="vq-block">
                <h3>Các cấp hành chính & Quân sự</h3>
                {VIEM_OVERVIEW.adminLevels.map((a) => (
                  <p key={a.level}>
                    <strong>{a.level}:</strong> {a.detail}
                  </p>
                ))}
              </div>
            </div>
          )}

          {panelTab === 'neighbors' && (
            <div className="vq-section">
              <div className="vq-head">
                <span className="vq-kicker">NGOẠI GIAO · LỄ BỘ & QUANG LỘC TỰ</span>
                <h2>Bảy Nước Lân Bang</h2>
                <p className="vq-lead">
                  Biển: {VIEM_OVERVIEW.seas} · Đảo: {VIEM_OVERVIEW.islands}
                </p>
              </div>

              <div className="vq-neighbor-cards">
                {VIEM_NEIGHBORS.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    className={`vq-ncard ${selectedNeighborId === n.id ? 'is-active' : ''}`}
                    onClick={() => pickNeighbor(n.id)}
                  >
                    <div className="vq-ncard-top">
                      <strong>{n.num}. {n.name}</strong>
                      <span>{n.direction}</span>
                    </div>
                    <p>{n.border}</p>
                    <p className="vq-ncard-rel">Quan hệ: {n.relation}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {panelTab === 'travel' && (
            <div className="vq-section">
              <div className="vq-head">
                <span className="vq-kicker">ĐƯỜNG ĐI & THỜI GIAN TỪ THƯỢNG KINH</span>
                <h2>Ước tính hành trình</h2>
              </div>

              {/* Bộ tính nhanh thời gian di chuyển */}
              <div className="vq-calc">
                <label className="vq-calc-field">
                  <span>Điểm đến</span>
                  <select
                    value={calcDestIdx}
                    onChange={(e) => setCalcDestIdx(Number(e.target.value))}
                  >
                    {TRAVEL_DISTANCES.map((d, idx) => (
                      <option key={d.dest} value={idx}>
                        {d.dest} ({d.li.toLocaleString('vi-VN')} dặm)
                      </option>
                    ))}
                  </select>
                </label>

                <label className="vq-calc-field">
                  <span>Phương tiện</span>
                  <select
                    value={calcSpeedId}
                    onChange={(e) => setCalcSpeedId(e.target.value)}
                  >
                    {TRAVEL_SPEEDS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label} — {s.speed} dặm/ngày
                      </option>
                    ))}
                  </select>
                </label>

                <label className="vq-calc-check">
                  <input
                    type="checkbox"
                    checked={roughTerrain}
                    onChange={(e) => setRoughTerrain(e.target.checked)}
                  />
                  <span>Qua núi cao, sa mạc, mùa mưa lũ (tốc độ giảm một nửa)</span>
                </label>

                <div className="vq-calc-result">
                  <strong>~{estDays % 1 === 0 ? estDays : estDays.toFixed(1)} ngày</strong>
                  <span>
                    {activeDest.li.toLocaleString('vi-VN')} dặm · {effectiveSpeed} dặm/ngày
                    {activeDest.li > 300 ? ' · Cần Lộ dẫn' : ''}
                  </span>
                </div>
              </div>

              <div className="vq-block">
                <h3>Ví dụ tham khảo</h3>
                {TRAVEL_EXAMPLES.map((ex) => (
                  <p key={ex}>✦ {ex}</p>
                ))}
              </div>

              <div className="vq-block">
                <h3>Lộ dẫn (Giấy thông hành)</h3>
                {LO_DAN_NOTES.map((ln) => (
                  <p key={ln}>✦ {ln}</p>
                ))}
              </div>

              <div className="vq-block">
                <h3>Lưu ý khi role (Đường đi & Thời tiết)</h3>
                {ROLEPLAY_NOTES.map((rn) => (
                  <p key={rn}>✦ {rn}</p>
                ))}
                {CLIMATE_ROLE_NOTES.map((cn) => (
                  <p key={cn}>✦ {cn}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
