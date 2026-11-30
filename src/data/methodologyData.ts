import type { CriterionDefinition, MethodStep, PromptLogEntry } from './types';

/**
 * Định nghĩa 3 tiêu chí nhận diện & đánh giá nhiệm vụ STEM (Nhiệm vụ 32),
 * căn cứ Công văn 909/BGDĐT-GDTH về hướng dẫn tổ chức giáo dục STEM cấp Tiểu học.
 */
export const STEM_CRITERIA: ReadonlyArray<CriterionDefinition> = [
  {
    code: 'C1',
    name: 'Tiêu chí 1: Vấn đề thực tiễn',
    shortName: 'Vấn đề thực tiễn',
    accent: '#16A34A',
    basis: 'Công văn 909/BGDĐT-GDTH — Bối cảnh thực tế gần gũi học sinh tiểu học',
    description:
      'Nhiệm vụ xuất phát từ một tình huống có thật trong đời sống hoặc góc học tập của học sinh tiểu học, có nhu cầu giải quyết cụ thể và an toàn.',
    score0: 'Bài tập thuần lý thuyết, trang trí hình thức hoặc tình huống phi thực tế (ví dụ: cân đám mây).',
    score1: 'Có gắn ngữ cảnh đời sống nhưng còn chung chung, chưa đặt ra yêu cầu sản phẩm cụ thể.',
    score2: 'Tình huống thực tiễn rõ nét tại lớp học/gia đình, tạo động lực chế tạo sản phẩm kiểm chứng được.',
  },
  {
    code: 'C2',
    name: 'Tiêu chí 2: Kiến thức liên môn có minh chứng',
    shortName: 'Kiến thức liên môn',
    accent: '#2563EB',
    basis: 'Thông tư 32/2018/TT-BGDĐT — Tối thiểu 2 môn học cùng/kế thừa khối lớp',
    description:
      'Huy động thực chất ít nhất hai YCCĐ thuộc các môn học khác nhau trong CT GDPT 2018 (không ghép gượng, không lệch quá khả năng nhận thức hay vượt chuẩn THCS).',
    score0: 'Chỉ thuộc một môn duy nhất, hoặc ghép lệch cấp lớp/vượt chuẩn tiểu học.',
    score1: 'Có mặt 2 môn nhưng một môn chỉ đóng vai trò phụ trợ mờ nhạt, chưa tham gia tạo giải pháp.',
    score2: 'Từ 2–5 môn phối hợp chặt chẽ: mỗi YCCĐ trực tiếp quy định một thông số hay chức năng của sản phẩm.',
  },
  {
    code: 'C3',
    name: 'Tiêu chí 3: Quy trình thiết kế kỹ thuật (EDP)',
    shortName: 'Thiết kế kỹ thuật',
    accent: '#EA580C',
    basis: 'Quy trình Thiết kế Kỹ thuật Tiểu học (Hỏi → Tưởng tượng → Lập kế hoạch → Chế tạo → Thử nghiệm & Cải tiến)',
    description:
      'Học sinh phải tự tay phác thảo, lựa chọn vật liệu, lắp ráp, thử nghiệm hoạt động của sản phẩm và cải tiến dựa trên kết quả quan sát.',
    score0: 'Không có sản phẩm kỹ thuật hoặc chỉ vẽ tranh / làm bài trình chiếu thông tin.',
    score1: 'Làm theo mẫu có sẵn từng bước (thủ công thuần túy), chưa có khâu thử nghiệm – điều chỉnh.',
    score2: 'Có đầy đủ bản vẽ/kế hoạch, chế tạo sản phẩm vận hành được, kiểm thử theo tiêu chí và cải tiến.',
  },
];

/**
 * 6 bước phương pháp luận thực hiện Đề 16 (ứng với Nhiệm vụ 31 → 36).
 */
