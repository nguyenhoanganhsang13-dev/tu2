import { SUBJECTS } from '../data/curriculumData';
import type { StemThemeDossier, StemThemeId, YccdRecord } from '../data/types';
import { escapeHtml } from '../logic/exporter';

function renderThemeIllustration(id: StemThemeId): string {
  if (id === 'STEM-01') {
    return `
      <svg viewBox="0 0 56 56" width="52" height="52" fill="none" aria-hidden="true">
        <rect x="7" y="10" width="42" height="36" rx="7" fill="#E6F6EF" stroke="#16A34A" stroke-width="2" />
        <circle cx="17" cy="18" r="4" fill="#F59E0B" />
        <path d="M12 40C18 33 24 33 29 38C34 42 40 42 45 36V44H12V40Z" fill="#0EA5E9" opacity="0.45" />
        <path d="M20 35V24M20 27C16 27 15 24 16 21C19 22 20 24 20 27Z" stroke="#15803D" stroke-width="2" stroke-linecap="round" />
        <path d="M32 20C35 16 40 17 42 21C45 21 46 25 43 27H31C28 27 28 21 32 20Z" fill="#93C5FD" />
      </svg>`;
  }
  if (id === 'STEM-02') {
    return `
      <svg viewBox="0 0 56 56" width="52" height="52" fill="none" aria-hidden="true">
        <rect x="12" y="42" width="32" height="6" rx="3" fill="#B45309" />
        <path d="M28 16V42" stroke="#92400E" stroke-width="3" stroke-linecap="round" />
        <path d="M11 22L45 18" stroke="#D97706" stroke-width="3" stroke-linecap="round" />
        <circle cx="28" cy="20" r="3" fill="#183046" />
        <path d="M12 22L8 33H16L12 22Z" stroke="#4A6278" stroke-width="1.6" fill="#FDE68A" />
        <path d="M44 18L40 29H48L44 18Z" stroke="#4A6278" stroke-width="1.6" fill="#FDE68A" />
      </svg>`;
  }
  return `
    <svg viewBox="0 0 56 56" width="52" height="52" fill="none" aria-hidden="true">
      <rect x="10" y="28" width="18" height="16" rx="4" fill="#FDE68A" stroke="#B45309" stroke-width="1.8" />
      <path d="M19 28V18M19 22C15 22 14 19 15 16C18 17 19 19 19 22ZM19 23C23 23 24 20 23 17C20 18 19 20 19 23Z" stroke="#15803D" stroke-width="2" stroke-linecap="round" />
      <rect x="33" y="22" width="14" height="22" rx="3" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.8" />
      <path d="M33 32H47" stroke="#0D9488" stroke-width="1.5" />
      <path d="M40 22V14H24V22" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="24" cy="24" r="2" fill="#2563EB" />
    </svg>`;
}

