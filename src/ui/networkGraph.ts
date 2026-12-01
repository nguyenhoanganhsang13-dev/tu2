import { SUBJECTS } from '../data/curriculumData';
import type {
  InspectorSelection,
  StemConnection,
  StemThemeDossier,
  StemThemeId,
  YccdRecord,
} from '../data/types';
import { escapeHtml } from '../logic/exporter';

interface NetworkRenderParams {
  host: HTMLElement;
  allYccds: ReadonlyArray<YccdRecord>;
  visibleYccds: ReadonlyArray<YccdRecord>;
  visibleConnections: ReadonlyArray<StemConnection>;
  yccdMap: ReadonlyMap<string, YccdRecord>;
  showRejected: boolean;
  zoom: number;
  selected: InspectorSelection;
  onSelectYccd: (id: string) => void;
  onSelectConnection: (id: string) => void;
}

const CLUSTER_HALOS: ReadonlyArray<{
  id: StemThemeId;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  fill: string;
}> = [
  {
    id: 'STEM-01',
    title: 'Chủ đề 1: Hệ sinh thái thu nhỏ',
    x: 24,
    y: 52,
    w: 312,
    h: 350,
    color: '#16A34A',
    fill: 'rgba(22, 163, 74, 0.06)',
  },
  {
    id: 'STEM-02',
    title: 'Chủ đề 2: Cân thăng bằng & Thang đo',
    x: 348,
    y: 52,
    w: 292,
    h: 350,
    color: '#D97706',
    fill: 'rgba(217, 119, 6, 0.06)',
  },
  {
    id: 'STEM-03',
    title: 'Chủ đề 3: Tưới cây Tự động',
    x: 652,
    y: 52,
    w: 304,
    h: 350,
    color: '#0D9488',
    fill: 'rgba(13, 148, 136, 0.06)',
  },
];

const CURVE_OFFSET_OVERRIDES: Readonly<Record<string, number>> = {
  'CONN-07': -22,
  'CONN-08': 52,
  'CONN-09': -42,
  'CONN-10': 68,
  'CONN-11': -22,
  'CONN-17': 36,
  'CONN-18': 44,
  'CONN-20': 28,
  'CONN-22': 24,
};

function computeCurvePath(
  connId: string,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  isRejected: boolean,
): { d: string; mx: number; my: number } {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  const offset = CURVE_OFFSET_OVERRIDES[connId] ?? (isRejected ? 28 : 18);
  const nx = -dy / len;
  const ny = dx / len;
  const cx = (ax + bx) / 2 + nx * offset;
  const cy = (ay + by) / 2 + ny * offset;
  const mx = 0.25 * ax + 0.5 * cx + 0.25 * bx;
  const my = 0.25 * ay + 0.5 * cy + 0.25 * by;
  return {
    d: `M ${ax} ${ay} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${bx} ${by}`,
    mx,
    my,
  };
}

