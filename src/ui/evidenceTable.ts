import { SUBJECTS } from '../data/curriculumData';
import type { StemConnection, YccdRecord } from '../data/types';
import { escapeHtml } from '../logic/exporter';

export type EvidenceTableTab = 'yccd' | 'connections';
export type SortKey = 'id' | 'grade' | 'status';

export function renderEvidenceTable(params: {
  container: HTMLElement;
  activeTab: EvidenceTableTab;
  sortKey: SortKey;
  sortAsc: boolean;
  yccds: ReadonlyArray<YccdRecord>;
  connections: ReadonlyArray<StemConnection>;
  yccdMap: ReadonlyMap<string, YccdRecord>;
  onSwitchTab: (tab: EvidenceTableTab) => void;
  onToggleSort: (key: SortKey) => void;
  onInspectYccd: (id: string) => void;
  onInspectConnection: (id: string) => void;
  onExportCsv: () => void;
  onExportJson: () => void;
}): void {
  const {
    container,
    activeTab,
    sortKey,
    sortAsc,
    yccds,
    connections,
    yccdMap,
    onSwitchTab,
    onToggleSort,
    onInspectYccd,
    onInspectConnection,
    onExportCsv,
    onExportJson,
  } = params;

  const sortedYccds = [...yccds].sort((a, b) => {
    const dir = sortAsc ? 1 : -1;
    if (sortKey === 'grade') return (a.grade - b.grade) * dir;
    return a.id.localeCompare(b.id) * dir;
  });

  const sortedConns = [...connections].sort((a, b) => {
    const dir = sortAsc ? 1 : -1;
    if (sortKey === 'status') return a.status.localeCompare(b.status) * dir;
    return a.id.localeCompare(b.id) * dir;
  });

  const sortArrow = (k: SortKey): string =>
    sortKey === k ? (sortAsc ? '▲' : '▼') : '↕';

  const tableBody =
    activeTab === 'yccd'
      ? `
      <table class="data-table">
        <thead>
          <tr>
            <th><button type="button" class="sort-btn" data-sort="id">Mã định danh ${sortArrow('id')}</button></th>
            <th>Môn học</th>
            <th><button type="button" class="sort-btn" data-sort="grade">Lớp ${sortArrow('grade')}</button></th>
            <th>Nội dung Yêu cầu cần đạt</th>
            <th>Tài liệu nguồn (TT 32/2018)</th>
            <th>Tra cứu</th>
          </tr>
        </thead>
        <tbody>
          ${
            sortedYccds.length === 0
              ? `<tr><td colspan="6">Không có YCCĐ nào khớp điều kiện lọc hiện tại.</td></tr>`
              : sortedYccds
                  .map((y) => {
                    const sub = SUBJECTS[y.subjectId];
                    return `
                  <tr>
                    <td>
                      <span class="inspector-code" style="border-color:${sub.color}; color:${sub.color}; background:${sub.tint};">
                        ${escapeHtml(y.id)}
                      </span>
                    </td>
                    <td><b>${escapeHtml(sub.shortName)}</b><br/><small style="color:var(--ink-soft)">${escapeHtml(y.strand)}</small></td>
                    <td class="tabular">Lớp ${y.grade}</td>
                    <td><b>${escapeHtml(y.shortLabel)}:</b> ${escapeHtml(y.statement)}</td>
                    <td style="color:var(--ink-muted)">${escapeHtml(y.sourceDoc)}</td>
                    <td>
                      <button type="button" class="btn-inspect-row" data-row-yccd="${escapeHtml(y.id)}">
                        Xem minh chứng
                      </button>
                    </td>
                  </tr>`;
                  })
                  .join('')
          }
        </tbody>
      </table>`
      : `
      <table class="data-table">
        <thead>
          <tr>
            <th><button type="button" class="sort-btn" data-sort="id">Mã kết nối ${sortArrow('id')}</button></th>
            <th>Cặp YCCĐ</th>
            <th>Mô tả kết nối AI</th>
            <th>Điểm (C1-C2-C3)</th>
            <th><button type="button" class="sort-btn" data-sort="status">Kiểm chứng ${sortArrow('status')}</button></th>
            <th>Minh chứng &amp; Quyết định</th>
            <th>Tra cứu</th>
          </tr>
        </thead>
        <tbody>
          ${
            sortedConns.length === 0
              ? `<tr><td colspan="7">Không có kết nối nào khớp điều kiện lọc hiện tại.</td></tr>`
              : sortedConns
                  .map((c) => {
                    const src = yccdMap.get(c.sourceId);
                    const tgt = yccdMap.get(c.targetId);
                    const isVerified = c.status === 'verified';
                    return `
                  <tr>
                    <td><b>${escapeHtml(c.id)}</b><br/><small style="color:var(--ink-soft)">${escapeHtml(c.aiPromptId)}</small></td>
                    <td>
                      <b>${escapeHtml(c.sourceId)}</b> (${src ? `L${src.grade}` : ''})<br/>
                      ↔ <b>${escapeHtml(c.targetId)}</b> (${tgt ? `L${tgt.grade}` : ''})
                    </td>
                    <td><b>${escapeHtml(c.title)}</b><br/><small style="color:var(--ink-muted)">${escapeHtml(c.description)}</small></td>
                    <td class="tabular">${c.scores.realWorld} / ${c.scores.interdisciplinary} / ${c.scores.engineeringDesign}</td>
                    <td>
                      <span class="status-pill ${isVerified ? 'is-verified' : 'is-rejected'}">
                        ${isVerified ? 'Đạt chuẩn' : 'Bị loại'}
                      </span>
                    </td>
                    <td>${escapeHtml(c.rejectionReason ?? c.decisionNote)}</td>
                    <td>
                      <button type="button" class="btn-inspect-row" data-row-conn="${escapeHtml(c.id)}">
                        Xem chi tiết
                      </button>
                    </td>
                  </tr>`;
                  })
                  .join('')
          }
        </tbody>
      </table>`;

  container.innerHTML = `
    <div class="table-toolbar">
      <div class="tab-buttons" role="tablist" aria-label="Chọn bảng dữ liệu">
        <button
          type="button"
          role="tab"
          aria-selected="${activeTab === 'yccd'}"
          class="notebook-tab ${activeTab === 'yccd' ? 'is-active' : ''}"
          data-table-tab="yccd"
        >
          Bảng YCCĐ nguồn (${yccds.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="${activeTab === 'connections'}"
          class="notebook-tab ${activeTab === 'connections' ? 'is-active' : ''}"
          data-table-tab="connections"
        >
          Bảng kết nối AI &amp; Sàng lọc (${connections.length})
        </button>
      </div>

      <div class="export-actions">
        <button type="button" class="btn-secondary btn-sm" id="btn-export-csv">
          Xuất CSV (Excel)
        </button>
        <button type="button" class="btn-secondary btn-sm" id="btn-export-json">
          Xuất JSON
        </button>
      </div>
    </div>

    <div class="data-table-wrap">
      ${tableBody}
    </div>
  `;

  container.querySelectorAll<HTMLButtonElement>('[data-table-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.tableTab as EvidenceTableTab;
      onSwitchTab(next);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.sort as SortKey;
      onToggleSort(k);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-row-yccd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.rowYccd;
      if (id) onInspectYccd(id);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-row-conn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.rowConn;
      if (id) onInspectConnection(id);
    });
  });

  container.querySelector('#btn-export-csv')?.addEventListener('click', onExportCsv);
  container.querySelector('#btn-export-json')?.addEventListener('click', onExportJson);
}
