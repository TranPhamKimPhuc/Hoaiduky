import { useEffect, useMemo, useRef, useState } from 'react';
import { RELATIONSHIP_LETTERS } from '../data/relationshipLetters.js';
import './Relationship.css';

const REL_FRAMES = [
  { id: 1, image: '/rel-1.jpg', alt: 'Khung ảnh 1' },
  { id: 2, image: '/rel-2.jpg', alt: 'Khung ảnh 2' },
  { id: 3, image: '/rel-3.jpg', alt: 'Khung ảnh 3' },
];

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const LETTER_FOLIOS = [];
for (let i = 0; i < RELATIONSHIP_LETTERS.length; i += 5) {
  LETTER_FOLIOS.push({
    index: LETTER_FOLIOS.length,
    roman: ROMAN[LETTER_FOLIOS.length] || String(LETTER_FOLIOS.length + 1),
    range: `${String(i + 1).padStart(2, '0')}–${String(Math.min(i + 5, RELATIONSHIP_LETTERS.length)).padStart(2, '0')}`,
    letters: RELATIONSHIP_LETTERS.slice(i, i + 5),
  });
}

/* Bảng màu đồng bộ chặt theo nền màu nước xanh ngọc – lam sương & Blue Whisper */
const BG_ENVELOPE_PALETTE = [
  { a: '#f7fcfc', b: '#d7eef0', flap: '#cde8eb', trim: 'rgba(75, 144, 165, 0.42)' },
  { a: '#f6faff', b: '#d6e6f7', flap: '#c9dff4', trim: 'rgba(72, 118, 166, 0.42)' },
  { a: '#f8f9fe', b: '#dfe4f6', flap: '#d5dcf3', trim: 'rgba(92, 112, 168, 0.4)' },
  { a: '#f5fbfd', b: '#cfe6f0', flap: '#c3dfec', trim: 'rgba(66, 132, 152, 0.42)' },
  { a: '#f6fcf9', b: '#d6efe6', flap: '#cae8dd', trim: 'rgba(68, 138, 124, 0.4)' },
  { a: '#f7f9fc', b: '#dbe3ec', flap: '#d0dbe7', trim: 'rgba(83, 118, 140, 0.42)' },
  { a: '#f9fbfd', b: '#e2ecf5', flap: '#d8e5f1', trim: 'rgba(88, 128, 158, 0.4)' },
];

/* Tọa độ rải bàn thoáng đãng, giữ nhịp so le tự nhiên và không che chữ nhau */
const SCATTER_SLOTS = [
  { x: -410, y: -34, rot: -7.5, z: 2 },
  { x: -206, y: 54, rot: 5.5, z: 3 },
  { x: 0, y: -26, rot: -1.5, z: 5 },
  { x: 206, y: 54, rot: -5.5, z: 3 },
  { x: 410, y: -34, rot: 7.5, z: 2 },
];

const ArrowIcon = ({ dir }) => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === 'left' ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
  </svg>
);

const STAMP_SHAPES = ['stamp-tall', 'stamp-square', 'stamp-wide', 'stamp-arch'];

function buildRandomColorMap() {
  const map = {};
  for (const folio of LETTER_FOLIOS) {
    const pool = [...BG_ENVELOPE_PALETTE];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const shapes = [...STAMP_SHAPES, STAMP_SHAPES[Math.floor(Math.random() * STAMP_SHAPES.length)]];
    for (let i = shapes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shapes[i], shapes[j]] = [shapes[j], shapes[i]];
    }
    folio.letters.forEach((letter, idx) => {
      map[letter.id] = {
        ...pool[idx % pool.length],
        foil: Math.random() < 0.5 ? 'gold' : 'silver',
        stampShape: shapes[idx % shapes.length],
      };
    });
  }
  return map;
}

function EnvelopeCard({ letter, palette }) {
  return (
    <div
      className="env-shell"
      style={{
        '--env-paper-a': palette.a,
        '--env-paper-b': palette.b,
        '--env-paper-flap': palette.flap,
        '--env-trim': palette.trim,
        ...(letter.linerImage ? { '--env-liner-img': `url('${letter.linerImage}')` } : {}),
      }}
    >
      <div className="env-back">
        <div className="env-back-liner" />
      </div>

      {/* Bản thu nhỏ của Postcard ló lên khi di chuột vào phong thư */}
      <div className="env-card">
        <div className="mini-postcard">
          {letter.postcardImage ? (
            <img src={letter.postcardImage} alt={letter.name || ''} className="mini-pc-img" />
          ) : (
            <div className="mini-pc-blank">
              <span className="mini-pc-no">NO. {letter.code}</span>
              <strong className="mini-pc-title">{letter.name || 'Postcard'}</strong>
            </div>
          )}
        </div>
      </div>

      <div className="env-front">
        <div className="env-fold-left" />
        <div className="env-fold-right" />
        <div className="env-fold-bottom">
          <span className="env-tuck-slot" aria-hidden="true" />
        </div>
      </div>

      <div className="env-flap">
        <div className="env-flap-outer">
          <svg className="env-flap-border" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline points="1,14 50,98 99,14" fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <polyline points="5,16 50,91 95,16" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.45" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="env-flap-inner">
          <div className="env-flap-art" />
        </div>
      </div>

      <span className="env-swallow-seal" aria-hidden="true">
        <img src="/rel-seal-swallow.png" alt="" className="env-swallow-img" />
      </span>
    </div>
  );
}

