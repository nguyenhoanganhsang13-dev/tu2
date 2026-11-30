import { GRADES, SUBJECTS, SUBJECT_ORDER } from '../data/curriculumData';
import type {
  FilterState,
  GradeLevel,
  StemConnection,
  StemThemeDossier,
  StemThemeId,
  SubjectId,
  YccdRecord,
} from '../data/types';

export const DEFAULT_FILTER_STATE: FilterState = {
  subject: 'all',
  grade: 'all',
  theme: 'all',
  status: 'all',
  search: '',
};

export function normalizeVietnamese(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function matchesSearch(haystacks: ReadonlyArray<string>, query: string): boolean {
  const clean = normalizeVietnamese(query.trim());
  if (!clean) return true;
  return haystacks.some((item) => normalizeVietnamese(item).includes(clean));
}

export function yccdMatchesFilter(
  record: YccdRecord,
  filter: FilterState,
): boolean {
  if (filter.subject !== 'all' && record.subjectId !== filter.subject) {
    return false;
  }
  if (filter.grade !== 'all' && record.grade !== filter.grade) {
    return false;
  }
  if (filter.theme === 'unassigned') {
    if (record.themeIds.length > 0) return false;
  } else if (filter.theme !== 'all') {
    if (!record.themeIds.includes(filter.theme)) return false;
  }
  if (
    !matchesSearch(
      [record.id, record.shortLabel, record.statement, record.strand, record.sourceDoc],
      filter.search,
    )
  ) {
    return false;
  }
  return true;
}

export function filterYccds(
  records: ReadonlyArray<YccdRecord>,
  filter: FilterState,
): YccdRecord[] {
  return records.filter((item) => yccdMatchesFilter(item, filter));
}

function endpointMatchesSubjectAndGrade(
  node: YccdRecord | undefined,
  subject: SubjectId | 'all',
  grade: GradeLevel | 'all',
): boolean {
  if (!node) return false;
  if (subject !== 'all' && node.subjectId !== subject) return false;
  if (grade !== 'all' && node.grade !== grade) return false;
  return true;
}

export function connectionMatchesFilter(
  conn: StemConnection,
  yccdMap: ReadonlyMap<string, YccdRecord>,
  filter: FilterState,
): boolean {
  if (filter.status !== 'all' && conn.status !== filter.status) {
    return false;
  }

  if (filter.theme === 'unassigned') {
    if (conn.themeId !== null) return false;
  } else if (filter.theme !== 'all') {
    if (conn.themeId !== filter.theme) return false;
  }

  const source = yccdMap.get(conn.sourceId);
  const target = yccdMap.get(conn.targetId);

  if (filter.subject !== 'all' || filter.grade !== 'all') {
    const matchDirect =
      endpointMatchesSubjectAndGrade(source, filter.subject, filter.grade) ||
      endpointMatchesSubjectAndGrade(target, filter.subject, filter.grade);
    if (!matchDirect) return false;
  }

  if (
    !matchesSearch(
      [
        conn.id,
        conn.sourceId,
        conn.targetId,
        conn.title,
        conn.description,
        conn.evidenceSummary,
        conn.rejectionReason ?? '',
        source?.shortLabel ?? '',
        target?.shortLabel ?? '',
      ],
      filter.search,
    )
  ) {
    return false;
  }

  return true;
}

export function filterConnections(
  connections: ReadonlyArray<StemConnection>,
  yccdMap: ReadonlyMap<string, YccdRecord>,
  filter: FilterState,
): StemConnection[] {
  return connections.filter((conn) => connectionMatchesFilter(conn, yccdMap, filter));
}

export function filterThemes(
  themes: ReadonlyArray<StemThemeDossier>,
  filter: FilterState,
): StemThemeDossier[] {
  return themes.filter((theme) => {
    if (filter.theme === 'unassigned') return false;
    if (filter.theme !== 'all' && theme.id !== filter.theme) return false;
    if (filter.subject !== 'all' && !theme.subjectIds.includes(filter.subject)) return false;
    if (filter.grade !== 'all') {
      const gradeTag = `L${filter.grade}-`;
      const hasGradeYccd = theme.yccdIds.some((id) => id.includes(gradeTag));
      if (!hasGradeYccd) return false;
    }
    if (
      !matchesSearch(
        [theme.id, theme.code, theme.title, theme.productName, theme.realWorldProblem],
        filter.search,
      )
    ) {
      return false;
    }
    return true;
  });
}

export interface KpiSummary {
  yccdCount: number;
  totalYccdCount: number;
  subjectCount: number;
  verifiedCount: number;
  rejectedCount: number;
  totalConnectionCount: number;
  passRatePercent: number;
  activeMatrixCells: number;
  totalPossibleCells: number;
  themeCount: number;
  totalThemeCount: number;
}

export function computeKpis(
  allYccds: ReadonlyArray<YccdRecord>,
  allConnections: ReadonlyArray<StemConnection>,
  allThemes: ReadonlyArray<StemThemeDossier>,
  filteredYccds: ReadonlyArray<YccdRecord>,
  filteredConnections: ReadonlyArray<StemConnection>,
  filteredThemes: ReadonlyArray<StemThemeDossier>,
): KpiSummary {
  const uniqueSubjects = new Set(filteredYccds.map((item) => item.subjectId));
  const verifiedCount = filteredConnections.filter((c) => c.status === 'verified').length;
  const rejectedCount = filteredConnections.filter((c) => c.status === 'rejected').length;
  const totalFilteredConn = filteredConnections.length;
  const passRatePercent =
    totalFilteredConn > 0 ? Math.round((verifiedCount / totalFilteredConn) * 100) : 0;

  const activeCells = new Set(filteredYccds.map((item) => `${item.subjectId}-${item.grade}`));

  return {
    yccdCount: filteredYccds.length,
    totalYccdCount: allYccds.length,
    subjectCount: uniqueSubjects.size,
    verifiedCount,
    rejectedCount,
    totalConnectionCount: allConnections.length,
    passRatePercent,
    activeMatrixCells: activeCells.size,
    totalPossibleCells: 22,
    themeCount: filteredThemes.length,
    totalThemeCount: allThemes.length,
  };
}

export interface MatrixCellData {
  subjectId: SubjectId;
  grade: GradeLevel;
  isTaughtInCurriculum: boolean;
  nonTaughtNote: string;
  yccds: YccdRecord[];
  verifiedConnections: number;
  rejectedConnections: number;
  themeIds: StemThemeId[];
}

export function buildSubjectMatrix(
  yccds: ReadonlyArray<YccdRecord>,
  connections: ReadonlyArray<StemConnection>,
  yccdMap: ReadonlyMap<string, YccdRecord>,
): MatrixCellData[][] {
  return SUBJECT_ORDER.map((subjectId) => {
    const subjectMeta = SUBJECTS[subjectId];
    return GRADES.map((grade) => {
      const isTaughtInCurriculum = subjectMeta.taughtGrades.includes(grade);
      const cellYccds = yccds.filter((y) => y.subjectId === subjectId && y.grade === grade);
      const cellIds = new Set(cellYccds.map((y) => y.id));

      let verifiedConnections = 0;
      let rejectedConnections = 0;
      for (const conn of connections) {
        const src = yccdMap.get(conn.sourceId);
        const tgt = yccdMap.get(conn.targetId);
        const touchesCell =
          (src && cellIds.has(src.id)) || (tgt && cellIds.has(tgt.id));
        if (!touchesCell) continue;
        if (conn.status === 'verified') verifiedConnections += 1;
        else rejectedConnections += 1;
      }

      const themeSet = new Set<StemThemeId>();
      for (const y of cellYccds) {
        for (const t of y.themeIds) themeSet.add(t);
      }

      return {
        subjectId,
        grade,
        isTaughtInCurriculum,
        nonTaughtNote: isTaughtInCurriculum ? '' : subjectMeta.nonTaughtNote,
        yccds: cellYccds,
        verifiedConnections,
        rejectedConnections,
        themeIds: Array.from(themeSet),
      };
    });
  });
}

export interface SubjectChartItem {
  subjectId: SubjectId;
  shortName: string;
  color: string;
  yccdCount: number;
  verifiedLinks: number;
  rejectedLinks: number;
}

export function buildSubjectChartData(
  yccds: ReadonlyArray<YccdRecord>,
  connections: ReadonlyArray<StemConnection>,
  yccdMap: ReadonlyMap<string, YccdRecord>,
): SubjectChartItem[] {
  return SUBJECT_ORDER.map((subjectId) => {
    const meta = SUBJECTS[subjectId];
    const yccdCount = yccds.filter((y) => y.subjectId === subjectId).length;
    let verifiedLinks = 0;
    let rejectedLinks = 0;

    for (const conn of connections) {
      const src = yccdMap.get(conn.sourceId);
      const tgt = yccdMap.get(conn.targetId);
      const involvesSubject = src?.subjectId === subjectId || tgt?.subjectId === subjectId;
      if (!involvesSubject) continue;
      if (conn.status === 'verified') verifiedLinks += 1;
      else rejectedLinks += 1;
    }

    return {
      subjectId,
      shortName: meta.shortName,
      color: meta.color,
      yccdCount,
      verifiedLinks,
      rejectedLinks,
    };
  });
}

export interface CriteriaChartRow {
  code: 'C1' | 'C2' | 'C3';
  label: string;
  verifiedAvg: number;
  rejectedAvg: number;
  verifiedFullRate: number;
  rejectedFullRate: number;
}

export function buildCriteriaChartData(
  connections: ReadonlyArray<StemConnection>,
): CriteriaChartRow[] {
  const verified = connections.filter((c) => c.status === 'verified');
  const rejected = connections.filter((c) => c.status === 'rejected');

  const specs: Array<{
    code: 'C1' | 'C2' | 'C3';
    label: string;
    pick: (c: StemConnection) => number;
  }> = [
    { code: 'C1', label: 'Vấn đề thực tiễn', pick: (c) => c.scores.realWorld },
    { code: 'C2', label: 'Kiến thức liên môn', pick: (c) => c.scores.interdisciplinary },
    { code: 'C3', label: 'Thiết kế kỹ thuật', pick: (c) => c.scores.engineeringDesign },
  ];

  const calcAvg = (list: StemConnection[], pick: (c: StemConnection) => number): number => {
    if (list.length === 0) return 0;
    const sum = list.reduce((acc, item) => acc + pick(item), 0);
    return Number((sum / list.length).toFixed(2));
  };

  const calcFullRate = (list: StemConnection[], pick: (c: StemConnection) => number): number => {
    if (list.length === 0) return 0;
    const full = list.filter((item) => pick(item) === 2).length;
    return Math.round((full / list.length) * 100);
  };

  return specs.map((spec) => ({
    code: spec.code,
    label: spec.label,
    verifiedAvg: calcAvg(verified, spec.pick),
    rejectedAvg: calcAvg(rejected, spec.pick),
    verifiedFullRate: calcFullRate(verified, spec.pick),
    rejectedFullRate: calcFullRate(rejected, spec.pick),
  }));
}
