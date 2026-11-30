import type { CriteriaChartRow, SubjectChartItem } from '../logic/filters';
import { escapeHtml } from '../logic/exporter';

/**
 * Biểu đồ 1: So sánh số YCCĐ nguồn và tần suất kết nối Đạt / Loại theo 6 môn học.
 */
export function renderSubjectAnalysisChart(
  host: HTMLElement,
  data: ReadonlyArray<SubjectChartItem>,
): void {
  const maxVal = Math.max(
    1,
    ...data.map((d) => Math.max(d.yccdCount, d.verifiedLinks + d.rejectedLinks)),
  );
  const rowH = 44;
  const topPad = 24;
  const leftPad = 92;
  const barMaxW = 310;
  const svgH = topPad + data.length * rowH + 34;

  const rowsSvg = data
    .map((item, idx) => {
      const y = topPad + idx * rowH;
      const yccdW = Math.round((item.yccdCount / maxVal) * barMaxW);
      const verW = Math.round((item.verifiedLinks / maxVal) * barMaxW);
      const rejW = Math.round((item.rejectedLinks / maxVal) * barMaxW);

      return `
      <g transform="translate(0, ${y})">
        <text x="4" y="14" font-size="12" font-weight="700" fill="#183046">
          ${escapeHtml(item.shortName)}
        </text>
        <rect x="${leftPad}" y="2" width="${Math.max(4, yccdW)}" height="11" rx="4" fill="${item.color}" />
        <text x="${leftPad + Math.max(4, yccdW) + 6}" y="11" font-size="11" font-weight="700" fill="#183046">
          ${item.yccdCount} YCCĐ
        </text>

        <rect x="${leftPad}" y="17" width="${verW}" height="11" rx="4" fill="#17855E" />
        <rect x="${leftPad + verW}" y="17" width="${rejW}" height="11" rx="4" fill="#DC2626" opacity="0.82" />
        <text x="${leftPad + verW + rejW + 6}" y="26" font-size="10.5" fill="#4A6278">
          ${item.verifiedLinks} đạt${item.rejectedLinks > 0 ? ` / ${item.rejectedLinks} loại` : ''}
        </text>
      </g>`;
    })
    .join('');

  host.innerHTML = `
    <svg viewBox="0 0 510 ${svgH}" role="img" aria-label="Biểu đồ phân bố YCCĐ và kết nối theo 6 môn học">
      <g transform="translate(${leftPad}, 12)" font-size="11" fill="#4A6278">
        <rect x="0" y="-8" width="11" height="8" rx="2" fill="#2563EB" />
        <text x="15" y="-1">YCCĐ theo môn</text>
        <rect x="115" y="-8" width="11" height="8" rx="2" fill="#17855E" />
        <text x="130" y="-1">Kết nối Đạt</text>
        <rect x="215" y="-8" width="11" height="8" rx="2" fill="#DC2626" opacity="0.82" />
        <text x="230" y="-1">Kết nối Bị loại</text>
      </g>
      ${rowsSvg}
    </svg>
  `;
}

/**
 * Biểu đồ 2: Đối chiếu điểm 3 tiêu chí STEM (C1, C2, C3) giữa nhóm Đạt chuẩn và nhóm Bị loại.
 */
export function renderCriteriaComparisonChart(
  host: HTMLElement,
  rows: ReadonlyArray<CriteriaChartRow>,
): void {
  const colW = 148;
  const baseLineY = 212;
  const maxBarH = 140;

  const groupsSvg = rows
    .map((row, idx) => {
      const x = 44 + idx * colW;
      const verH = Math.round((row.verifiedAvg / 2) * maxBarH);
      const rejH = Math.round((row.rejectedAvg / 2) * maxBarH);
      const verY = baseLineY - verH;
      const rejY = baseLineY - rejH;

      return `
      <g transform="translate(${x}, 0)">
        <rect x="10" y="${verY}" width="36" height="${Math.max(3, verH)}" rx="6" fill="#17855E" />
        <text x="28" y="${verY - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#15803D">
          ${row.verifiedAvg.toFixed(2)}
        </text>

        <rect x="54" y="${rejY}" width="36" height="${Math.max(3, rejH)}" rx="6" fill="#DC2626" opacity="0.85" />
        <text x="72" y="${rejY - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#B91C1C">
          ${row.rejectedAvg.toFixed(2)}
        </text>

        <text x="50" y="${baseLineY + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#183046">
          ${escapeHtml(row.code)} • ${escapeHtml(row.label)}
        </text>
        <text x="50" y="${baseLineY + 33}" text-anchor="middle" font-size="10.5" fill="#4A6278">
          Đạt 2/2: ${row.verifiedFullRate}% vs ${row.rejectedFullRate}%
        </text>
      </g>`;
    })
    .join('');

  host.innerHTML = `
    <svg viewBox="0 0 510 280" role="img" aria-label="Biểu đồ đối chiếu điểm trung bình 3 tiêu chí STEM">
      <g transform="translate(44, 18)" font-size="11" fill="#4A6278">
        <rect x="0" y="-8" width="12" height="9" rx="2" fill="#17855E" />
        <text x="16" y="-1">Nhóm kết nối Đạt chuẩn (thang 0–2)</text>
        <rect x="235" y="-8" width="12" height="9" rx="2" fill="#DC2626" opacity="0.85" />
        <text x="251" y="-1">Nhóm kết nối Bị loại</text>
      </g>

      <line x1="36" y1="${baseLineY}" x2="480" y2="${baseLineY}" stroke="#B7CDBE" stroke-width="1.5" />
      <line x1="36" y1="${baseLineY - maxBarH / 2}" x2="480" y2="${baseLineY - maxBarH / 2}" stroke="#E3EDE6" stroke-dasharray="4 4" />
      <line x1="36" y1="${baseLineY - maxBarH}" x2="480" y2="${baseLineY - maxBarH}" stroke="#E3EDE6" stroke-dasharray="4 4" />

      <text x="28" y="${baseLineY + 4}" text-anchor="end" font-size="10" fill="#647B8F">0</text>
      <text x="28" y="${baseLineY - maxBarH / 2 + 4}" text-anchor="end" font-size="10" fill="#647B8F">1.0</text>
      <text x="28" y="${baseLineY - maxBarH + 4}" text-anchor="end" font-size="10" fill="#647B8F">2.0</text>

      ${groupsSvg}
    </svg>
  `;
}
