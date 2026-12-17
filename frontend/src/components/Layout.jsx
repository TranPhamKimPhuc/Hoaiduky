import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext.jsx';
import StatusCapsule from './StatusCapsule.jsx';
import './Layout.css';

const pad = (n) => String(n).padStart(2, '0');

const ExitIcon = () => (
  <svg viewBox="0 0 24 24" width="13.5" height="13.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

export default function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [now, setNow] = useState(new Date());
  const { ambientOn, toggleAmbient } = useSpotifyPlayer();

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const handleExit = () => {
    if (pathname === '/dashboard') navigate('/login');
    else navigate('/dashboard');
  };

  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

  return (
    <div className="ipad-os">
      <div className="ipad-wallpaper" />

      <header className="ipad-topbar">
        <div className="ipad-topbar-left-group">
          <button
            type="button"
            className="exit-pill"
            onClick={handleExit}
            title={pathname === '/dashboard' ? 'Thoát ra màn hình khóa' : 'Thoát về màn hình chính'}
            aria-label="Thoát"
          >
            <ExitIcon />
          </button>

          {pathname === '/dashboard' && (
            <div className="ipad-topbar-left">
              <Link to="/dashboard" className="ipad-brand">
                <span className="ipad-dot" />
                <span>NHẬT KÝ Ở GHA</span>
              </Link>
              <span className="ipad-sep">·</span>
              <span className="ipad-time">{time}</span>
            </div>
          )}
        </div>

        <StatusCapsule />
      </header>

      <main className="ipad-stage">
        <Outlet context={{ soundOn: ambientOn, toggleSound: toggleAmbient }} />
      </main>

      {pathname !== '/national-information' && pathname !== '/luyen-viet' && (
        <p className="site-image-disclaimer">
          Tác quyền hình ảnh: Hình ảnh trên trang chỉ dùng với mục đích thẩm mỹ, phi thương mại và không xâm phạm hay đánh cắp bản quyền. Nếu có vấn đề về tác quyền, kính mong tác giả nhắn tin trực tiếp cho người làm web.
        </p>
      )}

      <div className="ipad-home-bar" />
    </div>
  );
}
