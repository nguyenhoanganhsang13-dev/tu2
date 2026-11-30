import { describe, expect, it } from 'vitest';
import { STEM_CONNECTIONS } from '../src/data/connectionsData';
import { YCCD_MAP, YCCD_RECORDS } from '../src/data/curriculumData';
import { STEM_THEMES } from '../src/data/themesData';
import {
  buildCriteriaChartData,
  buildSubjectChartData,
  buildSubjectMatrix,
  computeKpis,
  DEFAULT_FILTER_STATE,
  filterConnections,
  filterThemes,
  filterYccds,
} from '../src/logic/filters';

describe('Dashboard Filters, KPIs, Matrix & Charts', () => {
  it('returns full dataset on default filter state', () => {
    const yccds = filterYccds(YCCD_RECORDS, DEFAULT_FILTER_STATE);
    const conns = filterConnections(STEM_CONNECTIONS, YCCD_MAP, DEFAULT_FILTER_STATE);
    const themes = filterThemes(STEM_THEMES, DEFAULT_FILTER_STATE);
    const kpi = computeKpis(YCCD_RECORDS, STEM_CONNECTIONS, STEM_THEMES, yccds, conns, themes);

    expect(kpi.yccdCount).toBe(30);
    expect(kpi.subjectCount).toBe(6);
    expect(kpi.verifiedCount).toBe(16);
    expect(kpi.rejectedCount).toBe(6);
    expect(kpi.passRatePercent).toBe(73);
    expect(kpi.themeCount).toBe(3);
  });

  it('filters accurately by subject, grade, theme, status, and Vietnamese text search', () => {
    const grade5Conns = filterConnections(STEM_CONNECTIONS, YCCD_MAP, {
      ...DEFAULT_FILTER_STATE,
      subject: 'tinhoc',
      grade: 5,
    });
    expect(grade5Conns.some((c) => c.id === 'CONN-14')).toBe(true);
    expect(grade5Conns.some((c) => c.id === 'CONN-17')).toBe(true);

    const search220v = filterConnections(STEM_CONNECTIONS, YCCD_MAP, {
      ...DEFAULT_FILTER_STATE,
      search: '220v',
    });
    expect(search220v.map((c) => c.id)).toEqual(['CONN-18']);

    const accentInsensitive = filterYccds(YCCD_RECORDS, {
      ...DEFAULT_FILTER_STATE,
      search: 'tuan hoan nuoc',
    });
    expect(accentInsensitive.some((y) => y.id === 'KH-L4-01')).toBe(true);
  });

  it('builds 6x5 Subject × Grade matrix honoring CT GDPT 2018 non-taught grades', () => {
    const matrix = buildSubjectMatrix(YCCD_RECORDS, STEM_CONNECTIONS, YCCD_MAP);
    expect(matrix.length).toBe(6);
    expect(matrix[0].length).toBe(5);

    const tnxhRow = matrix[1];
    expect(tnxhRow[3].isTaughtInCurriculum).toBe(false); // TNXH Grade 4
    expect(tnxhRow[4].isTaughtInCurriculum).toBe(false); // TNXH Grade 5

    const khoahocRow = matrix[2];
    expect(khoahocRow[0].isTaughtInCurriculum).toBe(false); // Khoa học Grade 1
    expect(khoahocRow[2].isTaughtInCurriculum).toBe(false); // Khoa học Grade 3
    expect(khoahocRow[3].isTaughtInCurriculum).toBe(true); // Khoa học Grade 4

    const tinhocRow = matrix[4];
    expect(tinhocRow[0].isTaughtInCurriculum).toBe(false); // Tin học Grade 1
    expect(tinhocRow[1].isTaughtInCurriculum).toBe(false); // Tin học Grade 2
    expect(tinhocRow[2].isTaughtInCurriculum).toBe(true); // Tin học Grade 3
  });

  it('computes subject chart and criteria comparison data accurately', () => {
    const subChart = buildSubjectChartData(YCCD_RECORDS, STEM_CONNECTIONS, YCCD_MAP);
    expect(subChart.reduce((sum, s) => sum + s.yccdCount, 0)).toBe(30);

    const critChart = buildCriteriaChartData(STEM_CONNECTIONS);
    expect(critChart.length).toBe(3);
    expect(critChart[0].verifiedAvg).toBeGreaterThan(critChart[0].rejectedAvg);
    expect(critChart[2].verifiedAvg).toBeGreaterThan(critChart[2].rejectedAvg);
  });
});
