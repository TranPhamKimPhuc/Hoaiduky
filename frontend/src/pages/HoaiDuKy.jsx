import { useEffect, useRef, useState } from 'react';
import { TICKET_SECTIONS } from '../data/hoaiDuKyTickets.js';
import './HoaiDuKy.css';

const CloverMark = () => (
  <svg viewBox="0 0 36 36" width="30" height="30" fill="currentColor" aria-hidden="true">
    <circle cx="18" cy="9" r="6.2" />
    <circle cx="18" cy="27" r="6.2" />
    <circle cx="9" cy="18" r="6.2" />
    <circle cx="27" cy="18" r="6.2" />
    <circle cx="18" cy="18" r="4" fill="#fff" fillOpacity="0.35" />
  </svg>
);

const Barcode = () => (
  <svg viewBox="0 0 180 22" className="ticket-barcode" preserveAspectRatio="none" aria-hidden="true">
    {[
      [0, 3], [5, 1.5], [9, 4], [15, 2], [19, 1.5], [23, 3.5], [29, 2], [33, 4],
      [40, 1.5], [44, 3], [49, 2], [54, 4.5], [61, 1.5], [65, 2.5], [70, 3.5], [76, 1.5],
      [80, 3], [85, 2], [90, 4], [96, 1.5], [100, 3], [105, 2], [110, 3.5], [116, 1.5],
      [120, 4], [126, 2], [131, 3], [136, 1.5], [140, 4.5], [147, 2], [152, 3], [157, 1.5],
      [161, 3.5], [167, 2], [172, 3], [177, 3],
    ].map(([x, w], i) => (
      <rect key={i} x={x} y="0" width={w} height="22" fill="currentColor" />
    ))}
  </svg>
);

const MiniQr = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" className="ticket-qr" aria-hidden="true">
    <path d="M2 2h7v7H2V2Zm2 2v3h3V4H4Zm11-2h7v7h-7V2Zm2 2v3h3V4h-3ZM2 15h7v7H2v-7Zm2 2v3h3v-3H4Zm9-2h2v2h-2v-2Zm4 0h5v2h-3v3h-2v-5Zm-4 4h2v3h-2v-3Zm4 2h3v1h-3v-1Zm-6-9h2v3h-2v-3Zm3 1h3v2h-3v-2Z" />
  </svg>
);

const ChevronIcon = ({ dir }) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === 'left' ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
  </svg>
);

const renderStoryText = (text) => {
  if (!text) return null;
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, idx) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={idx} className="story-bold">{part.slice(2, -2)}</strong>
    ) : (
      part
    )
  );
};