export default function Relationship() {
  const pageRef = useRef(null);
  const [folioIdx, setFolioIdx] = useState(0);
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [flipped, setFlipped] = useState(false);
  const colorMap = useMemo(() => buildRandomColorMap(), []);

  const currentFolio = LETTER_FOLIOS[folioIdx];

  const openLetter = (letter) => {
    setFlipped(false);
    setSelectedLetter(letter);
  };

  const closeLetter = () => {
    setSelectedLetter(null);
    setFlipped(false);
  };

  const switchFolio = (nextIdx) => {
    const safe = (nextIdx + LETTER_FOLIOS.length) % LETTER_FOLIOS.length;
    closeLetter();
    setFolioIdx(safe);
  };

  useEffect(() => {
    if (!selectedLetter) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLetter();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedLetter]);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = pageRef.current;
      if (!el) return;
      const maxScroll = Math.max(1, window.innerHeight * 0.72);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      el.style.setProperty('--scroll-p', p.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={pageRef} className="rel-page" style={{ '--scroll-p': 0 }}>
      <div className="relationship-bg" aria-hidden="true" />

      {/* Phần mở đầu: Duyên Phận + 3 khung ảnh + 2 đàn chim */}
      <section className="rel-hero">
        <div className="rel-birds-left-flight" aria-hidden="true">
          <img
            src="/rel-birds-left.png"
            alt=""
            className="rel-birds-left-overlay"
          />
        </div>

        <div className="rel-hero-copy">
          <h1 className="rel-hero-title">Duyên Phận</h1>
        </div>

        <aside className="rel-frames" aria-label="Ba khung ảnh so le">
          {REL_FRAMES.map((frame, idx) => (
            <figure
              key={frame.id}
              className={`rel-frame rel-frame-${idx + 1} ${frame.image ? 'has-image' : 'is-empty'}`}
            >
              {frame.image && (
                <img src={frame.image} alt={frame.alt} className="rel-frame-img" />
              )}
            </figure>
          ))}

          <div className="rel-birds-flight" aria-hidden="true">
            <img
              src="/rel-birds.png"
              alt=""
              className="rel-birds-overlay"
            />
          </div>
        </aside>
      </section>

      {/* Phần bên dưới: 35 lá thư rải bàn tự nhiên với màu random theo nền */}
      <section className="rel-letters-section" aria-label="Tập thư duyên phận">
        <div className="folio-head">
          <span className="folio-kicker">TẬP {currentFolio.roman}</span>
          <span className="folio-sep" aria-hidden="true" />
          <span className="folio-range">THƯ {currentFolio.range}</span>
        </div>

        <div key={currentFolio.index} className="letters-stage">
          {currentFolio.letters.map((letter, idx) => {
            const slot = SCATTER_SLOTS[idx];
            const palette = colorMap[letter.id] || BG_ENVELOPE_PALETTE[0];
            return (
              <div
                key={letter.id}
                className="env-item"
                style={{
                  '--tx': `${slot.x}px`,
                  '--ty': `${slot.y}px`,
                  '--rot': `${slot.rot}deg`,
                  '--z': slot.z,
                  '--enter-delay': `${idx * 65}ms`,
                }}
                role="button"
                tabIndex={0}
                aria-label={letter.name ? `Mở lá thư ${letter.name}` : `Mở lá thư số ${letter.code}`}
                onClick={() => openLetter(letter)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLetter(letter);
                  }
                }}
              >
                <EnvelopeCard letter={letter} palette={palette} />
                <span className="env-caption">
                  {letter.name || `Lá thư ${letter.code}`}
                </span>
              </div>
            );
          })}
        </div>

        {/* Thanh chuyển 7 tập thư (01–35) */}
        <nav className="folio-nav" aria-label="Chuyển tập thư">
          <button
            type="button"
            className="folio-arrow"
            onClick={() => switchFolio(folioIdx - 1)}
            aria-label="Tập trước"
          >
            <ArrowIcon dir="left" />
          </button>

          <div className="folio-pills" role="tablist">
            {LETTER_FOLIOS.map((f) => (
              <button
                key={f.index}
                type="button"
                role="tab"
                aria-selected={folioIdx === f.index}
                className={`folio-pill ${folioIdx === f.index ? 'is-active' : ''}`}
                onClick={() => switchFolio(f.index)}
                title={`Tập ${f.roman} (${f.range})`}
              >
                {f.roman}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="folio-arrow"
            onClick={() => switchFolio(folioIdx + 1)}
            aria-label="Tập sau"
          >
            <ArrowIcon dir="right" />
          </button>
        </nav>
      </section>

      {/* Khi chọn lá thư: hiện to Con Tem răng cưa (có chữ ký Lavishly Yours) nghiêng sang Postcard lật 2 mặt */}
      {selectedLetter && (
        <div
          className="env-spotlight-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedLetter.name || `Lá thư ${selectedLetter.code}`}
          onClick={closeLetter}
        >
          <button
            type="button"
            className="env-spotlight-close"
            onClick={closeLetter}
            aria-label="Đóng"
          >
            ×
          </button>

          <div
            className={`postcard-showcase foil-${(colorMap[selectedLetter.id]?.foil) || 'gold'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Con tem răng cưa (4 dáng tem random: dọc / vuông / ngang / vòm), chữ ký Ballet to màu đen */}
            <div
              className={`stamp-piece ${colorMap[selectedLetter.id]?.stampShape || 'stamp-tall'}`}
              aria-label="Tem thư"
            >
              <div className="stamp-perforated">
                <div className="stamp-content">
                  <div className="stamp-art-box">
                    {selectedLetter.stampImage ? (
                      <img
                        src={selectedLetter.stampImage}
                        alt={selectedLetter.name || ''}
                        className="stamp-art-img"
                      />
                    ) : (
                      <div className="stamp-art-blank">
                        <span className="stamp-art-no">NO.{selectedLetter.code}</span>
                      </div>
                    )}
                    <span className="stamp-art-frame" aria-hidden="true" />
                  </div>
                  <span className="stamp-signature">
                    {selectedLetter.signature || 'text'}
                  </span>
                </div>
              </div>
            </div>

            {/* Postcard 2 mặt: bấm vào sẽ lật 3D mượt mà giữa Mặt trước (Hình) & Mặt sau (Thư viết thông tin) */}
            <div
              className={`postcard-scene ${flipped ? 'is-flipped' : ''}`}
              role="button"
              tabIndex={0}
              aria-pressed={flipped}
              aria-label="Bấm để lật mặt trước và mặt sau postcard"
              onClick={() => setFlipped((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((v) => !v);
                }
              }}
            >
              <div className="postcard-3d">
                {/* MẶT TRƯỚC: HÌNH */}
                <div className="pc-face pc-front">
                  {selectedLetter.postcardImage ? (
                    <img
                      src={selectedLetter.postcardImage}
                      alt={selectedLetter.name || ''}
                      className="pc-front-img"
                      style={
                        selectedLetter.postcardPosition
                          ? { objectPosition: selectedLetter.postcardPosition }
                          : undefined
                      }
                    />
                  ) : (
                    <div className="pc-front-blank">
                      <span className="pc-front-code">POSTCARD · NO.{selectedLetter.code}</span>
                      <strong className="pc-front-name">
                        {selectedLetter.name || `Lá Thư ${selectedLetter.code}`}
                      </strong>
                    </div>
                  )}
                  <span className="pc-glitter-layer" aria-hidden="true" />
                  <span className="pc-glass-sheen" aria-hidden="true" />
                  <span className="pc-front-badge">NO.{selectedLetter.code}</span>
                </div>

                {/* MẶT SAU: THƯ VIẾT THÔNG TIN */}
                <div className="pc-face pc-back">
                  <div className="pc-back-left">
                    <span className="pc-back-eyebrow">POST CARD · NO.{selectedLetter.code}</span>
                    {selectedLetter.quote && (
                      <p className="pc-back-quote">{selectedLetter.quote}</p>
                    )}
                    <div className="pc-back-scroll">
                      <p className="pc-back-note">
                        {selectedLetter.note || 'Chưa có lời nhắn gửi nào được viết ở mặt sau tấm bưu thiếp này.'}
                      </p>
                    </div>
                    <span className="pc-back-sign">
                      {selectedLetter.signature || 'text'}
                    </span>
                  </div>

                  <div className="pc-back-divider" aria-hidden="true" />

                  <div className="pc-back-right">
                    <div className="pc-postmark" aria-hidden="true">
                      <span className="postmark-ring">GHA</span>
                      <span className="postmark-waves" />
                    </div>

                    <div className="pc-addr-lines">
                      <div className="pc-addr-row">
                        <span className="pc-addr-lbl">Danh xưng</span>
                        <span className="pc-addr-val">{selectedLetter.name || '—'}</span>
                      </div>
                      <div className="pc-addr-row">
                        <span className="pc-addr-lbl">Tự / Hiệu</span>
                        <span className="pc-addr-val">{selectedLetter.alias || '—'}</span>
                      </div>
                      <div className="pc-addr-row">
                        <span className="pc-addr-lbl">Nhánh</span>
                        <span className="pc-addr-val">{selectedLetter.branch || '—'}</span>
                      </div>
                      <div className="pc-addr-row">
                        <span className="pc-addr-lbl">Duyên phận</span>
                        <span className="pc-addr-val">{selectedLetter.relation || '—'}</span>
                      </div>
                      <div className="pc-addr-row">
                        <span className="pc-addr-lbl">Liên hệ</span>
                        {selectedLetter.contactUrl ? (
                          <a
                            href={selectedLetter.contactUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pc-addr-val pc-addr-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {selectedLetter.contactName || selectedLetter.contactUrl}
                            <span className="pc-addr-link-arrow" aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          <span className="pc-addr-val">{selectedLetter.contactName || '—'}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
