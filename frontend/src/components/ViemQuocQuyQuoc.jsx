import { useState } from 'react';
import {
  LE_NGHI_LIST,
  LE_NGHI_SITUATIONS,
  TONG_THAT_INTRO,
  TONG_THAT_OUTSIDE_RANKS,
  TONG_THAT_RANKS,
  TRANG_PHUC_FEMALE,
  TRANG_PHUC_MALE,
  TRANG_PHUC_RULES,
  VO_PHUC_NOTE,
  XUNG_HO_DATA,
} from '../data/viemQuocQuyQuocData.js';
import {
  CENTRAL_AGENCIES,
  CENTRAL_SUMMARY_TABLE,
  CHUC_VINH_DU,
  DONG_CUNG_DATA,
  HU_HAM_LIST,
  HU_HAM_RULES,
  LE_NGHI_QUAN_LIST,
  LE_NGHI_QUICK_TABLE,
  LOCAL_GROUPS,
  LOCAL_MILITARY_TABLE,
  LUC_BO_LIST,
  LUC_BO_RANKS,
  MILITARY_GROUPS,
  NOI_CAC,
  PALACE_COMPARE_TABLE,
  QUAN_VIEN_INTRO,
  TAN_QUAN_RULES,
  TAN_QUAN_TABLE,
  TONG_CHINH_TU,
  TRANG_PHUC_QUAN_RULES,
  TRANG_PHUC_QUAN_TABLE,
  TUOC_QUAN_RULES,
  TUOC_QUAN_TABLE,
  VUONG_PHU_DATA,
  XUNG_HO_QUAN_DATA,
} from '../data/viemQuocQuanVienData.js';
import {
  BANNED_TRADES,
  CO_QUAN_INTRO,
  CO_QUAN_RANKS,
  LEGAL_SUMMARY_TABLE,
  MONOPOLY_TRADES,
  NGANH_NGHE_GROUPS,
  NGANH_NGHE_SUMMARY_TABLE,
  QUAN_DIEP_RULES,
  QUAN_NGAM_RULES,
  SPECIAL_LICENSE_RULES,
} from '../data/viemQuocCoQuanData.js';
import './ViemQuocQuyQuoc.css';

const BRANCHES = [
  { id: 'tong-that', label: 'Tổng quan Tông thất' },
  { id: 'co-quan', label: 'Cơ quan Trung ương' },
  { id: 'co-quan-shop', label: 'Tổng quan Cổ quán' },
];

const SUB_TABS_BY_BRANCH = {
  'tong-that': [
    { id: 'pham-trat', label: 'Phẩm trật' },
    { id: 'le-nghi', label: 'Lễ nghi' },
    { id: 'xung-ho', label: 'Xưng hô' },
    { id: 'trang-phuc', label: 'Trang phục' },
  ],
  'co-quan': [
    { id: 'trung-uong', label: 'Trung ương & Lục Bộ' },
    { id: 'vo-dia-phuong', label: 'Võ & Địa phương' },
    { id: 'dong-cung-vuong-phu', label: 'Đông cung & Vương phủ' },
    { id: 'trang-phuc-quan', label: 'Trang phục' },
    { id: 'tan-quan-tuoc', label: 'Tản quan · Hư hàm · Tước' },
    { id: 'le-nghi-xung-ho', label: 'Lễ nghi & Xưng hô' },
  ],
  'co-quan-shop': [
    { id: 'cap-bac-quan', label: 'Cấp bậc & Quán Điệp' },
    { id: 'nganh-nghe', label: '7 Nhóm Ngành nghề' },
    { id: 'giay-phep-cam', label: 'Giấy phép & Ngành cấm' },
  ],
};

