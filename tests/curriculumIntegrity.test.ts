import { describe, expect, it } from 'vitest';
import { STEM_CONNECTIONS } from '../src/data/connectionsData';
import { SUBJECTS, YCCD_MAP, YCCD_RECORDS } from '../src/data/curriculumData';
import { PROMPT_LOGS } from '../src/data/methodologyData';
import { STEM_THEMES } from '../src/data/themesData';

describe('Curriculum & STEM Network Integrity (Đề 16)', () => {
  it('includes at least 5 distinct subjects and 30 unique YCCĐ entries', () => {
    const uniqueSubjects = new Set(YCCD_RECORDS.map((y) => y.subjectId));
    expect(uniqueSubjects.size).toBeGreaterThanOrEqual(5);
    expect(uniqueSubjects.size).toBe(6);

    const uniqueIds = new Set(YCCD_RECORDS.map((y) => y.id));
    expect(uniqueIds.size).toBe(YCCD_RECORDS.length);
    expect(YCCD_RECORDS.length).toBe(30);
  });

  it('ensures every YCCĐ respects CT GDPT 2018 taught grades and cites TT 32/2018', () => {
    for (const record of YCCD_RECORDS) {
      const meta = SUBJECTS[record.subjectId];
      expect(meta.taughtGrades).toContain(record.grade);
      expect(record.sourceDoc).toContain('32/2018');
      expect(record.statement.trim().length).toBeGreaterThan(15);
    }
  });

  it('verifies all 22 connections reference valid distinct nodes and rejected links have reasons', () => {
    expect(STEM_CONNECTIONS.length).toBe(22);
    const verified = STEM_CONNECTIONS.filter((c) => c.status === 'verified');
    const rejected = STEM_CONNECTIONS.filter((c) => c.status === 'rejected');
    expect(verified.length).toBe(16);
    expect(rejected.length).toBe(6);

    const promptIds = new Set(PROMPT_LOGS.map((p) => p.id));
    expect(PROMPT_LOGS.length).toBeGreaterThanOrEqual(5);

    for (const conn of STEM_CONNECTIONS) {
      expect(YCCD_MAP.has(conn.sourceId)).toBe(true);
      expect(YCCD_MAP.has(conn.targetId)).toBe(true);
      expect(conn.sourceId).not.toBe(conn.targetId);
      expect(promptIds.has(conn.aiPromptId)).toBe(true);

      if (conn.status === 'rejected') {
        expect(conn.themeId).toBeNull();
        expect(conn.rejectionReason?.trim().length).toBeGreaterThan(10);
        expect(conn.rejectionCategory).toBeDefined();
      } else {
        expect(conn.themeId).not.toBeNull();
      }
    }
  });

  it('validates all 3 proposed STEM themes link valid YCCĐs, 5 EDP steps, and 3D gallery hashes', () => {
    expect(STEM_THEMES.length).toBe(3);
    const connIds = new Set(STEM_CONNECTIONS.map((c) => c.id));
    const expectedHashes = ['#he-sinh-thai', '#thang-do', '#tuoi-cay'];

    STEM_THEMES.forEach((theme, index) => {
      expect(theme.edpSteps.length).toBe(5);
      expect(theme.rubric.length).toBeGreaterThanOrEqual(4);
      expect(theme.gallery3dHash).toBe(expectedHashes[index]);
      for (const yid of theme.yccdIds) {
        expect(YCCD_MAP.has(yid)).toBe(true);
      }
      for (const cid of theme.connectionIds) {
        expect(connIds.has(cid)).toBe(true);
      }
    });
  });
});
