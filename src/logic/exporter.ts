import { SUBJECTS } from '../data/curriculumData';
import type {
  PromptLogEntry,
  StemConnection,
  StemThemeDossier,
  YccdRecord,
} from '../data/types';

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function csvCell(value: string | number): string {
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

function buildCsv(headers: string[], rows: Array<Array<string | number>>): string {
  const lines = [
    headers.map(csvCell).join(','),
    ...rows.map((row) => row.map(csvCell).join(',')),
  ];
  return `\uFEFF${lines.join('\r\n')}`;
}

export function buildYccdCsv(yccds: ReadonlyArray<YccdRecord>): string {
  const headers = [
    'Mã YCCĐ',
    'Môn học',
    'Lớp',
    'Mạch nội dung',
    'Nhãn ngắn',
    'Yêu cầu cần đạt',
    'Trụ cột STEAM',
    'Chủ đề STEM liên kết',
    'Tài liệu nguồn (TT 32/2018)',
  ];
  const rows = yccds.map((item) => [
    item.id,
    SUBJECTS[item.subjectId].name,
    `Lớp ${item.grade}`,
    item.strand,
    item.shortLabel,
    item.statement,
    item.pillars.join(' / '),
    item.themeIds.length > 0 ? item.themeIds.join('; ') : 'Nền tảng / Đối chứng',
    item.sourceDoc,
  ]);
  return buildCsv(headers, rows);
}

export function buildConnectionsCsv(connections: ReadonlyArray<StemConnection>): string {
  const headers = [
    'Mã kết nối',
    'YCCĐ nguồn',
    'YCCĐ đích',
    'Tên kết nối',
    'Trạng thái',
    'Chủ đề STEM',
    'C1 Thực tiễn (0-2)',
    'C2 Liên môn (0-2)',
    'C3 Thiết kế KT (0-2)',
    'Phiên Prompt AI',
    'Minh chứng sư phạm',
    'Kết luận kiểm duyệt / Lý do loại',
  ];
  const rows = connections.map((c) => [
    c.id,
    c.sourceId,
    c.targetId,
    c.title,
    c.status === 'verified' ? 'Đạt chuẩn' : 'Bị loại',
    c.themeId ?? 'Không xếp chủ đề',
    c.scores.realWorld,
    c.scores.interdisciplinary,
    c.scores.engineeringDesign,
    c.aiPromptId,
    c.evidenceSummary,
    c.status === 'verified' ? c.decisionNote : c.rejectionReason ?? c.decisionNote,
  ]);
  return buildCsv(headers, rows);
}

export function buildFullDatasetJson(
  yccds: ReadonlyArray<YccdRecord>,
  connections: ReadonlyArray<StemConnection>,
  themes: ReadonlyArray<StemThemeDossier>,
  promptLogs: ReadonlyArray<PromptLogEntry>,
): string {
  return JSON.stringify(
    {
      project: 'Đề 16 — Mạng lưới Cơ hội Giáo dục STEM trong Chương trình Tiểu học',
      curriculumBasis: ['Thông tư 32/2018/TT-BGDĐT', 'Công văn 909/BGDĐT-GDTH'],
      exportedAt: new Date().toISOString(),
      counts: {
        yccds: yccds.length,
        connectionsTotal: connections.length,
        connectionsVerified: connections.filter((c) => c.status === 'verified').length,
        connectionsRejected: connections.filter((c) => c.status === 'rejected').length,
        themes: themes.length,
        promptSessions: promptLogs.length,
      },
      yccds,
      connections,
      themes,
      promptLogs,
    },
    null,
    2,
  );
}

export function triggerBrowserDownload(
  filename: string,
  content: string,
  mimeType: string,
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