export function renderNetworkGraph(params: NetworkRenderParams): void {
  const {
    host,
    allYccds,
    visibleYccds,
    visibleConnections,
    yccdMap,
    showRejected,
    zoom,
    selected,
    onSelectYccd,
    onSelectConnection,
  } = params;

  const visibleNodeSet = new Set(visibleYccds.map((y) => y.id));
  const drawnConnections = visibleConnections.filter(
    (c) => showRejected || c.status === 'verified',
  );

  // Also show endpoints of visible connections smoothly if filtered by connection search
  const activeNeighborSet = new Set<string>();
  if (selected?.kind === 'yccd') {
    activeNeighborSet.add(selected.id);
    for (const c of drawnConnections) {
      if (c.sourceId === selected.id) activeNeighborSet.add(c.targetId);
      if (c.targetId === selected.id) activeNeighborSet.add(c.sourceId);
    }
  } else if (selected?.kind === 'connection') {
    const conn = drawnConnections.find((c) => c.id === selected.id);
    if (conn) {
      activeNeighborSet.add(conn.sourceId);
      activeNeighborSet.add(conn.targetId);
    }
  }

  const svgSizeStyle =
    zoom === 1
      ? 'width: 100%; height: auto;'
      : `width: ${Math.round(zoom * 100)}%; min-width: 100%; height: auto;`;

  const halosMarkup = CLUSTER_HALOS.map(
    (h) => `
    <g>
      <rect
        x="${h.x}"
        y="${h.y}"
        width="${h.w}"
        height="${h.h}"
        rx="18"
        fill="${h.fill}"
        stroke="${h.color}"
        stroke-width="1.4"
        stroke-dasharray="6 5"
      />
      <text class="cluster-title" x="${h.x + 12}" y="${h.y + 22}" fill="${h.color}">
        ${escapeHtml(h.title)}
      </text>
    </g>`,
  ).join('');

  const foundationBand = `
    <g>
      <rect
        x="24"
        y="418"
        width="932"
        height="118"
        rx="16"
        fill="rgba(100, 123, 143, 0.05)"
        stroke="#B7CDBE"
        stroke-width="1.2"
        stroke-dasharray="5 4"
      />
      <text class="cluster-title" x="38" y="438" fill="#4A6278">
        Dải YCCĐ nền tảng (Lớp 1–3) &amp; các nút đối chứng sàng lọc kết nối AI
      </text>
    </g>`;

  const edgesMarkup = drawnConnections
    .map((conn) => {
      const src = yccdMap.get(conn.sourceId);
      const tgt = yccdMap.get(conn.targetId);
      if (!src || !tgt) return '';

      const isSelected = selected?.kind === 'connection' && selected.id === conn.id;
      const isRelatedToSelectedNode =
        selected?.kind === 'yccd' &&
        (conn.sourceId === selected.id || conn.targetId === selected.id);
      const dimmed =
        selected !== null && !isSelected && !isRelatedToSelectedNode ? 'is-dimmed' : '';

      const isRejected = conn.status === 'rejected';
      const stroke = isRejected
        ? '#DC2626'
        : conn.themeId === 'STEM-01'
          ? '#16A34A'
          : conn.themeId === 'STEM-02'
            ? '#D97706'
            : '#0D9488';

      const { d, mx, my } = computeCurvePath(
        conn.id,
        src.pos.x,
        src.pos.y,
        tgt.pos.x,
        tgt.pos.y,
        isRejected,
      );

      return `
      <g class="network-edge-group ${dimmed}" data-conn-id="${escapeHtml(conn.id)}" tabindex="0" role="button" aria-label="${escapeHtml(conn.id)}: ${escapeHtml(conn.title)}">
        <path class="network-edge-hit" d="${d}" />
        <path
          class="network-edge-path"
          d="${d}"
          stroke="${stroke}"
          stroke-width="${isSelected || isRelatedToSelectedNode ? 3.5 : isRejected ? 2 : 2.3}"
          stroke-dasharray="${isRejected ? '6 5' : 'none'}"
          stroke-opacity="${isRejected ? 0.85 : 0.78}"
        />
        <g transform="translate(${mx.toFixed(1)}, ${my.toFixed(1)})">
          <circle
            r="${isSelected ? 10 : 8}"
            fill="${isRejected ? '#FEE2E2' : '#FFFFFF'}"
            stroke="${stroke}"
            stroke-width="1.6"
          />
          <text
            text-anchor="middle"
            dominant-baseline="central"
            font-size="9"
            font-weight="700"
            fill="${stroke}"
          >${isRejected ? '×' : conn.id.replace('CONN-', '')}</text>
        </g>
      </g>`;
    })
    .join('');

  const nodesMarkup = allYccds
    .map((node) => {
      const subject = SUBJECTS[node.subjectId];
      const matchesFilter = visibleNodeSet.has(node.id);
      const isSelected = selected?.kind === 'yccd' && selected.id === node.id;
      const isNeighbor = activeNeighborSet.has(node.id);

      let extraClass = '';
      if (!matchesFilter) {
        extraClass = 'is-dimmed';
      } else if (selected !== null && !isSelected && !isNeighbor) {
        extraClass = 'is-dimmed';
      }

      const radius = isSelected ? 19 : 15;
      return `
      <g
        class="network-node-group ${extraClass}"
        data-yccd-id="${escapeHtml(node.id)}"
        transform="translate(${node.pos.x}, ${node.pos.y})"
        tabindex="0"
        role="button"
        aria-label="${escapeHtml(node.id)} (${escapeHtml(subject.name)} Lớp ${node.grade}): ${escapeHtml(node.shortLabel)}"
      >
        ${
          isSelected
            ? `<circle r="24" fill="none" stroke="${subject.color}" stroke-width="2.5" stroke-dasharray="4 3" />`
            : ''
        }
        <circle
          r="${radius}"
          fill="${subject.color}"
          stroke="#FFFFFF"
          stroke-width="2.5"
        />
        <text class="network-node-code" text-anchor="middle" dominant-baseline="central">
          L${node.grade}
        </text>
        <text
          class="network-node-label"
          x="0"
          y="${radius + 13}"
          text-anchor="middle"
        >${escapeHtml(node.shortLabel)}</text>
      </g>`;
    })
    .join('');

  host.innerHTML = `
    <svg
      class="network-svg"
      viewBox="0 0 980 560"
      style="${svgSizeStyle}"
      role="img"
      aria-label="Sơ đồ mạng lưới 30 YCCĐ chọn lọc và 22 kết nối STEM Tiểu học"
    >
      ${halosMarkup}
      ${foundationBand}
      <g class="edges-layer">${edgesMarkup}</g>
      <g class="nodes-layer">${nodesMarkup}</g>
    </svg>
  `;

  host.querySelectorAll<SVGGElement>('[data-yccd-id]').forEach((el) => {
    const id = el.dataset.yccdId;
    if (!id) return;
    el.addEventListener('click', () => onSelectYccd(id));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelectYccd(id);
      }
    });
  });

  host.querySelectorAll<SVGGElement>('[data-conn-id]').forEach((el) => {
    const id = el.dataset.connId;
    if (!id) return;
    el.addEventListener('click', () => onSelectConnection(id));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelectConnection(id);
      }
    });
  });
}