export const METHODOLOGY_STEPS: ReadonlyArray<MethodStep> = [
  {
    taskNumber: 31,
    title: 'Trích xuất & mã hóa YCCĐ nguồn',
    action:
      'Rà soát Chương trình GDPT 2018 (TT 32/2018) ở 6 môn: Toán, TNXH, Khoa học, Công nghệ, Tin học và Mĩ thuật; gán mã định danh duy nhất kèm số trang văn bản nguồn.',
    artifact: 'Bảng 30 YCCĐ chuẩn hóa có mã định danh (ví dụ: KH-L4-01, CN-L5-01).',
  },
  {
    taskNumber: 32,
    title: 'Định nghĩa bộ tiêu chí STEM 3 chiều',
    action:
      'Thiết lập thang đánh giá 0–2 điểm cho 3 tiêu chí: Vấn đề thực tiễn (C1), Kiến thức liên môn có minh chứng (C2), Thiết kế kỹ thuật (C3), kèm điều kiện biên an toàn & đúng khối lớp.',
    artifact: 'Rubric sàng lọc tiêu chí STEM Tiểu học (3 tiêu chí + 2 ràng buộc bắt buộc).',
  },
  {
    taskNumber: 33,
    title: 'Dùng AI gợi ý kết nối & kiểm chứng loại bỏ',
    action:
      'Gửi bộ 30 YCCĐ cho AI đề xuất 22 cặp kết nối liên môn, sau đó đối chiếu thủ công với văn bản CT 2018 để loại bỏ 6 kết nối lỗi (lệch lớp, điện 220V mất an toàn, ghép cơ học, thiếu EDP, vượt chuẩn).',
    artifact: 'Nhật ký 6 phiên Prompt AI + Bảng 22 kết nối (16 Đạt chuẩn / 6 Bị loại có lý do rõ ràng).',
  },
  {
    taskNumber: 34,
    title: 'Lập Ma trận Môn–Lớp–Chủ đề & Mạng lưới STEM',
    action:
      'Lập bảng ma trận 6 môn × 5 lớp (phân biệt rõ ô không dạy ở khối lớp đó theo TT 32/2018) và trực quan hóa đồ thị mạng lưới cơ hội STEM theo 3 cụm chủ đề.',
    artifact: 'Ma trận 6×5 tương tác + Đồ thị mạng lưới 30 nút YCCĐ và 22 cạnh kết nối.',
  },
  {
    taskNumber: 35,
    title: 'Thiết kế Dashboard lọc đa chiều & truy xuất',
    action:
      'Xây dựng giao diện web thân thiện cấp Tiểu học với 4 chỉ số tổng quan, 2 biểu đồ phân tích, thanh lọc theo môn/lớp/chủ đề/trạng thái, thanh tra minh chứng và xuất CSV/JSON.',
    artifact: 'Dashboard tương tác Web Đề 16 kèm xuất dữ liệu nguồn.',
  },
  {
    taskNumber: 36,
    title: 'Đề xuất 3 chủ đề STEM kèm mô hình 3D trực quan',
    action:
      'Tổng hợp 3 cụm kết nối bền vững nhất thành 3 hồ sơ chủ đề STEM hoàn chỉnh (YCCĐ, 5 bước EDP, sản phẩm, rubric) liên kết trực tiếp tới 3 mô hình 3D tương tác.',
    artifact: '3 Hồ sơ Chủ đề STEM + Cửa sổ xem 3 mô hình 3D tách lớp & mô phỏng.',
  },
];

/**
 * Nhật ký sử dụng AI có kiểm chứng (6 phiên làm việc chuẩn mực).
 */
