import { useEffect, useState } from 'react';
import {
  CANH_GIO_12,
  ERA_INFO,
  getCanhFromTime,
  getDayEvents,
  getLiveSituation,
  getTuanLabel,
  IMPORTANT_HOURS,
  MONTHS_12,
  NIGHT_WATCHES,
  QUARTER_NOTE,
  TOP_WRITING_NOTES,
} from '../data/viemQuocTimelineData.js';
import './ViemQuocTimeline.css';

const REF_TABS = [
  { id: 'summary', label: 'Tổng hợp' },
  { id: 'calendar', label: 'Lịch ngày' },
  { id: 'hours', label: '12 Canh' },
  { id: 'rules', label: 'Quy tắc' },
];

const pad = (n) => String(n).padStart(2, '0');

export default function ViemQuocTimeline() {
  const [now, setNow] = useState(() => new Date());
  const [isLive, setIsLive] = useState(true);
  const [simMonth, setSimMonth] = useState(() => new Date().getMonth() + 1);
  const [simDay, setSimDay] = useState(() => Math.min(30, new Date().getDate()));
  const [simCanhIdx, setSimCanhIdx] = useState(() => getCanhFromTime(new Date().getHours(), new Date().getMinutes()).canhIndex);
  const [refTab, setRefTab] = useState('summary');

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const liveMonth = now.getMonth() + 1;
  const liveDay = now.getDate();
  const liveDaysInMonth = new Date(now.getFullYear(), liveMonth, 0).getDate();
  const liveCanhData = getCanhFromTime(now.getHours(), now.getMinutes());

  const activeMonthNum = isLive ? liveMonth : simMonth;
  const activeDay = isLive ? liveDay : simDay;
  const daysInActiveMonth = isLive ? liveDaysInMonth : 30;
  const activeMonth = MONTHS_12[activeMonthNum - 1] || MONTHS_12[0];

  const activeCanh = isLive ? liveCanhData.canh : CANH_GIO_12[simCanhIdx];
  const activeCanhIdx = isLive ? liveCanhData.canhIndex : simCanhIdx;
  const activeKhac = isLive ? liveCanhData.khac : 1;

  const tuanLabel = getTuanLabel(activeDay);
  const dayEvents = getDayEvents(activeMonthNum, activeDay, daysInActiveMonth);
  const situation = getLiveSituation({
    monthNum: activeMonthNum,
    day: activeDay,
    daysInMonth: daysInActiveMonth,
    canhIndex: activeCanhIdx,
  });

  // Trạng thái cổng cung theo canh giờ hiện tại (Mão=3 .. Dậu=9; Hợi=11)
  const gatesOpen = activeCanhIdx >= 3 && activeCanhIdx < 9;
  const innerPalaceClosed = activeCanhIdx === 11 || activeCanhIdx <= 2;

  // Góc kim đồng hồ 12 canh (Tý = 0°, mỗi canh = 30°)
  const handAngle = isLive
    ? activeCanhIdx * 30 + (liveCanhData.minsIntoCanh / 120) * 30
    : activeCanhIdx * 30;

  const selectSimDay = (day) => {
    setIsLive(false);
    setSimDay(day);
  };

  const selectSimMonth = (m) => {
    setIsLive(false);
    setSimMonth(m);
  };

  const selectSimCanh = (idx) => {
    setIsLive(false);
    setSimCanhIdx(idx);
  };

  const returnToLive = () => {
    const d = new Date();
    setNow(d);
    setSimMonth(d.getMonth() + 1);
    setSimDay(Math.min(30, d.getDate()));
    setSimCanhIdx(getCanhFromTime(d.getHours(), d.getMinutes()).canhIndex);
    setIsLive(true);
  };

  return (
    <div className="vqt-shell">
      {/* CỘT TRÁI: ĐỒNG HỒ 12 CANH GIỜ & TRẠNG THÁI TỪNG NGÀY */}
      <section className="vqt-panel vqt-clock-panel" aria-label="Đồng hồ 12 canh giờ Viêm Quốc">
        <header className="vqt-clock-top">
          <div>
            <span className="vqt-kicker">
              {ERA_INFO.eraName.toUpperCase()} NĂM THỨ {ERA_INFO.yearNumber} · QUÝ {activeMonth.quarter}
            </span>
            <h2>
              Tháng {activeMonthNum} ({activeMonth.name}) · Ngày {activeDay}
            </h2>
          </div>

          <button
            type="button"
            className={`vqt-live-btn ${isLive ? 'is-live' : ''}`}
            onClick={returnToLive}
          >
            <span className="vqt-live-dot" aria-hidden="true" />
            {isLive ? 'Thời gian thực' : 'Về giờ thực'}
          </button>
        </header>

        {/* Mặt đồng hồ 12 Canh tương tác */}
        <div className="vqt-dial-wrap">
          <svg viewBox="0 0 320 320" className="vqt-dial-svg" role="img" aria-label="Mặt đồng hồ 12 canh giờ">
            <defs>
              <radialGradient id="vqtDialGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(232, 212, 168, 0.14)" />
                <stop offset="100%" stopColor="rgba(232, 212, 168, 0)" />
              </radialGradient>
            </defs>

            <circle cx="160" cy="160" r="146" fill="url(#vqtDialGlow)" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            <circle cx="160" cy="160" r="110" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" strokeDasharray="2 5" />
            <circle cx="160" cy="160" r="68" fill="rgba(6,9,8,0.62)" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />

            {/* 12 cung canh giờ có thể bấm chọn để tra giờ */}
            {CANH_GIO_12.map((c, idx) => {
              const deg = idx * 30 - 90;
              const rad = (deg * Math.PI) / 180;
              const x = 160 + Math.cos(rad) * 126;
              const y = 160 + Math.sin(rad) * 126;
              const ix = 160 + Math.cos(rad) * 90;
              const iy = 160 + Math.sin(rad) * 90;
              const isAct = idx === activeCanhIdx;
              return (
                <g
                  key={c.id}
                  className={`vqt-dial-slot ${isAct ? 'is-active' : ''}`}
                  onClick={() => selectSimCanh(idx)}
                >
                  <circle cx={x} cy={y} r={isAct ? 17 : 14} className="vqt-slot-ring" />
                  <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" className="vqt-slot-hanzi">
                    {c.hanzi}
                  </text>
                  <text x={ix} y={iy + 1} textAnchor="middle" dominantBaseline="central" className="vqt-slot-vi">
                    {c.name}
                  </text>
                </g>
              );
            })}

            {/* Kim chỉ canh giờ nằm ngoài vòng tròn tâm để không che chữ */}
            <g transform={`rotate(${handAngle} 160 160)`} className="vqt-hand-group">
              <line x1="160" y1="90" x2="160" y2="62" stroke="#e9cf9c" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="160" cy="60" r="3.2" fill="#fff2d6" />
            </g>

            {/* Tâm đồng hồ hiển thị giờ thực / canh hiện tại */}
            <text x="160" y="148" textAnchor="middle" className="vqt-center-time">
              {isLive ? `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}` : activeCanh.range}
            </text>
            <text x="160" y="175" textAnchor="middle" className="vqt-center-canh">
              Giờ {activeCanh.name} · Khắc {activeKhac}/8
            </text>
            <text x="160" y="191" textAnchor="middle" className="vqt-center-sub">
              {activeCanh.nightWatch ? activeCanh.nightWatch : 'Ban ngày'}
            </text>
          </svg>
        </div>

        {/* Tóm tắt chi tiết ngày & giờ đang xem */}
        <div className="vqt-status-grid">
          <div className="vqt-stat-card">
            <span className="vqt-stat-lbl">Tuần & Mùa</span>
            <strong>{tuanLabel} · {activeMonth.season}</strong>
            <span className="vqt-stat-sub">
              {activeCanh.event}
            </span>
          </div>

          <div className="vqt-stat-card">
            <span className="vqt-stat-lbl">Cổng cung lúc này</span>
            <strong>
              Đông Hoa / Tây An: {gatesOpen ? 'Đang mở' : 'Đã đóng'}
            </strong>
            <span className="vqt-stat-sub">
              Nội đình: {innerPalaceClosed ? 'Đã đóng cổng' : 'Đang mở'}
            </span>
          </div>
        </div>

        {/* Sự kiện trong ngày (Đại Triều / Thường Triều / Hưu Mộc / Mốc Quý) */}
        <div className="vqt-day-badges">
          {dayEvents.map((ev) => (
            <div key={ev.title} className={`vqt-ev-pill type-${ev.type}`}>
              <strong>{ev.title}</strong>
              <span>{ev.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CỘT PHẢI: LỊCH NGÀY TƯƠNG TÁC + TRA CỨU 12 THÁNG / 12 CANH / QUY TẮC */}
      <aside className="vqt-panel vqt-ref-panel" aria-label="Chi tiết lịch pháp Viêm Quốc">
        <div className="vqt-ref-tabs" role="tablist">
          {REF_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={refTab === t.id}
              className={`vqt-rtab ${refTab === t.id ? 'is-active' : ''}`}
              onClick={() => setRefTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="vqt-ref-scroll">
          {refTab === 'summary' && (
            <div className="vqt-section">
              {/* Tổng hợp gọn trên 1 dòng: Năm · Mùa · Ngày · Giờ · Phút */}
              <div className="vqt-sum-line">
                <strong>{ERA_INFO.eraName} năm {ERA_INFO.yearNumber}</strong>
                <span className="vqt-sum-sep">·</span>
                <span>{activeMonth.season} (Tháng {activeMonthNum} · {activeMonth.name})</span>
                <span className="vqt-sum-sep">·</span>
                <span>Ngày {pad(activeDay)} ({tuanLabel})</span>
                <span className="vqt-sum-sep">·</span>
                <em>
                  {isLive ? `${pad(now.getHours())}:${pad(now.getMinutes())}` : activeCanh.range} (Giờ {activeCanh.name} · Khắc {activeKhac}/8)
                </em>
              </div>

              {/* Nơi phải làm việc bây giờ */}
              <div className="vqt-guide-card is-work">
                <h3>Nơi phải làm việc bây giờ</h3>
                {situation.workNow.map((w) => (
                  <div key={w.place} className="vqt-guide-row">
                    <strong>{w.place}</strong>
                    <p>{w.note}</p>
                  </div>
                ))}
              </div>

              {/* Các khu vực có thể đến */}
              <div className="vqt-guide-card is-open">
                <h3>Các khu vực có thể đến</h3>
                {situation.canVisit.map((area) => (
                  <p key={area}>✦ {area}</p>
                ))}
              </div>

              {/* Nơi không được đến / đã đóng */}
              <div className="vqt-guide-card is-blocked">
                <h3>Nơi không được đến / Đã đóng</h3>
                {situation.restricted.map((area) => (
                  <p key={area}>✕ {area}</p>
                ))}
              </div>
            </div>
          )}

          {refTab === 'calendar' && (
            <div className="vqt-section">
              <div className="vqt-cal-head">
                <div>
                  <span className="vqt-kicker">CHỌN NGÀY ĐỂ TRA LỊCH TRIỀU</span>
                  <h3>
                    Tháng {activeMonthNum} · {activeMonth.name} ({activeMonth.season})
                  </h3>
                </div>
                <select
                  className="vqt-month-select"
                  value={activeMonthNum}
                  onChange={(e) => selectSimMonth(Number(e.target.value))}
                  aria-label="Chọn tháng"
                >
                  {MONTHS_12.map((m) => (
                    <option key={m.num} value={m.num}>
                      Tháng {m.num} · {m.name}
                    </option>
                  ))}
                </select>
              </div>

              {[
                { label: 'Thượng tuần (1–10)', start: 1, end: 10 },
                { label: 'Trung tuần (11–20)', start: 11, end: 20 },
                { label: `Hạ tuần (21–${daysInActiveMonth})`, start: 21, end: daysInActiveMonth },
              ].map((tuan) => (
                <div key={tuan.label} className="vqt-tuan-group">
                  <span className="vqt-tuan-lbl">{tuan.label}</span>
                  <div className="vqt-days-grid">
                    {Array.from({ length: tuan.end - tuan.start + 1 }, (_, i) => tuan.start + i).map((d) => {
                      const isDai = d === 1 || d === 15;
                      const isHuu = d === 10 || d === 20 || d === daysInActiveMonth;
                      const isQ = d === 1 && [1, 4, 7, 10].includes(activeMonthNum);
                      const isSel = d === activeDay;
                      return (
                        <button
                          key={d}
                          type="button"
                          className={`vqt-day-cell ${isSel ? 'is-selected' : ''} ${isDai ? 'is-dai' : ''} ${isHuu ? 'is-huu' : ''} ${isQ ? 'is-quarter' : ''}`}
                          onClick={() => selectSimDay(d)}
                        >
                          <span>{pad(d)}</span>
                          <i className="vqt-day-tag">
                            {isQ ? 'Quý' : isDai ? 'Đại' : isHuu ? 'Hưu' : ''}
                          </i>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="vqt-cal-legend">
                <span><i className="dot-q" /> Mốc Quý (1/1, 1/4, 1/7, 1/10)</span>
                <span><i className="dot-dai" /> Đại Triều (1, 15)</span>
                <span><i className="dot-huu" /> Hưu Mộc (10, 20, cuối tháng)</span>
              </div>
            </div>
          )}

          {refTab === 'months' && (
            <div className="vqt-section">
              <div className="vqt-block">
                <h3>Niên hiệu</h3>
                <p>✦ {ERA_INFO.currentText}</p>
                <p>✦ {ERA_INFO.rule}</p>
              </div>

              <div className="vqt-block">
                <h3>4 Quý trong năm</h3>
                <p>{QUARTER_NOTE}</p>
              </div>

              <div className="vqt-months-grid">
                {MONTHS_12.map((m) => (
                  <button
                    key={m.num}
                    type="button"
                    className={`vqt-mcard ${m.num === activeMonthNum ? 'is-active' : ''} ${m.isQuarterStart ? 'is-q' : ''}`}
                    onClick={() => {
                      selectSimMonth(m.num);
                      setRefTab('calendar');
                    }}
                  >
                    <div className="vqt-mcard-top">
                      <strong>Tháng {m.num}</strong>
                      <span>Quý {m.quarter}</span>
                    </div>
                    <span className="vqt-mcard-name">{m.name}</span>
                    <span className="vqt-mcard-season">
                      {m.season}{m.isQuarterStart ? ' · Mốc đầu quý' : ''}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {refTab === 'hours' && (
            <div className="vqt-section">
              <div className="vqt-block">
                <h3>12 Canh giờ (2 giờ hiện đại / canh · 8 khắc / canh · 15 phút / khắc)</h3>
                <div className="vqt-canh-list">
                  {CANH_GIO_12.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`vqt-canh-row ${idx === activeCanhIdx ? 'is-active' : ''}`}
                      onClick={() => selectSimCanh(idx)}
                    >
                      <span className="vqt-crow-hanzi">{c.hanzi}</span>
                      <strong>Giờ {c.name}</strong>
                      <span className="vqt-crow-range">{c.range}</span>
                      <span className="vqt-crow-watch">{c.nightWatch || '—'}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="vqt-block">
                <h3>5 Canh đêm</h3>
                {NIGHT_WATCHES.map((nw) => (
                  <p key={nw.watch}>
                    ✦ <strong>{nw.watch}:</strong> {nw.canh} ({nw.range})
                  </p>
                ))}
              </div>
            </div>
          )}

          {refTab === 'rules' && (
            <div className="vqt-section">
              <div className="vqt-block">
                <h3>Niên hiệu & 4 Quý trong năm</h3>
                <p>✦ {ERA_INFO.currentText} {ERA_INFO.rule}</p>
                <p>✦ {QUARTER_NOTE}</p>
              </div>

              <div className="vqt-block">
                <h3>Giờ quan trọng trong cung & triều</h3>
                {IMPORTANT_HOURS.map((h) => (
                  <p key={h}>✦ {h}</p>
                ))}
              </div>

              <div className="vqt-block">
                <h3>Tuần, Hưu Mộc & Triều hội</h3>
                <p>✦ Thượng tuần: ngày 1–10 · Trung tuần: ngày 11–20 · Hạ tuần: ngày 21 đến hết tháng.</p>
                <p>✦ Hưu Mộc (ngày nghỉ của quan viên): ngày 10, 20 và 30 mỗi tháng (tháng ngắn thì ngày cuối).</p>
                <p>✦ Đại Triều: mùng 1 và ngày 15 mỗi tháng (Thừa Thiên Điện).</p>
                <p>✦ Thường Triều: các ngày còn lại, giờ Mão (Cần Chính Điện), trừ ngày Hưu mộc.</p>
              </div>

              <div className="vqt-block">
                <h3>Cách ghi khi đăng top</h3>
                {TOP_WRITING_NOTES.map((n) => (
                  <p key={n}>✦ {n}</p>
                ))}
                <div className="vqt-sample-top">
                  <span>Mẫu theo giờ đang chọn:</span>
                  <strong>
                    "Giờ {activeCanh.name} (khắc {activeKhac}), ngày {activeDay} tháng {activeMonthNum} ({activeMonth.name}) — {ERA_INFO.eraName} năm thứ {ERA_INFO.yearNumber}"
                  </strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
