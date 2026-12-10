import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../api/client.js';
import './Spotify.css';

const PLAYLISTS = [
  { id: '37i9dQZF1DZ06evO1RrhGW', image: '/cassette-1.jpg' },
  { id: '1dLobPgO8Iq0HP1iN8aa6a', image: '/cassette-2.jpg' },
];

function formatTime(ms) {
  const totalSec = Math.max(0, Math.floor((ms || 0) / 1000));
  const m = Math.floor(totalSec / 60);
  const s = String(totalSec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

const SpotifyWordmark = () => (
  <div className="sp-brand">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.16a.75.75 0 0 1-.33-1.46c4.57-1.05 8.5-.6 11.66 1.34.36.22.47.68.25 1.03Zm1.22-2.72a.94.94 0 0 1-1.29.31c-3.23-1.99-8.15-2.56-11.97-1.4a.94.94 0 1 1-.55-1.8c4.37-1.33 9.79-.68 13.5 1.6.44.27.58.85.31 1.29Zm.11-2.83C14.04 8.57 7.66 8.36 3.97 9.48a1.12 1.12 0 1 1-.65-2.15c4.24-1.29 11.29-1.04 15.74 1.6a1.12 1.12 0 0 1-1.15 1.94Z" />
    </svg>
    <span>Spotify</span>
  </div>
);

const Waveform = ({ active }) => (
  <span className={`sp-wave ${active ? 'is-playing' : ''}`} aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
    <i />
  </span>
);

const ShuffleIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
  </svg>
);

const PrevSmallIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 5v14M18 6l-9 6 9 6V6Z" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <circle cx="12" cy="12" r="10" />
    <path d="M8.5 12.4 10.9 14.8 15.8 9.6" fill="none" stroke="#0d140e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M7 19h10M12 15v4" />
  </svg>
);

const RewindIcon = () => (
  <svg viewBox="0 0 28 20" width="28" height="20" fill="currentColor">
    <path d="M13 10 25 2.5v15L13 10ZM1 10 13 2.5v15L1 10Z" />
  </svg>
);

const ForwardIcon = () => (
  <svg viewBox="0 0 28 20" width="28" height="20" fill="currentColor">
    <path d="M15 10 3 2.5v15L15 10Zm12 0L15 2.5v15L27 10Z" />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 24 28" width="24" height="28" fill="currentColor">
    <path d="M4 2.8a1.5 1.5 0 0 1 2.28-1.28l15.6 11.2a1.5 1.5 0 0 1 0 2.56l-15.6 11.2A1.5 1.5 0 0 1 4 25.2V2.8Z" />
  </svg>
);

const PauseIcon = () => (
  <svg viewBox="0 0 24 28" width="24" height="28" fill="currentColor">
    <rect x="3" y="2" width="6.5" height="24" rx="2" />
    <rect x="14.5" y="2" width="6.5" height="24" rx="2" />
  </svg>
);

