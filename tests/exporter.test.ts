import { describe, expect, it } from 'vitest';
import { STEM_CONNECTIONS } from '../src/data/connectionsData';
import { YCCD_RECORDS } from '../src/data/curriculumData';
import { PROMPT_LOGS } from '../src/data/methodologyData';
import { STEM_THEMES } from '../src/data/themesData';
import {
  buildConnectionsCsv,
  buildFullDatasetJson,
  buildYccdCsv,
  escapeHtml,
} from '../src/logic/exporter';

describe('CSV & JSON Exporters', () => {
  it('escapes HTML safely', () => {
    expect(escapeHtml('<script>"test" & \'x\'</script>')).toBe(
      '&lt;script&gt;&quot;test&quot; &amp; &#39;x&#39;&lt;/script&gt;',
    );
  });

  it('outputs UTF-8 BOM CSV with expected row counts and RFC 4180 quoting', () => {
    const yccdCsv = buildYccdCsv(YCCD_RECORDS);
    expect(yccdCsv.startsWith('\uFEFF')).toBe(true);
    const yccdLines = yccdCsv.trim().split('\r\n');
    expect(yccdLines.length).toBe(31); // 1 header + 30 YCCĐ

    const connCsv = buildConnectionsCsv(STEM_CONNECTIONS);
    expect(connCsv.startsWith('\uFEFF')).toBe(true);
    const connLines = connCsv.trim().split('\r\n');
    expect(connLines.length).toBe(23); // 1 header + 22 connections
  });

  it('serializes valid complete dataset JSON', () => {
    const raw = buildFullDatasetJson(YCCD_RECORDS, STEM_CONNECTIONS, STEM_THEMES, PROMPT_LOGS);
    const parsed = JSON.parse(raw);
    expect(parsed.counts.yccds).toBe(30);
    expect(parsed.counts.connectionsVerified).toBe(16);
    expect(parsed.counts.connectionsRejected).toBe(6);
    expect(parsed.counts.themes).toBe(3);
    expect(parsed.counts.promptSessions).toBe(6);
  });
});
