import { Link } from 'react-router-dom';
import './Dashboard.css';

const FRAMES = [
  { src: '/frame-1.jpg', caption: 'Sơn lâm · Sương sớm' },
  { src: '/frame-2.jpg', caption: 'Hiên mưa · Tĩnh lặng' },
];

const APPS_TOP = [
  {
    name: 'SPOTIFY',
    icon: '/icon-spotify.jpg',
    to: '/spotify',
  },
  {
    name: 'DIARY',
    icon: '/icon-hoaiduky.png',
    to: '/hoai-du-ky',
    padded: true,
  },
  {
    name: 'RELATIONSHIP',
    icon: '/icon-relationship.jpg',
    to: '/relationship',
    objectPosition: 'center 28%',
  },
  {
    name: 'WRITING',
    icon: '/icon-luyen-viet.jpg',
    to: '/luyen-viet',
  },
  {
    name: 'LAB',
    icon: '/icon-lab.jpg',
    to: '/lab',
  },
];

// Chỉ hiển thị icon National Information khi chạy local, ẩn hoàn toàn trên Vercel (production)
const SHOW_NATIONAL_INFO = import.meta.env.DEV;

const APPS_BOTTOM = SHOW_NATIONAL_INFO
  ? [
      {
        name: 'NATIONAL INFORMATION',
        icon: '/icon-national.jpg',
        to: '/national-information',
      },
    ]
  : [];

const renderAppTile = (app) => (
  <Link key={app.name} to={app.to} className="ipad-app-tile">
    <span className={`ipad-app-icon ${app.padded ? 'is-padded' : ''}`}>
      <img
        src={app.icon}
        alt={app.name}
        style={app.objectPosition ? { objectPosition: app.objectPosition } : undefined}
      />
    </span>
    <span className="ipad-app-label">{app.name}</span>
  </Link>
);

export default function Dashboard() {
  return (
    <div className="desk-wrap">
      <aside className="left-frames" aria-label="Hai khung ảnh">
        {FRAMES.map((item, idx) => (
          <figure key={item.src} className={`photo-frame frame-${idx + 1}`}>
            <img src={item.src} alt={item.caption} className="photo-img" />
            <div className="photo-vignette" />
            <figcaption className="photo-caption">{item.caption}</figcaption>
          </figure>
        ))}
      </aside>

      <div className="right-stage">
        <section className="ipad-apps" aria-label="Ứng dụng hàng trên">
          {APPS_TOP.map(renderAppTile)}
        </section>

        <figure className="photo-frame frame-under-apps">
          <img src="/frame-3.jpg" alt="Liên · Đầm sen" className="photo-img" />
          <div className="photo-vignette" />
        </figure>

        {APPS_BOTTOM.length > 0 && (
          <section className="ipad-apps" aria-label="Ứng dụng hàng dưới">
            {APPS_BOTTOM.map(renderAppTile)}
          </section>
        )}
      </div>
    </div>
  );
}
