import { Router } from 'express';

const router = Router();
const cache = new Map(); // playlistId -> { expires, data }
const coverCache = new Map(); // trackId -> url
const lyricsCache = new Map(); // key -> { synced, lines }

function parseLrc(lrc) {
  if (!lrc) return [];
  const lines = [];
  for (const raw of lrc.split(/\r?\n/)) {
    const match = raw.match(/^\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]\s*(.*)$/);
    if (!match) continue;
    const min = Number(match[1]);
    const sec = Number(match[2]);
    const frac = match[3] ? Number(match[3].padEnd(3, '0')) : 0;
    const text = match[4].trim();
    if (!text) continue;
    lines.push({ timeMs: (min * 60 + sec) * 1000 + frac, text });
  }
  return lines.sort((a, b) => a.timeMs - b.timeMs);
}

async function fetchLyrics(title, artist, durationMs) {
  const primaryArtist = String(artist || '').split(',')[0].trim();
  const cleanTitle = String(title || '').replace(/\s*\(feat\.[^)]*\)/gi, '').trim();
  const key = `${cleanTitle.toLowerCase()}|${primaryArtist.toLowerCase()}`;
  if (lyricsCache.has(key)) return lyricsCache.get(key);

  let found = null;
  try {
    const params = new URLSearchParams({
      track_name: cleanTitle,
      artist_name: primaryArtist,
    });
    if (durationMs > 0) params.set('duration', String(Math.round(durationMs / 1000)));
    const exact = await fetch(`https://lrclib.net/api/get?${params}`);
    if (exact.ok) found = await exact.json();
  } catch {
    // fallback to search
  }

  if (!found || (!found.syncedLyrics && !found.plainLyrics)) {
    try {
      const q = `${cleanTitle} ${primaryArtist}`.trim();
      const res = await fetch(`https://lrclib.net/api/search?q=${encodeURIComponent(q)}`);
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list) && list.length) {
          found = list.find((item) => item.syncedLyrics) || list.find((item) => item.plainLyrics) || null;
        }
      }
    } catch {
      // ignore
    }
  }

  let result = { synced: false, lines: [] };
  if (found?.syncedLyrics) {
    result = { synced: true, lines: parseLrc(found.syncedLyrics) };
  } else if (found?.plainLyrics) {
    result = {
      synced: false,
      lines: found.plainLyrics
        .split(/\r?\n/)
        .map((t) => t.trim())
        .filter(Boolean)
        .map((text) => ({ timeMs: null, text })),
    };
  }

  lyricsCache.set(key, result);
  return result;
}

async function fetchCover(trackId, fallback) {
  if (coverCache.has(trackId)) return coverCache.get(trackId);
  try {
    const res = await fetch(
      `https://open.spotify.com/oembed?url=https://open.spotify.com/track/${trackId}`
    );
    if (res.ok) {
      const json = await res.json();
      if (json.thumbnail_url) {
        coverCache.set(trackId, json.thumbnail_url);
        return json.thumbnail_url;
      }
    }
  } catch {
    // ignore oembed failure
  }
  return fallback;
}

async function fetchPlaylist(playlistId) {
  const cached = cache.get(playlistId);
  if (cached && cached.expires > Date.now()) return cached.data;

  const res = await fetch(`https://open.spotify.com/embed/playlist/${playlistId}`, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
  });
  if (!res.ok) throw new Error(`Spotify trả về mã ${res.status}`);

  const html = await res.text();
  const idx = html.indexOf('__NEXT_DATA__');
  if (idx === -1) throw new Error('Không đọc được dữ liệu playlist từ Spotify');
  const start = html.indexOf('>', idx) + 1;
  const end = html.indexOf('</script>', start);
  const nextData = JSON.parse(html.slice(start, end));
  const entity = nextData?.props?.pageProps?.state?.data?.entity;
  if (!entity) throw new Error('Playlist không tồn tại hoặc không công khai');

  const playlistCover =
    entity.coverArt?.sources?.[0]?.url ||
    entity.visualIdentity?.image?.[0]?.url ||
    '';

  const rawTracks = (entity.trackList || []).map((t) => {
    const id = String(t.uri || '').split(':').pop();
    return {
      id,
      uri: t.uri,
      title: t.title || 'Không rõ tên',
      artist: String(t.subtitle || '').replace(/\u00a0/g, ' '),
      duration: t.duration || 0,
      previewUrl: t.audioPreview?.url || '',
      spotifyUrl: id ? `https://open.spotify.com/track/${id}` : '',
      cover: playlistCover,
    };
  });

  // Lấy ảnh bìa riêng cho 20 bài đầu song song (nhanh, không làm chậm trang)
  const enrichCount = Math.min(rawTracks.length, 20);
  await Promise.all(
    rawTracks.slice(0, enrichCount).map(async (track) => {
      if (track.id) track.cover = await fetchCover(track.id, playlistCover);
    })
  );

  const data = {
    id: playlistId,
    title: entity.title || 'Spotify Playlist',
    subtitle: entity.subtitle || '',
    cover: playlistCover,
    spotifyUrl: `https://open.spotify.com/playlist/${playlistId}`,
    tracks: rawTracks,
  };

  cache.set(playlistId, { expires: Date.now() + 30 * 60 * 1000, data });
  return data;
}

router.get('/playlist/:id', async (req, res, next) => {
  try {
    const id = String(req.params.id || '').replace(/[^a-zA-Z0-9]/g, '');
    if (!id) return res.status(400).json({ error: 'ID playlist không hợp lệ' });
    res.json(await fetchPlaylist(id));
  } catch (err) {
    next(err);
  }
});

router.get('/cover/:trackId', async (req, res) => {
  const trackId = String(req.params.trackId || '').replace(/[^a-zA-Z0-9]/g, '');
  const cover = trackId ? await fetchCover(trackId, '') : '';
  res.json({ cover });
});

router.get('/lyrics', async (req, res) => {
  const title = String(req.query.title || '');
  const artist = String(req.query.artist || '');
  const duration = Number(req.query.duration || 0);
  if (!title) return res.json({ synced: false, lines: [] });
  res.json(await fetchLyrics(title, artist, duration));
});

export default router;
