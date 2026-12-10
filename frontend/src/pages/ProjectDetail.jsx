import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, STATUS } from '../api/client.js';
import './Projects.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getProject(id).then(setProject).catch((e) => setError(e.message));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm(`Xóa dự án "${project.name}"?`)) return;
    await api.deleteProject(id);
    navigate('/projects');
  };

  if (error) {
    return (
      <section className="glass-window">
        <p className="win-error">{error}</p>
        <Link to="/projects" className="ghost-btn">← Quay lại Kho Dự Án</Link>
      </section>
    );
  }

  if (!project) {
    return (
      <section className="glass-window">
        <p className="win-muted">Đang tải...</p>
      </section>
    );
  }

  return (
    <section className="glass-window">
      <Link to="/projects" className="back-link">← Quay lại Kho Dự Án</Link>
      <header className="win-head detail-head">
        <div>
          <span className="status-pill">{STATUS[project.status] || project.status}</span>
          <h1>{project.name}</h1>
        </div>
        <button type="button" className="ghost-btn danger" onClick={handleDelete}>
          Xóa dự án
        </button>
      </header>

      <div className="detail-body">
        <h3>Mô tả</h3>
        <p className="detail-pre">{project.description || <i className="win-muted">Chưa có mô tả</i>}</p>

        <h3>Tags</h3>
        <div className="proj-tags">
          {(project.tags || []).length
            ? project.tags.map((t) => (
                <Link key={t} to={`/projects?tag=${t}`} className="tag-chip">#{t}</Link>
              ))
            : <span className="win-muted">Không có</span>}
        </div>

        <h3>Liên kết</h3>
        {project.link ? (
          <a href={project.link} target="_blank" rel="noreferrer" className="detail-link">
            {project.link}
          </a>
        ) : (
          <span className="win-muted">Không có</span>
        )}

        <div className="detail-meta">
          Tạo: {new Date(project.createdAt).toLocaleString('vi-VN')} · Cập nhật:{' '}
          {new Date(project.updatedAt).toLocaleString('vi-VN')}
        </div>
      </div>
    </section>
  );
}
