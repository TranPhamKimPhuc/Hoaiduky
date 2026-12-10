import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, STATUS } from '../api/client.js';
import './Projects.css';

const emptyForm = { name: '', description: '', status: 'idea', tags: '', link: '' };

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const status = params.get('status') || '';
  const tag = params.get('tag') || '';

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    api.listProjects({ q, status, tag })
      .then((list) => {
        setProjects(list);
        setError('');
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [q, status, tag]);

  useEffect(load, [load]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  };

  const openNew = () => {
    setForm(emptyForm);
    setModal({ mode: 'new' });
  };

  const openEdit = (item) => {
    setForm({
      name: item.name,
      description: item.description || '',
      status: item.status || 'idea',
      tags: (item.tags || []).join(', '),
      link: item.link || '',
    });
    setModal({ mode: 'edit', item });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (modal.mode === 'new') await api.createProject(form);
      else await api.updateProject(modal.item.id, form);
      setModal(null);
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p) => {
    if (!confirm(`Xóa dự án "${p.name}"?`)) return;
    await api.deleteProject(p.id);
    load();
  };

  return (
    <section className="glass-window">
      <Link to="/dashboard" className="back-link">← Màn hình chính</Link>
      <header className="win-head">
        <div>
          <span className="win-kicker">NHẬT KÝ Ở GHA</span>
          <h1>Kho Dự Án</h1>
        </div>
        <button type="button" className="moss-btn" onClick={openNew}>
          + Thêm dự án
        </button>
      </header>

      <div className="win-filters">
        <input
          placeholder="Tìm theo tên hoặc mô tả..."
          value={q}
          onChange={(e) => setFilter('q', e.target.value)}
        />
        <select value={status} onChange={(e) => setFilter('status', e.target.value)}>
          <option value="">Tất cả trạng thái</option>
          {Object.entries(STATUS).map(([k, label]) => (
            <option key={k} value={k}>{label}</option>
          ))}
        </select>
        {tag && (
          <button type="button" className="tag-chip active" onClick={() => setFilter('tag', '')}>
            #{tag} ✕
          </button>
        )}
      </div>

      {error && <p className="win-error">{error}</p>}

      {loading ? (
        <p className="win-muted">Đang tải...</p>
      ) : projects.length ? (
        <div className="proj-grid">
          {projects.map((p) => (
            <article key={p.id} className="proj-card">
              <div className="proj-top">
                <Link to={`/projects/${p.id}`} className="proj-title">{p.name}</Link>
                <span className="status-pill">{STATUS[p.status] || p.status}</span>
              </div>
              <p className="proj-desc">{p.description || <i>Chưa có mô tả</i>}</p>
              <div className="proj-tags">
                {(p.tags || []).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className="tag-chip"
                    onClick={() => setFilter('tag', t)}
                  >
                    #{t}
                  </button>
                ))}
              </div>
              <div className="proj-foot">
                <small>{new Date(p.updatedAt).toLocaleDateString('vi-VN')}</small>
                <div className="proj-actions">
                  <button type="button" className="ghost-btn" onClick={() => openEdit(p)}>Sửa</button>
                  <button type="button" className="ghost-btn danger" onClick={() => handleDelete(p)}>Xóa</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="win-empty">Chưa có dự án nào phù hợp.</div>
      )}

      {modal && (
        <div className="sheet-backdrop" onClick={() => setModal(null)}>
          <form className="sheet-modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSave}>
            <h2>{modal.mode === 'new' ? 'Dự án mới' : 'Chỉnh sửa dự án'}</h2>
            <label>
              Tên dự án *
              <input
                required
                autoFocus
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label>
              Mô tả
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </label>
            <div className="sheet-row">
              <label>
                Trạng thái
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  {Object.entries(STATUS).map(([k, label]) => (
                    <option key={k} value={k}>{label}</option>
                  ))}
                </select>
              </label>
              <label>
                Tags (cách nhau dấu phẩy)
                <input
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                  placeholder="web, nhật ký..."
                />
              </label>
            </div>
            <label>
              Liên kết (GitHub, demo...)
              <input
                value={form.link}
                onChange={(e) => setForm({ ...form, link: e.target.value })}
                placeholder="https://"
              />
            </label>
            <div className="sheet-actions">
              <button type="button" className="ghost-btn" onClick={() => setModal(null)}>Hủy</button>
              <button type="submit" className="moss-btn" disabled={saving}>
                {saving ? 'Đang lưu...' : 'Lưu lại'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