export function renderEvidenceInspector(params: {
  container: HTMLElement;
  selected: InspectorSelection;
  yccdMap: ReadonlyMap<string, YccdRecord>;
  connections: ReadonlyArray<StemConnection>;
  themes: ReadonlyArray<StemThemeDossier>;
  onSelectYccd: (id: string) => void;
  onSelectConnection: (id: string) => void;
}): void {
  const { container, selected, yccdMap, connections, themes, onSelectYccd, onSelectConnection } =
    params;

  if (!selected) {
    container.innerHTML = `
      <div class="inspector-header">
        <span class="inspector-code">Thanh tra minh chứng</span>
        <span class="status-pill is-verified">Sẵn sàng tra cứu</span>
      </div>
      <h3>Chọn một nút YCCĐ hoặc đường nối trên sơ đồ</h3>
      <p style="font-size:0.88rem; color: var(--ink-muted);">
        Mỗi điểm tròn đại diện cho một Yêu cầu cần đạt có mã định danh và số trang từ Thông tư
        32/2018/TT-BGDĐT. Mỗi đường nối thể hiện đề xuất liên môn do AI gợi ý cùng kết quả kiểm
        chứng giữ hay loại bỏ.
      </p>
      <div class="inspector-box">
        <strong>Gợi ý xem nhanh</strong>
        <div class="inspector-link-list">
          <button type="button" class="inspector-jump-btn" data-jump-conn="CONN-13">
            Xem kết nối đạt chuẩn: CONN-13 (Mạch 6V &amp; Bơm mini)
          </button>
          <button type="button" class="inspector-jump-btn" data-jump-conn="CONN-18">
            Xem kết nối bị loại: CONN-18 (Đèn UV 220V mất an toàn)
          </button>
          <button type="button" class="inspector-jump-btn" data-jump-yccd="KH-L4-01">
            Xem YCCĐ nguồn: KH-L4-01 (Vòng tuần hoàn nước)
          </button>
        </div>
      </div>
    `;
  } else if (selected.kind === 'yccd') {
    const node = yccdMap.get(selected.id);
    if (!node) return;
    const subject = SUBJECTS[node.subjectId];
    const relatedConns = connections.filter(
      (c) => c.sourceId === node.id || c.targetId === node.id,
    );
    const linkedThemes = themes.filter((t) => node.themeIds.includes(t.id));

    container.innerHTML = `
      <div class="inspector-header">
        <span class="inspector-code" style="border-color:${subject.color}; color:${subject.color}; background:${subject.tint};">
          ${escapeHtml(node.id)}
        </span>
        <span class="status-pill is-verified">
          ${escapeHtml(subject.name)} • Lớp ${node.grade}
        </span>
      </div>
      <h3>${escapeHtml(node.shortLabel)}</h3>
      <div class="inspector-box">
        <strong>Nội dung Yêu cầu cần đạt</strong>
        <p>${escapeHtml(node.statement)}</p>
      </div>
      <div class="inspector-box">
        <strong>Minh chứng văn bản nguồn &amp; Mạch nội dung</strong>
        <p>${escapeHtml(node.sourceDoc)}</p>
        <p style="margin-top:4px; color:var(--ink-muted);">Mạch: ${escapeHtml(node.strand)} • Trụ cột: ${escapeHtml(node.pillars.join(', '))}</p>
      </div>
      <div class="inspector-box">
        <strong>Chủ đề STEM liên kết (${linkedThemes.length})</strong>
        <p>${
          linkedThemes.length > 0
            ? linkedThemes.map((t) => `${escapeHtml(t.code)}: ${escapeHtml(t.title)}`).join('<br/>')
            : 'Nút nền tảng / đối chứng kiểm thử AI'
        }</p>
      </div>
      <div class="inspector-box">
        <strong>Các kết nối liên quan (${relatedConns.length})</strong>
        <div class="inspector-link-list">
          ${relatedConns
            .map(
              (c) => `
            <button type="button" class="inspector-jump-btn" data-jump-conn="${escapeHtml(c.id)}">
              <span style="font-weight:700; color:${c.status === 'verified' ? 'var(--verified)' : 'var(--rejected)'}">
                [${c.status === 'verified' ? 'Đạt' : 'Loại'}] ${escapeHtml(c.id)}
              </span>
              — ${escapeHtml(c.title)}
            </button>`,
            )
            .join('')}
        </div>
      </div>
    `;
  } else {
    const conn = connections.find((c) => c.id === selected.id);
    if (!conn) return;
    const src = yccdMap.get(conn.sourceId);
    const tgt = yccdMap.get(conn.targetId);
    const isVerified = conn.status === 'verified';

    container.innerHTML = `
      <div class="inspector-header">
        <span class="inspector-code">${escapeHtml(conn.id)} • ${escapeHtml(conn.aiPromptId)}</span>
        <span class="status-pill ${isVerified ? 'is-verified' : 'is-rejected'}">
          ${isVerified ? 'Đạt chuẩn STEM' : `Bị loại (${escapeHtml(conn.rejectionCategory ?? 'Không đạt')})`}
        </span>
      </div>
      <h3>${escapeHtml(conn.title)}</h3>
      <div class="score-badges-row">
        <div class="score-mini">
          <small>C1 Thực tiễn</small>
          <strong class="tabular">${conn.scores.realWorld}/2</strong>
        </div>
        <div class="score-mini">
          <small>C2 Liên môn</small>
          <strong class="tabular">${conn.scores.interdisciplinary}/2</strong>
        </div>
        <div class="score-mini">
          <small>C3 Thiết kế KT</small>
          <strong class="tabular">${conn.scores.engineeringDesign}/2</strong>
        </div>
      </div>
      <div class="inspector-box">
        <strong>Mô tả đề xuất kết nối</strong>
        <p>${escapeHtml(conn.description)}</p>
      </div>
      <div class="inspector-box">
        <strong>Cặp YCCĐ tham gia</strong>
        <div class="inspector-link-list">
          ${
            src
              ? `<button type="button" class="inspector-jump-btn" data-jump-yccd="${escapeHtml(src.id)}">
                  Nguồn: <b>${escapeHtml(src.id)}</b> — ${escapeHtml(src.shortLabel)} (Lớp ${src.grade})
                </button>`
              : ''
          }
          ${
            tgt
              ? `<button type="button" class="inspector-jump-btn" data-jump-yccd="${escapeHtml(tgt.id)}">
                  Đích: <b>${escapeHtml(tgt.id)}</b> — ${escapeHtml(tgt.shortLabel)} (Lớp ${tgt.grade})
                </button>`
              : ''
          }
        </div>
      </div>
      <div class="inspector-box">
        <strong>${isVerified ? 'Minh chứng & Quyết định giữ lại' : 'Lý do loại bỏ sau kiểm chứng'}</strong>
        <p>${escapeHtml(conn.evidenceSummary)}</p>
        <p style="margin-top:6px; font-weight:600; color:${isVerified ? 'var(--verified)' : 'var(--rejected)'};">
          ${escapeHtml(conn.rejectionReason ?? conn.decisionNote)}
        </p>
      </div>
    `;
  }

  container.querySelectorAll<HTMLButtonElement>('[data-jump-yccd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.jumpYccd;
      if (id) onSelectYccd(id);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-jump-conn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.jumpConn;
      if (id) onSelectConnection(id);
    });
  });
}
