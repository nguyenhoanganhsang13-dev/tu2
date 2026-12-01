import './style.css';
import { STEM_CONNECTIONS } from './data/connectionsData';
import { SUBJECTS, YCCD_MAP, YCCD_RECORDS } from './data/curriculumData';
import { PROMPT_LOGS } from './data/methodologyData';
import { STEM_THEMES } from './data/themesData';
import type {
  ConnectionStatus,
  FilterState,
  GradeLevel,
  InspectorSelection,
  StemThemeDossier,
  StemThemeId,
  SubjectId,
  ValidatorInput,
} from './data/types';
import {
  buildConnectionsCsv,
  buildFullDatasetJson,
  buildYccdCsv,
  escapeHtml,
  triggerBrowserDownload,
} from './logic/exporter';
import {
  buildCriteriaChartData,
  buildSubjectChartData,
  buildSubjectMatrix,
  computeKpis,
  DEFAULT_FILTER_STATE,
  filterConnections,
  filterThemes,
  filterYccds,
} from './logic/filters';
import { parseRouteFromHash, type AppView } from './logic/router';
import { VALIDATOR_PRESETS } from './logic/stemValidator';
import { renderAcademicHub, type AcademicTabId } from './ui/academicHub';
import { renderCriteriaComparisonChart, renderSubjectAnalysisChart } from './ui/charts';
import { renderEvidenceTable, type EvidenceTableTab, type SortKey } from './ui/evidenceTable';
import { renderHomeView } from './ui/homeView';
import { renderSubjectMatrix } from './ui/matrixView';
import { renderEvidenceInspector, renderNetworkGraph } from './ui/networkGraph';
import { renderThemeDossierModalContent, renderThemesSection } from './ui/themesSection';

interface AppState {
  view: AppView;
  activeSlide: number;
  filter: FilterState;
  selected: InspectorSelection;
  showRejected: boolean;
  networkZoom: number;
  tableTab: EvidenceTableTab;
  sortKey: SortKey;
  sortAsc: boolean;
  academicTab: AcademicTabId;
  validatorInput: ValidatorInput;
}

const initialRoute = parseRouteFromHash(window.location.hash);

const state: AppState = {
  view: initialRoute.view,
  activeSlide: 0,
  filter: { ...DEFAULT_FILTER_STATE },
  selected: { kind: 'connection', id: 'CONN-13' },
  showRejected: true,
  networkZoom: 1,
  tableTab: 'yccd',
  sortKey: 'id',
  sortAsc: true,
  academicTab: 'methodology',
  validatorInput: { ...VALIDATOR_PRESETS[0].input },
};

function getEl<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing #${id}`);
  return el as T;
}

const els = {
  homeView: getEl<HTMLDivElement>('home-view'),
  assignmentView: getEl<HTMLDivElement>('assignment-view'),
  btnBackHome: getEl<HTMLButtonElement>('btn-back-home'),
  kpiGrid: getEl<HTMLDivElement>('kpi-grid'),
  filterStatusText: getEl<HTMLParagraphElement>('filter-status-text'),
  filterGrade: getEl<HTMLSelectElement>('filter-grade'),
  filterTheme: getEl<HTMLSelectElement>('filter-theme'),
  filterStatus: getEl<HTMLSelectElement>('filter-status'),
  filterSearch: getEl<HTMLInputElement>('filter-search'),
  btnResetFilters: getEl<HTMLButtonElement>('btn-reset-filters'),
  chkShowRejected: getEl<HTMLInputElement>('chk-show-rejected'),
  btnZoomIn: getEl<HTMLButtonElement>('btn-zoom-in'),
  btnZoomOut: getEl<HTMLButtonElement>('btn-zoom-out'),
  btnZoomReset: getEl<HTMLButtonElement>('btn-zoom-reset'),
  zoomPercent: getEl<HTMLSpanElement>('zoom-percent'),
  networkHost: getEl<HTMLDivElement>('network-canvas-host'),
  inspector: getEl<HTMLElement>('evidence-inspector'),
  chartSubjects: getEl<HTMLDivElement>('chart-subjects'),
  chartCriteria: getEl<HTMLDivElement>('chart-criteria'),
  matrixHost: getEl<HTMLDivElement>('curriculum-matrix'),
  themesGrid: getEl<HTMLDivElement>('themes-grid'),
  tableHost: getEl<HTMLDivElement>('evidence-table-host'),
  academicHub: getEl<HTMLDivElement>('academic-hub'),
  dossierDialog: getEl<HTMLDialogElement>('theme-dossier-modal'),
  dossierBadge: getEl<HTMLSpanElement>('dossier-modal-badge'),
  dossierTitle: getEl<HTMLHeadingElement>('dossier-modal-title'),
  dossierBody: getEl<HTMLDivElement>('dossier-modal-body'),
  btnCloseDossier: getEl<HTMLButtonElement>('btn-close-dossier'),
  galleryDialog: getEl<HTMLDialogElement>('gallery-3d-modal'),
  galleryTitle: getEl<HTMLHeadingElement>('gallery3d-title'),
  galleryIframe: getEl<HTMLIFrameElement>('gallery3d-iframe'),
  galleryNewTab: getEl<HTMLAnchorElement>('gallery3d-newtab-link'),
  btnClose3d: getEl<HTMLButtonElement>('btn-close-3d'),
  btnOpen3dHub: getEl<HTMLButtonElement>('btn-open-3d-hub'),
  btnDownloadFullJson: getEl<HTMLButtonElement>('btn-download-full-json'),
};