export const PROMPT_LOGS: ReadonlyArray<PromptLogEntry> = [
  {
    id: 'PR-01',
    sessionLabel: 'Phiên 1 — Trích xuất YCCĐ nguồn',
    focus: 'Chuẩn hóa 30 YCCĐ từ 6 môn cấp Tiểu học (TT 32/2018)',
    promptText:
      'Bạn là chuyên gia Chương trình GDPT 2018 cấp Tiểu học. Hãy trích xuất các Yêu cầu cần đạt (YCCĐ) có tiềm năng thực hành mô hình hóa từ 6 môn: Toán (L1–5), TNXH (L1–3), Khoa học (L4–5), Công nghệ (L3–5), Tin học (L3–5) và Mĩ thuật (L1–5). Mỗi YCCĐ ghi rõ: Mã định danh, Môn, Lớp, Mạch nội dung, Nội dung ngắn gọn và Tài liệu trích dẫn (số trang TT 32/2018). Lưu ý: Không gán YCCĐ Khoa học cho Lớp 1–3 hoặc Công nghệ/Tin học cho Lớp 1–2.',
    aiRawSummary: 'AI đề xuất 34 YCCĐ thuộc 6 môn, kèm bảng mô tả mạch nội dung.',
    humanAuditCheck:
      'Kiểm tra lại bản PDF Thông tư 32/2018: loại 4 YCCĐ trùng lặp hoặc suy diễn khái niệm áp suất THCS; chuẩn hóa tên gọi chính xác của 30 YCCĐ kèm số trang trích dẫn.',
    keptCount: 30,
    removedCount: 4,
    takeaway: 'Luôn kiểm tra cấu trúc môn học theo khối lớp trước khi đưa dữ liệu vào mạng lưới.',
  },
  {
    id: 'PR-02',
    sessionLabel: 'Phiên 2 — Gợi ý kết nối trục Khoa học & Tự nhiên',
    focus: 'Liên kết TNXH Lớp 2–3 lên Khoa học Lớp 4–5',
    promptText:
      'Từ danh sách 30 YCCĐ vừa chuẩn hóa, hãy tìm các cặp kết nối dọc (kế thừa từ lớp dưới lên lớp trên) giữa TNXH và Khoa học xoay quanh 3 hướng đề tài: (1) Hệ sinh thái & vòng tuần hoàn nước, (2) Đo khối lượng & thăng bằng, (3) Đất trồng & nhu cầu nước của cây. Chỉ giữ các cặp có thể quan sát hoặc làm thí nghiệm tại lớp học.',
    aiRawSummary: 'AI đề xuất 6 cặp kết nối Khoa học – TNXH xuyên suốt Lớp 2 → Lớp 5.',
    humanAuditCheck:
      'Đối chiếu mạch kiến thức TT 32/2018: xác nhận 4 cặp đạt chuẩn cao (CONN-01, CONN-02, CONN-06, CONN-12), ghi chú rõ vai trò ôn tập kiến thức nền của TNXH L2–3.',
    keptCount: 4,
    removedCount: 0,
    takeaway: 'Liên thông dọc giúp bài STEM Lớp 4–5 không bị đứt gãy kiến thức nền từ Lớp 2–3.',
  },
  {
    id: 'PR-03',
    sessionLabel: 'Phiên 3 — Kết nối Thiết kế kỹ thuật (Công nghệ + Toán + Tin học)',
    focus: 'Hình thành lõi Kỹ thuật (E) và Công nghệ (T) cho 3 sản phẩm',
    promptText:
      'Với mỗi trục Khoa học ở Phiên 2, hãy ghép thêm YCCĐ từ Công nghệ (L3–5), Toán (L2–5), Tin học (L5) và Mĩ thuật (L3–5) để tạo thành bài toán Thiết kế kỹ thuật có sản phẩm đo được, lắp ghép được và dùng nguồn điện an toàn ≤ 6V. Xuất ra mô tả ngắn và minh chứng phối hợp giữa 2 YCCĐ.',
    aiRawSummary: 'AI gợi ý 10 kết nối kĩ thuật – toán – tin học xoay quanh 3 mô hình cụ thể.',
    humanAuditCheck:
      'Kiểm chứng từng cặp: xác nhận 9 cặp có sự đóng góp thực chất của Toán học (diện tích 1.200 cm², gam, góc đối xứng, % độ ẩm) và Công nghệ (lắp ghép, bơm 5V); tách riêng các cặp bổ trợ sang Phiên 4.',
    keptCount: 9,
    removedCount: 1,
    takeaway: 'Toán học và Tin học phải tham gia tính toán/điều khiển trực tiếp thông số sản phẩm mới đạt C2 = 2.',
  },
  {
    id: 'PR-04',
    sessionLabel: 'Phiên 4 — Tối ưu hóa tính an toàn & hoàn thiện sản phẩm',
    focus: 'Bổ sung các kết nối hiệu chỉnh sai số và an toàn vận hành',
    promptText:
      'Hãy rà soát lại 3 mô hình (Hệ sinh thái, Cân thăng bằng, Tưới cây tự động) để bổ sung các kết nối giúp học sinh tự hiệu chỉnh sai số cơ học (vạch 0°), bảo vệ chống chạy khô máy bơm và bố trí nhãn an toàn điện trên sản phẩm.',
    aiRawSummary: 'AI đề xuất 3 kết nối hoàn thiện sản phẩm (CONN-11, CONN-15, CONN-16).',
    humanAuditCheck:
      'Xác nhận 3 kết nối này giải quyết đúng điểm nghẽn thực tế khi học sinh Tiểu học làm mô hình thật trên lớp.',
    keptCount: 3,
    removedCount: 0,
    takeaway: 'Khâu thử nghiệm & cải tiến (Bước 5 EDP) cần có kết nối YCCĐ đo lường hậu thuẫn.',
  },
  {
    id: 'PR-05',
    sessionLabel: 'Phiên 5 — Kiểm thử phản chứng (Phát hiện kết nối lỗi sớm)',
    focus: 'Kiểm tra bẫy lệch lớp, mất an toàn điện và ghép cơ học',
    promptText:
      'Hãy đóng vai người đề xuất tự do và thử gợi ý thêm các kết nối liên môn giữa Lớp 1 và Lớp 5, hoặc kết hợp Toán – Mĩ thuật thông thường để tôi kiểm chứng khả năng sàng lọc bằng Bộ 3 tiêu chí STEM.',
    aiRawSummary:
      'AI sinh ra các phương án như: dùng lệnh Tin học L5 dạy đếm số L1 (CONN-17), đèn UV 220V cho chậu cây L1 (CONN-18), vẽ trang trí phiếu bài tập Toán (CONN-19).',
    humanAuditCheck:
      'Áp dụng bộ lọc C1–C2–C3 & quy tắc an toàn: loại bỏ cả 3 kết nối này (CONN-17 lệch lớp, CONN-18 mất an toàn 220V, CONN-19 ghép cơ học).',
    keptCount: 0,
    removedCount: 3,
    takeaway: 'Không dùng AI một cách thụ động; giáo viên phải khóa chặt ngưỡng lớp học và an toàn điện Tiểu học.',
  },
  {
    id: 'PR-06',
    sessionLabel: 'Phiên 6 — Sàng lọc ảo giác AI & hoạt động thiếu EDP',
    focus: 'Loại trừ bài trình chiếu đơn thuần và kiến thức THCS',
    promptText:
      'Rà soát toàn bộ mạng lưới hiện có, thử đề xuất thêm các ý tưởng kết nối Tin học văn phòng hoặc thí nghiệm cơ chất lỏng mở rộng, sau đó đối chiếu chặt với tiêu chí C3 (Thiết kế kỹ thuật) và giới hạn chuẩn kiến thức Tiểu học.',
    aiRawSummary:
      'AI gợi ý cân khối lượng đám mây thật (CONN-20), làm slide PowerPoint bảo vệ cây (CONN-21) và chế tạo cầu nâng thủy lực Pascal (CONN-22).',
    humanAuditCheck:
      'Loại bỏ 3 kết nối: CONN-20 phi thực tiễn (ảo giác AI), CONN-21 thiếu thiết kế kỹ thuật (chỉ là tích hợp CNTT), CONN-22 vượt chuẩn sang Lý/KHTN Lớp 8.',
    keptCount: 0,
    removedCount: 3,
    takeaway: 'Phân biệt rạch ròi giữa "dạy học tích hợp có công nghệ" với "nhiệm vụ giáo dục STEM".',
  },
];

