import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { api } from '../api/client.js';
import { isAmbientPlaying, setAmbientVolume, toggleAmbientSound } from '../utils/ambientSound.js';
import './VolumeHud.css';

export const SPOTIFY_PLAYLISTS = [
  { id: '37i9dQZF1DZ06evO1RrhGW', image: '/cassette-1.jpg' },
  { id: '1dLobPgO8Iq0HP1iN8aa6a', image: '/cassette-2.jpg' },
];

const SpotifyPlayerContext = createContext(null);

const STATE_KEY = 'sp_last_state_v1';

function loadSavedState() {
  try {
    const s = JSON.parse(localStorage.getItem(STATE_KEY) || 'null');
    if (s && typeof s.playlistId === 'string' && typeof s.index === 'number') {
      return s;
    }
  } catch {
    // ignore
  }
  return { playlistId: SPOTIFY_PLAYLISTS[0].id, index: 0 };
}

export function SpotifyPlayerProvider({ children }) {
  const initial = loadSavedState();
  const [playlistsById, setPlaylistsById] = useState({});
  const [activePlaylistId, setActivePlaylistId] = useState(initial.playlistId);
  const [index, setIndex] = useState(initial.index);
  const [playing, setPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [liked, setLiked] = useState(() => new Set());
  const [positionMs, setPositionMs] = useState(0);
  const [durationMs, setDurationMs] = useState(0);
  const [playerReady, setPlayerReady] = useState(false);
  const [error, setError] = useState('');

  // Âm lượng hệ thống & HUD kiểu iPadOS + âm thanh rừng đêm
  const [volume, setVolumeState] = useState(75); // 0..100
  const [muted, setMuted] = useState(false);
  const [hudVisible, setHudVisible] = useState(false);
  const [ambientOn, setAmbientOn] = useState(isAmbientPlaying);

  const embedHostRef = useRef(null);
  const controllerRef = useRef(null);
  const initStartedRef = useRef(false);
  const fetchedCovers = useRef(new Set());
  const autoAdvancedRef = useRef(false);
  const nextTrackRef = useRef(null);
  const hudTimerRef = useRef(null);

  // Tải riêng từng playlist vào map theo ID (không bao giờ trộn chung)
  useEffect(() => {
    let cancelled = false;
    Promise.all(SPOTIFY_PLAYLISTS.map((p) => api.getSpotifyPlaylist(p.id)))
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

  // Tải thêm ảnh bìa cho các bài nằm gần bài đang chọn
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
        .catch(() => {});
    });
  }, [index, tracks, activePlaylist]);

  // Lưu lại playlist & bài đang chọn để không bị lệch sau khi tải lại trang
  useEffect(() => {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify({ playlistId: activePlaylistId, index }));
    } catch {
      // ignore
    }
  }, [activePlaylistId, index]);

  // Khởi tạo Spotify Embed Controller đúng 1 lần duy nhất (không bị hủy khi tải thêm ảnh bìa)
  useEffect(() => {
    const startTrack =
      playlistsById[activePlaylistId]?.tracks?.[index] ||
      playlistsById[SPOTIFY_PLAYLISTS[0].id]?.tracks?.[0];
    if (!startTrack || !embedHostRef.current || initStartedRef.current) return;
    initStartedRef.current = true;

    const initController = (IFrameAPI) => {
      if (!embedHostRef.current || controllerRef.current) return;
      IFrameAPI.createController(
        embedHostRef.current,
        {
          uri: startTrack.uri,
          width: 300,
          height: 80,
          theme: '0',
        },
        (controller) => {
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
  }, [playlistsById, activePlaylistId, index]);

  const showVolumeHud = useCallback(() => {
    setHudVisible(true);
    clearTimeout(hudTimerRef.current);
    hudTimerRef.current = setTimeout(() => setHudVisible(false), 1600);
  }, []);

  useEffect(() => () => clearTimeout(hudTimerRef.current), []);

  const setVolume = useCallback(
    (nextVal) => {
      const clamped = Math.min(Math.max(Math.round(nextVal), 0), 100);
      setVolumeState(clamped);
      setMuted(clamped === 0);
      setAmbientVolume(clamped / 100);
      showVolumeHud();
    },
    [showVolumeHud]
  );

  const changeVolume = useCallback(
    (delta) => {
      setVolumeState((prev) => {
        const next = Math.min(Math.max(prev + delta, 0), 100);
        setMuted(next === 0);
        setAmbientVolume(next / 100);
        return next;
      });
      showVolumeHud();
    },
    [showVolumeHud]
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const nextMuted = !prev;
      setAmbientVolume(nextMuted ? 0 : volume / 100);
      return nextMuted;
    });
    showVolumeHud();
  }, [volume, showVolumeHud]);

  const toggleAmbient = useCallback(() => {
    const on = toggleAmbientSound();
    setAmbientOn(on);
    if (on) setAmbientVolume(muted ? 0 : volume / 100);
    return on;
  }, [muted, volume]);

  // Lắng nghe phím tăng/giảm/tắt âm lượng trên bàn phím toàn cục (cả phím Media lẫn +/-)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable;

      if (e.key === 'AudioVolumeUp' || (!isTyping && (e.key === '+' || e.key === '='))) {
        changeVolume(6);
      } else if (e.key === 'AudioVolumeDown' || (!isTyping && (e.key === '-' || e.key === '_'))) {
        changeVolume(-6);
      } else if (e.key === 'AudioVolumeMute') {
        toggleMute();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [changeVolume, toggleMute]);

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

  const togglePlay = useCallback(() => {
    if (!controllerRef.current) return;
    controllerRef.current.togglePlay();
  }, []);

  const seekToMs = useCallback((ms) => {
    if (!controllerRef.current) return;
    const sec = Math.max(0, Math.floor(ms / 1000));
    controllerRef.current.seek(sec);
    setPositionMs(sec * 1000);
  }, []);

  const toggleLike = useCallback(() => {
    if (!current) return;
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(current.id)) next.delete(current.id);
      else next.add(current.id);
      return next;
    });
  }, [current]);

  const effectiveVolume = muted ? 0 : volume;

  const value = {
    playlistsById,
    activePlaylistId,
    activePlaylist,
    tracks,
    index,
    current,
    playing,
    shuffle,
    setShuffle,
    liked,
    toggleLike,
    positionMs,
    durationMs,
    totalDurationMs,
    playerReady,
    error,
    selectFromPlaylist,
    selectTrack,
    nextTrack,
    prevTrack,
    togglePlay,
    seekToMs,
    volume: effectiveVolume,
    muted,
    setVolume,
    changeVolume,
    toggleMute,
    ambientOn,
    toggleAmbient,
  };

  return (
    <SpotifyPlayerContext.Provider value={value}>
      {children}

      {/* Trình phát Spotify chạy ngầm xuyên suốt mọi trang */}
      <div className="global-sp-embed" aria-hidden="true">
        <div ref={embedHostRef} />
      </div>

      {/* Hiệu ứng HUD tăng/giảm âm lượng kiểu iPadOS */}
      <div className={`vol-hud ${hudVisible ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <span className="vol-hud-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5 6 9H3v6h3l5 4V5Z" />
            {effectiveVolume === 0 ? (
              <path d="m16 9 5 6m0-6-5 6" />
            ) : effectiveVolume < 50 ? (
              <path d="M15.5 9.5a3.5 3.5 0 0 1 0 5" />
            ) : (
              <>
                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                <path d="M18.5 6a8.5 8.5 0 0 1 0 12" />
              </>
            )}
          </svg>
        </span>
        <div className="vol-hud-track">
          <div className="vol-hud-fill" style={{ height: `${effectiveVolume}%` }} />
        </div>
        <span className="vol-hud-num">{effectiveVolume}%</span>
      </div>
    </SpotifyPlayerContext.Provider>
  );
}

export function useSpotifyPlayer() {
  return useContext(SpotifyPlayerContext);
}