/** Mở các khối <details> đang thu gọn chứa phần cần tới, rồi trả về phần tử đó. */
function revealSection(id: string): HTMLElement | null {
  const el = document.getElementById(id);
  let node: HTMLElement | null = el;
  while (node) {
    if (node instanceof HTMLDetailsElement) node.open = true;
    node = node.parentElement;
  }
  return el;
}

function openDossierModal(theme: StemThemeDossier): void {
  els.dossierBadge.textContent = `${theme.code} • ${theme.gradeBand} • ${theme.duration}`;
  els.dossierTitle.textContent = theme.title;
  els.dossierBody.innerHTML = renderThemeDossierModalContent(theme, YCCD_MAP);
  els.dossierDialog.showModal();
}

function set3DFrameHash(hash: string): void {
  const url = `./gallery3d/index.html${hash}`;
  els.galleryIframe.src = url;
  els.galleryNewTab.href = url;
  const titleMap: Record<string, string> = {
    '#he-sinh-thai': 'Mô hình 3D 1: Hệ sinh thái thu nhỏ (7 tầng)',
    '#thang-do': 'Mô hình 3D 2: Cân thăng bằng & Thang đo (6 bộ phận)',
    '#tuoi-cay': 'Mô hình 3D 3: Hệ thống tưới cây tự động (7 bộ phận)',
  };
  els.galleryTitle.textContent = titleMap[hash] ?? 'Phòng triển lãm STEM 3D';
  document.querySelectorAll<HTMLButtonElement>('.switch-3d-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.hash === hash);
  });
}

function open3DModal(hash: string): void {
  set3DFrameHash(hash);
  els.galleryDialog.showModal();
}

function close3DModal(): void {
  els.galleryDialog.close();
  els.galleryIframe.removeAttribute('src');
}

function renderKpis(): void {
  const filteredYccds = filterYccds(YCCD_RECORDS, state.filter);
  const filteredConns = filterConnections(STEM_CONNECTIONS, YCCD_MAP, state.filter);
  const filteredThemes = filterThemes(STEM_THEMES, state.filter);
  const kpi = computeKpis(
    YCCD_RECORDS,
    STEM_CONNECTIONS,
    STEM_THEMES,
    filteredYccds,
    filteredConns,
    filteredThemes,
  );

  els.kpiGrid.innerHTML = `
    <article class="kpi-card" style="--kpi-accent: #2563EB;">
      <p class="kpi-label">YCCĐ chọn lọc (theo bộ lọc)</p>
      <p class="kpi-value">${kpi.yccdCount} <span style="font-size:1rem; font-weight:600; color:var(--ink-muted);">/ ${kpi.totalYccdCount} mã</span></p>
      <p class="kpi-sub">Phủ ${kpi.subjectCount} môn học CT GDPT 2018 (TT 32/2018)</p>
    </article>

    <article class="kpi-card" style="--kpi-accent: #17855E;">
      <p class="kpi-label">Kết nối AI đạt chuẩn STEM</p>
      <p class="kpi-value">${kpi.verifiedCount} <span style="font-size:1rem; font-weight:600; color:var(--verified);">(${kpi.passRatePercent}%)</span></p>
      <p class="kpi-sub">Loại bỏ ${kpi.rejectedCount} gợi ý lỗi / thiếu minh chứng</p>
    </article>

    <article class="kpi-card" style="--kpi-accent: #EA580C;">
      <p class="kpi-label">Ô Ma trận Môn – Lớp hoạt động</p>
      <p class="kpi-value">${kpi.activeMatrixCells} <span style="font-size:1rem; font-weight:600; color:var(--ink-muted);">/ ${kpi.totalPossibleCells} ô dạy</span></p>
      <p class="kpi-sub">Tôn trọng quy định khối lớp bắt buộc của Bộ GD&amp;ĐT</p>
    </article>

    <article class="kpi-card" style="--kpi-accent: #0D9488;">
      <p class="kpi-label">Chủ đề STEM Tiểu học đề xuất</p>
      <p class="kpi-value">${kpi.themeCount} <span style="font-size:1rem; font-weight:600; color:var(--ink-muted);">/ ${kpi.totalThemeCount} chủ đề</span></p>
      <p class="kpi-sub">Đầy đủ 5 bước EDP &amp; liên kết 3 mô hình 3D</p>
    </article>
  `;
}

