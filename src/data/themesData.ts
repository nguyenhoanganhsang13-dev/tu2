import type { StemThemeDossier } from './types';

/**
 * 3 chủ đề STEM Tiểu học đề xuất có căn cứ từ Mạng lưới YCCĐ & Kết nối đã kiểm chứng.
 * Mỗi chủ đề liên kết trực tiếp với 1 mô hình 3D tương tác trong gallery3d.
 */
export const STEM_THEMES: ReadonlyArray<StemThemeDossier> = [
  {
    id: 'STEM-01',
    code: 'Chủ đề 1',
    title: 'Mô hình Hệ sinh thái thu nhỏ & Vòng tuần hoàn nước',
    gradeBand: 'Lớp 4 (kế thừa TNXH Lớp 3)',
    duration: '3 tiết học (105 phút)',
    accent: '#16A34A',
    realWorldProblem:
      'Học sinh thường học thuộc lòng sơ đồ vòng tuần hoàn nước và chuỗi thức ăn trên tranh 2D nên khó hình dung mối liên hệ sống còn giữa ánh sáng, nguồn nước, tầng đất lọc sỏi và sinh vật. Làm thế nào chế tạo một hộp sinh thái thu nhỏ vận hành được dòng nước tuần hoàn để quan sát ngay tại lớp?',
    leadSubject: 'khoahoc',
    subjectIds: ['khoahoc', 'tnxh', 'toan', 'congnghe', 'mithuat'],
    yccdIds: [
      'TNXH-L3-01',
      'TNXH-L3-02',
      'TNXH-L2-01',
      'KH-L4-01',
      'KH-L4-02',
      'KH-L4-03',
      'TOAN-L4-01',
      'CN-L3-01',
      'MT-L3-01',
    ],
    connectionIds: ['CONN-01', 'CONN-02', 'CONN-03', 'CONN-04', 'CONN-05', 'CONN-06'],
    productName: 'Hộp mô hình Hệ sinh thái thu nhỏ 7 tầng có thác nước tuần hoàn',
    productSpecs: [
      'Kích thước khung hộp chuẩn 40 × 30 × 32 cm (1.200 cm²), chia 3 phân khu: Rừng cây 55%, Ao hồ 30%, Khoang bơm 15%.',
      'Cấu trúc 7 tầng tách lớp rõ ràng: Khung kính acrylic → Mặt trời LED & Mây mưa → Thực & động vật → Ao hồ → Địa hình đất/cát/sỏi → Bơm tuần hoàn 5V → Đế gỗ.',
      'Dòng nước bơm lên đỉnh thác chảy qua tầng sỏi cát lọc tự nhiên trở về ao hồ mà không làm rò rỉ nước sang hộp pin.',
    ],
    materials: [
      'Tấm acrylic trong 3mm hoặc bìa kính tái chế, đế gỗ / carton dày',
      'Sỏi cuội nhỏ, cát sạch, đất nặn, cây mô hình, giấy màu, bông gòn',
      'Đèn LED vàng 5V, máy bơm mini DC 5V, ống silicon, hộp 4 pin AA có công tắc',
    ],
    edpSteps: [
      {
        stepNumber: 1,
        title: 'Hỏi — Xác định vấn đề',
        pupilAction:
          'Quan sát thí nghiệm nước thấm qua đất–cát–sỏi và đặt câu hỏi: vì sao nước mưa không trôi hết đất mà nuôi được cây rừng và ao hồ?',
        evidenceOutput: 'Phiếu ghi chép 4 giai đoạn vòng tuần hoàn nước & danh mục vật liệu thấm lọc.',
      },
      {
        stepNumber: 2,
        title: 'Tưởng tượng — Đề xuất giải pháp',
        pupilAction:
          'Thảo luận nhóm phân chia tỉ lệ diện tích 55% – 30% – 15% trên tổng 1.200 cm² và chọn vị trí đặt Mặt trời LED, mây mưa, thác nước.',
        evidenceOutput: 'Bảng phân bổ diện tích Toán học & phương án chống thấm cho khoang pin.',
      },
      {
        stepNumber: 3,
        title: 'Lập kế hoạch — Vẽ thiết kế',
        pupilAction:
          'Phác thảo mặt cắt 7 tầng mô hình theo thứ tự từ dưới lên trên và phân công thành viên tạo hình sinh vật, lắp mạch bơm.',
        evidenceOutput: 'Bản vẽ phác thảo 7 tầng có chú thích kích thước và vật liệu từng lớp.',
      },
      {
        stepNumber: 4,
        title: 'Chế tạo — Lắp ráp sản phẩm',
        pupilAction:
          'Rải sỏi–cát–đất theo tầng, gắn máy bơm dẫn ống lên đỉnh suối, tạo hình cây cối – sinh vật, treo mây bông và lắp đèn LED Mặt trời.',
        evidenceOutput: 'Mô hình Hệ sinh thái thu nhỏ hoàn chỉnh trong khung bảo vệ.',
      },
      {
        stepNumber: 5,
        title: 'Thử nghiệm & Cải tiến',
        pupilAction:
          'Bật công tắc bơm thử dòng nước tuần hoàn trong 2 phút, kiểm tra độ trong của nước qua lớp lọc sỏi và điều chỉnh tốc độ dòng chảy.',
        evidenceOutput: 'Phiếu kiểm định sản phẩm và bài thuyết minh ý thức bảo vệ rừng – nguồn nước.',
      },
    ],
    rubric: [
      {
        criterion: 'Khoa học (Vòng tuần hoàn & tầng lọc)',
        levelNeed: 'Thiếu giai đoạn tuần hoàn nước hoặc trộn lẫn lớp sỏi–cát–đất.',
        levelPass: 'Thể hiện đúng 4 bước vòng tuần hoàn nước và 3 lớp địa hình.',
        levelGood: 'Giải thích mạch lạc dòng thấm lọc qua sỏi cát và chuỗi thức ăn sinh thái.',
      },
      {
        criterion: 'Toán học (Kích thước & tỉ lệ phân khu)',
        levelNeed: 'Ước lượng cảm tính, không đo diện tích.',
        levelPass: 'Đo đúng kích thước đế 40 × 30 cm và tính được tổng diện tích.',
        levelGood: 'Chia chuẩn xác 3 phân khu theo tỉ lệ % (660, 360, 180 cm²) trên bản vẽ.',
      },
      {
        criterion: 'Công nghệ & Kĩ thuật (Vận hành bơm)',
        levelNeed: 'Ống dẫn tuột hoặc nước tràn ra ngoài khay.',
        levelPass: 'Khung đứng vững, đèn LED sáng và bơm đưa nước lên thác.',
        levelGood: 'Dòng nước tuần hoàn êm, khoang điện khô ráo an toàn tuyệt đối.',
      },
      {
        criterion: 'Mĩ thuật & Bảo vệ thiên nhiên',
        levelNeed: 'Bố cục rời rạc, khó nhận biết sinh vật.',
        levelPass: 'Sinh vật, cây cối hài hòa hai vùng cạn – nước.',
        levelGood: 'Thẩm mĩ sinh động, trình bày rõ thông điệp tiết kiệm nước và giữ rừng.',
      },
    ],
    gallery3dHash: '#he-sinh-thai',
    gallery3dLabel: 'Xem mô hình 3D Hệ sinh thái (7 tầng)',
  },

  {
    id: 'STEM-02',
    code: 'Chủ đề 2',
    title: 'Thiết kế Cân thăng bằng & Thang đo khối lượng',
    gradeBand: 'Lớp 3–4 (kế thừa Toán Lớp 2)',
    duration: '3 tiết học (105 phút)',
    accent: '#D97706',
    realWorldProblem:
      'Khi học về đơn vị gam (g) và so sánh khối lượng, học sinh dễ nhầm lẫn rằng "nhiều vật nhỏ chắc chắn nặng hơn một vật to". Làm sao tự chế tạo một chiếc cân thăng bằng có bảng thang đo góc 0° và bộ quả cân chuẩn để tự tay kiểm chứng sự cân bằng?',
    leadSubject: 'toan',
    subjectIds: ['toan', 'congnghe', 'khoahoc', 'mithuat'],
    yccdIds: [
      'TOAN-L2-01',
      'TOAN-L3-01',
      'TOAN-L4-02',
      'CN-L3-02',
      'CN-L4-02',
      'KH-L5-03',
      'MT-L4-01',
    ],
    connectionIds: ['CONN-07', 'CONN-08', 'CONN-09', 'CONN-10', 'CONN-11'],
    productName: 'Cân thăng bằng gỗ 6 bộ phận kèm bộ quả cân 10g – 20g – 50g và 4 nấc đòn',
    productSpecs: [
      'Cấu trúc 6 bộ phận lắp ghép mộng âm – dương không cần ốc vít: Đế cân → Trụ đỡ & Bảng thang đo → Thanh đòn 4 khấc → Hai đĩa cân → Dây treo → Quả cân chuẩn.',
      'Mặt thang đo chia vạch góc đối xứng quanh mốc 0°, kim chỉ dao động nhạy theo chốt trục ma sát thấp.',
      'Hỗ trợ thí nghiệm thăng bằng đồng khối lượng (10g+10g+10g = 20g+10g) và đổi nấc cánh tay đòn (4, 7, 10, 13 cm).',
    ],
    materials: [
      'Gỗ ép mỏng cắt sẵn hoặc bìa mô hình cứng 4mm có khe mộng',
      'Que trục tròn (tre/kim loại nhẵn), dây dù đỏ, 2 đĩa giấy/gỗ nhẹ',
      'Bộ đai ốc hoặc túi cát chia sẵn định lượng chuẩn 10g, 20g, 50g',
      'Thước đo góc, bút màu, kẹp trượt thăng bằng hai bên thanh đòn',
    ],
    edpSteps: [
      {
        stepNumber: 1,
        title: 'Hỏi — Xác định vấn đề',
        pupilAction:
          'Dự đoán xem 3 quả 10g hay 1 quả 20g + 1 quả 10g nặng hơn rồi nhận ra cần một chiếc cân nhạy để kiểm chứng.',
        evidenceOutput: 'Bảng dự đoán ban đầu và danh sách yêu cầu của một chiếc cân chuẩn.',
      },
      {
        stepNumber: 2,
        title: 'Tưởng tượng — Đề xuất giải pháp',
        pupilAction:
          'Quan sát mối liên hệ giữa độ rộng đế cân (chống lật), chiều cao trụ (đĩa không chạm bàn) và chốt trục xoay trơn.',
        evidenceOutput: 'Lựa chọn vật liệu trục quay ít ma sát và khoảng cách 4 khấc treo đối xứng.',
      },
      {
        stepNumber: 3,
        title: 'Lập kế hoạch — Vẽ thiết kế',
        pupilAction:
          'Dùng thước đo góc chia vạch đối xứng trên bảng thang đo (mỗi vạch 5° quanh mốc 0°) và đánh dấu 4 nấc cánh tay đòn 4–7–10–13 cm.',
        evidenceOutput: 'Bản vẽ 2D mặt bảng thang đo & thanh đòn đối xứng.',
      },
      {
        stepNumber: 4,
        title: 'Chế tạo — Lắp ráp sản phẩm',
        pupilAction:
          'Lắp khe mộng đế – trụ, luồn trục quay gắn thanh đòn và kim chỉ, treo hai đĩa cân thẳng đứng bằng dây chữ V.',
        evidenceOutput: 'Cân thăng bằng hoàn chỉnh kèm 2 kẹp trượt hiệu chỉnh mốc 0°.',
      },
      {
        stepNumber: 5,
        title: 'Thử nghiệm & Cải tiến',
        pupilAction:
          'Chỉnh kẹp trượt để kim chỉ đúng 0° khi không tải; thử cân 30g hai bên và thử bài toán 50g (nấc 1) đối trọng 20g (nấc 3).',
        evidenceOutput: 'Bảng ghi kết quả 3 lần cân thử nghiệm và độ lệch kim chỉ.',
      },
    ],
    rubric: [
      {
        criterion: 'Toán học (Đo gam & chia vạch đối xứng)',
        levelNeed: 'Cộng sai tổng khối lượng quả cân hoặc vạch chia lệch bên.',
        levelPass: 'Đọc đúng gam và chia được mốc 0° đối xứng hai phía.',
        levelGood: 'Giải thích đúng các cặp tổng bằng nhau và quy luật đổi nấc đòn bẩy.',
      },
      {
        criterion: 'Kĩ thuật & Công nghệ (Lắp ghép & trục quay)',
        levelNeed: 'Cân nghiêng đổ khi đặt vật hoặc trục kẹt cứng.',
        levelPass: 'Đế đứng vững, thanh đòn dao động khi đặt quả 10g.',
        levelGood: 'Kim chỉ tự hồi về đúng mốc 0° khi cân rỗng, dao động nhạy và êm.',
      },
      {
        criterion: 'Khoa học (Khám phá cân bằng đòn)',
        levelNeed: 'Chưa giải thích được vì sao thanh nghiêng khi đổi khấc treo.',
        levelPass: 'Nhận biết được vật xa trục hơn thì tạo lực kéo mạnh hơn.',
        levelGood: 'Thực hiện thành công cân bằng chéo (50g × 4 cm = 20g × 10 cm).',
      },
      {
        criterion: 'Mĩ thuật (Trình bày bảng thang đo)',
        levelNeed: 'Vạch chia mờ, khó quan sát từ xa.',
        levelPass: 'Vạch chia rõ, màu sắc phân biệt hai bên.',
        levelGood: 'Thang đo sắc nét, cân đẹp như dụng cụ thí nghiệm chuẩn.',
      },
    ],
    gallery3dHash: '#thang-do',
    gallery3dLabel: 'Xem mô hình 3D Cân thăng bằng (6 bộ phận)',
  },

  {
    id: 'STEM-03',
    code: 'Chủ đề 3',
    title: 'Hệ thống Tưới cây Tự động thông minh cho góc thiên nhiên lớp học',
    gradeBand: 'Lớp 5 (kế thừa CN L4 & Tin học L3–4)',
    duration: '4 tiết học (140 phút)',
    accent: '#0D9488',
    realWorldProblem:
      'Góc thiên nhiên trong lớp học thường bị khô héo mỗi dịp cuối tuần (2 ngày nghỉ) hoặc úng rễ do các bạn tưới nước quá tay không theo dõi độ ẩm đất. Làm thế nào xây dựng một hệ thống tự đo độ ẩm đất và tự động tưới lượng nước vừa đủ bằng nguồn pin 6V an toàn?',
    leadSubject: 'congnghe',
    subjectIds: ['congnghe', 'khoahoc', 'tinhoc', 'toan', 'mithuat'],
    yccdIds: [
      'KH-L4-02',
      'KH-L5-01',
      'KH-L5-02',
      'CN-L4-01',
      'CN-L5-01',
      'TH-L3-01',
      'TH-L5-01',
      'TH-L5-02',
      'TOAN-L5-01',
      'MT-L5-01',
    ],
    connectionIds: ['CONN-12', 'CONN-13', 'CONN-14', 'CONN-15', 'CONN-16'],
    productName: 'Mô hình Tưới cây Tự động 7 bộ phận sử dụng nguồn pin 6V an toàn',
    productSpecs: [
      '7 bộ phận liên kết khép kín: Chậu cây → Cảm biến ẩm → Bình nước 500 ml → Máy bơm chìm 5V → Ống nhỏ giọt → Bo điều khiển & Rơ-le → Khay 4 pin AA (6V).',
      'Lập trình/thiết lập ngưỡng trễ thông minh: bật bơm khi độ ẩm < 35%, ngắt bơm khi đạt 65% để nước thấm đều vùng rễ và tránh bật tắt liên tục.',
      'Khoang pin 6V và bo mạch đặt tách biệt trên khay khô ráo, có công tắc tổng và nhãn cảnh báo an toàn điện cho học sinh.',
    ],
    materials: [
      'Chậu cây sen đá/cây xanh nhỏ + đất hữu cơ tơi xốp, bình trụ trong 500 ml chia vạch ml',
      'Cảm biến độ ẩm đất, module rơ-le / bo mạch điều khiển trực quan (Micro:bit hoặc Arduino)',
      'Máy bơm chìm mini DC 5V, ống silicon nhỏ giọt, hộp 4 pin AA (6V) có công tắc',
      'Decal chia vạch ml, nhãn màu phân vùng khô – ướt an toàn',
    ],
    edpSteps: [
      {
        stepNumber: 1,
        title: 'Hỏi — Xác định vấn đề',
        pupilAction:
          'Khảo sát độ ẩm đất của chậu cây góc lớp sau 2 ngày không tưới và xác định các yêu cầu: tự bơm khi khô, tự tắt khi đủ ẩm, dùng pin ≤ 6V an toàn.',
        evidenceOutput: 'Bảng yêu cầu kĩ thuật & giới hạn an toàn điện (chỉ dùng pin 6V).',
      },
      {
        stepNumber: 2,
        title: 'Tưởng tượng — Đề xuất giải pháp',
        pupilAction:
          'Xây dựng lưu đồ rẽ nhánh Nếu–Thì bằng ngôn ngữ tự nhiên (Nếu độ ẩm < 35% thì bật bơm; Nếu ≥ 65% hoặc bình < 50 ml thì tắt bơm).',
        evidenceOutput: 'Lưu đồ thuật toán điều khiển có bảo vệ chống chạy khô.',
      },
      {
        stepNumber: 3,
        title: 'Lập kế hoạch — Vẽ thiết kế',
        pupilAction:
          'Vẽ sơ đồ 7 bộ phận: tách biệt rõ vùng ướt (chậu cây, bình nước, bơm) và vùng khô (bo điều khiển, khay 4 pin AA).',
        evidenceOutput: 'Sơ đồ đấu nối mạch điện 6V và bố trí ống nhỏ giọt.',
      },
      {
        stepNumber: 4,
        title: 'Chế tạo — Lắp ráp & Lập trình',
        pupilAction:
          'Cắm cảm biến vào vùng rễ, lắp bơm vào bình 500 ml, nối dây qua rơ-le, nạp khối lệnh rẽ nhánh và dán vạch chia ml.',
        evidenceOutput: 'Hệ thống tưới cây tự động hoàn chỉnh có công tắc ngắt an toàn.',
      },
      {
        stepNumber: 5,
        title: 'Thử nghiệm & Cải tiến',
        pupilAction:
          'Thử rút cảm biến (mô phỏng đất khô 20%) xem bơm chạy, cắm vào đất ẩm (70%) xem bơm tự ngắt; đo lượng nước tiêu thụ (ml) trên bình chia vạch.',
        evidenceOutput: 'Nhật ký kiểm thử 3 kịch bản (Đất khô / Đủ ẩm / Cạn bình nước).',
      },
    ],
    rubric: [
      {
        criterion: 'Khoa học & Công nghệ (Mạch 6V & an toàn)',
        levelNeed: 'Đấu sai cực pin hoặc để hở dây gần nước.',
        levelPass: 'Mạch chạy bằng pin 6V, công tắc đóng ngắt được bơm.',
        levelGood: 'Khoang điện tách biệt sạch gọn, vòi nhỏ giọt thấm đều không tràn chậu.',
      },
      {
        criterion: 'Tin học (Logic rẽ nhánh & kiểm thử)',
        levelNeed: 'Bơm chạy liên tục không tự ngắt theo cảm biến.',
        levelPass: 'Thực hiện được điều kiện bật bơm khi đất khô và tắt khi đủ ẩm.',
        levelGood: 'Có khoảng trễ ổn định (35%–65%) và điều kiện ngắt khi mực nước thấp.',
      },
      {
        criterion: 'Toán học (Đo ngưỡng % & thể tích ml)',
        levelNeed: 'Không đọc được lượng nước đã bơm ra khỏi bình.',
        levelPass: 'Đọc được độ ẩm % và vạch ml trước/sau khi tưới.',
        levelGood: 'Tính đúng thể tích nước mỗi lần tưới và dự báo số ngày bình 500 ml hoạt động.',
      },
      {
        criterion: 'Mĩ thuật & Thẩm mĩ lớp học',
        levelNeed: 'Dây nối rối, thiếu nhãn nhận diện.',
        levelPass: 'Bố trí gọn trên bàn, có nhãn tên các bộ phận.',
        levelGood: 'Thiết kế đẹp mắt, có nhãn cảnh báo khu vực an toàn điện dễ hiểu.',
      },
    ],
    gallery3dHash: '#tuoi-cay',
    gallery3dLabel: 'Xem mô hình 3D Tưới cây tự động (7 bộ phận)',
  },
];