export default function HoaiDuKy() {
  const rowRefs = useRef({});
  const dragRef = useRef(null);
  const justDraggedRef = useRef(false);
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const slideRow = (key, dir) => {
    const el = rowRefs.current[key];
    if (!el) return;
    setHovered(null);
    const step = Math.max(260, Math.round(el.clientWidth * 0.62));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const onRowMouseDown = (key, e) => {
    if (e.button !== 0) return;
    const el = rowRefs.current[key];
    if (!el) return;
    dragRef.current = { key, el, startX: e.clientX, scrollLeft: el.scrollLeft, moved: false };
    el.classList.add('is-dragging');
  };

  const onRowMouseMove = (e) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 4) {
      d.moved = true;
      setHovered(null);
    }
    d.el.scrollLeft = d.scrollLeft - dx;
  };

  const onRowMouseUp = () => {
    const d = dragRef.current;
    if (!d) return;
    if (d.moved) {
      justDraggedRef.current = true;
      setTimeout(() => { justDraggedRef.current = false; }, 60);
    }
    d.el.classList.remove('is-dragging');
    dragRef.current = null;
  };

  const handleOpen = (ticket, num, sectionLabel) => {
    if (justDraggedRef.current) return;
    if (!ticket.title && !ticket.note && !ticket.image) return;
    setHovered(null);
    setSelected({ ticket, num, sectionLabel });
  };

  const handleEnter = (ticket, num, e) => {
    if (dragRef.current || selected) return;
    if (!ticket.story) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const popWidth = 296;
    const gap = 14;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const openRight = rect.right + gap + popWidth <= vw - 16;
    const left = openRight
      ? rect.right + gap
      : Math.max(16, rect.left - gap - popWidth);
    const centerY = rect.top + rect.height / 2;
    const top = Math.min(Math.max(centerY, 170), vh - 170);
    setHovered({ ticket, num, left, top });
  };

  return (
    <div
      className="hdk-page"
      onMouseMove={onRowMouseMove}
      onMouseUp={onRowMouseUp}
      onMouseLeave={onRowMouseUp}
    >
      <div className="hoaiduky-bg" aria-hidden="true" />

      {TICKET_SECTIONS.map((section) => (
        <div key={section.key} className="ticket-section">
          <div className="ticket-section-head">
            <span className="ticket-section-label">{section.label}</span>
            <span className="ticket-section-line" aria-hidden="true" />
            <div className="ticket-section-nav">
              <button
                type="button"
                className="section-nav-btn"
                onClick={() => slideRow(section.key, -1)}
                aria-label={`Trượt trái ${section.label}`}
              >
                <ChevronIcon dir="left" />
              </button>
              <button
                type="button"
                className="section-nav-btn"
                onClick={() => slideRow(section.key, 1)}
                aria-label={`Trượt phải ${section.label}`}
              >
                <ChevronIcon dir="right" />
              </button>
            </div>
          </div>

          <section
            ref={(el) => { rowRefs.current[section.key] = el; }}
            className="ticket-row"
            aria-label={section.label}
            onMouseDown={(e) => onRowMouseDown(section.key, e)}
            onScroll={() => setHovered(null)}
          >
            {(() => {
              const indexed = section.tickets.map((ticket, idx) => ({
                ticket,
                hasContent: Boolean(ticket.title || ticket.note || ticket.image),
                num: String(idx + 1).padStart(2, '0'),
              }));
              const ordered = [
                ...indexed.filter((item) => item.hasContent).reverse(),
                ...indexed.filter((item) => !item.hasContent),
              ];
              return ordered.map(({ ticket, hasContent, num }) => (
                <div
                  key={ticket.id}
                  className="ticket-slot"
                  onMouseEnter={(e) => handleEnter(ticket, num, e)}
                  onMouseLeave={() => setHovered((cur) => (cur?.ticket.id === ticket.id ? null : cur))}
                >
                  <article
                    className={`ticket-card ${hasContent ? 'is-filled' : 'is-blank'} ${ticket.theme || ''}`}
                    aria-label={ticket.title || `Thẻ số ${num}`}
                    onClick={() => handleOpen(ticket, num, section.label)}
                  >
                    <div className="ticket-top">
                      <div className="ticket-art">
                        {ticket.image && (
                          <img src={ticket.image} alt={ticket.title || ''} className="ticket-img" draggable="false" />
                        )}
                        <div className="ticket-stamp">
                          <CloverMark />
                          <span className="ticket-vert">NO.{num}</span>
                        </div>
                      </div>

                      <div className="ticket-info">
                        <div className="ticket-info-head">
                          <strong className="ticket-title">
                            {hasContent ? ticket.title || `KÝ ỨC ${num}` : ''}
                          </strong>
                          {hasContent && ticket.subtitle && (
                            <span className="ticket-sub">{ticket.subtitle}</span>
                          )}
                        </div>
                        <div className="ticket-info-foot">
                          <p className="ticket-note">{hasContent ? ticket.note : ''}</p>
                          <MiniQr />
                        </div>
                      </div>
                    </div>

                    <div className="ticket-tear" aria-hidden="true" />

                    <div className="ticket-stub">
                      <div className="stub-code">
                        <Barcode />
                        <span className="stub-ref">REF. {ticket.ref}</span>
                      </div>

                      <div className="stub-arch" aria-hidden="true">
                        <CloverMark />
                      </div>

                      <div className="stub-preview">
                        {ticket.image && (
                          <img src={ticket.image} alt="" className="stub-img" draggable="false" />
                        )}
                      </div>

                      <div className="stub-footer">
                        <span>{hasContent ? ticket.stubFooter || ticket.title || 'HOÀI DU KÝ' : `THẺ ${num}`}</span>
                      </div>
                    </div>
                  </article>
                </div>
              ));
            })()}
          </section>
        </div>
      ))}

      {hovered && !selected && (
        <aside
          className={`ticket-story-pop is-visible ${hovered.ticket.theme || ''}`}
          style={{ left: hovered.left, top: hovered.top }}
          aria-hidden="true"
        >
          <div className="story-pop-head">
            <span className="story-pop-no">NO.{hovered.num}</span>
            {hovered.ticket.subtitle && (
              <span className="story-pop-date">{hovered.ticket.subtitle}</span>
            )}
          </div>
          <h4 className="story-pop-title">{hovered.ticket.title}</h4>
          <div className="story-pop-rule" />
          <p className="story-pop-body">{renderStoryText(hovered.ticket.story)}</p>
          {hovered.ticket.note && (
            <p className="story-pop-quote">{hovered.ticket.note}</p>
          )}
        </aside>
      )}

      {selected && (
        <div
          className="story-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.ticket.title}
          onClick={() => setSelected(null)}
        >
          <div
            className={`story-modal ${selected.ticket.theme || ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="story-modal-art">
              {selected.ticket.image && (
                <img
                  src={selected.ticket.image}
                  alt={selected.ticket.title || ''}
                  className="story-modal-img"
                />
              )}
              <div className="story-modal-art-meta">
                <span>NO.{selected.num}</span>
                <span>REF. {selected.ticket.ref}</span>
              </div>
            </div>

            <div className="story-modal-content">
              <div className="story-modal-top">
                <div className="story-modal-meta">
                  <span className="story-modal-section">{selected.sectionLabel}</span>
                  {selected.ticket.subtitle && (
                    <>
                      <span className="story-modal-dot">·</span>
                      <span>{selected.ticket.subtitle}</span>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  className="story-modal-close"
                  onClick={() => setSelected(null)}
                  aria-label="Đóng"
                >
                  ×
                </button>
              </div>

              <h3 className="story-modal-title">{selected.ticket.title}</h3>
              {selected.ticket.note && (
                <p className="story-modal-quote">{selected.ticket.note}</p>
              )}
              <div className="story-modal-rule" />

              <div className="story-modal-scroll">
                <p className="story-modal-body">{renderStoryText(selected.ticket.story)}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