function syncFilterControls(): void {
  document.querySelectorAll<HTMLButtonElement>('.subject-chip').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.subject === state.filter.subject);
  });
  els.filterGrade.value = String(state.filter.grade);
  els.filterTheme.value = state.filter.theme;
  els.filterStatus.value = state.filter.status;
  els.filterSearch.value = state.filter.search;
  els.chkShowRejected.checked = state.showRejected;
  els.zoomPercent.textContent = `${Math.round(state.networkZoom * 100)}%`;

  const parts: string[] = [];
  if (state.filter.subject !== 'all') {
    parts.push(`Môn: ${SUBJECTS[state.filter.subject].name}`);
  }
  if (state.filter.grade !== 'all') {
    parts.push(`Khối: Lớp ${state.filter.grade}`);
  }
  if (state.filter.theme !== 'all') {
    const labelMap: Record<string, string> = {
      'STEM-01': 'Chủ đề 1 (Hệ sinh thái)',
      'STEM-02': 'Chủ đề 2 (Cân thăng bằng)',
      'STEM-03': 'Chủ đề 3 (Tưới cây tự động)',
      unassigned: 'Nút nền tảng / Đối chứng',
    };
    parts.push(`Nhóm: ${labelMap[state.filter.theme]}`);
  }
  if (state.filter.status !== 'all') {
    parts.push(state.filter.status === 'verified' ? 'Chỉ kết nối Đạt' : 'Chỉ kết nối Bị loại');
  }
  if (state.filter.search.trim()) {
    parts.push(`Từ khóa: "${state.filter.search.trim()}"`);
  }

  els.filterStatusText.innerHTML =
    parts.length === 0
      ? 'Đang hiển thị toàn bộ <b>30 YCCĐ chọn lọc</b> (6 môn, Lớp 1–5) và <b>22 kết nối</b> kiểm chứng.'
      : `Đang lọc theo: <b>${escapeHtml(parts.join(' • '))}</b>`;
}

