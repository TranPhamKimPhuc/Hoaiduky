import { useState } from 'react';
import {
  GIANG_CAP_DATA,
  GIANG_CAP_SUMMARY_TABLE,
  GIA_TOC_EXTRA_RULES,
  GIA_TOC_INTRO,
  GIA_TOC_MASTER_TABLE,
  GIA_TOC_RANKS,
  HAN_MUC_QUAN_VIEN_DATA,
  HAN_MUC_SUMMARY_TABLE,
  THANG_CAP_DATA,
  THANG_CAP_SUMMARY_TABLE,
  TOC_PHO_VIEN_DATA,
} from '../data/viemQuocGiaTocData.js';
import {
  AM_SINH_RULES,
  BO_NHIEM_COMPARE_TABLE,
  BO_NHIEM_VAN,
  BO_NHIEM_VO,
  CO_QUAN_KHOA_CU,
  DAI_NGO_VA_HAN_MUC,
  HOC_DUONG_INTRO,
  HOC_DUONG_TIERS,
  KHOA_CU_CHEATING_APPEAL,
  KHOA_CU_VAN_CONDITIONS,
  KHOA_CU_VAN_EXAMS,
  KHOA_CU_VAN_HONORS,
  LICH_KHOA_CU,
  QUY_TRINH_KHOA_THI,
  VO_CU_EXAMS,
  VO_CU_SUBJECTS,
} from '../data/viemQuocHocDuongData.js';
import './ViemQuocQuyQuoc.css';

const BRANCHES = [
  { id: 'gia-toc', label: 'Tổng quan Gia tộc' },
  { id: 'hoc-duong', label: 'Tổng quan Học đường' },
];

const SUB_TABS_BY_BRANCH = {
  'gia-toc': [
    { id: 'cap-bac', label: 'Cấp bậc' },
    { id: 'thang-cap', label: 'Thăng cấp' },
    { id: 'giang-cap', label: 'Giáng cấp' },
    { id: 'toc-pho-vien', label: 'Tộc Phổ Viện' },
    { id: 'han-muc', label: 'Hạn mức quan' },
  ],
  'hoc-duong': [
    { id: 'bac-hoc', label: '7 Bậc Học đường' },
    { id: 'khoa-cu-van', label: 'Khoa cử Văn' },
    { id: 'vo-cu', label: 'Võ cử' },
    { id: 'bo-nhiem', label: 'Bổ nhiệm & Đãi ngộ' },
    { id: 'lich-thi', label: 'Lịch & Quy trình' },
  ],
};