export const DEFENSE_ANSWER = {
  question: 'Khi nào kết nối liên môn đủ điều kiện tạo thành nhiệm vụ STEM?',
  coreStatement:
    'Một kết nối liên môn CHỈ đủ điều kiện trở thành nhiệm vụ STEM cấp Tiểu học khi đồng thời thỏa mãn 3 tiêu chí cốt lõi (C1–C2–C3) và 2 điều kiện biên sư phạm theo Thông tư 32/2018 & Công văn 909/BGDĐT-GDTH.',
  conditions: [
    {
      index: 1,
      title: 'Có vấn đề thực tiễn cần giải quyết (C1 ≥ 1, ưu tiên 2)',
      detail:
        'Tình huống xuất phát từ nhu cầu có thật, gần gũi với học sinh (ví dụ: cây lớp học bị khô dịp cuối tuần, cần cân vật nhẹ chính xác, cần quan sát vòng tuần hoàn nước).',
    },
    {
      index: 2,
      title: 'Huy động từ 2 YCCĐ khác môn trở lên có minh chứng (C2 = 2)',
      detail:
        'Các YCCĐ phải góp phần trực tiếp vào giải pháp kỹ thuật (Toán để đo/tính ngưỡng, Khoa học giải thích nguyên lí, Công nghệ/Tin học chế tạo – điều khiển), tránh "đính kèm" trang trí.',
    },
    {
      index: 3,
      title: 'Có quy trình Thiết kế kỹ thuật & chế tạo thử nghiệm (C3 = 2)',
      detail:
        'Học sinh trải qua đủ 5 bước EDP: Hỏi → Tưởng tượng → Lập kế hoạch → Chế tạo → Thử nghiệm và Cải tiến sản phẩm thực tế, không dừng ở vẽ tranh hay làm slide.',
    },
    {
      index: 4,
      title: 'Phù hợp khối lớp & an toàn tuyệt đối cho học sinh tiểu học',
      detail:
        'Các YCCĐ cùng lớp hoặc kế thừa liền kề hợp lí (không ghép L1 với L5), không vượt chuẩn sang kiến thức THCS và tuyệt đối chỉ dùng nguồn pin ≤ 6V, dụng cụ cắt dán an toàn.',
    },
  ],
  comparisonRows: [
    {
      type: '1. Ghép cơ học (Loại bỏ)',
      criteria: 'C1 = 0, C2 ≤ 1, C3 = 0',
      example: 'Trang trí đường diềm quanh bài tập Toán (CONN-19) hoặc cân đám mây (CONN-20).',
      verdict: 'Loại khỏi mạng lưới STEM',
      tone: 'rejected',
    },
    {
      type: '2. Dạy học tích hợp / CNTT (Chưa đủ STEM)',
      criteria: 'C1 ≥ 1, C2 ≥ 1, nhưng C3 = 0',
      example: 'Làm bài trình chiếu PowerPoint tuyên truyền bảo vệ cây xanh (CONN-21).',
      verdict: 'Có giá trị tích hợp, chưa thành nhiệm vụ STEM',
      tone: 'partial',
    },
    {
      type: '3. Nhiệm vụ STEM đạt chuẩn',
      criteria: 'C1 ≥ 1, C2 = 2, C3 = 2 + Đúng lớp & An toàn',
      example: 'Hệ thống tưới cây pin 6V dùng cảm biến độ ẩm & thuật toán rẽ nhánh (STEM-03).',
      verdict: 'Đủ điều kiện đưa vào kế hoạch dạy học STEM',
      tone: 'verified',
    },
  ],
};