function selectAndScrollToInspector(selection: InspectorSelection): void {
  state.selected = selection;
  renderAll();
  if (window.innerWidth < 1100) {
    els.inspector.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function renderAll(): void {
  syncFilterControls();
  renderKpis();

  const filteredYccds = filterYccds(YCCD_RECORDS, state.filter);
  const filteredConns = filterConnections(STEM_CONNECTIONS, YCCD_MAP, state.filter);
  const filteredThemes = filterThemes(STEM_THEMES, state.filter);

  renderNetworkGraph({
    host: els.networkHost,
    allYccds: YCCD_RECORDS,
    visibleYccds: filteredYccds,
    visibleConnections: filteredConns,
    yccdMap: YCCD_MAP,
    showRejected: state.showRejected,
    zoom: state.networkZoom,
    selected: state.selected,
    onSelectYccd: (id) => {
      state.selected = { kind: 'yccd', id };
      renderAll();
    },
    onSelectConnection: (id) => {
      state.selected = { kind: 'connection', id };
      renderAll();
    },
  });

  renderEvidenceInspector({
    container: els.inspector,
    selected: state.selected,
    yccdMap: YCCD_MAP,
    connections: STEM_CONNECTIONS,
    themes: STEM_THEMES,
    onSelectYccd: (id) => {
      state.selected = { kind: 'yccd', id };
      renderAll();
    },
    onSelectConnection: (id) => {
      state.selected = { kind: 'connection', id };
      renderAll();
    },
  });

  const subjectChartData = buildSubjectChartData(filteredYccds, filteredConns, YCCD_MAP);
  renderSubjectAnalysisChart(els.chartSubjects, subjectChartData);

  const criteriaChartData = buildCriteriaChartData(filteredConns);
  renderCriteriaComparisonChart(els.chartCriteria, criteriaChartData);

  const matrix = buildSubjectMatrix(YCCD_RECORDS, STEM_CONNECTIONS, YCCD_MAP);
  renderSubjectMatrix({
    container: els.matrixHost,
    matrix,
    filter: state.filter,
    onToggleCell: (subject, grade) => {
      const same = state.filter.subject === subject && state.filter.grade === grade;
      state.filter.subject = same ? 'all' : subject;
      state.filter.grade = same ? 'all' : grade;
      renderAll();
    },
  });

  renderThemesSection({
    container: els.themesGrid,
    themes: filteredThemes,
    yccdMap: YCCD_MAP,
    onInspectYccd: (id) => {
      selectAndScrollToInspector({ kind: 'yccd', id });
      revealSection('sec-network')?.scrollIntoView({ behavior: 'smooth' });
    },
    onOpenDossier: openDossierModal,
    onOpen3D: (theme) => open3DModal(theme.gallery3dHash),
  });

  renderEvidenceTable({
    container: els.tableHost,
    activeTab: state.tableTab,
    sortKey: state.sortKey,
    sortAsc: state.sortAsc,
    yccds: filteredYccds,
    connections: filteredConns,
    yccdMap: YCCD_MAP,
    onSwitchTab: (tab) => {
      state.tableTab = tab;
      renderAll();
    },
    onToggleSort: (key) => {
      if (state.sortKey === key) {
        state.sortAsc = !state.sortAsc;
      } else {
        state.sortKey = key;
        state.sortAsc = true;
      }
      renderAll();
    },
    onInspectYccd: (id) => {
      selectAndScrollToInspector({ kind: 'yccd', id });
      revealSection('sec-network')?.scrollIntoView({ behavior: 'smooth' });
    },
    onInspectConnection: (id) => {
      selectAndScrollToInspector({ kind: 'connection', id });
      revealSection('sec-network')?.scrollIntoView({ behavior: 'smooth' });
    },
    onExportCsv: () => {
      if (state.tableTab === 'yccd') {
        triggerBrowserDownload('de16-yccd-nguon.csv', buildYccdCsv(filteredYccds), 'text/csv;charset=utf-8');
      } else {
        triggerBrowserDownload(
          'de16-ket-noi-stem.csv',
          buildConnectionsCsv(filteredConns),
          'text/csv;charset=utf-8',
        );
      }
    },
    onExportJson: () => {
      triggerBrowserDownload(
        'de16-ho-so-stem-tieu-hoc.json',
        buildFullDatasetJson(YCCD_RECORDS, STEM_CONNECTIONS, STEM_THEMES, PROMPT_LOGS),
        'application/json;charset=utf-8',
      );
    },
  });

  renderAcademicHub({
    container: els.academicHub,
    activeTab: state.academicTab,
    validatorInput: state.validatorInput,
    onSwitchTab: (tab) => {
      state.academicTab = tab;
      renderAll();
    },
    onUpdateValidator: (next) => {
      state.validatorInput = next;
      renderAll();
    },
  });
}

// ==================== WIRE GLOBAL CONTROLS ====================
document.querySelectorAll<HTMLButtonElement>('.subject-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = btn.dataset.subject as SubjectId | 'all';
    state.filter.subject = val;
    renderAll();
  });
});

els.filterGrade.addEventListener('change', () => {
  const v = els.filterGrade.value;
  state.filter.grade = v === 'all' ? 'all' : (Number(v) as GradeLevel);
  renderAll();
});

els.filterTheme.addEventListener('change', () => {
  state.filter.theme = els.filterTheme.value as StemThemeId | 'unassigned' | 'all';
  renderAll();
});

els.filterStatus.addEventListener('change', () => {
  state.filter.status = els.filterStatus.value as ConnectionStatus | 'all';
  renderAll();
});