export default function ViemQuocQuyGia() {
  const [branchId, setBranchId] = useState('gia-toc');
  const [subTab, setSubTab] = useState('cap-bac');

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
        <div className="vqq-branches" role="tablist" aria-label="Nhánh Quy gia">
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
          {branchId === 'gia-toc' && subTab === 'cap-bac' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>3 Tiêu chí đánh giá</span>
                  <strong>QUYỀN (chức quan) · TÀI (sản nghiệp) · DANH (học vấn, uy tín)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Quản lý & Phạm vi</span>
                  <strong>Ghi trong Tộc Phổ (Tộc Phổ Viện quản lý) · Không gồm Tông thất</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Điều cấm tối kỵ</span>
                  <strong>Cấm nuôi tư binh ở mọi cấp — phát hiện là tội Mưu phản</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Tổng quan Gia tộc</h3>
                    {GIA_TOC_INTRO.map((line) => (
                      <p key={line}>✦ {line}</p>
                    ))}
                  </div>

                  {GIA_TOC_EXTRA_RULES.map((rule) => (
                    <div key={rule.title} className="vqq-block" style={{ '--b-accent': rule.accent }}>
                      <h3>{rule.title}</h3>
                      {rule.items.map((item) => (
                        <p key={item}>✦ {item}</p>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Chi tiết 9 Cấp bậc Gia tộc (Chính nhất → Chính ngũ phẩm)</h3>
                    <div className="vqq-gt-list">
                      {GIA_TOC_RANKS.map((r) => (
                        <article key={r.grade} className="vqq-gt-card" style={{ '--g-color': r.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{r.name}</strong>
                            <span className="vqq-badge">{r.grade}</span>
                            <span className="vqq-badge is-soft">{r.tier}</span>
                          </div>
                          {r.desc.map((d) => (
                            <p key={d}>✦ {d}</p>
                          ))}
                          <p className="vqq-gt-perk">
                            <em>Quyền lợi:</em> {r.perk}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp 9 cấp bậc Gia tộc</h3>
                  <span>Tra cứu nhanh: Phẩm · Quyền lợi · Hạn mức quan · Thẩm quyền duyệt</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Phẩm</th>
                        <th>Nhóm</th>
                        <th>Tên Gia tộc</th>
                        <th>Quyền lợi nổi bật</th>
                        <th>Hạn mức quan</th>
                        <th>Ai duyệt khi lên</th>
                      </tr>
                    </thead>
                    <tbody>
                      {GIA_TOC_MASTER_TABLE.map((row) => (
                        <tr key={row.grade} style={{ '--row-color': row.color }}>
                          <td className="vqq-td-strong">
                            <span className="vqq-td-dot" />
                            {row.grade}
                          </td>
                          <td>{row.tier}</td>
                          <td className="vqq-td-strong">{row.name}</td>
                          <td>{row.perk}</td>
                          <td>{row.maxQuan}</td>
                          <td>{row.approve}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'gia-toc' && subTab === 'thang-cap' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Nhịp độ thăng cấp</span>
                  <strong>Mỗi lần lên 1 bậc · Đợi 4 tiếng để thăng tiếp · Gia chủ phải hoạt động</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Mốc cần bảo cử / chiếu chỉ</span>
                  <strong>Từ Chính tam phẩm cần quan lớn bảo cử · Từ Tòng nhất phẩm cần chiếu chỉ</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Ân thưởng đặc biệt</span>
                  <strong>Hoàng đế ban thăng tối đa 2 bậc khi lập đại công, cứu giá, ra Hoàng hậu</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Nguyên tắc Thăng cấp</h3>
                    {THANG_CAP_DATA.principles.map((p) => (
                      <p key={p}>✦ {p}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#8ec4a8' }}>
                    <h3>Quy trình Thăng cấp (5 bước)</h3>
                    <ol className="vqq-steps">
                      {THANG_CAP_DATA.process.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Thăng đặc biệt (Ân thưởng)</h3>
                    {THANG_CAP_DATA.special.map((s) => (
                      <p key={s}>✦ {s}</p>
                    ))}
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Biểu hiện cần có trong mạch Role (Ngũ phẩm → Nhất phẩm)</h3>
                    <div className="vqq-gt-list">
                      {THANG_CAP_DATA.milestones.map((m) => (
                        <article key={m.target} className="vqq-gt-card" style={{ '--g-color': m.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>Lên {m.target}</strong>
                          </div>
                          {m.reqs.map((req) => (
                            <p key={req}>✦ {req}</p>
                          ))}
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp điều kiện Thăng cấp (Quyền · Tài · Danh)</h3>
                  <span>Mỗi bậc cần hoàn thành biểu hiện ngay trong mạch role</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Mục tiêu lên</th>
                        <th>Quyền</th>
                        <th>Tài</th>
                        <th>Danh</th>
                        <th>Thẩm quyền duyệt</th>
                      </tr>
                    </thead>
                    <tbody>
                      {THANG_CAP_SUMMARY_TABLE.map((row) => (
                        <tr key={row.target}>
                          <td className="vqq-td-strong">{row.target}</td>
                          <td>{row.quyen}</td>
                          <td>{row.tai}</td>
                          <td>{row.danh}</td>
                          <td>{row.approve}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'gia-toc' && subTab === 'giang-cap' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Nguyên tắc sắt</span>
                  <strong>100% xử lý trong mạch role · Không dùng thông tin ngoài luồng</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Ai quyết định phạt?</span>
                  <strong>Giáng ≤ 1 bậc: Tộc Phổ Viện · Giáng ≥ 2 bậc / Tước / Tịch Tộc: Hoàng đế</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Quyền tự vệ</span>
                  <strong>Được đăng 1 bài "Kháng Cáo" kèm chứng cứ RP để xem xét lại</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#e08e93' }}>
                    <h3>Nguyên tắc Giáng cấp</h3>
                    <p>✦ {GIANG_CAP_DATA.coreRule}</p>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#dd9178' }}>
                    <h3>5 Lý do bị Giáng cấp</h3>
                    <div className="vqq-le-list">
                      {GIANG_CAP_DATA.reasons.map((r) => (
                        <div key={r.name} className="vqq-le-item">
                          <strong>{r.name}</strong>
                          {r.items.map((it) => (
                            <p key={it}>– {it}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#cf5c68' }}>
                    <h3>Nuôi Tư binh lén</h3>
                    {GIANG_CAP_DATA.privateArmy.map((line) => (
                      <p key={line}>✦ {line}</p>
                    ))}
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#e08e93' }}>
                    <h3>5 Mức độ Giáng cấp</h3>
                    <div className="vqq-gt-list">
                      {GIANG_CAP_DATA.levels.map((lv) => (
                        <article key={lv.name} className="vqq-gt-card" style={{ '--g-color': lv.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{lv.name}</strong>
                          </div>
                          <p>{lv.desc}</p>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-block">
                    <h3>Quy trình Giáng cấp & Kháng cáo (6 bước)</h3>
                    <ol className="vqq-steps">
                      {GIANG_CAP_DATA.process.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#8ec4a8' }}>
                    <h3>Khôi phục</h3>
                    {GIANG_CAP_DATA.recovery.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#9cc8e2' }}>
                    <h3>Quy tắc Liên đới</h3>
                    {GIANG_CAP_DATA.collectiveLiability.map((c) => (
                      <p key={c}>✦ {c}</p>
                    ))}
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp 5 mức độ Giáng cấp & Khôi phục</h3>
                  <span>So sánh nhanh hậu quả, thẩm quyền, liên đới và khả năng phục hồi</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Mức phạt</th>
                        <th>Hậu quả</th>
                        <th>Người quyết định</th>
                        <th>Phạm vi liên đới</th>
                        <th>Khả năng khôi phục</th>
                      </tr>
                    </thead>
                    <tbody>
                      {GIANG_CAP_SUMMARY_TABLE.map((row) => (
                        <tr key={row.level} style={{ '--row-color': row.color }}>
                          <td className="vqq-td-strong">
                            <span className="vqq-td-dot" />
                            {row.level}
                          </td>
                          <td>{row.effect}</td>
                          <td>{row.authority}</td>
                          <td>{row.liability}</td>
                          <td>{row.recovery}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'gia-toc' && subTab === 'toc-pho-vien' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Vị trí cơ quan</span>
                  <strong>Trực thuộc Lễ Bộ · Giữ sổ gốc Tộc Phổ · Cần thiết tâu thẳng Hoàng đế</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Tốc độ xử lý</span>
                  <strong>Mỗi vụ việc xong trong 1–2 bài đăng · Kháng cáo trong 1 chương</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Kỷ luật Viện quan</span>
                  <strong>Tị hiềm khi liên quan · Chính & Thiếu Khanh không làm Tộc trưởng</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Tộc Phổ Viện (Trực thuộc Lễ Bộ)</h3>
                    {TOC_PHO_VIEN_DATA.intro.map((line) => (
                      <p key={line}>✦ {line}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#9cc8e2' }}>
                    <h3>6 Chức vụ trong Viện</h3>
                    <div className="vqq-le-list">
                      {TOC_PHO_VIEN_DATA.positions.map((pos) => (
                        <div key={pos.title} className="vqq-le-item">
                          <div className="vqq-gt-head">
                            <strong>{pos.title}</strong>
                            <span className="vqq-badge">{pos.rank}</span>
                          </div>
                          <p>{pos.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#8ec4a8' }}>
                    <h3>Muốn gia nhập Tộc Phổ Viện</h3>
                    {TOC_PHO_VIEN_DATA.join.map((j) => (
                      <p key={j}>✦ {j}</p>
                    ))}
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>6 Quyền hạn</h3>
                    <div className="vqq-le-list">
                      {TOC_PHO_VIEN_DATA.powers.map((pw) => (
                        <div key={pw.name} className="vqq-le-item">
                          <strong>{pw.name}</strong>
                          {pw.items.map((it) => (
                            <p key={it}>– {it}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Quy trình xử lý (5 bước · 1–2 bài đăng)</h3>
                    <ol className="vqq-steps">
                      {TOC_PHO_VIEN_DATA.workflow.map((w) => (
                        <li key={w}>{w}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e08e93' }}>
                    <h3>5 Quy tắc của Viện quan</h3>
                    <div className="vqq-le-list">
                      {TOC_PHO_VIEN_DATA.rules.map((r) => (
                        <div key={r.name} className="vqq-le-item">
                          <strong>{r.name}</strong>
                          <p>{r.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp 6 chức vụ Tộc Phổ Viện</h3>
                  <span>Phẩm trật · Vai trò chính · Quy định kiêm nhiệm</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Chức vụ</th>
                        <th>Phẩm trật</th>
                        <th>Nhiệm vụ chính</th>
                        <th>Lưu ý kiêm nhiệm</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TOC_PHO_VIEN_DATA.positions.map((pos, idx) => (
                        <tr key={pos.title}>
                          <td className="vqq-td-strong">{pos.title}</td>
                          <td>{pos.rank}</td>
                          <td>{pos.desc}</td>
                          <td>{idx < 2 ? 'Không được làm Tộc trưởng · Tuân tị hiềm' : 'Có thể thuộc gia tộc · Phải tuân tị hiềm'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'gia-toc' && subTab === 'han-muc' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Cách tính slot quan</span>
                  <strong>Bổ nhiệm phẩm THẤP HƠN hoặc BẰNG slot · 1 người 1 chức</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Giới hạn cùng cơ quan</span>
                  <strong>Tối đa 2 người/tộc cùng cơ quan · Cha con/anh em không cùng đứng đầu</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Cộng thêm vị trí</span>
                  <strong>Hoàng hậu +2 (≤ C3) · Phi Tứ phẩm+ thêm 1 (≤ C4) · Đặc ân Hoàng đế +1</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  {HAN_MUC_QUAN_VIEN_DATA.tiers.map((tier) => (
                    <div key={tier.tierName} className="vqq-block" style={{ '--b-accent': tier.accent }}>
                      <h3>{tier.tierName}</h3>
                      <div className="vqq-gt-list">
                        {tier.families.map((fam) => (
                          <article key={fam.name} className="vqq-gt-card" style={{ '--g-color': tier.accent }}>
                            <div className="vqq-gt-head">
                              <strong>{fam.name}</strong>
                              <span className="vqq-badge">{fam.grade}</span>
                              <span className="vqq-badge is-gold">{fam.max}</span>
                              {fam.note && <span className="vqq-badge is-soft">{fam.note}</span>}
                            </div>
                            <div className="vqq-slot-chips">
                              {fam.slots.map((s) => (
                                <span key={s} className="vqq-slot-chip">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>6 Quy tắc Hạn mức Quan viên</h3>
                    <ol className="vqq-steps">
                      {HAN_MUC_QUAN_VIEN_DATA.rules.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Ân Ngoại thích</h3>
                    {HAN_MUC_QUAN_VIEN_DATA.ngoaiThich.map((n) => (
                      <p key={n}>✦ {n}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#c8a6d8' }}>
                    <h3>Đặc ân của Hoàng đế</h3>
                    {HAN_MUC_QUAN_VIEN_DATA.dacAn.map((d) => (
                      <p key={d}>✦ {d}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e08e93' }}>
                    <h3>Khi Gia tộc Thăng · Giáng</h3>
                    {HAN_MUC_QUAN_VIEN_DATA.onChange.map((c) => (
                      <p key={c}>✦ {c}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#8ec4a8' }}>
                    <h3>Người giám sát</h3>
                    <p>✦ {HAN_MUC_QUAN_VIEN_DATA.supervisor}</p>
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp Hạn mức Quan viên toàn bộ 9 cấp</h3>
                  <span>C = Chính phẩm · T = Tòng phẩm (Giám sát: Tộc Phổ Viện & Lại Bộ)</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Nhóm</th>
                        <th>Gia tộc</th>
                        <th>Tối đa</th>
                        <th>Trần phẩm</th>
                        <th>Chi tiết các vị trí</th>
                        <th>Ưu tiên / Đặc quyền</th>
                      </tr>
                    </thead>
                    <tbody>
                      {HAN_MUC_SUMMARY_TABLE.map((row) => (
                        <tr key={row.name}>
                          <td>{row.tier}</td>
                          <td className="vqq-td-strong">{row.name}</td>
                          <td className="vqq-td-strong">{row.max} người</td>
                          <td>{row.highest}</td>
                          <td>{row.slots}</td>
                          <td>{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ==================== NHÁNH 2: TỔNG QUAN HỌC ĐƯỜNG ==================== */}
          {branchId === 'hoc-duong' && subTab === 'bac-hoc' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Cánh cửa bình đẳng</span>
                  <strong>Đủ điều kiện đều được học & thi, không phân biệt nam nữ · Hàn môn ưu tiên Nghĩa/Huyện học</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Bổng học Huyện học</span>
                  <strong>Lẫm thiện sinh: 10 lượng/tháng · Tăng quảng: 8 lượng · Phụ học: 4 lượng</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Suất Ấm sinh (Quốc Tử Giám)</span>
                  <strong>Quan 1–3 phẩm: 1 con · Quốc Tộc / Công Huân thêm 1 suất (vẫn phải thi đỗ mới làm quan)</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Tổng quan & Quy tắc Học đường</h3>
                    {HOC_DUONG_INTRO.map((line) => (
                      <p key={line}>✦ {line}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Ấm sinh (Con quan vào Quốc Tử Giám)</h3>
                    {AM_SINH_RULES.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>Chi tiết 7 bậc Học đường</h3>
                    <div className="vqq-gt-list">
                      {HOC_DUONG_TIERS.map((t) => (
                        <article key={t.name} className="vqq-gt-card" style={{ '--g-color': t.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{t.name}</strong>
                            <span className="vqq-badge is-gold">{t.student}</span>
                          </div>
                          <p>✦ Quản lý / Dạy: {t.manager}</p>
                          <p>✦ {t.content}</p>
                          <p className="vqq-gt-perk"><em>Học phí / Bổng:</em> {t.fee}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp 7 bậc Học đường</h3>
                  <span>So sánh nhanh đối tượng học, học phí / bổng và người quản lý</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Học đường</th>
                        <th>Danh xưng</th>
                        <th>Học phí / Bổng</th>
                        <th>Cơ quan / Người dạy</th>
                      </tr>
                    </thead>
                    <tbody>
                      {HOC_DUONG_TIERS.map((t) => (
                        <tr key={t.name} style={{ '--row-color': t.color }}>
                          <td className="vqq-td-strong">
                            <span className="vqq-td-dot" />
                            {t.name}
                          </td>
                          <td className="vqq-td-strong">{t.student}</td>
                          <td>{t.fee}</td>
                          <td>{t.manager}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'hoc-duong' && subTab === 'khoa-cu-van' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>4 Kỳ thi Văn cử</span>
                  <strong>Đồng thí (T2, T8) → Hương thí (T10) → Hội thí (T3) → Điện thí (T3)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Quy tắc làm bài</span>
                  <strong>Đoạn role 150–300 chữ trong 3 ngày · Chủ khảo chấm, không tự quyết kết quả</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Gian lận & Phúc khảo</span>
                  <strong>Gian lận cấm thi 3 khoa · Phúc khảo nộp Lễ Bộ (Hàn Lâm Thị độc Học sĩ chủ trì)</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>4 Kỳ thi Khoa cử Văn</h3>
                    <div className="vqq-gt-list">
                      {KHOA_CU_VAN_EXAMS.map((ex) => (
                        <article key={ex.name} className="vqq-gt-card" style={{ '--g-color': ex.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{ex.name}</strong>
                            <span className="vqq-badge">{ex.month}</span>
                            <span className="vqq-badge is-gold">Tối đa {ex.maxPass}</span>
                          </div>
                          <p>✦ Chủ trì: {ex.host} · Dự thi: {ex.candidate}</p>
                          <p>✦ {ex.result}</p>
                          <p className="vqq-gt-perk"><em>Khảo phí:</em> {ex.fee}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#8ec4a8' }}>
                    <h3>Điều kiện dự thi & Quy trình</h3>
                    {KHOA_CU_VAN_CONDITIONS.map((c) => (
                      <p key={c}>✦ {c}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Vinh danh Khoa bảng</h3>
                    {KHOA_CU_VAN_HONORS.map((h) => (
                      <p key={h}>✦ {h}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e08e93' }}>
                    <h3>Gian lận & Phúc khảo</h3>
                    {KHOA_CU_CHEATING_APPEAL.cheating.map((ch) => (
                      <p key={ch}>✦ {ch}</p>
                    ))}
                    {KHOA_CU_CHEATING_APPEAL.appeal.map((ap) => (
                      <p key={ap}>✦ {ap}</p>
                    ))}
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp 4 kỳ Khoa cử Văn</h3>
                  <span>Tra nhanh tháng thi, khảo phí, chỉ tiêu đỗ và danh hiệu thủ khoa</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Kỳ thi</th>
                        <th>Thời gian</th>
                        <th>Khảo phí</th>
                        <th>Tối đa đỗ</th>
                        <th>Danh hiệu & Kết quả</th>
                      </tr>
                    </thead>
                    <tbody>
                      {KHOA_CU_VAN_EXAMS.map((ex) => (
                        <tr key={ex.name} style={{ '--row-color': ex.color }}>
                          <td className="vqq-td-strong">
                            <span className="vqq-td-dot" />
                            {ex.name}
                          </td>
                          <td>{ex.month}</td>
                          <td>{ex.fee}</td>
                          <td className="vqq-td-strong">{ex.maxPass}</td>
                          <td>{ex.result}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'hoc-duong' && subTab === 'vo-cu' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>4 Kỳ thi Võ cử</span>
                  <strong>Võ Đồng / Hội / Điện thí (Tháng 4) · Võ Hương thí (Tháng 11)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Ngoại trường + Nội trường</span>
                  <strong>5 môn võ nghệ (Kỵ/Bộ xạ, Kéo cung, Cử thạch, Đao thương) + 2 môn binh pháp</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Vinh danh Võ Trạng nguyên</span>
                  <strong>Thưởng 200 lượng + ban ngựa & áo giáp · Dự Quỳnh Lâm Yến & Du Nhai</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#e08e93' }}>
                    <h3>4 Kỳ thi Võ cử</h3>
                    <div className="vqq-gt-list">
                      {VO_CU_EXAMS.map((ex) => (
                        <article key={ex.name} className="vqq-gt-card" style={{ '--g-color': ex.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{ex.name}</strong>
                            <span className="vqq-badge">{ex.month}</span>
                            <span className="vqq-badge is-gold">Tối đa {ex.maxPass}</span>
                          </div>
                          <p>✦ Chủ trì: {ex.host} · Dự thi: {ex.candidate}</p>
                          <p>✦ Kết quả: {ex.result}</p>
                          <p className="vqq-gt-perk"><em>Khảo phí:</em> {ex.fee}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Môn thi Ngoại trường (Võ nghệ)</h3>
                    {VO_CU_SUBJECTS.ngoaiTruong.map((s) => (
                      <p key={s}>✦ {s}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#9cc8e2' }}>
                    <h3>Môn thi Nội trường (Văn võ · Hội & Điện thí)</h3>
                    {VO_CU_SUBJECTS.noiTruong.map((s) => (
                      <p key={s}>✦ {s}</p>
                    ))}
                  </div>

                  <div className="vqq-block">
                    <h3>Quy trình chấm & Cấm kỵ Võ cử</h3>
                    {VO_CU_SUBJECTS.rules.map((r) => (
                      <p key={r}>✦ {r}</p>
                    ))}
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng hợp 4 kỳ Võ cử</h3>
                  <span>Chỉ tiêu đỗ toàn khoa: 30 Tú tài → 15 Cử nhân → 10 Cống sĩ → 8 Tiến sĩ</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Kỳ thi</th>
                        <th>Thời gian</th>
                        <th>Cơ quan chủ trì</th>
                        <th>Khảo phí</th>
                        <th>Tối đa đỗ</th>
                        <th>Danh hiệu & Thưởng</th>
                      </tr>
                    </thead>
                    <tbody>
                      {VO_CU_EXAMS.map((ex) => (
                        <tr key={ex.name} style={{ '--row-color': ex.color }}>
                          <td className="vqq-td-strong">
                            <span className="vqq-td-dot" />
                            {ex.name}
                          </td>
                          <td>{ex.month}</td>
                          <td>{ex.host}</td>
                          <td>{ex.fee}</td>
                          <td className="vqq-td-strong">{ex.maxPass}</td>
                          <td>{ex.result}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'hoc-duong' && subTab === 'bo-nhiem' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>Chức đầu tiên miễn hạn mức</span>
                  <strong>Bổ chức đầu không tính hạn mức tộc · Đại tộc & Thư Hương tối đa 2 TS + 2 CN (khác: 1 + 1)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Miễn Điền thuế & Thưởng</span>
                  <strong>Tú tài miễn 5 mẫu · Cử nhân miễn 20 mẫu · Nhị giáp +50 lượng · Tam giáp +20 lượng</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Lợi thế Thăng cấp Gia tộc</span>
                  <strong>Có Tiến sĩ đủ điều kiện "Danh" thăng cấp · Hàn Môn Bình Tộc được xét thăng nhanh</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#8ec4a8' }}>
                    <h3>Bổ nhiệm Phần Văn</h3>
                    <div className="vqq-gt-list">
                      {BO_NHIEM_VAN.map((item) => (
                        <article key={item.rank} className="vqq-gt-card" style={{ '--g-color': item.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{item.rank}</strong>
                          </div>
                          {item.posts.map((p) => (
                            <p key={p}>✦ {p}</p>
                          ))}
                        </article>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#e08e93' }}>
                    <h3>Bổ nhiệm Phần Võ</h3>
                    <div className="vqq-gt-list">
                      {BO_NHIEM_VO.map((item) => (
                        <article key={item.rank} className="vqq-gt-card" style={{ '--g-color': item.color }}>
                          <div className="vqq-gt-head">
                            <span className="vqq-gcard-dot" />
                            <strong>{item.rank}</strong>
                          </div>
                          {item.posts.map((p) => (
                            <p key={p}>✦ {p}</p>
                          ))}
                        </article>
                      ))}
                    </div>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Đãi ngộ sau khi đỗ</h3>
                    {DAI_NGO_VA_HAN_MUC.daiNgo.map((d) => (
                      <p key={d}>✦ {d}</p>
                    ))}
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#9cc8e2' }}>
                    <h3>Hạn mức Khoa cử của Gia tộc</h3>
                    {DAI_NGO_VA_HAN_MUC.hanMuc.map((h) => (
                      <p key={h}>✦ {h}</p>
                    ))}
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng đối chiếu Bổ nhiệm sau khi đỗ (Văn vs Võ)</h3>
                  <span>Tra cứu nhanh chức vụ khởi điểm và phần thưởng theo từng học vị</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Học vị</th>
                        <th>Bổ nhiệm Văn cử</th>
                        <th>Bổ nhiệm Võ cử</th>
                        <th>Thưởng / Đãi ngộ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {BO_NHIEM_COMPARE_TABLE.map((row) => (
                        <tr key={row.level}>
                          <td className="vqq-td-strong">{row.level}</td>
                          <td>{row.van}</td>
                          <td>{row.vo}</td>
                          <td>{row.reward}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {branchId === 'hoc-duong' && subTab === 'lich-thi' && (
            <div className="vqq-stack">
              <div className="vqq-tldr">
                <div className="vqq-tldr-item">
                  <span>6 Mốc thi trong năm</span>
                  <strong>Tháng 2 · 3 · 8 · 10 (Văn cử) · Tháng 4 · 11 (Võ cử)</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Thời hạn 1 khoa thi</span>
                  <strong>Nộp bài trong 3 ngày sau khi ra đề · Công bố Bảng đỗ trong 3 ngày sau</strong>
                </div>
                <div className="vqq-tldr-item">
                  <span>Người bảo lãnh bắt buộc</span>
                  <strong>Thầy dạy hoặc quan từ ngũ phẩm trở lên (chịu trách nhiệm nếu thí sinh gian lận)</strong>
                </div>
              </div>

              <div className="vqq-grid-2">
                <div className="vqq-col">
                  <div className="vqq-block" style={{ '--b-accent': '#8ec4a8' }}>
                    <h3>Quy trình mở một khoa thi (6 bước)</h3>
                    <ol className="vqq-steps">
                      {QUY_TRINH_KHOA_THI.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="vqq-block" style={{ '--b-accent': '#e0b872' }}>
                    <h3>Quy định Người bảo lãnh</h3>
                    <p>✦ Mỗi thí sinh cần một người bảo lãnh: thầy dạy, hoặc quan từ ngũ phẩm trở lên.</p>
                    <p>✦ Người bảo lãnh chịu trách nhiệm nếu thí sinh gian lận.</p>
                  </div>
                </div>

                <div className="vqq-col">
                  <div className="vqq-block">
                    <h3>6 Cơ quan liên quan đến Khoa cử</h3>
                    <div className="vqq-le-list">
                      {CO_QUAN_KHOA_CU.map((c) => (
                        <div key={c.agency} className="vqq-le-item">
                          <strong>{c.agency}</strong>
                          <p>{c.role}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <section className="vqq-summary-section">
                <div className="vqq-summary-head">
                  <h3>Bảng tổng kết Lịch Khoa cử cả năm</h3>
                  <span>Quản trị viên có thể linh hoạt đổi mốc thời gian khi mạch role cần</span>
                </div>
                <div className="vqq-table-wrap">
                  <table className="vqq-summary-table">
                    <thead>
                      <tr>
                        <th>Tháng</th>
                        <th>Ngạch</th>
                        <th>Kỳ thi tổ chức</th>
                        <th>Cơ quan phụ trách</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LICH_KHOA_CU.map((row) => (
                        <tr key={row.month}>
                          <td className="vqq-td-strong">{row.month}</td>
                          <td>{row.type}</td>
                          <td className="vqq-td-strong">{row.event}</td>
                          <td>{row.host}</td>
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
