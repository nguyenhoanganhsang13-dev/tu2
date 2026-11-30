import { GRADES, SUBJECTS } from '../data/curriculumData';
import type { FilterState, GradeLevel, StemThemeId, SubjectId } from '../data/types';
import { escapeHtml } from '../logic/exporter';
import type { MatrixCellData } from '../logic/filters';

const THEME_COLOR: Record<StemThemeId, { label: string; color: string }> = {
  'STEM-01': { label: 'CĐ1', color: '#16A34A' },
  'STEM-02': { label: 'CĐ2', color: '#D97706' },
  'STEM-03': { label: 'CĐ3', color: '#0D9488' },
};

export function renderSubjectMatrix(params: {
  container: HTMLElement;
  matrix: MatrixCellData[][];
  filter: FilterState;
  onToggleCell: (subject: SubjectId, grade: GradeLevel) => void;
}): void {
  const { container, matrix, filter, onToggleCell } = params;

  const headerCols = GRADES.map((g) => `<th>Lớp ${g}</th>`).join('');
  const bodyRows = matrix
    .map((row) => {
      const subject = SUBJECTS[row[0].subjectId];
      const cells = row
        .map((cell) => {
          if (!cell.isTaughtInCurriculum) {
            return `
              <td>
                <div class="matrix-cell-nontaught" title="${escapeHtml(cell.nonTaughtNote)}">
                  <span>Không dạy riêng<br/>(${escapeHtml(cell.nonTaughtNote)})</span>
                </div>
              </td>`;
          }

          const isSelected =
            filter.subject === cell.subjectId && filter.grade === cell.grade;
          const isEmpty = cell.yccds.length === 0;
          const dots = cell.themeIds
            .map((tid) => {
              const meta = THEME_COLOR[tid];
              return `<span class="theme-mini-pill" style="background:${meta.color}">${meta.label}</span>`;
            })
            .join('');

          return `
            <td>
              <button
                type="button"
                class="matrix-cell-btn ${isSelected ? 'is-selected' : ''} ${isEmpty ? 'is-empty' : ''}"
                data-matrix-subject="${cell.subjectId}"
                data-matrix-grade="${cell.grade}"
                style="--cell-color: ${subject.color}; --cell-tint: ${subject.tint};"
                aria-pressed="${isSelected}"
              >
                <span class="matrix-count-line tabular">
                  ${cell.yccds.length} YCCĐ
                </span>
                <span class="matrix-meta-line tabular">
                  ${cell.verifiedConnections} kết nối đạt
                </span>
                ${dots ? `<div class="theme-dots">${dots}</div>` : ''}
              </button>
            </td>`;
        })
        .join('');

      return `
        <tr>
          <th class="matrix-subject-cell" scope="row">
            <span class="matrix-subject-tag">
              <i style="background:${subject.color}"></i>
              <span>${escapeHtml(subject.name)}</span>
            </span>
          </th>
          ${cells}
        </tr>`;
    })
    .join('');

  container.innerHTML = `
    <table class="matrix-table">
      <thead>
        <tr>
          <th class="matrix-subject-cell">Môn học / Khối lớp</th>
          ${headerCols}
        </tr>
      </thead>
      <tbody>
        ${bodyRows}
      </tbody>
    </table>
  `;

  container.querySelectorAll<HTMLButtonElement>('[data-matrix-subject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sub = btn.dataset.matrixSubject as SubjectId;
      const grade = Number(btn.dataset.matrixGrade) as GradeLevel;
      onToggleCell(sub, grade);
    });
  });
}