els.filterSearch.addEventListener('input', () => {
  state.filter.search = els.filterSearch.value;
  renderAll();
});

els.btnResetFilters.addEventListener('click', () => {
  state.filter = { ...DEFAULT_FILTER_STATE };
  renderAll();
});

els.chkShowRejected.addEventListener('change', () => {
  state.showRejected = els.chkShowRejected.checked;
  renderAll();
});

els.btnZoomIn.addEventListener('click', () => {
  state.networkZoom = Math.min(1.6, Number((state.networkZoom + 0.15).toFixed(2)));
  renderAll();
});

els.btnZoomOut.addEventListener('click', () => {
  state.networkZoom = Math.max(0.85, Number((state.networkZoom - 0.15).toFixed(2)));
  renderAll();
});

els.btnZoomReset.addEventListener('click', () => {
  state.networkZoom = 1;
  renderAll();
});

els.btnCloseDossier.addEventListener('click', () => els.dossierDialog.close());
els.dossierDialog.addEventListener('click', (e) => {
  if (e.target === els.dossierDialog) els.dossierDialog.close();
});

els.btnClose3d.addEventListener('click', close3DModal);
els.galleryDialog.addEventListener('click', (e) => {
  if (e.target === els.galleryDialog) close3DModal();
});
els.galleryDialog.addEventListener('cancel', (e) => {
  e.preventDefault();
  close3DModal();
});

document.querySelectorAll<HTMLButtonElement>('.switch-3d-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const hash = btn.dataset.hash;
    if (hash) set3DFrameHash(hash);
  });
});

function downloadFullDataset(): void {
  triggerBrowserDownload(
    'de16-ho-so-stem-tieu-hoc.json',
    buildFullDatasetJson(YCCD_RECORDS, STEM_CONNECTIONS, STEM_THEMES, PROMPT_LOGS),
    'application/json;charset=utf-8',
  );
}

function renderHome(): void {
  renderHomeView({
    container: els.homeView,
    activeSlide: state.activeSlide,
    onSetSlide: (index) => {
      state.activeSlide = index;
      renderHome();
    },
    onEnterAssignment: (sectionId) => navigateToAssignment(sectionId),
    onOpen3DModal: (hash) => open3DModal(hash),
  });
}

function applyViewVisibility(): void {
  const onHome = state.view === 'home';
  els.homeView.hidden = !onHome;
  els.assignmentView.hidden = onHome;
  if (onHome) {
    renderHome();
  } else {
    renderAll();
  }
}

function navigateToHome(): void {
  state.view = 'home';
  if (window.location.hash !== '#trang-chu') {
    window.history.pushState(null, '', '#trang-chu');
  }
  applyViewVisibility();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function navigateToAssignment(sectionId: string | null): void {
  state.view = 'assignment';
  const desiredHash = sectionId ? `#${sectionId}` : '#bai-lam';
  if (window.location.hash !== desiredHash) {
    window.history.pushState(null, '', desiredHash);
  }
  applyViewVisibility();
  if (sectionId) {
    window.requestAnimationFrame(() => {
      revealSection(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

els.btnBackHome.addEventListener('click', navigateToHome);
els.btnOpen3dHub.addEventListener('click', () => open3DModal('#he-sinh-thai'));
els.btnDownloadFullJson.addEventListener('click', downloadFullDataset);

window.addEventListener('hashchange', () => {
  const nextRoute = parseRouteFromHash(window.location.hash);
  state.view = nextRoute.view;
  applyViewVisibility();
  if (nextRoute.view === 'assignment' && nextRoute.sectionId) {
    window.requestAnimationFrame(() => {
      revealSection(nextRoute.sectionId!)?.scrollIntoView({ behavior: 'smooth' });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
});

// Active navigation highlight on scroll
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.topbar-nav .nav-pill'));
const sections = navLinks
  .map((a) => document.querySelector<HTMLElement>(a.getAttribute('href') ?? ''))
  .filter((s): s is HTMLElement => s !== null);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const targetHref = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === targetHref);
        });
      }
    },
    { rootMargin: '-35% 0px -55% 0px' },
  );
  sections.forEach((s) => observer.observe(s));
}

applyViewVisibility();
if (initialRoute.view === 'assignment' && initialRoute.sectionId) {
  window.requestAnimationFrame(() => {
    revealSection(initialRoute.sectionId!)?.scrollIntoView({ behavior: 'auto' });
  });
}
