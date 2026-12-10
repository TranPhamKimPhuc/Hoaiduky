// Lớp gọi API tập trung - mọi component dùng qua đây.
const BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Lỗi ${res.status}`);
  return data;
}

export const api = {
  health: () => request('/health'),
  listProjects: (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
    return request('/projects' + (qs ? `?${qs}` : ''));
  },
  getStats: () => request('/projects/stats'),
  getProject: (id) => request(`/projects/${id}`),
  createProject: (body) => request('/projects', { method: 'POST', body }),
  updateProject: (id, body) => request(`/projects/${id}`, { method: 'PUT', body }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE' }),
  getSpotifyPlaylist: (id) => request(`/spotify/playlist/${id}`),
  getSpotifyCover: (trackId) => request(`/spotify/cover/${trackId}`),
  getSpotifyLyrics: (title, artist, duration) => {
    const qs = new URLSearchParams({ title, artist, duration: String(duration || 0) }).toString();
    return request(`/spotify/lyrics?${qs}`);
  },
};

export const STATUS = {
  idea: 'Ý tưởng',
  in_progress: 'Đang làm',
  paused: 'Tạm dừng',
  done: 'Hoàn thành',
};
