export type SubjectId =
  | 'toan'
  | 'tnxh'
  | 'khoahoc'
  | 'congnghe'
  | 'tinhoc'
  | 'mithuat';

export type GradeLevel = 1 | 2 | 3 | 4 | 5;

export type StemThemeId = 'STEM-01' | 'STEM-02' | 'STEM-03';

export type StemPillar = 'S' | 'T' | 'E' | 'M' | 'A';

export type ConnectionStatus = 'verified' | 'rejected';

export type RejectionCategory =
  | 'lệch lớp'
  | 'mất an toàn'
  | 'ghép cơ học'
  | 'thiếu thiết kế kỹ thuật'
  | 'vượt chuẩn tiểu học';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortName: string;
  color: string;
  tint: string;
  taughtGrades: ReadonlyArray<GradeLevel>;
  nonTaughtNote: string;
  curriculumDoc: string;
}

export interface NetworkPoint {
  x: number;
  y: number;
}

export interface YccdRecord {
  id: string;
  subjectId: SubjectId;
  grade: GradeLevel;
  strand: string;
  shortLabel: string;
  statement: string;
  sourceDoc: string;
  pillars: ReadonlyArray<StemPillar>;
  themeIds: ReadonlyArray<StemThemeId>;
  pos: NetworkPoint;
}

export interface CriteriaScores {
  realWorld: 0 | 1 | 2;
  interdisciplinary: 0 | 1 | 2;
  engineeringDesign: 0 | 1 | 2;
}

export interface StemConnection {
  id: string;
  sourceId: string;
  targetId: string;
  title: string;
  description: string;
  status: ConnectionStatus;
  themeId: StemThemeId | null;
  scores: CriteriaScores;
  aiPromptId: string;
  evidenceSummary: string;
  decisionNote: string;
  rejectionCategory?: RejectionCategory;
  rejectionReason?: string;
}

export interface EdpStep {
  stepNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  pupilAction: string;
  evidenceOutput: string;
}

export interface RubricRow {
  criterion: string;
  levelNeed: string;
  levelPass: string;
  levelGood: string;
}

export interface StemThemeDossier {
  id: StemThemeId;
  code: string;
  title: string;
  gradeBand: string;
  duration: string;
  accent: string;
  realWorldProblem: string;
  leadSubject: SubjectId;
  subjectIds: ReadonlyArray<SubjectId>;
  yccdIds: ReadonlyArray<string>;
  connectionIds: ReadonlyArray<string>;
  productName: string;
  productSpecs: ReadonlyArray<string>;
  materials: ReadonlyArray<string>;
  edpSteps: ReadonlyArray<EdpStep>;
  rubric: ReadonlyArray<RubricRow>;
  gallery3dHash: string;
  gallery3dLabel: string;
}

export interface PromptLogEntry {
  id: string;
  sessionLabel: string;
  focus: string;
  promptText: string;
  aiRawSummary: string;
  humanAuditCheck: string;
  keptCount: number;
  removedCount: number;
  takeaway: string;
}

export interface CriterionDefinition {
  code: 'C1' | 'C2' | 'C3';
  name: string;
  shortName: string;
  accent: string;
  basis: string;
  description: string;
  score0: string;
  score1: string;
  score2: string;
}

export interface MethodStep {
  taskNumber: number;
  title: string;
  action: string;
  artifact: string;
}

export interface FilterState {
  subject: SubjectId | 'all';
  grade: GradeLevel | 'all';
  theme: StemThemeId | 'unassigned' | 'all';
  status: ConnectionStatus | 'all';
  search: string;
}

export type InspectorSelection =
  | { kind: 'yccd'; id: string }
  | { kind: 'connection'; id: string }
  | null;

export interface ValidatorInput {
  hasRealWorldProblem: boolean;
  hasMultipleVerifiedYccds: boolean;
  hasEngineeringDesign: boolean;
  gradeAligned: boolean;
  primarySafe: boolean;
}

export interface ValidatorOutcome {
  verdict: 'qualified' | 'integrated_only' | 'rejected';
  badgeLabel: string;
  headline: string;
  explanation: string;
  failedChecks: ReadonlyArray<string>;
  scoreSummary: string;
}
