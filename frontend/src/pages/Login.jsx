import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTodayWish } from '../data/dailyWishes.js';
import StatusCapsule from '../components/StatusCapsule.jsx';
import './Login.css';

const pad = (n) => String(n).padStart(2, '0');
const DAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function useNow() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

const LockIcon = ({ size = 13 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="10" rx="2.5" />
    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
  </svg>
);

export default function Login() {
  const navigate = useNavigate();
  const now = useNow();
  const [step, setStep] = useState('lock'); // lock | alert | entering
  const [drag, setDrag] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [notifVisible, setNotifVisible] = useState(true);
  const [swipeX, setSwipeX] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const [dismissing, setDismissing] = useState(false);

  const startY = useRef(null);
  const swipeStartX = useRef(null);

  const dayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
  const dailyWish = useMemo(() => getTodayWish(now), [dayKey]);

  const [quoteLine, noteLine] = useMemo(() => {
    const parts = dailyWish.split(' — ');
    return parts.length > 1 ? [parts[0], parts.slice(1).join(' — ')] : [dailyWish, ''];
  }, [dailyWish]);

  const openAlert = useCallback(() => {
    if (step !== 'lock') return;
    setStep('alert');
    setDrag(0);
  }, [step]);

  const backToLock = useCallback(() => {
    setStep('lock');
  }, []);

  const enterMainScreen = useCallback(() => {
    setStep('entering');
    setTimeout(() => navigate('/dashboard'), 480);
  }, [navigate]);

  // Phím bất kỳ ở màn hình khóa để mở bảng thông báo, Esc để quay về trang nền
  useEffect(() => {
    const onKey = (e) => {
      if (step === 'lock' && e.key !== 'Tab') openAlert();
      else if (step === 'alert' && e.key === 'Escape') backToLock();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, openAlert, backToLock]);

  const onPointerMoveScreen = (e) => {
    if (startY.current !== null && step === 'lock') {
      setDrag(Math.min(0, e.clientY - startY.current));
    }
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  const onPointerDown = (e) => {
    if (step !== 'lock') return;
    startY.current = e.clientY;
  };

  const onPointerUp = () => {
    if (startY.current === null) return;
    const moved = drag;
    startY.current = null;
    if (moved < -60 || moved > -5) openAlert();
    else setDrag(0);
  };

  const onWheel = (e) => {
    if (step === 'lock' && Math.abs(e.deltaY) > 25) openAlert();
  };

  // Vuốt ngang thẻ tin nhắn để xóa
  const dismissNotif = (dir = -1) => {
    setDismissing(true);
    setSwiping(false);
    setSwipeX(dir * 420);
    setTimeout(() => setNotifVisible(false), 280);
  };

  const onMsgPointerDown = (e) => {
    e.stopPropagation();
    if (dismissing) return;
    swipeStartX.current = e.clientX;
    setSwiping(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onMsgPointerMove = (e) => {
    if (swipeStartX.current === null) return;
    e.stopPropagation();
    setSwipeX(e.clientX - swipeStartX.current);
  };

  const onMsgPointerUp = (e) => {
    if (swipeStartX.current === null) return;
    e.stopPropagation();
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    setSwiping(false);
    if (Math.abs(dx) > 100) dismissNotif(dx < 0 ? -1 : 1);
    else setSwipeX(0);
  };

  const hours = pad(now.getHours());
  const mins = pad(now.getMinutes());
  const time = `${hours}:${mins}`;
  const date = `${DAYS[now.getDay()]}, ${now.getDate()} tháng ${now.getMonth() + 1}`;
  const swipeOpacity = dismissing ? 0 : Math.max(0.25, 1 - Math.abs(swipeX) / 260);
  const isAlertOpen = step === 'alert';
  const isEntering = step === 'entering';

  return (
    <div className="login-page">
      <div
        className={`screen ${isAlertOpen ? 'is-pass' : ''} ${isEntering ? 'is-entering' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMoveScreen}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onWheel={onWheel}
      >
        <div
          className="wallpaper"
          style={{
            transform: isEntering
              ? 'scale(1.1)'
              : isAlertOpen
                ? 'scale(1.06)'
                : `translate3d(${parallax.x * -10}px, ${parallax.y * -8}px, 0) scale(1.03)`,
          }}
        />
        <div className="shade" />

        <div className="fireflies" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        {/* Thanh trạng thái đồng bộ với bên trong */}
        <header className="status-bar">
          <span className="status-left">
            <span className="status-dot" />
            <span>NHẬT KÝ Ở GHA</span>
            <span className="status-sep">·</span>
            <span className="status-muted">{time}</span>
          </span>
          <StatusCapsule locked />
        </header>

        {/* Cụm Đồng hồ + Thông báo cổ phong */}
        <div
          className="lock"
          style={{
            transform: `translate3d(${parallax.x * 5}px, ${drag + parallax.y * 4}px, 0)`,
            opacity: 1 + drag / 280,
            transition: startY.current === null ? undefined : 'none',
          }}
        >
          <div className="lock-badge">
            <LockIcon />
            <span>{date}</span>
          </div>
          <div className="lock-time">
            <span>{hours}</span>
            <span className="colon" aria-hidden="true">
              <i />
              <i />
            </span>
            <span>{mins}</span>
          </div>

          {notifVisible && (
            <section
              className="msg-stack"
              onPointerDown={(e) => e.stopPropagation()}
              aria-label="Tin nhắn trong ngày"
            >
              <div className="msg-header">
                <span className="msg-app-label">Tin nhắn</span>
              </div>

              <div className="msg-swipe-track">
                <div
                  className={`msg-delete-bg ${Math.abs(swipeX) > 20 ? 'is-shown' : ''}`}
                  style={{ justifyContent: swipeX < 0 ? 'flex-end' : 'flex-start' }}
                >
                  <span>{Math.abs(swipeX) > 100 ? 'Thả để xóa' : 'Vuốt để xóa'}</span>
                </div>

                <div
                  className={`msg-card ${swiping ? 'is-swiping' : ''}`}
                  style={{
                    transform: `translateX(${swipeX}px)`,
                    opacity: swipeOpacity,
                  }}
                  onPointerDown={onMsgPointerDown}
                  onPointerMove={onMsgPointerMove}
                  onPointerUp={onMsgPointerUp}
                  onPointerCancel={onMsgPointerUp}
                >
                  <div className="msg-icon" aria-hidden="true">
                    <img src="/msg-logo.png" alt="" draggable="false" />
                  </div>
                  <div className="msg-body">
                    <p className="msg-quote">{quoteLine}</p>
                    {noteLine && <p className="msg-note">{noteLine}</p>}
                  </div>
                  <span className="msg-time">bây giờ</span>
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Bảng thông báo nhỏ kiểu iPadOS */}
        <div className="alert-overlay">
          <div
            className="alert-box"
            role="alertdialog"
            aria-modal="true"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <div className="alert-body">
              <p className="alert-text">
                Quân lại làm rơi máy, bạn nhặt được xin hãy trả về.
              </p>
            </div>
            <div className="alert-actions">
              <button
                type="button"
                className="alert-btn alert-ok"
                onClick={backToLock}
                tabIndex={isAlertOpen ? 0 : -1}
              >
                OK
              </button>
              <button
                type="button"
                className="alert-btn alert-cancel"
                onClick={enterMainScreen}
                tabIndex={isAlertOpen ? 0 : -1}
              >
                Hủy
              </button>
            </div>
          </div>
        </div>

        {/* Gợi ý mở khóa */}
        <div className="hint-wrap" style={{ opacity: 1 + drag / 120 }}>
          <div className="hint-pill">
            <span className="chevron" aria-hidden="true" />
            <span>Trượt lên hoặc nhấn phím bất kỳ để mở khóa</span>
          </div>
        </div>

        <div className="home-bar" />
      </div>
    </div>
  );
}