export default function Spotify() {
  const [playlistsById, setPlaylistsById] = useState({});
  const [activePlaylistId, setActivePlaylistId] = useState(PLAYLISTS[0].id);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [liked, setLiked] = useState(() => new Set());
  const [positionMs, setPositionMs] = useState(0);
  const [durationMs, setDurationMs] = useState(0);
  const [playerReady, setPlayerReady] = useState(false);
  const [lyrics, setLyrics] = useState({ loading: false, synced: false, lines: [] });
  const [error, setError] = useState('');

  const embedHostRef = useRef(null);
  const controllerRef = useRef(null);
  const wheelLock = useRef(0);
  const fetchedCovers = useRef(new Set());
  const autoAdvancedRef = useRef(false);
  const nextTrackRef = useRef(null);
  const lyricLineRefs = useRef([]);

  // Tải riêng từng playlist vào map tách biệt theo ID (tuyệt đối không gộp chung)
  useEffect(() => {
    let cancelled = false;
    Promise.all(PLAYLISTS.map((p) => api.getSpotifyPlaylist(p.id)))
      .then((results) => {
        if (cancelled) return;
        const map = {};
        results.forEach((pl) => {
          map[pl.id] = pl;
        });
        setPlaylistsById(map);
      })
      .catch((e) => {
        if (!cancelled) setError(e.message);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const activePlaylist = playlistsById[activePlaylistId] || null;
  const tracks = activePlaylist?.tracks || [];
  const current = tracks[index] || null;
  const totalDurationMs = durationMs > 0 ? durationMs : current?.duration || 0;
  const progress = totalDurationMs > 0 ? Math.min(positionMs / totalDurationMs, 1) : 0;

  // Tải thêm ảnh bìa cho các bài nằm gần bài đang chọn (chỉ cập nhật đúng playlist hiện tại)
  useEffect(() => {
    if (!tracks.length || !activePlaylist) return;
    const plId = activePlaylist.id;
    [-2, -1, 0, 1, 2].forEach((off) => {
      const i = (index + off + tracks.length) % tracks.length;
      const tr = tracks[i];
      if (!tr || !tr.id || tr.cover !== activePlaylist.cover || fetchedCovers.current.has(tr.id)) return;
      fetchedCovers.current.add(tr.id);
      api
        .getSpotifyCover(tr.id)
        .then(({ cover }) => {
          if (!cover) return;
          setPlaylistsById((prev) => {
            const pl = prev[plId];
            if (!pl) return prev;
            return {
              ...prev,
              [plId]: {
                ...pl,
                tracks: pl.tracks.map((item) => (item.id === tr.id ? { ...item, cover } : item)),
              },
            };
          });
        })
        .catch(() => { });
    });
  }, [index, tracks, activePlaylist]);

  // Chọn 1 bài trong playlist hiện tại hoặc chuyển sang playlist khác
  const selectFromPlaylist = useCallback(
    (plId, trackIdx = 0, autoPlay = true) => {
      const pl = playlistsById[plId];
      if (!pl || !pl.tracks?.length) return;
      const wrapped = ((trackIdx % pl.tracks.length) + pl.tracks.length) % pl.tracks.length;
      const target = pl.tracks[wrapped];

      setActivePlaylistId(plId);
      setIndex(wrapped);
      setPositionMs(0);
      setDurationMs(target?.duration || 0);
      autoAdvancedRef.current = false;

      if (controllerRef.current && target?.uri) {
        controllerRef.current.loadUri(target.uri);
        if (autoPlay) {
          setTimeout(() => controllerRef.current?.play(), 150);
        }
      }
    },
    [playlistsById]
  );

  const selectTrack = useCallback(
    (nextIndex, autoPlay = true) => {
      selectFromPlaylist(activePlaylistId, nextIndex, autoPlay);
    },
    [activePlaylistId, selectFromPlaylist]
  );

  const nextTrack = useCallback(
    (autoPlay = playing) => {
      if (!tracks.length) return;
      if (shuffle && tracks.length > 1) {
        let r = index;
        while (r === index) r = Math.floor(Math.random() * tracks.length);
        selectTrack(r, autoPlay);
      } else {
        selectTrack(index + 1, autoPlay);
      }
    },
    [tracks.length, shuffle, index, selectTrack, playing]
  );

  nextTrackRef.current = nextTrack;

  const prevTrack = useCallback(() => {
    if (positionMs > 3000 && controllerRef.current) {
      controllerRef.current.seek(0);
      setPositionMs(0);
      return;
    }
    selectTrack(index - 1, playing);
  }, [positionMs, index, selectTrack, playing]);

  // Khởi tạo Spotify Official Embed IFrame API
  useEffect(() => {
    const firstTrack = playlistsById[PLAYLISTS[0].id]?.tracks?.[0];
    if (!firstTrack || !embedHostRef.current || controllerRef.current) return;

    let cancelled = false;
    const initController = (IFrameAPI) => {
      if (cancelled || !embedHostRef.current || controllerRef.current) return;
      IFrameAPI.createController(
        embedHostRef.current,
        {
          uri: firstTrack.uri,
          width: '100%',
          height: 80,
          theme: '0',
        },
        (controller) => {
          if (cancelled) return;
          controllerRef.current = controller;
          setPlayerReady(true);

          controller.addListener('playback_update', (e) => {
            const { isPaused, position, duration } = e.data || {};
            setPlaying(!isPaused);
            if (typeof position === 'number') setPositionMs(position);
            if (typeof duration === 'number' && duration > 0) setDurationMs(duration);

            if (duration > 0 && position >= duration - 600 && !isPaused && !autoAdvancedRef.current) {
              autoAdvancedRef.current = true;
              nextTrackRef.current?.(true);
            }
          });
        }
      );
    };

    if (window.__spotifyIframeAPI) {
      initController(window.__spotifyIframeAPI);
    } else {
      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        window.__spotifyIframeAPI = IFrameAPI;
        initController(IFrameAPI);
      };
      if (!document.getElementById('spotify-iframe-api')) {
        const script = document.createElement('script');
        script.id = 'spotify-iframe-api';
        script.src = 'https://open.spotify.com/embed/iframe-api/v1';
        script.async = true;
        document.body.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [playlistsById]);

  // Tải lời nhạc đồng bộ theo bài đang chọn
  useEffect(() => {
    if (!current) return;
    let cancelled = false;
    lyricLineRefs.current = [];
    setLyrics({ loading: true, synced: false, lines: [] });
    api
      .getSpotifyLyrics(current.title, current.artist, current.duration)
      .then((data) => {
        if (!cancelled) {
          setLyrics({
            loading: false,
            synced: Boolean(data?.synced),
            lines: Array.isArray(data?.lines) ? data.lines : [],
          });
        }
      })
      .catch(() => {
        if (!cancelled) setLyrics({ loading: false, synced: false, lines: [] });
      });
    return () => {
      cancelled = true;
    };
  }, [current?.id]);

  // Tìm dòng lời đang hát theo positionMs
  let activeLyricIdx = -1;
  if (lyrics.synced && lyrics.lines.length) {
    for (let i = 0; i < lyrics.lines.length; i++) {
      if (lyrics.lines[i].timeMs <= positionMs + 250) activeLyricIdx = i;
      else break;
    }
  }

  // Lấy đúng dòng đang hát và dòng sắp tới (ẩn toàn bộ lời đã hát qua)
  const currentLine =
    lyrics.synced && activeLyricIdx >= 0 ? lyrics.lines[activeLyricIdx] : null;
  const nextLine = lyrics.synced
    ? lyrics.lines[activeLyricIdx >= 0 ? activeLyricIdx + 1 : 0] || null
    : null;

  const togglePlay = useCallback(() => {
    if (!controllerRef.current) return;
    controllerRef.current.togglePlay();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') nextTrack(playing);
      else if (e.key === 'ArrowLeft') prevTrack();
      else if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nextTrack, prevTrack, togglePlay, playing]);

  const onCarouselWheel = (e) => {
    const now = Date.now();
    if (now - wheelLock.current < 260) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 18) return;
    wheelLock.current = now;
    if (delta > 0) nextTrack(playing);
    else prevTrack();
  };

  const handleSeekClick = (e) => {
    if (!controllerRef.current || !totalDurationMs) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const targetSec = Math.floor((ratio * totalDurationMs) / 1000);
    controllerRef.current.seek(targetSec);
    setPositionMs(targetSec * 1000);
  };

  const toggleLike = () => {
    if (!current) return;
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(current.id)) next.delete(current.id);
      else next.add(current.id);
      return next;
    });
  };

  if (error) {
    return (
      <div className="sp-loading">
        <SpotifyWordmark />
        <p className="sp-status">Không tải được danh sách nhạc: {error}</p>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="sp-loading">
        <SpotifyWordmark />
        <p className="sp-status">Đang tải danh sách nhạc...</p>
      </div>
    );
  }

  const visibleSlots = [-2, -1, 0, 1, 2].map((offset) => {
    const idx = ((index + offset) % tracks.length + tracks.length) % tracks.length;
    return { offset, idx, track: tracks[idx] };
  });

  const isLiked = liked.has(current.id);
  const isShortPreview = durationMs > 0 && durationMs <= 35000 && (current.duration || 0) > 60000;

  return (
    <div className="sp-layout">
      <div
        className="sp-ambient-bg"
        style={{ backgroundImage: `url(${current.cover})` }}
        aria-hidden="true"
      />

      {/* Kệ băng Cassette & Tracklist bên trái */}
      <aside className="sp-shelf" aria-label="Kệ danh sách phát">
        <div className="shelf-kicker">KỆ PLAYLIST</div>
        <div className="cassette-grid">
          {PLAYLISTS.map((meta) => {
            const pl = playlistsById[meta.id];
            const isActive = meta.id === activePlaylistId;
            return (
              <button
                key={meta.id}
                type="button"
                className={`cassette-card ${isActive ? 'is-active' : ''}`}
                onClick={() => selectFromPlaylist(meta.id, 0, true)}
              >
                <div className="cassette-thumb">
                  <img src={meta.image} alt={pl?.title || 'Cassette'} draggable="false" />
                </div>
                <strong className="cassette-title">{pl?.title || 'Đang tải...'}</strong>
                <span className="cassette-count">{pl ? `${pl.tracks.length} bài` : '—'}</span>
              </button>
            );
          })}
        </div>

        <div className="shelf-divider" />

        <div className="tracklist-head">
          <span className="shelf-kicker">TRACKLIST</span>
          <span className="tracklist-name">{activePlaylist?.title}</span>
        </div>

        <div className="tracklist-scroll">
          {tracks.map((tr, i) => {
            const isCurrent = i === index;
            return (
              <button
                key={`${activePlaylistId}-${tr.id}-${i}`}
                type="button"
                className={`track-row ${isCurrent ? 'is-current' : ''}`}
                onClick={() => selectFromPlaylist(activePlaylistId, i, true)}
              >
                <span className="track-num">
                  {isCurrent && playing ? <Waveform active /> : String(i + 1).padStart(2, '0')}
                </span>
                <div className="track-meta">
                  <strong>{tr.title}</strong>
                  <span>{tr.artist}</span>
                </div>
                <span className="track-dur">{formatTime(tr.duration)}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Vùng Cover Flow & Điều khiển ở giữa */}
      <div className="sp-screen" onWheel={onCarouselWheel}>
        <SpotifyWordmark />

        <div className="sp-carousel" aria-label="Danh sách bài hát">
          {visibleSlots.map(({ offset, idx, track }) => (
            <button
              key={`${activePlaylistId}-${offset}-${track.id}`}
              type="button"
              className={`sp-card pos-${offset < 0 ? `n${Math.abs(offset)}` : offset}`}
              onClick={() => (offset === 0 ? togglePlay() : selectTrack(idx, true))}
              aria-label={track.title}
            >
              <div className="sp-card-art">
                <img src={track.cover} alt={track.title} draggable="false" />
              </div>
              <div className="sp-card-meta">
                <div className="sp-card-text">
                  <strong>{track.title}</strong>
                  <span>{track.artist}</span>
                </div>
                {offset === 0 && <Waveform active={playing} />}
              </div>
            </button>
          ))}
        </div>

        {/* Thanh kính mờ giữa */}
        <div className="sp-glass-bar">
          <div className="sp-bar-left">
            <button
              type="button"
              className={`sp-icon-btn ${shuffle ? 'is-active' : ''}`}
              onClick={() => setShuffle((s) => !s)}
              title="Phát ngẫu nhiên"
              aria-label="Phát ngẫu nhiên"
            >
              <ShuffleIcon />
            </button>
            <button
              type="button"
              className="sp-icon-btn"
              onClick={prevTrack}
              title="Bài trước"
              aria-label="Bài trước"
            >
              <PrevSmallIcon />
            </button>
          </div>

          <div className="sp-bar-center">
            <img src={current.cover} alt="" className="sp-mini-art" />
            <div className="sp-bar-info">
              <div className="sp-bar-titles">
                <strong>{current.title}</strong>
                <span>
                  {current.artist} · {formatTime(positionMs)} / {formatTime(totalDurationMs)}
                </span>
              </div>
              <div
                className="sp-progress-track"
                onClick={handleSeekClick}
                role="slider"
                aria-valuenow={Math.round(progress * 100)}
              >
                <div className="sp-progress-fill" style={{ width: `${progress * 100}%` }} />
              </div>
            </div>
            <Waveform active={playing} />
          </div>

          <div className="sp-bar-right">
            <button
              type="button"
              className={`sp-like-btn ${isLiked ? 'is-liked' : ''}`}
              onClick={toggleLike}
              title="Yêu thích"
              aria-label="Yêu thích"
            >
              <CheckIcon />
            </button>
            <a
              href={current.spotifyUrl}
              target="_blank"
              rel="noreferrer"
              className="sp-icon-btn"
              title="Mở trên Spotify"
              aria-label="Mở trên Spotify"
            >
              <ExternalIcon />
            </a>
          </div>
        </div>

        {/* Bộ điều khiển lớn phía dưới */}
        <div className="sp-controls">
          <span className="sp-time-label">{formatTime(positionMs)}</span>

          <div className="sp-transport">
            <button type="button" className="sp-trans-btn" onClick={prevTrack} aria-label="Bài trước">
              <RewindIcon />
            </button>
            <button
              type="button"
              className="sp-play-btn"
              onClick={togglePlay}
              disabled={!playerReady}
              aria-label={playing ? 'Tạm dừng' : 'Phát'}
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button type="button" className="sp-trans-btn" onClick={() => nextTrack(playing)} aria-label="Bài tiếp theo">
              <ForwardIcon />
            </button>
          </div>

          <span className="sp-time-label">{formatTime(totalDurationMs)}</span>
        </div>

        {isShortPreview && (
          <a
            href="https://accounts.spotify.com/login"
            target="_blank"
            rel="noreferrer"
            className="sp-login-note"
          >
            Đăng nhập Spotify trên trình duyệt để phát trọn thời lượng bài ({formatTime(current.duration)}) →
          </a>
        )}

        <a
          href={activePlaylist?.spotifyUrl}
          target="_blank"
          rel="noreferrer"
          className="sp-footer"
        >
          {activePlaylist?.title} · {index + 1} / {tracks.length}
        </a>

        {/* Khung lời nhạc kính nhẹ: chỉ hiện câu đang hát & làm mờ câu sắp tới */}
        <div
          className="sp-lyrics-box"
          aria-label="Lời nhạc"
          onWheel={(e) => e.stopPropagation()}
        >
          {lyrics.loading ? (
            <p className="lyric-empty">Đang tìm lời nhạc...</p>
          ) : lyrics.synced && lyrics.lines.length ? (
            <div className="lyrics-stage">
              <p
                key={`${current.id}-cur-${activeLyricIdx}`}
                className={`lyric-current ${!currentLine ? 'is-waiting' : ''}`}
              >
                {currentLine ? currentLine.text : '♪  ·  ·  ·'}
              </p>

              {nextLine && (
                <button
                  key={`${current.id}-next-${activeLyricIdx + 1}`}
                  type="button"
                  className="lyric-upcoming"
                  onClick={() => {
                    if (typeof nextLine.timeMs === 'number' && controllerRef.current) {
                      controllerRef.current.seek(Math.floor(nextLine.timeMs / 1000));
                      setPositionMs(nextLine.timeMs);
                      if (!playing) controllerRef.current.play();
                    }
                  }}
                >
                  {nextLine.text}
                </button>
              )}
            </div>
          ) : lyrics.lines.length ? (
            <div className="lyrics-plain">
              {lyrics.lines.map((line, i) => (
                <p key={`${current.id}-p-${i}`}>{line.text}</p>
              ))}
            </div>
          ) : (
            <p className="lyric-empty">Chưa có lời nhạc cho bài này</p>
          )}
        </div>
      </div>

      {/* Trình phát ngầm chính thức của Spotify */}
      <div className="sp-embed-wrap">
        <div ref={embedHostRef} />
      </div>
    </div>
  );
}
