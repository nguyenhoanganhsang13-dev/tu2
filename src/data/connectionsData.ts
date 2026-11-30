import type { StemConnection } from './types';

/**
 * 22 kết nối liên môn do AI gợi ý và qua quy trình kiểm chứng sư phạm:
 * - 16 kết nối Đạt chuẩn (verified): đáp ứng đủ 3 tiêu chí STEM & cùng/kế thừa khối lớp hợp lệ.
 * - 6 kết nối Bị loại (rejected): vi phạm tính thực tiễn, thiếu thiết kế kỹ thuật, lệch lớp, mất an toàn hoặc vượt chuẩn Tiểu học.
 */
export const STEM_CONNECTIONS: ReadonlyArray<StemConnection> = [
  // ================= CỤM 1: HỆ SINH THÁI THU NHỎ (CONN-01 .. CONN-06) =================
  {
    id: 'CONN-01',
    sourceId: 'TNXH-L3-01',
    targetId: 'KH-L4-01',
    title: 'Môi trường sống gắn với vòng tuần hoàn nước',
    description:
      'Kết nối kiến thức môi trường sống của thực vật – động vật (TNXH Lớp 3) với cơ chế bay hơi – ngưng tụ – mưa (Khoa học Lớp 4) để thiết kế hộp sinh thái có mây mưa và suối chảy tuần hoàn.',
    status: 'verified',
    themeId: 'STEM-01',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-02',
    evidenceSummary:
      'Minh chứng từ CT TNXH L3 (tr. 22) và CT Khoa học L4 (tr. 10): học sinh kế thừa hiểu biết nơi sống sinh vật lên giải thích chu trình nước nuôi sống cả khu rừng và ao hồ.',
    decisionNote: 'Giữ lại làm trục khoa học chính của Chủ đề 1 (Hệ sinh thái thu nhỏ).',
  },
  {
    id: 'CONN-02',
    sourceId: 'TNXH-L3-02',
    targetId: 'KH-L4-02',
    title: 'Chuỗi thức ăn & yếu tố ánh sáng, nước nuôi cây',
    description:
      'Giải thích sự phụ thuộc giữa ánh sáng Mặt trời (đèn LED), nước tưới và thảm thực vật cung cấp thức ăn cho động vật trong hộp sinh thái.',
    status: 'verified',
    themeId: 'STEM-01',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 1 },
    aiPromptId: 'PR-02',
    evidenceSummary:
      'Có YCCĐ rõ ở TNXH L3 (tr. 23) và Khoa học L4 (tr. 14); giải thích trực tiếp ý nghĩa bảo vệ rừng và nguồn nước.',
    decisionNote: 'Giữ lại cho tầng 5–6 của mô hình Hệ sinh thái thu nhỏ.',
  },
  {
    id: 'CONN-03',
    sourceId: 'KH-L4-03',
    targetId: 'CN-L3-01',
    title: 'Thí nghiệm tầng lọc sỏi cát → thi công mô hình 7 tầng',
    description:
      'Chuyển kết quả thí nghiệm thấm lọc qua đất – cát – sỏi thành quy trình lắp ghép hộp kính, khoang bơm mini và tầng địa hình thoát nước không bị ngập úng.',
    status: 'verified',
    themeId: 'STEM-01',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-03',
    evidenceSummary:
      'Gắn trực tiếp YCCĐ thực hành thí nghiệm vật liệu thấm (KH L4) với chế tạo khung hộp và phân tầng (CN L3).',
    decisionNote: 'Đạt chuẩn 6/6 điểm tiêu chí STEM; tạo ra phần lõi kỹ thuật cho Chủ đề 1.',
  },
  {
    id: 'CONN-04',
    sourceId: 'TOAN-L4-01',
    targetId: 'CN-L3-01',
    title: 'Tính diện tích 1.200 cm² & chia tỉ lệ mặt bằng hộp',
    description:
      'Học sinh đo và chia mặt đế 40 × 30 cm thành 55% khu rừng (660 cm²), 30% ao hồ (360 cm²) và 15% khoang kỹ thuật (180 cm²) trước khi cắt lắp khung gỗ.',
    status: 'verified',
    themeId: 'STEM-01',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-03',
    evidenceSummary:
      'Toán học Lớp 4 (tính diện tích cm², ước lượng tỉ lệ) được dùng trực tiếp để lập bản vẽ kích thước thật cho sản phẩm Công nghệ.',
    decisionNote: 'Giữ lại — bảo đảm vai trò Toán học thực chất thay vì tính toán hình thức.',
  },
  {
    id: 'CONN-05',
    sourceId: 'KH-L4-01',
    targetId: 'MT-L3-01',
    title: 'Trực quan hóa vòng tuần hoàn nước qua tạo hình 3D',
    description:
      'Tạo hình mây bông, tia nắng LED, thác nước và sinh vật đặc trưng bằng đất nặn, giấy màu theo đúng các giai đoạn khoa học.',
    status: 'verified',
    themeId: 'STEM-01',
    scores: { realWorld: 1, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-03',
    evidenceSummary:
      'Kết nối STEAM: Mĩ thuật phục vụ trực tiếp việc mô phỏng cấu trúc không gian của chu trình nước tự nhiên.',
    decisionNote: 'Giữ lại giúp sản phẩm trực quan, phù hợp tâm lý học sinh tiểu học.',
  },
  {
    id: 'CONN-06',
    sourceId: 'TNXH-L2-01',
    targetId: 'KH-L4-03',
    title: 'Phân vùng sinh cảnh cạn – nước trên nền địa hình lọc',
    description:
      'Kế thừa phân biệt thực vật cạn/nước (TNXH Lớp 2) để bố trí đúng cây rừng trên tầng đất sỏi và sen, rong tại vùng ao hồ.',
    status: 'verified',
    themeId: 'STEM-01',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 1 },
    aiPromptId: 'PR-02',
    evidenceSummary:
      'Liên thông dọc kiến thức Sinh học Tiểu học từ Lớp 2 lên Lớp 4 có địa chỉ YCCĐ cụ thể.',
    decisionNote: 'Giữ lại làm mạch dẫn nhập ôn tập kiến thức nền.',
  },

  // ================= CỤM 2: CÂN THĂNG BẰNG & THANG ĐO (CONN-07 .. CONN-11) =================
  {
    id: 'CONN-07',
    sourceId: 'TOAN-L2-01',
    targetId: 'TOAN-L3-01',
    title: 'Nối tiếp so sánh nặng – nhẹ sang đo bằng quả cân gam',
    description:
      'Từ cảm nhận độ nghiêng cân đĩa (Lớp 2) nâng lên đọc tổng khối lượng quả cân chuẩn 10g, 20g, 50g và so sánh hai bên đĩa cân (Lớp 3).',
    status: 'verified',
    themeId: 'STEM-02',
    scores: { realWorld: 2, interdisciplinary: 1, engineeringDesign: 2 },
    aiPromptId: 'PR-02',
    evidenceSummary:
      'Cầu nối liên thông nội môn Toán (Lớp 2 → Lớp 3) tạo cơ sở chọn bộ quả cân chuẩn cho học sinh chế tạo.',
    decisionNote: 'Giữ lại để thiết kế hoạt động cân thử nghiệm cho học sinh Lớp 3–4.',
  },
  {
    id: 'CONN-08',
    sourceId: 'TOAN-L3-01',
    targetId: 'CN-L3-02',
    title: 'Chế tạo cân ghép mộng gỗ để cân đơn vị 10g – 50g',
    description:
      'Vẽ phác thảo 2D và lắp ghép trụ đỡ – đế cân bằng khe mộng nhằm cân chính xác các vật dụng học tập nhỏ theo đơn vị gam.',
    status: 'verified',
    themeId: 'STEM-02',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-03',
    evidenceSummary:
      'Cùng khối Lớp 3 (Toán tr. 34 + Công nghệ tr. 14): học sinh tự làm công cụ đo khối lượng thay vì chỉ nhìn hình vẽ trong sách.',
    decisionNote: 'Kết nối hạt nhân của Chủ đề 2 (Cân thăng bằng & Thang đo).',
  },
  {
    id: 'CONN-09',
    sourceId: 'CN-L4-02',
    targetId: 'KH-L5-03',
    title: 'Lắp trục quay ma sát thấp & khám phá 4 nấc đòn bẩy',
    description:
      'Thiết kế thanh đòn có 4 khấc treo đối xứng (4 cm, 7 cm, 10 cm, 13 cm) gắn chốt trục xoay trơn để kiểm nghiệm thăng bằng khi đặt quả cân khác nấc.',
    status: 'verified',
    themeId: 'STEM-02',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-03',
    evidenceSummary:
      'Kết hợp kĩ thuật lắp chốt trục quay (CN L4) với quy luật thăng bằng đòn bẩy (KH mở rộng), phù hợp trực quan hóa bằng thử nghiệm thực.',
    decisionNote: 'Giữ lại — giải thích được hiện tượng 50g ở nấc 1 cân bằng 20g ở nấc 3.',
  },
  {
    id: 'CONN-10',
    sourceId: 'TOAN-L4-02',
    targetId: 'MT-L4-01',
    title: 'Chia góc đối xứng vẽ bảng thang đo chuẩn 0°',
    description:
      'Dùng thước đo góc (Toán Lớp 4) kết hợp thiết kế trực quan (Mĩ thuật Lớp 4) để tạo mặt thang đo chia vạch đều hai phía kim chỉ.',
    status: 'verified',
    themeId: 'STEM-02',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-03',
    evidenceSummary:
      'Cùng khối Lớp 4: Toán học cung cấp độ chính xác hình học, Mĩ thuật tăng độ dễ đọc khi kim dao động.',
    decisionNote: 'Giữ lại cho công đoạn hoàn thiện Bộ phận 2 (Trụ đỡ & Thang đo).',
  },
  {
    id: 'CONN-11',
    sourceId: 'TOAN-L4-02',
    targetId: 'CN-L4-02',
    title: 'Hiệu chỉnh kẹp trượt & căn chỉnh vạch 0° khi cân rỗng',
    description:
      'Áp dụng phép đo góc đối xứng và nguyên lý cân bằng hai cánh tay đòn để thiết kế kẹp trượt chỉnh cân về vạch 0° trước khi đo.',
    status: 'verified',
    themeId: 'STEM-02',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-04',
    evidenceSummary:
      'Giải quyết vấn đề thực tiễn thường gặp của cân tự chế: sai số do gỗ lệch trọng lượng hai bên.',
    decisionNote: 'Giữ lại làm tiêu chí kiểm định độ chính xác sản phẩm.',
  },

  // ================= CỤM 3: HỆ THỐNG TƯỚI CÂY TỰ ĐỘNG (CONN-12 .. CONN-16) =================
  {
    id: 'CONN-12',
    sourceId: 'KH-L5-01',
    targetId: 'CN-L4-01',
    title: 'Nhu cầu ẩm của đất mùn → thiết kế vòi tưới nhỏ giọt',
    description:
      'Từ đặc tính giữ ẩm của đất tơi xốp và rễ sen đá (KH L5, CN L4), xác định tần suất tưới vừa đủ, không làm úng rễ cây trong chậu.',
    status: 'verified',
    themeId: 'STEM-03',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-02',
    evidenceSummary:
      'Giải quyết bài toán thực tiễn lớp học: cây ở góc thiên nhiên bị héo khô vào cuối tuần hoặc dịp nghỉ lễ.',
    decisionNote: 'Giữ lại làm bối cảnh thực tiễn cho Chủ đề 3.',
  },
  {
    id: 'CONN-13',
    sourceId: 'KH-L5-02',
    targetId: 'CN-L5-01',
    title: 'Mạch điện pin 6V an toàn điều khiển máy bơm mini 5V',
    description:
      'Vận dụng kiến thức mạch điện pin một chiều 4×AA (6V), công tắc an toàn (KH L5) vào đấu nối rơ-le đóng ngắt máy bơm chìm trong bình nước (CN L5).',
    status: 'verified',
    themeId: 'STEM-03',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-03',
    evidenceSummary:
      'Cùng khối Lớp 5 và tuân thủ tuyệt đối an toàn điện Tiểu học (chỉ dùng pin ≤ 6V, cách li vùng ẩm ướt).',
    decisionNote: 'Đạt chuẩn cao nhất — hạt nhân Công nghệ & Khoa học của Chủ đề 3.',
  },
  {
    id: 'CONN-14',
    sourceId: 'TH-L5-01',
    targetId: 'CN-L5-01',
    title: 'Thuật toán rẽ nhánh Nếu–Thì điều khiển chu trình bơm',
    description:
      'Chuyển sơ đồ quy trình công nghệ thành mã lệnh rẽ nhánh trực quan: Nếu độ ẩm < ngưỡng khô thì bật bơm, ngược lại tắt bơm.',
    status: 'verified',
    themeId: 'STEM-03',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-03',
    evidenceSummary:
      'Tin học L5 (tr. 27) kết hợp Công nghệ L5 (tr. 22) tạo vòng điều khiển tự động khép kín thực sự.',
    decisionNote: 'Giữ lại — tích hợp rõ nét trụ cột T (Tin học) và E (Kĩ thuật).',
  },
  {
    id: 'CONN-15',
    sourceId: 'TOAN-L5-01',
    targetId: 'TH-L5-02',
    title: 'Định ngưỡng phần trăm % & theo dõi bình nước 500 ml',
    description:
      'Dùng tỉ số phần trăm xác định ngưỡng khô (35%) – đủ ẩm (65%), kết hợp biến số trong chương trình để ngăn bơm chạy cạn bình 500 ml.',
    status: 'verified',
    themeId: 'STEM-03',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 2 },
    aiPromptId: 'PR-04',
    evidenceSummary:
      'Toán Lớp 5 (% và thể tích ml) trở thành tham số trực tiếp trong kịch bản kiểm thử Tin học Lớp 5.',
    decisionNote: 'Giữ lại — tăng tính định lượng và bảo vệ thiết bị.',
  },
  {
    id: 'CONN-16',
    sourceId: 'TH-L3-01',
    targetId: 'MT-L5-01',
    title: 'Trực quan hóa sơ đồ quy trình & bố trí góc xanh an toàn',
    description:
      'Diễn tả trình tự bước hoạt động (Tin học L3) lên nhãn chỉ dẫn trực quan và sắp xếp cụm chậu – bình – hộp pin gọn đẹp trong lớp học (Mĩ thuật L5).',
    status: 'verified',
    themeId: 'STEM-03',
    scores: { realWorld: 2, interdisciplinary: 2, engineeringDesign: 1 },
    aiPromptId: 'PR-04',
    evidenceSummary:
      'Giúp học sinh dễ vận hành và tách biệt khu vực chứa nước với khoang hộp pin qua nhãn màu cảnh báo.',
    decisionNote: 'Giữ lại — hoàn thiện tính thẩm mĩ và an toàn sử dụng.',
  },

  // ================= 6 KẾT NỐI BỊ LOẠI SAU KIỂM CHỨNG (CONN-17 .. CONN-22) =================
  {
    id: 'CONN-17',
    sourceId: 'TOAN-L1-01',
    targetId: 'TH-L5-01',
    title: '[Loại] Dùng câu lệnh rẽ nhánh Tin học L5 dạy đếm số Lớp 1',
    description:
      'AI gợi ý cho học sinh Lớp 1 lập trình vi điều khiển cảm biến bằng câu lệnh điều kiện rẽ nhánh để tập đếm số lượng giọt nước.',
    status: 'rejected',
    themeId: null,
    scores: { realWorld: 1, interdisciplinary: 0, engineeringDesign: 1 },
    aiPromptId: 'PR-05',
    evidenceSummary:
      'Tin học chỉ bắt buộc từ Lớp 3; học sinh Lớp 1 chưa học tư duy biến số và rẽ nhánh.',
    decisionNote: 'Loại bỏ hoàn toàn khỏi mạng lưới STEM chính thức.',
    rejectionCategory: 'lệch lớp',
    rejectionReason:
      'Lệch 4 khối lớp (Lớp 1 ↔ Lớp 5). Môn Tin học chưa dạy ở Lớp 1 trong CT GDPT 2018.',
  },
  {
    id: 'CONN-18',
    sourceId: 'TNXH-L1-01',
    targetId: 'KH-L5-02',
    title: '[Loại] Lắp đèn UV khử khuẩn nước 220V cho chậu cây Lớp 1',
    description:
      'AI gợi ý dùng bóng đèn UV cắm nguồn điện sinh hoạt 220V chiếu vào mô hình cây xanh để diệt nấm mốc.',
    status: 'rejected',
    themeId: null,
    scores: { realWorld: 1, interdisciplinary: 1, engineeringDesign: 1 },
    aiPromptId: 'PR-05',
    evidenceSummary:
      'CT Khoa học Lớp 5 chỉ cho phép thí nghiệm mạch điện dùng nguồn pin một chiều an toàn (≤ 6V), tuyệt đối cấm điện lưới 220V.',
    decisionNote: 'Loại bỏ ngay ở vòng kiểm duyệt an toàn học đường.',
    rejectionCategory: 'mất an toàn',
    rejectionReason:
      'Vi phạm an toàn điện và tia cực tím đối với học sinh tiểu học; đồng thời lệch 4 khối lớp.',
  },
  {
    id: 'CONN-19',
    sourceId: 'TOAN-L4-01',
    targetId: 'MT-L2-01',
    title: '[Loại] Vẽ trang trí đường diềm quanh bài tập tính diện tích',
    description:
      'AI gợi ý ghép môn Toán Lớp 4 với Mĩ thuật Lớp 2 bằng hoạt động kẻ khung và tô màu trang trí phiếu bài tập diện tích hình chữ nhật.',
    status: 'rejected',
    themeId: null,
    scores: { realWorld: 0, interdisciplinary: 1, engineeringDesign: 0 },
    aiPromptId: 'PR-05',
    evidenceSummary:
      'Không giải quyết vấn đề thực tiễn nào (C1 = 0) và không có quy trình thiết kế – chế tạo sản phẩm kỹ thuật (C3 = 0).',
    decisionNote: 'Loại bỏ vì đây chỉ là ghép cơ học hình thức, không phải STEM.',
    rejectionCategory: 'ghép cơ học',
    rejectionReason:
      'Ghép cơ học đơn thuần: chỉ trang trí phiếu học tập, thiếu hẳn vấn đề thực tiễn và thiết kế kỹ thuật.',
  },
  {
    id: 'CONN-20',
    sourceId: 'KH-L4-01',
    targetId: 'TOAN-L3-01',
    title: '[Loại] Cân trực tiếp khối lượng đám mây bằng cân đĩa đơn vị gam',
    description:
      'AI đề xuất học sinh dùng cân đĩa tự chế để cân đám mây hơi nước thật trong lớp học và ghi số đo theo đơn vị gam.',
    status: 'rejected',
    themeId: null,
    scores: { realWorld: 0, interdisciplinary: 0, engineeringDesign: 0 },
    aiPromptId: 'PR-06',
    evidenceSummary:
      'Ảo giác (hallucination) từ AI: mây trong lớp học làm bằng bông gòn mô phỏng chứ không thể tách và cân khối lượng hơi nước khí quyển bằng cân tiểu học.',
    decisionNote: 'Loại bỏ do sai bản chất khoa học và phi thực tiễn.',
    rejectionCategory: 'ghép cơ học',
    rejectionReason:
      'Gợi ý phi thực tiễn (lỗi AI suy diễn): không thể đo khối lượng đám mây khí quyển bằng cân cơ tiểu học.',
  },
  {
    id: 'CONN-21',
    sourceId: 'TH-L4-01',
    targetId: 'TNXH-L3-03',
    title: '[Loại] Làm bài trình chiếu PowerPoint tuyên truyền bảo vệ cây xanh',
    description:
      'AI gợi ý kết hợp Tin học Lớp 4 (soạn slide) với TNXH Lớp 3 (bảo vệ thiên nhiên) thành một chủ đề STEM.',
    status: 'rejected',
    themeId: null,
    scores: { realWorld: 2, interdisciplinary: 1, engineeringDesign: 0 },
    aiPromptId: 'PR-06',
    evidenceSummary:
      'Bài trình chiếu là hoạt động tích hợp CNTT có ý nghĩa giáo dục, nhưng thiếu hoàn toàn khâu phác thảo – chế tạo – thử nghiệm giải pháp kỹ thuật (C3 = 0).',
    decisionNote: 'Không xếp vào Mạng lưới STEM (xếp sang hoạt động dạy học tích hợp CNTT).',
    rejectionCategory: 'thiếu thiết kế kỹ thuật',
    rejectionReason:
      'Thiếu tiêu chí Thiết kế kỹ thuật (C3 = 0): chỉ tạo bài trình chiếu thông tin, chưa phải nhiệm vụ STEM theo CV 909.',
  },
  {
    id: 'CONN-22',
    sourceId: 'CN-L5-01',
    targetId: 'KH-L5-03',
    title: '[Loại] Chế tạo cầu nâng thủy lực xe ô tô áp dụng định luật Pascal',
    description:
      'AI gợi ý thiết kế hệ thống kích thủy lực nâng vật nặng và tính áp suất chất lỏng theo công thức P = F/S.',
    status: 'rejected',
    themeId: null,
    scores: { realWorld: 1, interdisciplinary: 1, engineeringDesign: 2 },
    aiPromptId: 'PR-06',
    evidenceSummary:
      'Công thức áp suất thủy tĩnh và định luật Pascal thuộc môn Khoa học tự nhiên cấp THCS (Lớp 8), không có YCCĐ nguồn trong CT Tiểu học.',
    decisionNote: 'Loại bỏ vì vượt chuẩn chương trình Tiểu học.',
    rejectionCategory: 'vượt chuẩn tiểu học',
    rejectionReason:
      'Vượt chuẩn YCCĐ Tiểu học: kiến thức áp suất chất lỏng & định luật Pascal thuộc chương trình THCS.',
  },
];
