import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext.jsx';
import './StatusCapsule.css';

const WifiIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
    <path d="M12 18.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5Zm-4.6-3.3a6.5 6.5 0 0 1 9.2 0l-1.5 1.5a4.4 4.4 0 0 0-6.2 0l-1.5-1.5Zm-3.3-3.3a11.2 11.2 0 0 1 15.8 0l-1.5 1.5a9 9 0 0 0-12.8 0l-1.5-1.5ZM.8 8.6a15.9 15.9 0 0 1 22.4 0l-1.5 1.5a13.8 13.8 0 0 0-19.4 0L.8 8.6Z" />
  </svg>
);

const BatteryIcon = () => (
  <svg viewBox="0 0 28 14" width="24" height="12" fill="none">
    <rect x="0.75" y="0.75" width="23.5" height="12.5" rx="3.5" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
    <rect x="2.8" y="2.8" width="18.4" height="8.4" rx="1.8" fill="currentColor" />
    <path d="M26 5v4c.8-.3 1.5-1 1.5-2s-.7-1.7-1.5-2Z" fill="currentColor" opacity="0.65" />
  </svg>
);

const SoundIcon = ({ on }) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 5 6 9H3v6h3l5 4V5Z" />
    {on ? (
      <>
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M18.5 6a8.5 8.5 0 0 1 0 12" />
      </>
    ) : (
      <path d="m16 9 5 6m0-6-5 6" opacity="0.6" />
    )}
  </svg>
);

export default function StatusCapsule({ locked = false }) {
  const [audioOpen, setAudioOpen] = useState(false);
  const popoverRef = useRef(null);

  const {
    current,
    playing,
    positionMs,
    totalDurationMs,
    togglePlay,
    nextTrack,
    prevTrack,
    seekToMs,
    volume,
    setVolume,
    changeVolume,
  } = useSpotifyPlayer();

  useEffect(() => {
    if (!audioOpen) return;
    const onDown = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setAudioOpen(false);
      }
    };
    window.addEventListener('pointerdown', onDown);
    return () => window.removeEventListener('pointerdown', onDown);
  }, [audioOpen]);

  const progress = totalDurationMs > 0 ? Math.min((positionMs / totalDurationMs) * 100, 100) : 0;

  return (
    <div
      className="status-capsule-wrap"
      ref={popoverRef}
      onPointerDown={(e) => e.stopPropagation()}
      onWheel={(e) => e.stopPropagation()}
    >
      <div className="ipad-status-capsule">
        <button
          type="button"
          className={`cap-btn ${playing || audioOpen ? 'is-on' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setAudioOpen((o) => !o);
          }}
          title="Trung tâm âm thanh & nhạc đang phát"
          aria-label="Âm thanh"
        >
          {playing ? (
            <span className="nav-wave" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          ) : (
            <SoundIcon on={volume > 0} />
          )}
          <span className="cap-label nav-track-name">
            {playing && current ? current.title : 'Âm thanh'}
          </span>
        </button>

        <span className="cap-divider" aria-hidden="true" />

        <span className="ipad-sys-icons">
          <WifiIcon />
          <span>100%</span>
          <BatteryIcon />
        </span>
      </div>

      {audioOpen && (
        <div className="audio-popover" role="dialog" aria-label="Điều khiển âm thanh">
          {current && (
            <div className="audio-now">
              <img src={current.cover} alt="" className="audio-art" />
              <div className="audio-meta">
                <strong>{current.title}</strong>
                <span>{current.artist}</span>
                <div
                  className="audio-bar"
                  style={{ cursor: 'pointer' }}
                  onClick={(e) => {
                    if (!totalDurationMs) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
                    seekToMs(ratio * totalDurationMs);
                  }}
                >
                  <div className="audio-bar-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
              <div className="audio-trans">
                <button type="button" onClick={prevTrack} aria-label="Bài trước">⏮</button>
                <button type="button" className="is-main" onClick={togglePlay} aria-label={playing ? 'Tạm dừng' : 'Phát'}>
                  {playing ? '⏸' : '▶'}
                </button>
                <button type="button" onClick={() => nextTrack(true)} aria-label="Bài sau">⏭</button>
              </div>
            </div>
          )}

          <div className="audio-vol-row">
            <button type="button" className="vol-step" onClick={() => changeVolume(-8)} aria-label="Giảm âm lượng">−</button>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="audio-range"
              aria-label="Âm lượng"
            />
            <button type="button" className="vol-step" onClick={() => changeVolume(8)} aria-label="Tăng âm lượng">+</button>
            <span className="vol-pct">{volume}%</span>
          </div>

          {!locked && (
            <div className="audio-foot">
              <Link
                to="/spotify"
                className="open-sp-link"
                onClick={() => setAudioOpen(false)}
              >
                Mở Spotify →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
