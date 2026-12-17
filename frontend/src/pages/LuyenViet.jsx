import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { WRITING_ERAS } from '../data/writingEntries.js';
import './LuyenViet.css';

const renderWritingText = (text) => {
  if (!text) return null;
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, idx) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={idx} className="lv-bold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
};

export default function LuyenViet() {
  const [activeEraKey, setActiveEraKey] = useState(null);
  const [hoveredEntryId, setHoveredEntryId] = useState(null);
  const [pinnedEntryId, setPinnedEntryId] = useState(null);
  const [chapterByEntry, setChapterByEntry] = useState({});

  const activeEra = WRITING_ERAS.find((era) => era.key === activeEraKey) || null;
  const openEntryId = pinnedEntryId ?? hoveredEntryId;

  useEffect(() => {
    if (!activeEra) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (pinnedEntryId !== null) setPinnedEntryId(null);
        else setActiveEraKey(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeEra, pinnedEntryId]);

  const openEra = (era) => {
    setActiveEraKey(era.key);
    setHoveredEntryId(null);
    setPinnedEntryId(null);
  };

  const handleFolderClick = (entryId) => {
    setPinnedEntryId((prev) => (prev === entryId ? null : entryId));
  };

  return (
    <div className="lv-page">
      <div className="lv-bg" aria-hidden="true" />

      {!activeEra ? (
        <section className="lv-gallery" aria-label="Ba giai đoạn luyện viết">
          <div className="lv-triptych">
            {WRITING_ERAS.map((era) => {
              const filledCount = era.entries.filter((e) => e.title || e.content).length;
              return (
                <article
                  key={era.key}
                  className={`lv-era-card ${era.theme}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${era.code} ${era.title}`}
                  onClick={() => openEra(era)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openEra(era);
                    }
                  }}
                >
                  <div className="lv-era-art">
                    <img src={era.image} alt={era.title} className="lv-era-img" draggable="false" />
                  </div>

                  <div className="lv-era-meta">
                    <div className="lv-era-head">
                      <span className="lv-era-code">{era.code}</span>
                      <span className="lv-era-rule" aria-hidden="true" />
                      <h2 className="lv-era-title">{era.title}</h2>
                    </div>

                    <div className="lv-era-foot">
                      <span className="lv-era-count">
                        {String(filledCount).padStart(2, '0')} / {String(era.entries.length).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        createPortal(
          <section
            className={`lv-binder-wrap ${activeEra.theme}`}
            aria-label={`Tập lưu trữ ${activeEra.title}`}
            style={{ '--era-image': `url(${activeEra.image})` }}
          >
          <div className="lv-binder">
            {/* Gáy bìa trái kiểu hồ sơ Délavé */}
            <aside className="lv-spine">
              <button
                type="button"
                className="lv-back-btn"
                onClick={() => setActiveEraKey(null)}
                aria-label="Quay lại 3 giai đoạn"
              >
                <span aria-hidden="true">←</span>
                <span>Mục lục</span>
              </button>

              <div className="lv-spine-vertical">
                <span className="lv-spine-kicker">WRITING ARCHIVE</span>
                <span className="lv-spine-era">
                  {activeEra.code} · {activeEra.title}
                </span>
              </div>

              <div className="lv-spine-footer">
                <span>HOÀI DU</span>
                <span>{activeEra.code}</span>
              </div>
            </aside>

            {/* Các thẻ gáy đứng xếp tầng (01 -> 05): trượt chuột để mở, nhấn chuột để giữ nguyên */}
            <div
              className={`lv-tabs-track ${openEntryId === null ? 'is-all-closed' : ''}`}
              role="tablist"
              aria-label="Danh sách bài viết"
              onMouseLeave={() => setHoveredEntryId(null)}
            >
              {activeEra.entries.map((entry, idx) => {
                const isOpen = openEntryId === entry.id;
                const isPinned = pinnedEntryId === entry.id;
                const tabOffset = 10 + idx * 14.5;
                return (
                  <div
                    key={entry.id}
                    className={`lv-folder ${isOpen ? 'is-open' : 'is-collapsed'} ${isPinned ? 'is-pinned' : ''}`}
                    style={{
                      '--folder-accent': entry.accent,
                      '--tab-top': `${tabOffset}%`,
                      zIndex: activeEra.entries.length - idx,
                    }}
                    onMouseEnter={() => {
                      if (pinnedEntryId === null) setHoveredEntryId(entry.id);
                    }}
                  >
                    {/* Mặt bìa/nội dung bên trong thẻ */}
                    <div
                      className="lv-folder-body"
                      onClick={() => {
                        if (!isPinned) setPinnedEntryId(entry.id);
                      }}
                    >
                      {!isOpen ? (
                        <div
                          className="lv-strip-cover"
                          style={{
                            backgroundImage: entry.coverImage
                              ? `url(${entry.coverImage})`
                              : 'var(--era-image)',
                            backgroundPosition: entry.coverImage
                              ? 'center'
                              : `${idx * 25}% center`,
                          }}
                        >
                          {!entry.coverImage && <div className="lv-strip-tint" />}
                          <div className="lv-strip-overlay" />
                          <span className="lv-strip-code">{entry.code}</span>
                          <span className="lv-strip-title">
                            {entry.title || `Bản thảo ${entry.code}`}
                          </span>
                        </div>
                      ) : (
                        <article className="lv-sheet" data-code={entry.code}>
                          {(() => {
                            const chapters = entry.chapters?.length
                              ? entry.chapters
                              : [
                                  {
                                    id: 1,
                                    code: '01',
                                    label: 'Chương 01',
                                    title: entry.title,
                                    subtitle: entry.subtitle,
                                    date: entry.date,
                                    content: entry.content,
                                  },
                                ];
                            const entryKey = `${activeEra.key}-${entry.id}`;
                            const activeChId = chapterByEntry[entryKey] ?? chapters[0].id;
                            const activeCh =
                              chapters.find((c) => c.id === activeChId) || chapters[0];
                            const displayTitle =
                              activeCh.title || entry.title || `Bản thảo số ${entry.code}`;
                            const displaySubtitle = activeCh.subtitle || entry.subtitle;
                            const displayDate = activeCh.date || entry.date;
                            const displayContent = activeCh.content || entry.content;

                            return (
                              <div className="lv-sheet-layout">
                                {/* Mini bar tag chuyển chương bên trái */}
                                <nav
                                  className="lv-chapter-bar"
                                  aria-label="Chuyển chương"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <span className="lv-chapter-kicker">CHƯƠNG</span>
                                  <div className="lv-chapter-list" role="tablist">
                                    {chapters.map((ch) => {
                                      const isCurrent = ch.id === activeCh.id;
                                      return (
                                        <button
                                          key={ch.id}
                                          type="button"
                                          role="tab"
                                          aria-selected={isCurrent}
                                          className={`lv-chapter-tag ${isCurrent ? 'is-active' : ''}`}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setPinnedEntryId(entry.id);
                                            setChapterByEntry((prev) => ({
                                              ...prev,
                                              [entryKey]: ch.id,
                                            }));
                                          }}
                                        >
                                          <span className="lv-chapter-tag-no">{ch.code}</span>
                                          <span className="lv-chapter-tag-lbl">
                                            {ch.title || ch.label}
                                          </span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                </nav>

                                {/* Nội dung trang giấy bên phải */}
                                <div className="lv-sheet-main">
                                  <header className="lv-sheet-head">
                                    <div className="lv-sheet-crumb">
                                      <span>{activeEra.code} · {activeEra.title}</span>
                                      <span>/</span>
                                      <span>NO.{entry.code}</span>
                                      <span>/</span>
                                      <span>{activeCh.label}</span>
                                      {displayDate && (
                                        <>
                                          <span>·</span>
                                          <span>{displayDate}</span>
                                        </>
                                      )}
                                    </div>

                                    <h1 className="lv-sheet-title">{displayTitle}</h1>

                                    {displaySubtitle && (
                                      <p className="lv-sheet-quote">{displaySubtitle}</p>
                                    )}
                                    <div className="lv-sheet-rule" />
                                  </header>

                                  <div className="lv-sheet-scroll">
                                    {displayContent ? (
                                      <p className="lv-sheet-content">
                                        {renderWritingText(displayContent)}
                                      </p>
                                    ) : (
                                      <div className="lv-sheet-empty">
                                        <span className="lv-empty-code">
                                          NO.{entry.code} · C.{activeCh.code}
                                        </span>
                                        <p>Trang giấy này đang để trống, chờ nét chữ tiếp theo của bạn.</p>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })()}
                        </article>
                      )}
                    </div>

                    {/* Gáy giấy xám + tai số thò ra so le (01, 02, 03, 04, 05) */}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isOpen}
                      className="lv-divider-rail"
                      onClick={() => handleFolderClick(entry.id)}
                      aria-label={entry.title ? `Mở ${entry.code} ${entry.title}` : `Mở thẻ ${entry.code}`}
                    >
                      <span className="lv-tab-ear">
                        <span className="lv-tab-num">{entry.code}</span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>,
        document.body
        )
      )}
    </div>
  );
}
