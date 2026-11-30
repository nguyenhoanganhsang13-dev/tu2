import type { ValidatorInput, ValidatorOutcome } from '../data/types';

export interface ValidatorPreset {
  id: string;
  label: string;
  description: string;
  input: ValidatorInput;
}

export const VALIDATOR_PRESETS: ReadonlyArray<ValidatorPreset> = [
  {
    id: 'preset-qualified',
    label: 'Hệ thống tưới cây pin 6V (Chủ đề 3)',
    description: 'Thử nghiệm kết nối đạt chuẩn toàn phần (C1 + C2 + C3 + Đúng lớp + An toàn).',
    input: {
      hasRealWorldProblem: true,
      hasMultipleVerifiedYccds: true,
      hasEngineeringDesign: true,
      gradeAligned: true,
      primarySafe: true,
    },
  },
  {
    id: 'preset-slide',
    label: 'Bài trình chiếu bảo vệ cây (CONN-21)',
    description: 'Tích hợp Tin học – TNXH có ý nghĩa nhưng thiếu thiết kế kỹ thuật (C3 = 0).',
    input: {
      hasRealWorldProblem: true,
      hasMultipleVerifiedYccds: true,
      hasEngineeringDesign: false,
      gradeAligned: true,
      primarySafe: true,
    },
  },
  {
    id: 'preset-mechanical',
    label: 'Trang trí bìa bài tập Toán (CONN-19)',
    description: 'Ghép cơ học hình thức: thiếu vấn đề thực tiễn và thiếu thiết kế kỹ thuật.',
    input: {
      hasRealWorldProblem: false,
      hasMultipleVerifiedYccds: false,
      hasEngineeringDesign: false,
      gradeAligned: true,
      primarySafe: true,
    },
  },
  {
    id: 'preset-unsafe',
    label: 'Đèn UV 220V cho chậu cây Lớp 1 (CONN-18)',
    description: 'Vi phạm an toàn điện (220V) và lệch 4 khối lớp.',
    input: {
      hasRealWorldProblem: true,
      hasMultipleVerifiedYccds: false,
      hasEngineeringDesign: true,
      gradeAligned: false,
      primarySafe: false,
    },
  },
];

/**
 * Đánh giá một ý tưởng kết nối liên môn theo 3 tiêu chí STEM và 2 điều kiện biên sư phạm Tiểu học.
 */
export function evaluateStemQualification(input: ValidatorInput): ValidatorOutcome {
  const failedChecks: string[] = [];

  if (!input.hasRealWorldProblem) {
    failedChecks.push('Thiếu bối cảnh/vấn đề thực tiễn (C1)');
  }
  if (!input.hasMultipleVerifiedYccds) {
    failedChecks.push('Chưa huy động đủ từ 2 YCCĐ khác môn có minh chứng thực chất (C2)');
  }
  if (!input.hasEngineeringDesign) {
    failedChecks.push('Thiếu quy trình thiết kế kỹ thuật & chế tạo – thử nghiệm (C3)');
  }
  if (!input.gradeAligned) {
    failedChecks.push('Lệch khối lớp hoặc vượt chuẩn CT Tiểu học');
  }
  if (!input.primarySafe) {
    failedChecks.push('Chưa bảo đảm an toàn điện/dụng cụ cấp Tiểu học (nguồn > 6V hoặc vật sắc nguy hiểm)');
  }

  const passedCoreCount = [
    input.hasRealWorldProblem,
    input.hasMultipleVerifiedYccds,
    input.hasEngineeringDesign,
  ].filter(Boolean).length;

  const passedTotal = passedCoreCount + (input.gradeAligned ? 1 : 0) + (input.primarySafe ? 1 : 0);
  const scoreSummary = `Đạt ${passedTotal}/5 điều kiện kiểm định`;

  if (failedChecks.length === 0) {
    return {
      verdict: 'qualified',
      badgeLabel: 'Đủ điều kiện Nhiệm vụ STEM',
      headline: 'Kết nối đạt chuẩn để tổ chức dạy học STEM cấp Tiểu học',
      explanation:
        'Ý tưởng hội đủ 3 trụ cột thực tiễn – liên môn – thiết kế kỹ thuật (EDP) đồng thời tương thích khối lớp và an toàn học đường theo Công văn 909/BGDĐT-GDTH.',
      failedChecks,
      scoreSummary,
    };
  }

  if (
    input.hasRealWorldProblem &&
    input.hasMultipleVerifiedYccds &&
    !input.hasEngineeringDesign &&
    input.gradeAligned &&
    input.primarySafe
  ) {
    return {
      verdict: 'integrated_only',
      badgeLabel: 'Dạy học tích hợp (Chưa đủ STEM)',
      headline: 'Có giá trị tích hợp liên môn nhưng chưa thành nhiệm vụ STEM',
      explanation:
        'Hoạt động dừng ở tìm hiểu hoặc truyền đạt thông tin (như làm áp phích, bài trình chiếu) mà chưa có bước phác thảo, chế tạo và thử nghiệm sản phẩm kỹ thuật. Cần bổ sung bài toán thiết kế cụ thể để nâng cấp thành STEM.',
      failedChecks,
      scoreSummary,
    };
  }

  return {
    verdict: 'rejected',
    badgeLabel: 'Loại khỏi mạng lưới STEM',
    headline: 'Không đạt điều kiện nhiệm vụ STEM — Cần loại bỏ hoặc thiết kế lại',
    explanation:
      'Kết nối rơi vào nhóm ghép cơ học hình thức, lệch cấp lớp hoặc tiềm ẩn mất an toàn cho học sinh tiểu học. Không đưa vào kế hoạch giảng dạy khi chưa khắc phục các lỗi bên dưới.',
    failedChecks,
    scoreSummary,
  };
}