export function renderThemesSection(params: {
  container: HTMLElement;
  themes: ReadonlyArray<StemThemeDossier>;
  yccdMap: ReadonlyMap<string, YccdRecord>;
  onInspectYccd: (id: string) => void;
  onOpenDossier: (theme: StemThemeDossier) => void;
  onOpen3D: (theme: StemThemeDossier) => void;
}): void {
  const { container, themes, onInspectYccd, onOpenDossier, onOpen3D } = params;

  if (themes.length === 0) {
    container.innerHTML = `
      <div class="theme-card" style="grid-column: 1 / -1;">
        <h3>Không có chủ đề STEM nào khớp với bộ lọc hiện tại</h3>
        <p style="color: var(--ink-muted);">
          Hãy chọn lại "Tất cả chủ đề" hoặc nhấn "Đặt lại lọc" để xem đủ 3 chủ đề STEM đề xuất.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = themes
    .map((theme) => {
      const subjectBadges = theme.subjectIds
        .map((sid) => {
          const s = SUBJECTS[sid];
          return `<span class="theme-mini-pill" style="background:${s.color}">${escapeHtml(s.shortName)}</span>`;
        })
        .join('');

      const yccdButtons = theme.yccdIds
        .map(
          (yid) =>
            `<button type="button" class="yccd-mini-chip" data-theme-yccd="${escapeHtml(yid)}">${escapeHtml(yid)}</button>`,
        )
        .join('');

      return `
      <article class="theme-card" style="--theme-accent: ${theme.accent};">
        <div class="theme-card-top">
          <div>
            <span class="theme-code-pill">${escapeHtml(theme.code)} • ${escapeHtml(theme.duration)}</span>
            <h3>${escapeHtml(theme.title)}</h3>
            <p class="theme-grade-meta">${escapeHtml(theme.gradeBand)}</p>
          </div>
          <div class="theme-illus">${renderThemeIllustration(theme.id)}</div>
        </div>

        <div class="theme-dots">${subjectBadges}</div>

        <p class="theme-problem">${escapeHtml(theme.realWorldProblem)}</p>

        <div>
          <p style="font-size:0.8rem; font-weight:700; color:var(--ink-muted); margin-bottom:6px;">
            YCCĐ nguồn tích hợp (${theme.yccdIds.length} mã — bấm để tra cứu):
          </p>
          <div class="theme-yccd-chips">${yccdButtons}</div>
        </div>

        <div class="theme-product-box">
          <strong>Sản phẩm học tập dự kiến</strong>
          <p>${escapeHtml(theme.productName)}</p>
        </div>

        <div class="theme-actions">
          <button type="button" class="btn-primary" data-open-3d="${theme.id}">
            ${escapeHtml(theme.gallery3dLabel)}
          </button>
          <button type="button" class="btn-secondary" data-open-dossier="${theme.id}">
            Xem giáo án 5 bước EDP &amp; Rubric
          </button>
        </div>
      </article>`;
    })
    .join('');

  container.querySelectorAll<HTMLButtonElement>('[data-theme-yccd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.themeYccd;
      if (id) onInspectYccd(id);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-open-dossier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.openDossier as StemThemeId;
      const found = themes.find((t) => t.id === tid);
      if (found) onOpenDossier(found);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-open-3d]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.getAttribute('data-open-3d') as StemThemeId | null;
      const found = themes.find((t) => t.id === tid);
      if (found) onOpen3D(found);
    });
  });
}

export function renderThemeDossierModalContent(
  theme: StemThemeDossier,
  yccdMap: ReadonlyMap<string, YccdRecord>,
): string {
  const edpHtml = theme.edpSteps
    .map(
      (step) => `
      <div class="edp-row">
        <strong>Bước ${step.stepNumber}: ${escapeHtml(step.title)}</strong>
        <p style="margin-top:4px;"><b>Hoạt động học sinh:</b> ${escapeHtml(step.pupilAction)}</p>
        <p style="margin-top:4px; color:var(--ink-muted);"><b>Sản phẩm / Minh chứng:</b> ${escapeHtml(step.evidenceOutput)}</p>
      </div>`,
    )
    .join('');

  const rubricHtml = theme.rubric
    .map(
      (row) => `
      <tr>
        <td><b>${escapeHtml(row.criterion)}</b></td>
        <td>${escapeHtml(row.levelNeed)}</td>
        <td>${escapeHtml(row.levelPass)}</td>
        <td>${escapeHtml(row.levelGood)}</td>
      </tr>`,
    )
    .join('');

  const yccdRows = theme.yccdIds
    .map((id) => {
      const item = yccdMap.get(id);
      if (!item) return '';
      return `<li><b>${escapeHtml(item.id)}</b> (${escapeHtml(SUBJECTS[item.subjectId].shortName)} L${item.grade}): ${escapeHtml(item.statement)} <span style="color:var(--ink-soft)">[${escapeHtml(item.sourceDoc)}]</span></li>`;
    })
    .join('');

  return `
    <div class="inspector-box">
      <strong>Vấn đề thực tiễn &amp; Bối cảnh lớp học</strong>
      <p>${escapeHtml(theme.realWorldProblem)}</p>
    </div>

    <div class="inspector-box">
      <strong>Thông số sản phẩm &amp; Vật liệu chuẩn bị</strong>
      <ul style="margin:6px 0 0; padding-left:18px; display:grid; gap:4px;">
        ${theme.productSpecs.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
      </ul>
      <p style="margin-top:8px;"><b>Vật liệu an toàn Tiểu học:</b> ${theme.materials.map((m) => escapeHtml(m)).join(' • ')}</p>
    </div>

    <div>
      <h3 style="margin-bottom:8px;">Quy trình Thiết kế Kỹ thuật 5 bước (EDP)</h3>
      <div class="edp-list">${edpHtml}</div>
    </div>

    <div class="inspector-box">
      <strong>Danh mục YCCĐ nguồn được tích hợp (${theme.yccdIds.length} mã)</strong>
      <ul style="margin:6px 0 0; padding-left:18px; display:grid; gap:5px;">
        ${yccdRows}
      </ul>
    </div>

    <div>
      <h3 style="margin-bottom:8px;">Bảng tiêu chí đánh giá sản phẩm học tập (Rubric)</h3>
      <div style="overflow-x:auto;">
        <table class="data-table" style="min-width:640px;">
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>Cần cố gắng</th>
              <th>Đạt yêu cầu</th>
              <th>Tốt (Sáng tạo)</th>
            </tr>
          </thead>
          <tbody>${rubricHtml}</tbody>
        </table>
      </div>
    </div>
  `;
}