export default function ViemQuocQuyQuoc() {
  const [branchId, setBranchId] = useState('tong-that');
  const [subTab, setSubTab] = useState('pham-trat');
  const [garmentGender, setGarmentGender] = useState('female');

  const subTabs = SUB_TABS_BY_BRANCH[branchId] || [];

  const handleSelectBranch = (nextId) => {
    setBranchId(nextId);
    const nextTabs = SUB_TABS_BY_BRANCH[nextId];
    if (nextTabs && nextTabs.length > 0) {
      setSubTab(nextTabs[0].id);
    }
  };

  return (
    <div className="vqq-shell">
      <header className="vqq-subbar">
        <div className="vqq-branches" role="tablist" aria-label="Nhánh Quy quốc">
          {BRANCHES.map((b) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={branchId === b.id}
              className={`vqq-branch-btn ${branchId === b.id ? 'is-active' : ''}`}
              onClick={() => handleSelectBranch(b.id)}
            >
              ✦ {b.label}
            </button>
          ))}
        </div>

        <div className="vqq-subtabs" role="tablist" aria-label="Mục chi tiết">
          {subTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={subTab === t.id}
              className={`vqq-stab ${subTab === t.id ? 'is-active' : ''}`}
              onClick={() => setSubTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <section className="vqq-panel">
        <div className="vqq-scroll">
          {/* ==================== NHÁNH 1: TỔNG QUAN TÔNG THẤT ==================== */}
          {branchId === 'tong-that' && subTab === 'pham-trat' && (
            <div className="vqq-grid-2">
              <div className="vqq-col">
                <div className="vqq-block">
                  <h3>Quy định Tông thất & Ngọc Điệp</h3>
                  {TONG_THAT_INTRO.map((line) => (
                    <p key={line}>✦ {line}</p>
                  ))}
                </div>

                <div className="vqq-block">
                  <h3>Ngoài phẩm trật</h3>
                  <div className="vqq-outside-list">
                    {TONG_THAT_OUTSIDE_RANKS.map((o) => (
                      <div key={o.title} className="vqq-outside-row">
                        <strong>{o.title}</strong>
                        <span>{o.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="vqq-col">
                <div className="vqq-block">
                  <h3>Hệ thống 8 bậc Phẩm trật (Tía → Đỏ → Lục → Lam → Nâu ngà)</h3>
                  <div className="vqq-rank-table">
                    {TONG_THAT_RANKS.map((r) => (
                      <div key={r.grade} className="vqq-rank-row" style={{ '--rk-color': r.color }}>
                        <span className="vqq-rk-swatch" title={r.colorName} />
                        <span className="vqq-rk-grade">{r.grade}</span>
                        <span className="vqq-rk-val">♂ {r.male}</span>
                        <span className="vqq-rk-val">♀ {r.female}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {branchId === 'tong-that' && subTab === 'le-nghi' && (
            <div className="vqq-grid-2">
              <div className="vqq-col">
                <div className="vqq-block">
                  <h3>10 Loại Lễ Nghi</h3>
                  <div className="vqq-le-list">
                    {LE_NGHI_LIST.map((l) => (
                      <div key={l.name} className="vqq-le-item">
                        <strong>{l.name}</strong>
                        <p>{l.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="vqq-col">
                {LE_NGHI_SITUATIONS.map((sit) => (
                  <div key={sit.title} className="vqq-block" style={{ '--b-accent': sit.accent }}>
                    <h3>{sit.title}</h3>
                    {sit.rules.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {branchId === 'tong-that' && subTab === 'xung-ho' && (
            <div className="vqq-grid-2">
              <div className="vqq-col">
                <div className="vqq-block">
                  <h3>Trước bề trên</h3>
                  {XUNG_HO_DATA.superiors.map((s) => (
                    <p key={s}>✦ {s}</p>
                  ))}
                </div>

                <div className="vqq-block">
                  <h3>Trong gia đình hoàng tộc</h3>
                  <div className="vqq-fam-grid">
                    {XUNG_HO_DATA.family.map((f) => (
                      <div key={f.role} className="vqq-fam-row">
                        <span>{f.role}</span>
                        <strong>{f.call}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="vqq-col">
                <div className="vqq-block" style={{ '--b-accent': '#9cc8e2' }}>
                  <h3>Tông thất Nam (Người dưới gọi / Tự xưng)</h3>
                  <div className="vqq-xh-table">
                    {XUNG_HO_DATA.male.map((m) => (
                      <div key={m.title} className="vqq-xh-row">
                        <strong>{m.title}</strong>
                        <span>{m.called}</span>
                        <em>{m.self}</em>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="vqq-block" style={{ '--b-accent': '#eba8b4' }}>
                  <h3>Tông thất Nữ (Người dưới gọi / Tự xưng)</h3>
                  <div className="vqq-xh-table">
                    {XUNG_HO_DATA.female.map((f) => (
                      <div key={f.title} className="vqq-xh-row">
                        <strong>{f.title}</strong>
                        <span>{f.called}</span>
                        <em>{f.self}</em>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {branchId === 'tong-that' && subTab === 'trang-phuc' && (
            <div className="vqq-stack">
              <div className="vqq-block">
                <h3>Quy tắc chung về Trang phục Tông thất</h3>
                {TRANG_PHUC_RULES.map((r) => (
                  <p key={r}>✦ {r}</p>
                ))}
              </div>

              <div className="vqq-gender-bar">
                <button
                  type="button"
                  className={garmentGender === 'female' ? 'is-active' : ''}
                  onClick={() => setGarmentGender('female')}
                >
                  ♀ Trang phục Tông thất Nữ
                </button>
                <button
                  type="button"
                  className={garmentGender === 'male' ? 'is-active' : ''}
                  onClick={() => setGarmentGender('male')}
                >
                  ♂ Trang phục Tông thất Nam
                </button>
              </div>

              <div className="vqq-garment-grid">
                {(garmentGender === 'female' ? TRANG_PHUC_FEMALE : TRANG_PHUC_MALE).map((g) => (
                  <article key={g.rank} className="vqq-gcard" style={{ '--g-color': g.color }}>
                    <div className="vqq-gcard-head">
                      <span className="vqq-gcard-dot" />
                      <h4>{g.rank}</h4>
                    </div>
                    {g.items.map((it) => (
                      <p key={it}>✦ {it}</p>
                    ))}
                  </article>
                ))}
              </div>

              <div className="vqq-block" style={{ '--b-accent': '#c8a6d8' }}>
                <h3>Võ phục / Giáp</h3>
                <p>✦ {VO_PHUC_NOTE}</p>
              </div>
            </div>
          )}

          {/* ==================== NHÁNH 2: CƠ QUAN TRUNG ƯƠNG ==================== */}
          {branchId === 'co-quan' && subTab === 'trung-uong' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Bộ máy điều hành</span>
                  <strong>Hoàng đế ban chức · Lại Bộ ghi sổ · Ngự Sử Đài giám sát</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Phân ngạch & Cấm kỵ</span>
                  <strong>Văn (bút) & Võ (kiếm) · Cấm kết bè đảng, cấm buôn bán</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Ranh giới Hoàng tộc</span>
                  <strong>Tông Chính Tự quản hoàng tộc (Cao Tường Viện) · Tộc Phổ Viện quản gia tộc</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Quan viên & Chức vinh dự</h3>
                    {QUAN_VIEN_INTRO.map((line) => (
                      <p key={line}>✦ {line}</p>
                    ))}
                    <div className="vqq-gt-list">
                      {CHUC_VINH_DU.map((c) => (
                        <div key={c.name} className="vqq-le-item">
                          <div className="vqq-gt-head">
                            <strong>{c.name}</strong>
                            <span className="vqq-badge is-gold">{c.rank}</span>
                          </div>
                          <p>{c.titles} — {c.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Nội Các</h3>
                    <p>✦ {NOI_CAC.desc}</p>
                    <div className="vqq-le-list">
                      {NOI_CAC.roles.map((r) => (
                        <div key={r.title} className="vqq-le-item">
                          <div className="vqq-gt-head">
                            <strong>{r.title}</strong>
                            <span className="vqq-badge">{r.rank}</span>
                          </div>
                          {r.note && <p>{r.note}</p>}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#8ec4a8' }}>
                    <h3>Lục Bộ — Bậc chức chung & 6 Bộ</h3>
                    <div className="vqq-slot-chips">
                      {LUC_BO_RANKS.map((r) => (
                        <span key={r.title} className="vqq-slot-chip">
                          {r.title} ({r.rank})
                        </span>
                      ))}
                    </div>
                    <div className="vqq-gt-list">
                      {LUC_BO_LIST.map((b) => (
                        <article key={b.name} className="vqq-gt-card" style={{ '--g-color': b.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{b.name}</strong>
                          </div>
                          <p>✦ {b.duty}</p>
                          <p className="vqq-gt-perk"><em>Ty trực thuộc:</em> {b.tys}</p>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#c8a6d8' }}>
                    <h3>Tông Chính Tự (Quản lý Hoàng tộc)</h3>
                    {TONG_CHINH_TU.intro.map((line) => (
                      <p key={line}>✦ {line}</p>
                    ))}
                    <div className="vqq-le-list">
                      <div className="vqq-le-item">
                        <strong>Phần Tông thất kiêm nhiệm (theo tước vị)</strong>
                        {TONG_CHINH_TU.royalRoles.map((rr) => (
                          <p key={rr}>– {rr}</p>
                        ))}
                      </div>
                      <div className="vqq-le-item">
                        <strong>Phần Quan viên thực quyền</strong>
                        {TONG_CHINH_TU.officialRoles.map((or) => (
                          <p key={or.title}>
                            – {or.title} ({or.rank}{or.count !== '—' ? ` · ${or.count}` : ''})
                            {or.note ? `: ${or.note}` : ''}
                          </p>
                        ))}
                      </div>
                      {TONG_CHINH_TU.powers.map((pw) => (
                        <div key={pw.name} className="vqq-le-item">
                          <strong>{pw.name}</strong>
                          <p>{pw.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Các Viện · Tự · Giám · Phủ Trung ương</h3>
                    <div className="vqq-gt-list">
                      {CENTRAL_AGENCIES.map((ag) => (
                        <article key={ag.name} className="vqq-gt-card" style={{ '--g-color': ag.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{ag.name}</strong>
                          </div>
                          <p>{ag.desc}</p>
                          <div className="vqq-slot-chips">
                            {ag.roles.map((r) => (
                              <span key={r} className="vqq-slot-chip">{r}</span>
                            ))}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp Cơ quan Trung ương</h3>
                  <span>Tra cứu nhanh người đứng đầu, phẩm bậc và chức năng cốt lõi</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Cơ quan</th>
                        <th>Người đứng đầu</th>
                        <th>Phẩm bậc</th>
                        <th>Chức năng chính</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CENTRAL_SUMMARY_TABLE.map((row) => (
                        <tr key={row.agency}>
                          <td className="vqq-td-strong">{row.agency}</td>
                          <td>{row.head}</td>
                          <td className="vqq-td-strong">{row.rank}</td>
                          <td>{row.duty}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'co-quan' && subTab === 'vo-dia-phuong' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Hệ thống Quân sự</span>
                  <strong>Ngũ Quân Đô Đốc Phủ (C1) → Đô Chỉ Huy Sứ Ty (T3) → Vệ Sở (C4→T9)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Tam Ty Cấp Tỉnh</span>
                  <strong>Bố Chính Sứ (Dân · T2) · Án Sát Sứ (Hình · C3) · Đô Chỉ Huy Sứ (Quân · T3)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Hành chính Cơ sở</span>
                  <strong>Phủ Doãn (Kinh đô · C4) · Tri phủ (T4) · Tri châu (C5) · Tri huyện (C7)</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#e08e93' }}>
                    <h3>Hệ thống Võ quan</h3>
                    <div className="vqq-gt-list">
                      {MILITARY_GROUPS.map((g) => (
                        <article key={g.name} className="vqq-gt-card" style={{ '--g-color': g.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{g.name}</strong>
                          </div>
                          <p>{g.desc}</p>
                          <div className="vqq-slot-chips">
                            {g.roles.map((r) => (
                              <span key={r.title} className="vqq-slot-chip">
                                {r.title} ({r.rank})
                              </span>
                            ))}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#8ec4a8' }}>
                    <h3>Kinh thành & Quan viên Địa phương</h3>
                    <div className="vqq-gt-list">
                      {LOCAL_GROUPS.map((g) => (
                        <article key={g.name} className="vqq-gt-card" style={{ '--g-color': g.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{g.name}</strong>
                          </div>
                          <p>{g.desc}</p>
                          <div className="vqq-slot-chips">
                            {g.roles.map((r) => (
                              <span key={r.title} className="vqq-slot-chip">
                                {r.title} · {r.rank}
                              </span>
                            ))}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp Võ quan & Địa phương theo cấp bậc</h3>
                  <span>Từ Trung ương xuống đến Huyện và Vị nhập lưu</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Cấp bậc</th>
                        <th>Cơ quan / Đơn vị</th>
                        <th>Người đứng đầu</th>
                        <th>Phẩm</th>
                        <th>Phạm vi phụ trách</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LOCAL_MILITARY_TABLE.map((row) => (
                        <tr key={row.unit}>
                          <td>{row.level}</td>
                          <td className="vqq-td-strong">{row.unit}</td>
                          <td>{row.head}</td>
                          <td className="vqq-td-strong">{row.rank}</td>
                          <td>{row.scope}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'co-quan' && subTab === 'dong-cung-vuong-phu' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Quyền bổ nhiệm</span>
                  <strong>Đông cung: Hoàng đế bổ nhiệm (Trữ quân đề cử) · Vương phủ: Triều đình bổ nhiệm</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Nghĩa vụ Can gián</span>
                  <strong>Đông cung: Tam Sư & Chiêm sự · Vương phủ: Trường sử (im lặng bị liên đới)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Hạn chế quân lực</span>
                  <strong>Hộ vệ Vương phủ chỉ canh phủ đệ, tuyệt đối không mang quân ra ngoài</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#e08e93' }}>
                    <h3>Quan viên Đông cung (Thái tử / Nữ trữ quân)</h3>
                    <div className="vqq-le-list">
                      {DONG_CUNG_DATA.units.map((u) => (
                        <div key={u.name} className="vqq-le-item">
                          <strong>{u.name}</strong>
                          {u.items.map((it) => (
                            <p key={it}>– {it}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="vqq-block">
                    <h3>Quy tắc Quan viên Đông cung</h3>
                    {DONG_CUNG_DATA.rules.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#9cc8e2' }}>
                    <h3>Quan viên Vương phủ & Phủ Công/Hầu/Bá/Tử</h3>
                    <p>✦ {VUONG_PHU_DATA.intro}</p>
                    <div className="vqq-le-list">
                      {VUONG_PHU_DATA.units.map((u) => (
                        <div key={u.name} className="vqq-le-item">
                          <strong>{u.name}</strong>
                          {u.items.map((it) => (
                            <p key={it}>– {it}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Quy tắc Quan viên Vương phủ</h3>
                    {VUONG_PHU_DATA.rules.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng so sánh Quan viên Đông cung & Vương phủ</h3>
                  <span>Phân biệt thẩm quyền, lực lượng bảo vệ và trách nhiệm liên đới</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Tiêu chí</th>
                        <th>Đông cung</th>
                        <th>Vương phủ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PALACE_COMPARE_TABLE.map((row) => (
                        <tr key={row.aspect}>
                          <td className="vqq-td-strong">{row.aspect}</td>
                          <td>{row.dongCung}</td>
                          <td>{row.vuongPhu}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'co-quan' && subTab === 'trang-phuc-quan' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>3 Màu áo định phẩm</span>
                  <strong>Nhất–Tứ phẩm: Đỏ (Xích) · Ngũ–Thất phẩm: Xanh · Bát–Cửu phẩm: Lục</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Bổ tử trước ngực</span>
                  <strong>Văn quan thêu Chim (Tiên hạc → Bùi thước) · Võ quan thêu Thú (Sư tử → Hải mã)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Cấm kỵ tuyệt đối</span>
                  <strong>Cấm sắc Vàng, Long văn (Hoàng đế), Mãng văn (Tông thất) · Vượt phẩm bị cách chức</strong>
                </div>
              </div>

              <div className="vqq-block">
                <h3>Quy tắc Trang phục Quan viên</h3>
                {TRANG_PHUC_QUAN_RULES.map((r) => (
                  <p key={r}>✦ {r}</p>
                ))}
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp 9 phẩm Trang phục Quan viên</h3>
                  <span>Tra nhanh: Màu áo · Mũ Lương quan · Đai · Bổ tử Văn · Bổ tử Võ</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Phẩm</th>
                        <th>Màu áo</th>
                        <th>Mũ Lương quan</th>
                        <th>Đai</th>
                        <th>Bổ tử Văn (Chim)</th>
                        <th>Bổ tử Võ (Thú)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TRANG_PHUC_QUAN_TABLE.map((row) => (
                        <tr key={row.grade} style={{ '--row-color': row.robeColor }}>
                          <td className="vqq-td-strong">{row.grade}</td>
                          <td>
                            <span className="vqq-td-dot" />
                            {row.robe}
                          </td>
                          <td>{row.hat}</td>
                          <td>{row.belt}</td>
                          <td className="vqq-td-strong">{row.civil}</td>
                          <td className="vqq-td-strong">{row.military}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'co-quan' && subTab === 'tan-quan-tuoc' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Tản quan (Theo phẩm)</span>
                  <strong>Danh hiệu cá nhân gắn phẩm · Tự động có khi bổ nhiệm · Không có quyền ra lệnh</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Hư hàm (Theo công)</span>
                  <strong>Hoàng đế ban thêm · Không thực quyền, không bổng riêng, không tính hạn mức tộc</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Tước Quan viên (Hầu/Bá/Tử/Nam)</span>
                  <strong>KHÔNG thế tập, KHÔNG đất phong · Hưởng lộc bạc/lụa · Đeo Tước bài</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Quy định Tản quan</h3>
                    {TAN_QUAN_RULES.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#c8a6d8' }}>
                    <h3>Các loại Hư hàm & Quy định</h3>
                    <div className="vqq-le-list">
                      {HU_HAM_LIST.map((h) => (
                        <div key={h.name} className="vqq-le-item">
                          <strong>{h.name}</strong>
                          <p>{h.desc}</p>
                        </div>
                      ))}
                    </div>
                    {HU_HAM_RULES.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Quy định Tước của Quan viên</h3>
                    {TUOC_QUAN_RULES.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>

                  <section className="vqq-summary-section">
                    <div className="vqq-summary-head">
                      <h3>Bảng 4 bậc Tước Quan viên</h3>
                      <span>Thăng từng bậc: Nam → Tử → Bá → Hầu</span>
                    </div>
                    <div className="vqq-table-wrap">
                      <table className="vqq-summary-table">
                        <thead>
                          <tr>
                            <th>Tước</th>
                            <th>Nghi lễ</th>
                            <th>Toàn triều</th>
                            <th>Tước bài</th>
                            <th>Xưng hô</th>
                          </tr>
                        </thead>
                        <tbody>
                          {TUOC_QUAN_TABLE.map((row) => (
                            <tr key={row.title} style={{ '--row-color': row.color }}>
                              <td className="vqq-td-strong">
                                <span className="vqq-td-dot" />
                                {row.title}
                              </td>
                              <td>{row.ceremony}</td>
                              <td className="vqq-td-strong">{row.limit}</td>
                              <td>{row.badge}</td>
                              <td>{row.call}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp Tản quan (Văn · Võ) & Ân tặng Thân quyến</h3>
                  <span>Võ quan dùng chung 1 tản quan cho cả Chính & Tòng phẩm</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Phẩm</th>
                        <th>Tản quan Văn (Chính)</th>
                        <th>Tản quan Văn (Tòng)</th>
                        <th>Tản quan Võ (Chung)</th>
                        <th>Ân tặng Thân quyến</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TAN_QUAN_TABLE.map((row) => (
                        <tr key={row.grade}>
                          <td className="vqq-td-strong">{row.grade}</td>
                          <td>{row.chinhVan}</td>
                          <td>{row.tongVan}</td>
                          <td className="vqq-td-strong">{row.vo}</td>
                          <td>{row.anTang}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'co-quan' && subTab === 'le-nghi-xung-ho' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Tự xưng chuẩn</span>
                  <strong>Trước Vua/Vương: Thần (≤ C5: Vi thần) · Cấp trên: Hạ quan (≤ C7: Ti chức) · Dân: Bổn quan</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Vị trí Lập Ban Lễ</span>
                  <strong>Trong triều hội: Văn quan đứng bên TRÁI · Võ quan đứng bên PHẢI, xếp theo phẩm</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Gọi phu nhân quan</span>
                  <strong>Nhất–Nhị phẩm: Cáo mệnh phu nhân · Tam–Ngũ: Phu nhân · Lục trở xuống: Thái thái</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>11 Loại Lễ Nghi Quan viên</h3>
                    <div className="vqq-le-list">
                      {LE_NGHI_QUAN_LIST.map((l) => (
                        <div key={l.name} className="vqq-le-item">
                          <strong>{l.name}</strong>
                          <p>{l.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#9cc8e2' }}>
                    <h3>Cách Tự xưng</h3>
                    <div className="vqq-outside-list">
                      {XUNG_HO_QUAN_DATA.self.map((s) => (
                        <div key={s.target} className="vqq-outside-row">
                          <strong>{s.target}</strong>
                          <span>{s.call}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Cách Gọi Quan viên</h3>
                    <div className="vqq-outside-list">
                      {XUNG_HO_QUAN_DATA.callOfficials.map((c) => (
                        <div key={c.role} className="vqq-outside-row">
                          <strong>{c.role}</strong>
                          <span>{c.call}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#eba8b4' }}>
                    <h3>Cách Gọi Phu nhân</h3>
                    <div className="vqq-outside-list">
                      {XUNG_HO_QUAN_DATA.wives.map((w) => (
                        <div key={w.rank} className="vqq-outside-row">
                          <strong>{w.rank}</strong>
                          <span>{w.call}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp nhanh: Gặp ai → Hành lễ gì → Tự xưng gì</h3>
                  <span>Dùng tra nhanh khi viết mạch role triều đường và giao tiếp quan trường</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Đối tượng gặp</th>
                        <th>Lễ phải hành</th>
                        <th>Tự xưng</th>
                        <th>Lưu ý</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LE_NGHI_QUICK_TABLE.map((row) => (
                        <tr key={row.meet}>
                          <td className="vqq-td-strong">{row.meet}</td>
                          <td>{row.ritual}</td>
                          <td className="vqq-td-strong">{row.self}</td>
                          <td>{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ==================== NHÁNH 3: TỔNG QUAN CỔ QUÁN ==================== */}
          {branchId === 'co-quan-shop' && subTab === 'cap-bac-quan' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Cơ quan quản lý</span>
                  <strong>Thương Chính Ty (Hộ Bộ — Lang trung) · Hành Hội bảo cử khi thăng hạng</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Quán Điệp (Giấy phép)</span>
                  <strong>Gắn với 1 gia tộc · Hiệu lực vô thời hạn · Phí cấp 1 / 3 / 10 / 50 lượng</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Đặc hạng: Ngự Tứ Cổ Quán</span>
                  <strong>Chỉ Hoàng Thương Đại Tộc · Tối đa 3 quán toàn triều · Miễn thương thuế</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Tổng quan Cổ quán</h3>
                    {CO_QUAN_INTRO.map((line) => (
                      <p key={line}>✦ {line}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Quán Điệp & Vốn lập quán tối thiểu</h3>
                    {QUAN_DIEP_RULES.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Chi tiết 6 Cấp bậc Cổ quán</h3>
                    <div className="vqq-gt-list">
                      {CO_QUAN_RANKS.map((rk) => (
                        <article key={rk.grade} className="vqq-gt-card" style={{ '--g-color': rk.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{rk.grade}: {rk.name}</strong>
                            <span className="vqq-badge">{rk.scope}</span>
                            <span className="vqq-badge is-gold">{rk.tax}</span>
                          </div>
                          <p>✦ {rk.desc}</p>
                          <p className="vqq-gt-perk">
                            <em>Nhân công:</em> {rk.staff} · <em>Biển hiệu:</em> {rk.signboard}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp 6 hạng Cổ quán</h3>
                  <span>Tra nhanh vốn tối thiểu, phí Quán Điệp, nhân công, thương thuế và biển hiệu</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Hạng</th>
                        <th>Nhân công</th>
                        <th>Phạm vi</th>
                        <th>Vốn tối thiểu</th>
                        <th>Phí Quán Điệp</th>
                        <th>Thương thuế</th>
                        <th>Biển hiệu</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CO_QUAN_RANKS.map((rk) => (
                        <tr key={rk.grade} style={{ '--row-color': rk.color }}>
                          <td className="vqq-td-strong">
                            <span className="vqq-td-dot" />
                            {rk.grade} ({rk.name})
                          </td>
                          <td>{rk.staff}</td>
                          <td>{rk.scope}</td>
                          <td className="vqq-td-strong">{rk.capital}</td>
                          <td>{rk.licenseFee}</td>
                          <td>{rk.tax}</td>
                          <td>{rk.signboard}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'co-quan-shop' && subTab === 'nganh-nghe' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Nguyên tắc kinh doanh</span>
                  <strong>Chỉ bán ngành ghi trong Quán Điệp · Muốn thêm ngành phải xin Thương Chính Ty</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Ngành cần Dẫn (Thuế)</span>
                  <strong>Tửu quán / Tửu lâu (Dẫn rượu) · Muối hành (Dẫn muối) · Trà hành (Dẫn trà)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Giang hồ & Tin tức</span>
                  <strong>Thính Phong Quán (Bính — tin đồn thường) · Lâu quán thế lực cá nhân (Ất)</strong>
                </div>
              </div>

              <div className="vqq-garment-grid">
                {NGANH_NGHE_GROUPS.map((g) => (
                  <article key={g.name} className="vqq-gcard" style={{ '--g-color': g.color }}>
                    <div className="vqq-gcard-head">
                      <span className="vqq-gcard-dot" />
                      <h4>{g.name}</h4>
                    </div>
                    {g.items.map((it) => (
                      <p key={it}>✦ {it}</p>
                    ))}
                  </article>
                ))}
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tra nhanh Ngành nghề theo Hạng tối thiểu</h3>
                  <span>Xem nhanh hạng quán của bạn được phép mở những ngành nào</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Hạng tối thiểu</th>
                        <th>Các ngành nghề được mở</th>
                        <th>Lưu ý điều kiện / Dẫn / Giấy phép</th>
                      </tr>
                    </thead>
                    <tbody>
                      {NGANH_NGHE_SUMMARY_TABLE.map((row) => (
                        <tr key={row.rank}>
                          <td className="vqq-td-strong">{row.rank}</td>
                          <td>{row.trades}</td>
                          <td>{row.extra}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'co-quan-shop' && subTab === 'giay-phep-cam' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Giấy phép đặc biệt</span>
                  <strong>Đương phô · Tiêu cục · Tiền trang (Hộ Bộ) · Giáo Phường Quán (Lễ Bộ)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Độc quyền Triều đình</span>
                  <strong>Cấm tư nhân: Đúc tiền · Ngân phiếu · Binh khí chiến trận · Khai mỏ vàng bạc</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Quy tắc Quán ngầm</span>
                  <strong>Phải có mạch role che giấu hợp lý · Không dùng tin ngoài luồng để né hay tố cáo</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#9cc8e2' }}>
                    <h3>Ngành cần Giấy phép đặc biệt & Dẫn</h3>
                    {SPECIAL_LICENSE_RULES.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#c8a6d8' }}>
                    <h3>Ngành Độc quyền Triều đình (Cấm tư nhân)</h3>
                    {MONOPOLY_TRADES.map((m) => (
                      <p key={m}>✗ {m}</p>
                    ))}
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#e08e93' }}>
                    <h3>Ngành Cấm</h3>
                    {BANNED_TRADES.map((b) => (
                      <p key={b}>✗ {b}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#cf5c68' }}>
                    <h3>Quy định Quán Ngầm</h3>
                    {QUAN_NGAM_RULES.map((q) => (
                      <p key={q}>✦ {q}</p>
                    ))}
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp Pháp lý Kinh doanh & Hậu quả vi phạm</h3>
                  <span>Phân biệt rõ ngành có điều kiện, độc quyền triều đình và ngành cấm</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Nhóm pháp lý</th>
                        <th>Danh sách ngành</th>
                        <th>Điều kiện / Hậu quả</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LEGAL_SUMMARY_TABLE.map((row) => (
                        <tr key={row.group} style={{ '--row-color': row.color }}>
                          <td className="vqq-td-strong">
                            <span className="vqq-td-dot" />
                            {row.group}
                          </td>
                          <td>{row.items}</td>
                          <td>{row.rule}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
