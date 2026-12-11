import { useEffect, useRef } from 'react';
import './Relationship.css';

const REL_FRAMES = [
  { id: 1, image: '/rel-1.jpg', alt: 'Khung ảnh 1' },
  { id: 2, image: '/rel-2.jpg', alt: 'Khung ảnh 2' },
  { id: 3, image: '/rel-3.jpg', alt: 'Khung ảnh 3' },
];

export default function Relationship() {
  const pageRef = useRef(null);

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
    </div>
  );
}
