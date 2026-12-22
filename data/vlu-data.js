// Dữ liệu học phần 71MECA30023 - Cơ học Vật liệu (Đại học Văn Lang - VLU)
// Gồm 7 chương trọng tâm: Chương 1, 2, 3, 7, 9, 10, 11 (Lý thuyết, Tóm tắt & Bài tập mẫu)
// Tuân thủ tuyệt đối AGENTS.md: chỉ dùng dấu trừ ASCII '-' và dấu chấm '.'

window.VLU_DATA = {
  id: 'vlu',
  title: 'Vật Liệu VLU',
  fullTitle: 'Cơ Học Vật Liệu (71MECA30023 - VLU)',
  author: 'GV: ThS. Ngô Thị Hoa • ĐH Văn Lang (Ch. 1, 2, 3, 7, 9, 10, 11)',
  chapters: [
    {
      id: 'ch01',
      number: 'Chương 1',
      part: 'Phần I: Tĩnh học vật rắn',
      title: 'Các khái niệm cơ bản, hệ tiên đề tĩnh học',
      pages: '49 slide VLU',
      svgId: 'vlu-01',
      coreSummary: [
        'Vật rắn tuyệt đối có khoảng cách giữa 2 điểm bất kỳ luôn không đổi; lực xác định bởi 3 yếu tố: điểm đặt, phương chiều và cường độ.',
        '6 tiên đề tĩnh học: (1) Hai lực cân bằng; (2) Thêm/bớt hệ lực cân bằng (trượt lực dọc đường tác dụng); (3) Hình bình hành lực; (4) Lực tương hỗ; (5) Hóa rắn; (6) Giải phóng liên kết.',
        '5 loại liên kết phẳng: Tựa (1 phản lực N vuông góc mặt tựa), Gối di động (1 phản lực vuông góc phương trượt), Gối cố định/bản lề (2 thành phần X, Y), Ngàm phẳng (3 thành phần X, Y, M), Dây/thanh mảnh (1 lực dọc thanh S).'
      ],
      realWorldTitle: 'Giải phóng liên kết dầm, khung và kết cấu máy',
      realWorldCaption: 'Tiên đề 6 cho phép thay gối cố định bằng (XA, YA), gối di động bằng NB và ngàm bằng (XA, YA, MA) để biến vật chịu liên kết thành vật tự do cân bằng.',
      theorySections: [
        { heading: '1. Lực, mômen lực và ngẫu lực', body: 'Tác dụng làm quay vật của lực F đối với tâm O đo bằng mômen m_O(F) = +/- F . d (dương khi quay ngược chiều kim đồng hồ). Ngẫu lực là hệ 2 lực song song, cùng độ lớn, ngược chiều, không cùng đường tác dụng; ngẫu lực không có hợp lực mà chỉ gây quay.' },
        { heading: '2. Hệ 6 tiên đề tĩnh học & Quy đổi tải phân bố', body: 'Tiên đề 1-6 là nền tảng lập phương trình cân bằng. Tải phân bố đều cường độ q trên đoạn L được quy đổi về hợp lực Q = q . L đặt tại trung điểm đoạn phân bố (xC = L/2).' },
        { heading: '3. Liên kết và nguyên tắc đặt phản lực liên kết', body: 'Phản lực liên kết luôn đặt tại điểm tiếp xúc, cùng phương và ngược chiều với chuyển động bị cản trở. Với gối di động, cố định hay ngàm, ta giả thiết chiều ban đầu; nếu giải ra giá trị âm thì kết luận chiều thực tế ngược lại.' }
      ],
      formulas: [
        { label: 'Mômen của lực đối với tâm O', latex: 'm_O(\\vec{F}) = \\pm F . d = \\pm F . r . \\sin\\alpha', note: 'd là cánh tay đòn vuông góc từ O tới đường tác dụng của F' },
        { label: 'Phản lực toàn phần tại gối cố định', latex: 'R_O = \\sqrt{X_O^2 + Y_O^2}', note: 'Tổng hợp từ 2 thành phần vuông góc X_O và Y_O' },
        { label: 'Quy đổi tải phân bố đều q', latex: 'Q = q . L \\quad (\\text{đặt tại } x_C = L/2)', note: 'Chỉ dùng khi tính phản lực toàn hệ, không quy đổi gộp khi cắt đoạn nội lực' }
      ],
      commonMistakes: [
        'Nhầm lẫn số thành phần phản lực: gối di động chỉ có 1 ẩn, gối cố định có 2 ẩn, ngàm phẳng có 3 ẩn (X, Y, M).',
        'Khi giải ra phản lực âm (-) lại nghĩ tính sai; thực tế chỉ cần kết luận chiều thực tế ngược chiều giả thiết.'
      ],
      bookNote: 'Tài liệu VLU Chương 1 (49 slide): Nắm chắc 5 sơ đồ giải phóng liên kết chuẩn trước khi sang Chương 2.'
    },
    {
      id: 'ch02',
      number: 'Chương 2',
      part: 'Phần I: Tĩnh học vật rắn',
      title: 'Hệ lực phẳng và điều kiện cân bằng vật rắn',
      pages: '25 slide VLU',
      svgId: 'vlu-02',
      coreSummary: [
        'Hệ lực phẳng đặc trưng bởi Vec-tơ chính R = sum(Fk) và Mômen chính m_O = sum(m_O(Fk)).',
        'Hệ lực đồng quy: tìm hợp lực bằng định lý cosin/sin hoặc phương pháp hình chiếu giải tích Rx, Ry.',
        '3 dạng phương trình cân bằng phẳng tương đương: Dạng 1 (sum Fx = 0, sum Fy = 0, sum m_O = 0); Dạng 2 (sum Fx = 0, sum m_A = 0, sum m_B = 0); Dạng 3 (sum m_A = sum m_B = sum m_C = 0).',
        'Quy trình 4 bước giải bài toán tĩnh học: (1) Giải phóng liên kết -> (2) Lập phương trình cân bằng -> (3) Giải ẩn & kiểm tra -> (4) Kết luận chiều.'
      ],
      realWorldTitle: 'Tính phản lực gối đỡ dầm chịu lực xiên & cần trục quay',
      realWorldCaption: 'Chiếu lực xiên F nghiêng góc alpha thành Fx = F.cos(alpha) và Fy = F.sin(alpha), chọn tâm mômen tại gối cố định A để giải trực tiếp phản lực gối B.',
      theorySections: [
        { heading: '1. Thu gọn hệ lực đồng quy và hệ lực bất kỳ', body: 'Với hệ lực đồng quy, hình chiếu hợp lực trên mỗi trục bằng tổng đại số hình chiếu các lực thành phần. Với hệ lực phẳng bất kỳ, dời song song một lực về tâm O phải bổ sung ngẫu lực có mômen bằng mômen của lực đó đối với tâm O.' },
        { heading: '2. Điều kiện cân bằng và 3 dạng phương trình', body: 'Hệ lực phẳng cân bằng khi và chỉ khi R = 0 và m_O = 0. Ta có thể chọn linh hoạt Dạng 1, Dạng 2 (AB không vuông góc trục chiếu x) hoặc Dạng 3 (A, B, C không thẳng hàng) để mỗi phương trình chỉ chứa ít ẩn nhất.' }
      ],
      formulas: [
        { label: 'Hợp lực 2 lực đồng quy góc alpha', latex: 'R = \\sqrt{F_1^2 + F_2^2 + 2 F_1 F_2 \\cos\\alpha}', note: 'Trong tam giác lực góc đối diện R là (180 độ - alpha)' },
        { label: 'Hợp lực theo phương pháp hình chiếu', latex: 'R_x = \\sum F_{kx}; \\quad R_y = \\sum F_{ky}; \\quad R = \\sqrt{R_x^2 + R_y^2}', note: 'Áp dụng nhanh cho hệ từ 3 lực trở lên' },
        { label: 'Phương trình cân bằng Dạng 1', latex: '\\sum F_x = 0; \\qquad \\sum F_y = 0; \\qquad \\sum m_O(\\vec{F}_k) = 0', note: 'Luôn kiểm chứng độc lập bằng phương trình mômen tại gối thứ hai' }
      ],
      commonMistakes: [
        'Quên dấu trừ khi chiếu lực ngược chiều dương trục tọa độ hoặc quên cánh tay đòn vuông góc khi lấy mômen.',
        'Áp dụng Dạng 2 khi đường thẳng nối 2 tâm A, B vuông góc với trục chiếu x (làm hệ phương trình phụ thuộc tuyến tính).'
      ],
      bookNote: 'Tài liệu VLU Chương 2 (25 slide): Xem kỹ Ví dụ dầm chịu lực xiên (Slide 21) và cần trục quay ABC (Slide 22).'
    },
    {
      id: 'ch03',
      number: 'Chương 3',
      part: 'Phần I: Tĩnh học vật rắn',
      title: 'Ma sát (Ma sát trượt & Ma sát lăn)',
      pages: '19 slide VLU',
      svgId: 'vlu-03',
      coreSummary: [
        'Lực ma sát trượt tĩnh có giá trị từ 0 đến F_gh = mu_s . N (chỉ đạt mu_s . N khi vật chớm trượt).',
        'Điều kiện để vật không trượt: |F_ms| <= mu_s . N. Trên mặt phẳng nghiêng góc theta không ngoại lực: tan(theta) <= mu_s.',
        'Ma sát trượt động F_d = mu_d . N (với mu_d < mu_s). Ma sát lăn sinh ngẫu cản M_can = k . N <= k_gh . N (k có đơn vị chiều dài).'
      ],
      realWorldTitle: 'Cân bằng vật trên mặt nghiêng, thang tựa tường & bánh xe lăn',
      realWorldCaption: 'Tách từng vật tự do, xác định phản lực pháp tuyến N và lực ma sát F_ms từ phương trình cân bằng rồi so sánh với giới hạn Coulomb F_gh = mu_s . N.',
      theorySections: [
        { heading: '1. Ma sát trượt tĩnh và ma sát trượt động', body: 'Khi hai bề mặt đứng yên tương đối, ma sát tĩnh cân bằng với ngoại lực kéo cho đến khi đạt giới hạn F_gh = mu_s . N (vật chớm trượt). Khi đã trượt, lực ma sát chuyển sang ma sát động F_d = mu_d . N và không phụ thuộc diện tích tiếp xúc.' },
        { heading: '2. Ma sát lăn và điều kiện không lăn', body: 'Do biến dạng đàn hồi của nền, phản lực pháp tuyến N dịch lên phía trước một đoạn k, tạo ngẫu cản lăn k . N cân bằng với ngẫu lực kéo Q . R. Vật bắt đầu lăn khi Q . R > k_gh . N (trên mặt nghiêng góc theta: tan(theta) > k / R).' }
      ],
      formulas: [
        { label: 'Điều kiện không trượt (Coulomb)', latex: '|F_{\\text{ms}}| \\le F_{\\text{gh}} = \\mu_s . N', note: 'Giải F_ms từ cân bằng trước rồi mới so sánh với F_gh' },
        { label: 'Góc nghiêng tối đa không trượt', latex: '\\tan\\theta \\le \\mu_s \\implies \\theta_{\\max} = \\arctan(\\mu_s)', note: 'Áp dụng khi vật chỉ chịu trọng lực trên mặt nghiêng' },
        { label: 'Điều kiện không lăn (ma sát lăn)', latex: 'Q . R \\le k_{\\text{gh}} . N', note: 'k_gh là hệ số ma sát lăn (thứ nguyên chiều dài)' }
      ],
      commonMistakes: [
        'Tự ý gán F_ms = mu_s . N ngay từ đầu trong khi vật chưa ở trạng thái chớm trượt.',
        'Nhầm thứ nguyên của hệ số ma sát lăn k (có đơn vị chiều dài cm/m, khác với hệ số ma sát trượt mu không thứ nguyên).'
      ],
      bookNote: 'Tài liệu VLU Chương 3 (19 slide): Luyện kỹ Ví dụ 1 (mặt nghiêng), Ví dụ 2 (2 vật nối dây qua ròng rọc) và bài toán thang tựa tường.'
    },
    {
      id: 'ch07',
      number: 'Chương 7',
      part: 'Phần II: Sức bền vật liệu',
      title: 'Lý thuyết nội lực & Biểu đồ nội lực',
      pages: '30 slide VLU',
      svgId: 'vlu-07',
      coreSummary: [
        'Phương pháp mặt cắt: cắt thanh tại vị trí cần khảo sát, xét cân bằng một phần (trái hoặc phải) để tìm 6 thành phần nội lực (Nz, Qx, Qy, Mx, My, Mz).',
        'Quy ước dấu bài toán phẳng (yz): Nz > 0 (kéo, hướng ra ngoài mặt cắt), Qy > 0 (làm quay đoạn thanh thuận KĐH), Mx > 0 (căng thớ dưới).',
        'Liên hệ vi phân: dQy/dz = -q(z), dMx/dz = Qy(z). Biểu đồ Nz, Qy vẽ dương phía trên; biểu đồ Mx vẽ về phía thớ căng (parabol lõm hứng chiều tải q).'
      ],
      realWorldTitle: 'Xác định mặt cắt nguy hiểm trên dầm chịu lực tổng quát',
      realWorldCaption: 'Vẽ đồng bộ 3 tầng: sơ đồ tải trọng -> biểu đồ lực cắt Qy (có bước nhảy tại lực tập trung P) -> biểu đồ mômen uốn Mx (đạt cực trị tại Qy = 0).',
      theorySections: [
        { heading: '1. Nội lực, ứng suất và phương pháp mặt cắt', body: 'Nội lực là độ tăng lực liên kết chống biến dạng khi vật chịu ngoại lực. Trên mặt cắt ngang đặt hệ trục Oxyz (z dọc trục thanh), hợp lực R và mômen M phân tích thành 6 thành phần nội lực.' },
        { heading: '2. Liên hệ vi phân & Quy tắc vẽ biểu đồ nhanh', body: 'Trên đoạn không tải phân bố (q = 0): Qy là hằng số (đường ngang), Mx là hàm bậc nhất (đường thẳng). Trên đoạn có tải phân bố đều q: Qy là bậc nhất (đường xiên), Mx là parabol bậc 2 lõm hứng chiều mũi tên tải q.' }
      ],
      formulas: [
        { label: 'Liên hệ vi phân q(z) - Qy(z) - Mx(z)', latex: '\\frac{dQ_y}{dz} = -q(z); \\qquad \\frac{dM_x}{dz} = Q_y(z)', note: 'Tại nơi Qy đổi dấu (Qy = 0) thì Mx đạt cực trị địa phương' },
        { label: 'Phương trình cân bằng mặt cắt phẳng', latex: '\\sum Z = 0 \\Rightarrow N_z; \\quad \\sum Y = 0 \\Rightarrow Q_y; \\quad \\sum M_O = 0 \\Rightarrow M_x', note: 'Chọn xét phần trái hoặc phải ít lực hơn để tính nhanh' }
      ],
      commonMistakes: [
        'Vẽ ngược phía căng của biểu đồ Mx hoặc vẽ parabol lồi thay vì lõm hứng mũi tên tải trọng q.',
        'Quên bước nhảy bằng P trên biểu đồ Qy tại lực tập trung hoặc bước nhảy bằng M0 trên biểu đồ Mx tại ngẫu lực.'
      ],
      bookNote: 'Tài liệu VLU Chương 7 (30 slide): Nền tảng trực tiếp để làm đúng Câu c trong đề thi Uốn phẳng.'
    },
    {
      id: 'ch09',
      number: 'Chương 9',
      part: 'Phần II: Sức bền vật liệu',
      title: 'Đặc trưng hình học của mặt cắt ngang',
      pages: '25 slide VLU',
      svgId: 'vlu-09',
      coreSummary: [
        'Trọng tâm C(xC, yC) của mặt cắt ghép tính bằng trung bình có trọng số diện tích: xC = sum(xi.Ai)/sum(Ai), yC = sum(yi.Ai)/sum(Ai).',
        'Công thức chuyển trục song song (Steiner - Huygens): Ix = sum(Ix0 + Ai.(yi - yC)^2), Iy = sum(Iy0 + Ai.(xi - xC)^2).',
        'Mặt cắt có trục đối xứng thì Ixy = 0 (hệ Cxy là hệ trục quán tính chính trung tâm). Với mặt cắt bất đối xứng (như chữ L) cần tính Ixy và xoay trục theo tan(2 alpha0) = -2 Ixy / (Ix - Iy).'
      ],
      realWorldTitle: 'Tính trọng tâm C và mômen quán tính Ix cho mặt cắt chữ T, I, L',
      realWorldCaption: 'Chia mặt cắt phức tạp thành các hình chữ nhật cơ bản, lập bảng (xi, yi, Ai) rồi dời trục về hệ trục chính trung tâm Cxy.',
      theorySections: [
        { heading: '1. Mômen tĩnh và cách xác định trọng tâm', body: 'Mômen tĩnh đối với trục trung tâm đi qua trọng tâm luôn bằng 0. Để tìm trọng tâm mặt cắt ghép (chữ T, I, L, hộp), chọn hệ trục gốc ban đầu x0Oy0 rồi cộng tổng đại số mômen tĩnh từng hình cơ bản.' },
        { heading: '2. Mômen quán tính, chuyển trục song song & xoay trục', body: 'Các giá trị Ix, Iy, Ip luôn dương (đơn vị cm^4), riêng Ixy có thể âm, dương hoặc bằng 0. Khi xoay trục một góc alpha0 sao cho Iuv = 0, ta nhận được hai mômen quán tính chính cực trị Imax và Imin.' }
      ],
      formulas: [
        { label: 'Tọa độ trọng tâm mặt cắt ghép', latex: 'x_C = \\frac{\\sum x_i . A_i}{\\sum A_i}; \\qquad y_C = \\frac{\\sum y_i . A_i}{\\sum A_i}', note: 'Đơn vị chiều dài dùng chuẩn cm' },
        { label: 'Chuyển trục song song (Steiner - Huygens)', latex: 'I_x = \\sum\\left(I_{x0}^{(i)} + A_i (y_i - y_C)^2\\right)', note: 'Hình chữ nhật có Ix0 = b.h^3/12, Iy0 = h.b^3/12' },
        { label: 'Xoay trục chính (khi Ixy khác 0)', latex: '\\tan(2\\alpha_0) = \\frac{-2 I_{xy}}{I_x - I_y}; \\quad I_{\\max,\\min} = \\frac{I_x + I_y}{2} \\pm \\sqrt{\\left(\\frac{I_x - I_y}{2}\\right)^2 + I_{xy}^2}', note: 'Áp dụng cho mặt cắt chữ L hoặc hình không đối xứng' }
      ],
      commonMistakes: [
        'Đổi nhầm vai trò b và h trong công thức b.h^3/12 (luôn nhớ: cạnh SONG SONG trục đang tính mũ 1, cạnh VUÔNG GÓC trục mũ 3).',
        'Quên bình phương khoảng cách dời trục (yi - yC)^2 hoặc cộng nhầm đơn vị mm với cm.'
      ],
      bookNote: 'Tài liệu VLU Chương 9 (25 slide): Xem quy trình 5 bước tính MMQTCTT ở Slide 21-23.'
    },
    {
      id: 'ch10',
      number: 'Chương 10',
      part: 'Phần II: Sức bền vật liệu',
      title: 'Xoắn thuần túy thanh tròn',
      pages: '21 slide VLU',
      svgId: 'vlu-10',
      coreSummary: [
        'Thanh tròn xoắn thuần túy chỉ có 1 nội lực là mômen xoắn Mz (dương khi nhìn từ ngoài vào mặt cắt thấy quay thuận KĐH).',
        'Quy đổi công suất W (kW) và tốc độ quay n (vòng/phút): M0 = 9550 . W / n (N.m).',
        'Kiểm tra đồng thời 2 điều kiện: Bền tau_max = |Mz|/Wp <= [tau] (Wp ~ 0.2 D^3) và Cứng theta_max = |Mz|/(G.Ip) <= [theta] (Ip ~ 0.1 D^4).'
      ],
      realWorldTitle: 'Trục bậc truyền động chịu nhiều ngẫu lực xoắn',
      realWorldCaption: 'Vẽ biểu đồ Mz từng đoạn, tính riêng tau_max và góc xoắn phi trên từng đoạn có đường kính D1, D2 khác nhau.',
      theorySections: [
        { heading: '1. Biểu đồ Mz & Quy đổi công suất - vòng quay', body: 'Dùng phương pháp mặt cắt xét từ đầu tự do về ngàm để vẽ biểu đồ Mz. Với trục nối động cơ công suất W (kW) quay n vòng/phút, mômen xoắn ngoại lực là M0 = 9550 . W / n (N.m).' },
        { heading: '2. Ứng suất tiếp, biến dạng góc & 3 bài toán cơ bản', body: 'Ứng suất tiếp cực đại tại mép ngoài chu vi: tau_max = |Mz| / Wp. Góc xoắn toàn phần của trục bậc bằng tổng đại số góc xoắn từng đoạn: phi = sum(Mzi . li / (G . Ipi)). Khi chọn đường kính D phải lấy giá trị lớn hơn giữa điều kiện bền và điều kiện cứng.' }
      ],
      formulas: [
        { label: 'Công thức quy đổi công suất & vòng quay', latex: 'M_0 = 9550 . \\frac{W\\text{ (kW)}}{n\\text{ (vg/ph)}}\\text{ (N.m)}', note: 'Nếu W tính bằng mã lực (HP/CV) thay 9550 bằng 7162' },
        { label: 'Điều kiện bền xoắn (thanh tròn đặc & vành khăn)', latex: '\\tau_{\\max} = \\frac{|M_z|_{\\max}}{W_p} \\le [\\tau]; \\quad W_p \\approx 0.2 D^3\\text{ (đặc)},\\; 0.2 D^3(1 - \\eta^4)\\text{ (rỗng)}', note: 'Đổi Mz từ kN.m sang kN.cm bằng cách nhân 100' },
        { label: 'Điều kiện cứng & Góc xoắn tổng phi', latex: '\\theta_{\\max} = \\frac{|M_z|_{\\max}}{G . I_p} \\le [\\theta]; \\qquad \\varphi = \\sum \\frac{M_{zi} . l_i}{G . I_{pi}}', note: 'Đổi [theta] từ độ/m sang rad/m bằng cách nhân pi/180' }
      ],
      commonMistakes: [
        'Quên nhân 100 khi đổi Mz từ kN.m sang kN.cm làm ứng suất nhỏ hơn 100 lần.',
        'So sánh trực tiếp rad/cm với độ/m mà chưa quy đổi về cùng đơn vị rad/m (1 rad/cm = 100 rad/m).'
      ],
      bookNote: 'Tài liệu VLU Chương 10 (21 slide): Xem Bài tập áp dụng trục bậc ở Slide 16-21 và Bài 1 trong tab Bài đã giải.'
    },
    {
      id: 'ch11',
      number: 'Chương 11',
      part: 'Phần II: Sức bền vật liệu',
      title: 'Uốn phẳng thanh thẳng',
      pages: '55 slide VLU',
      svgId: 'vlu-11',
      coreSummary: [
        'Uốn thuần túy chỉ có Mx = const; uốn ngang phẳng có đồng thời Mx và Qy.',
        'Ứng suất pháp sigma_z = +/- (|Mx|/Ix) . y đạt cực đại ở 2 biên trên/dưới. Vật liệu giòn kiểm tra riêng kéo [sigma]_k và nén [sigma]_n.',
        'Ứng suất tiếp Zurapski tau_zy = (Qy . Sx_c) / (Ix . b_c) đạt cực đại tại ĐTH và có bước nhảy tại điểm K tiếp giáp cánh-bụng (kiểm tra thêm Thuyết bền 3 & Thuyết bền 4).'
      ],
      realWorldTitle: 'Kiểm tra bền 3 vị trí & Chọn thép chữ I cho dầm chịu uốn',
      realWorldCaption: 'Kiểm tra đồng thời: (1) biên trên/dưới chịu ứng suất pháp cực đại; (2) đường trung hòa chịu ứng suất tiếp cực đại; (3) điểm K tiếp giáp cánh-bụng.',
      theorySections: [
        { heading: '1. Ứng suất pháp trong uốn thuần túy & uốn ngang', body: 'Đường trung hòa luôn đi qua trọng tâm mặt cắt ngang. Tại điểm bất kỳ cách ĐTH đoạn y, ứng suất pháp là sigma_z = +/- (|Mx| / Ix) . y (dấu + ở phía thớ căng, dấu - ở phía thớ nén).' },
        { heading: '2. Ứng suất tiếp Zurapski & Phân bố trên mặt cắt chữ nhật, tròn, I', body: 'Công thức Zurapski: tau_zy = (Qy . Sx_c) / (Ix . b_c). Hình chữ nhật: tau_max = 3 Qy / (2A); hình tròn: tau_max = 4 Qy / (3A). Trên mặt cắt chữ I hoặc T, bề rộng b_c đổi đột ngột từ cánh sang bụng tạo bước nhảy ứng suất tiếp tại điểm K.' },
        { heading: '3. Ba bài toán cơ bản & Kiểm tra bền điểm K', body: 'Gồm (1) Kiểm tra bền; (2) Chọn kích thước mặt cắt Wx >= |Mx|max / [sigma] (tra bảng thép chữ I); (3) Định tải trọng cho phép [M], [P]. Tại điểm K (có đồng thời sigma_K và tau_K lớn), kiểm tra theo Thuyết bền 3 hoặc Thuyết bền 4.' }
      ],
      formulas: [
        { label: 'Điều kiện bền ứng suất pháp (biên kéo & nén)', latex: '\\sigma_{\\max} = \\frac{|M_x|}{I_x} . y_k^{\\max} \\le [\\sigma]_k; \\qquad |\\sigma_{\\min}| = \\frac{|M_x|}{I_x} . y_n^{\\max} \\le [\\sigma]_n', note: 'Đổi Mx (kN.m) sang kN.cm bằng cách nhân 100' },
        { label: 'Điều kiện bền cắt tại ĐTH (Zurapski)', latex: '\\tau_{\\max} = \\frac{|Q_y|_{\\max} . S_x^{\\max}}{I_x . b_c} \\le [\\tau]', note: 'Sx là mômen tĩnh của phần tiết diện nằm 1 phía ĐTH' },
        { label: 'Kiểm tra bền điểm K (Thuyết bền 3 & 4)', latex: '\\sigma_{t3} = \\sqrt{\\sigma_K^2 + 4\\tau_K^2} \\le [\\sigma]; \\qquad \\sigma_{t4} = \\sqrt{\\sigma_K^2 + 3\\tau_K^2} \\le [\\sigma]', note: 'Áp dụng cho dầm vật liệu dẻo mặt cắt chữ I, T tại tiếp giáp cánh-bụng' }
      ],
      commonMistakes: [
        'Lấy nhầm y_k và y_n khi Mx < 0 (lúc đó thớ TRÊN bị căng chịu kéo, thớ DƯỚI chịu nén).',
        'Quên đổi đơn vị kN.m -> kN.cm hoặc ghi nhầm đơn vị ứng suất thành kN/cm^3 (đúng phải là kN/cm^2).'
      ],
      bookNote: 'Tài liệu VLU Chương 11 (55 slide): Trọng tâm lớn nhất của bài thi cuối kỳ (xem thêm Bài 2 Đề 3 ở tab Bài đã giải).'
    }
  ]
};

// Bài tập mẫu trích 100% từ 7 chương slide VLU (Chương 1, 2, 3, 7, 9, 10, 11)
window.VLU_EXAMPLES = [
  {
    id: 'vlu-ex-01',
    chapter: 'ch02',
    chapterLabel: 'Chương 2: Hệ lực phẳng',
    bookPage: 'Slide 6',
    pageStart: 0,
    pageEnd: 0,
    title: 'Ví dụ Ch.2 (Slide 6): Tìm hợp lực của hai lực đồng quy bằng định lý cosin & sin',
    problem: 'Cho hai lực đồng quy $F_1 = 1\\text{ N}$ và $F_2 = 2\\text{ N}$, góc hợp bởi hai lực là $60^\\circ$. Hãy tìm trị số hợp lực $R$ và góc $\\alpha$ hợp bởi hợp lực $R$ với lực $F_1$.',
    steps: [
      { title: 'Bước 1: Áp dụng định lý cosin trong tam giác lực', body: 'Trong tam giác lực khép kín, góc đối diện cạnh $R$ bằng $180^\\circ - 60^\\circ = 120^\\circ$:', math: 'R^2 = F_1^2 + F_2^2 - 2 F_1 F_2 \\cos 120^\\circ = 1^2 + 2^2 - 2 . 1 . 2 . (-0.5) = 7 \\implies R = \\sqrt{7} \\approx 2.65\\text{ N}' },
      { title: 'Bước 2: Áp dụng định lý sin tìm phương hợp lực', body: 'Xác định góc $\\alpha$ giữa véc-tơ hợp lực $\\vec{R}$ và $\\vec{F}_1$:', math: '\\frac{F_2}{\\sin\\alpha} = \\frac{R}{\\sin 120^\\circ} \\implies \\sin\\alpha = \\frac{2 . \\sin 120^\\circ}{\\sqrt{7}} \\approx 0.6547 \\implies \\alpha \\approx 40.89^\\circ' }
    ],
    answer: 'Trị số hợp lực $R = \\sqrt{7} \\approx 2.65\\text{ N}$, hợp với lực $F_1$ một góc $\\alpha \\approx 40.89^\\circ$.'
  },
  {
    id: 'vlu-ex-02',
    chapter: 'ch02',
    chapterLabel: 'Chương 2: Hệ lực phẳng',
    bookPage: 'Slide 21',
    pageStart: 0,
    pageEnd: 0,
    title: 'Ví dụ Ch.2 (Slide 21): Tính phản lực liên kết dầm AB chịu lực xiên F nghiêng góc alpha',
    problem: 'Cho dầm $AB$ dài $l$, gối cố định tại $A$, gối di động tại $B$, chịu tác dụng của lực tập trung $F$ đặt tại điểm cách $A$ một đoạn $c$ và nghiêng với phương ngang một góc $\\alpha$. Xác định phản lực liên kết tại các gối đỡ $A$ và $B$.',
    steps: [
      { title: 'Bước 1: Giải phóng liên kết', body: 'Giải phóng gối cố định $A$ (thay bằng $X_A, Y_A$) và gối di động $B$ (thay bằng $N_B$ hướng lên vuông góc trục dầm). Chiếu lực $F$: $F_x = F\\cos\\alpha$, $F_y = F\\sin\\alpha$.' },
      { title: 'Bước 2: Viết phương trình cân bằng hình chiếu ngang', body: 'Tổng hình chiếu theo phương $Ox$ bằng 0:', math: '\\sum F_x = X_A + F\\cos\\alpha = 0 \\implies X_A = -F\\cos\\alpha' },
      { title: 'Bước 3: Lấy mômen tại A và chiếu phương đứng', body: 'Giải trực tiếp $N_B$ và $Y_A$:', math: '\\sum m_A = -c . F\\sin\\alpha + l . N_B = 0 \\implies N_B = \\frac{c}{l} F\\sin\\alpha; \\qquad Y_A = \\frac{l - c}{l} F\\sin\\alpha' }
    ],
    answer: '$X_A = -F\\cos\\alpha$ (hướng ngược chiều $F_x$), $Y_A = \\frac{l - c}{l} F\\sin\\alpha$, $N_B = \\frac{c}{l} F\\sin\\alpha$.'
  },
  {
    id: 'vlu-ex-03',
    chapter: 'ch03',
    chapterLabel: 'Chương 3: Ma sát',
    bookPage: 'Slide 11-13',
    pageStart: 0,
    pageEnd: 0,
    title: 'Ví dụ Ch.3 (Slide 11-13): Hệ 2 vật chồng lên nhau nối qua ròng rọc có ma sát',
    problem: 'Vật 1 có trọng lượng $P$ đặt trên vật 2 có trọng lượng $Q$, hai vật nối với nhau bằng dây vắt qua ròng rọc cố định (bỏ qua ma sát ròng rọc và sàn dưới vật 2). Hệ số ma sát trượt tĩnh giữa vật 1 và 2 là $f$. Tác dụng lực kéo ngang $F$ vào vật 2. Tìm lực $F$ tối đa để vật 1 không trượt trên vật 2.',
    steps: [
      { title: 'Bước 1: Cân bằng vật 1 (trên)', body: 'Các lực tác dụng lên vật 1 gồm trọng lượng $P$, phản lực $N_1$, lực căng dây $T$ và ma sát $F_{\\text{ms}}$:', math: '\\sum F_y = N_1 - P = 0 \\Rightarrow N_1 = P; \\qquad \\sum F_x = -T + F_{\\text{ms}} = 0 \\Rightarrow T = F_{\\text{ms}}' },
      { title: 'Bước 2: Cân bằng vật 2 (dưới)', body: 'Theo tiên đề 4, vật 1 tác dụng xuống vật 2 cặp phản lực $(N_1, F_{\\text{ms}})$ ngược chiều:', math: '\\sum F_x = F - T - F_{\\text{ms}} = 0 \\Rightarrow F = 2 F_{\\text{ms}} \\Rightarrow F_{\\text{ms}} = \\frac{F}{2}' },
      { title: 'Bước 3: Áp dụng điều kiện không trượt', body: 'Để vật 1 không trượt trên vật 2 thì $F_{\\text{ms}} \\le F_{\\text{gh}} = f . N_1$:', math: '\\frac{F}{2} \\le f . P \\iff F \\le 2 f P' }
    ],
    answer: 'Lực kéo tối đa để vật 1 không trượt là $F_{\\max} = 2 f P$.'
  },
  {
    id: 'vlu-ex-04',
    chapter: 'ch07',
    chapterLabel: 'Chương 7: Lý thuyết nội lực',
    bookPage: 'Slide 14-16',
    pageStart: 0,
    pageEnd: 0,
    title: 'Ví dụ Ch.7 (Slide 14-16): Xác định nội lực Nz, Qy, Mx tại mặt cắt 1-1',
    problem: 'Cho dầm $AB$ chịu tải phân bố $q = 10\\text{ kN/m}$ trên đoạn $a = 1\\text{ m}$, lực tập trung $P = 20\\text{ kN}$, ngẫu lực $M_0 = 20\\text{ kN.m}$. Biết phản lực tính được $V_A = 27.5\\text{ kN}$, $V_B = 2.5\\text{ kN}$. Xác định các thành phần nội lực tại mặt cắt 1-1 (cách gối $A$ là $1.5\\text{ m}$, cách gối $B$ là $0.5\\text{ m}$).',
    steps: [
      { title: 'Cách 1: Xét cân bằng phần bên trái mặt cắt 1-1', body: 'Hợp lực tải phân bố $Q = q . a = 10 . 1 = 10\\text{ kN}$ đặt cách mặt cắt 1-1 đoạn $1\\text{ m}$, lực $P = 20\\text{ kN}$ cách $0.5\\text{ m}$:', math: 'N_z = 0; \\quad Q_y = V_A - Q - P = 27.5 - 10 - 20 = -2.5\\text{ kN}' },
      { title: 'Tính mômen uốn Mx từ phần trái', body: 'Viết phương trình $\\sum M_O = 0$ tại trọng tâm mặt cắt 1-1:', math: 'M_x = V_A . 1.5 - P . 0.5 - Q . 1 = 27.5 . 1.5 - 20 . 0.5 - 10 = 21.25\\text{ kN.m}' },
      { title: 'Cách 2: Kiểm tra nhanh bằng phần bên phải', body: 'Xét phần phải ngắn hơn (chỉ có $V_B = 2.5\\text{ kN}$ và $M_0 = 20\\text{ kN.m}$):', math: 'Q_y = -V_B = -2.5\\text{ kN}; \\qquad M_x = M_0 + V_B . 0.5 = 20 + 2.5 . 0.5 = 21.25\\text{ kN.m}' }
    ],
    answer: 'Tại mặt cắt 1-1: $N_z = 0$, $Q_y = -2.5\\text{ kN}$, $M_x = 21.25\\text{ kN.m}$ (cả hai cách xét trái/phải khớp tuyệt đối).'
  },
  {
    id: 'vlu-ex-05',
    chapter: 'ch09',
    chapterLabel: 'Chương 9: Đặc trưng hình học',
    bookPage: 'Slide 20-23',
    pageStart: 0,
    pageEnd: 0,
    title: 'Ví dụ Ch.9 (Mặt cắt chữ T): Tìm trọng tâm C và mômen quán tính chính Ix, Iy',
    problem: 'Cho mặt cắt ngang chữ T gồm bản cánh trên kích thước $b_1 = 120\\text{ cm}, h_1 = 20\\text{ cm}$ và bản bụng dưới kích thước $b_2 = 20\\text{ cm}, h_2 = 100\\text{ cm}$. Xác định tọa độ trọng tâm $C$ và các mômen quán tính chính trung tâm $I_x, I_y$.',
    steps: [
      { title: 'Bước 1: Chia 2 hình cơ bản và tính tọa độ trọng tâm C', body: 'Hình 1 (cánh trên): $A_1 = 2400\\text{ cm}^2, C_1(60; 110)$. Hình 2 (bụng đứng): $A_2 = 2000\\text{ cm}^2, C_2(60; 50)$.', math: 'A = 4400\\text{ cm}^2; \\quad x_C = 60\\text{ cm}; \\quad y_C = \\frac{2400 . 110 + 2000 . 50}{4400} = 82.73\\text{ cm}' },
      { title: 'Bước 2: Áp dụng công thức chuyển trục song song tính Ix', body: 'Dời trục trung tâm từng hình về hệ trục chung $Cxy$:', math: 'I_x = \\left(\\frac{120 . 20^3}{12} + 2400 . (110 - 82.7273)^2\\right) + \\left(\\frac{20 . 100^3}{12} + 2000 . (50 - 82.7273)^2\\right) = 5673939.39\\text{ cm}^4' },
      { title: 'Bước 3: Tính Iy (trục y trùng trục đối xứng)', body: 'Vì $x_1 = x_2 = x_C$ nên số hạng dời trục bằng 0:', math: 'I_y = \\frac{20 . 120^3}{12} + \\frac{100 . 20^3}{12} = 2880000 + 66666.67 = 2946666.67\\text{ cm}^4' }
    ],
    answer: 'Trọng tâm $C(60;\\; 82.73)\\text{ cm}$; $I_x = 5673939.39\\text{ cm}^4$; $I_y = 2946666.67\\text{ cm}^4$.'
  },
  {
    id: 'vlu-ex-06',
    chapter: 'ch10',
    chapterLabel: 'Chương 10: Xoắn thuần túy',
    bookPage: 'Slide 4-6',
    pageStart: 0,
    pageEnd: 0,
    title: 'Ví dụ Ch.10 (Slide 4-6): Vẽ biểu đồ mômen xoắn Mz cho trục truyền động 3 ngẫu lực',
    problem: 'Trục truyền động $ABC$ chịu tác dụng cân bằng của 3 ngẫu lực xoắn tập trung: tại $A$ là $10\\text{ kN.m}$, tại $B$ là $7\\text{ kN.m}$ (ngược chiều tại $A$), tại $C$ là $3\\text{ kN.m}$. Xác định mômen xoắn nội lực $M_z$ trên các đoạn $AB$ và $BC$.',
    steps: [
      { title: 'Bước 1: Dùng phương pháp mặt cắt trong đoạn AB', body: 'Cắt ngang đoạn $AB$, xét phần bên trái (chứa ngẫu lực $10\\text{ kN.m}$):', math: '\\sum M_z = 0 \\implies -M_{z(AB)} + 10 = 0 \\implies M_{z(AB)} = +10\\text{ kN.m}' },
      { title: 'Bước 2: Dùng phương pháp mặt cắt trong đoạn BC', body: 'Cắt ngang đoạn $BC$, xét phần bên trái (chứa $10\\text{ kN.m}$ và $-7\\text{ kN.m}$):', math: '\\sum M_z = 0 \\implies -M_{z(BC)} - 7 + 10 = 0 \\implies M_{z(BC)} = +3\\text{ kN.m}' }
    ],
    answer: 'Đoạn $AB$: $M_z = +10\\text{ kN.m}$ (đoạn nguy hiểm nhất); Đoạn $BC$: $M_z = +3\\text{ kN.m}$.'
  },
  {
    id: 'vlu-ex-07',
    chapter: 'ch11',
    chapterLabel: 'Chương 11: Uốn phẳng thanh thẳng',
    bookPage: 'Slide 22-23',
    pageStart: 0,
    pageEnd: 0,
    title: 'Thí dụ 1 Ch.11 (Slide 22-23): Kiểm tra bền dầm chữ T ngược bằng vật liệu giòn',
    problem: 'Mặt cắt ngang của một dầm chữ T ngược chịu mômen uốn $M_x = 7200\\text{ N.m}$ (làm căng thớ dưới). Biết $I_x = 5312.5\\text{ cm}^4$, khoảng cách từ ĐTH đến biên kéo $y_k^{\\max} = 7.5\\text{ cm}$, đến biên nén $y_n^{\\max} = 12.5\\text{ cm}$. Vật liệu có $[\\sigma]_k = 2000\\text{ N/cm}^2$, $[\\sigma]_n = 3000\\text{ N/cm}^2$. Hãy kiểm tra bền.',
    steps: [
      { title: 'Bước 1: Đổi đơn vị mômen sang N.cm', body: '$M_x = 7200\\text{ N.m} = 7200 . 10^2\\text{ N.cm} = 720000\\text{ N.cm}$.' },
      { title: 'Bước 2: Kiểm tra bền kéo tại biên dưới', body: 'Thay $y_k^{\\max} = 7.5\\text{ cm}$:', math: '\\sigma_{\\max} = \\frac{M_x}{I_x} . y_k^{\\max} = \\frac{7200 . 10^2}{5312.5} . 7.5 = 1016.47\\text{ N/cm}^2 \\le [\\sigma]_k = 2000\\text{ N/cm}^2' },
      { title: 'Bước 3: Kiểm tra bền nén tại biên trên', body: 'Thay $y_n^{\\max} = 12.5\\text{ cm}$:', math: '|\\sigma_{\\min}| = \\frac{M_x}{I_x} . y_n^{\\max} = \\frac{7200 . 10^2}{5312.5} . 12.5 = 1694.12\\text{ N/cm}^2 \\le [\\sigma]_n = 3000\\text{ N/cm}^2' }
    ],
    answer: 'Cả ứng suất kéo ($1016.47 \\le 2000\\text{ N/cm}^2$) và ứng suất nén ($1694.12 \\le 3000\\text{ N/cm}^2$) đều thỏa mãn $\\Rightarrow$ Mặt cắt đảm bảo điều kiện bền.'
  },
  {
    id: 'vlu-ex-08',
    chapter: 'ch11',
    chapterLabel: 'Chương 11: Uốn phẳng thanh thẳng',
    bookPage: 'Slide 24-27',
    pageStart: 0,
    pageEnd: 0,
    title: 'Thí dụ 2 Ch.11 (Slide 24-27): Chọn số hiệu thép chữ I cho dầm uốn thuần túy',
    problem: 'Cho dầm chịu uốn thuần túy bởi cặp ngẫu lực hai đầu $M_0 = 60\\text{ kN.m}$, vật liệu thép có $[\\sigma] = 16\\text{ kN/cm}^2$. Chọn số hiệu thép chữ I tiêu chuẩn cho 2 trường hợp: (a) dùng 1 thép chữ I; (b) ghép 2 thép chữ I đặt song song.',
    steps: [
      { title: 'Bước 1: Tính mômen chống uốn yêu cầu Wx', body: 'Mọi mặt cắt ngang trên dầm đều có $M_x = 60\\text{ kN.m} = 6000\\text{ kN.cm}$. Từ điều kiện bền:', math: 'W_x \\ge \\frac{|M_x|_{\\max}}{[\\sigma]} = \\frac{60 . 10^2}{16} = 375\\text{ cm}^3' },
      { title: 'Bước 2: Tra bảng thép hình chữ I và kiểm tra lại ứng suất', body: 'Trường hợp (a): chọn 1 thép I 27a có $W_x = 407\\text{ cm}^3 > 375\\text{ cm}^3$. Trường hợp (b): chọn 2 thép I 20a có tổng $W_x = 2 . 203 = 406\\text{ cm}^3 > 375\\text{ cm}^3$.', math: '\\sigma_{\\max}^{(a)} = \\frac{6000}{407} = 14.74\\text{ kN/cm}^2 \\le 16; \\qquad \\sigma_{\\max}^{(b)} = \\frac{6000}{406} = 14.78\\text{ kN/cm}^2 \\le 16' }
    ],
    answer: 'Trường hợp (a): chọn 1 thép I 27a; Trường hợp (b): chọn 2 thép I 20a. Cả hai đều đảm bảo điều kiện bền.'
  },
  {
    id: 'vlu-ex-09',
    chapter: 'ch11',
    chapterLabel: 'Chương 11: Uốn phẳng thanh thẳng',
    bookPage: 'Slide 28-29',
    pageStart: 0,
    pageEnd: 0,
    title: 'Thí dụ 3 Ch.11 (Slide 28-29): Định mômen uốn cho phép [Mx] cho dầm gang',
    problem: 'Dầm bằng gang chịu uốn thuần túy bởi ngẫu lực $M_0$, biết $I_x = 25470\\text{ cm}^4$, khoảng cách tới biên kéo $y_k^{\\max} = 10.8\\text{ cm}$, tới biên nén $y_n^{\\max} = 19.2\\text{ cm}$, ứng suất kéo cho phép $[\\sigma]_k = 1.5\\text{ kN/cm}^2$. (1) Xác định mômen uốn cho phép $[M_x]$; (2) Tính ứng suất nén lớn nhất tương ứng.',
    steps: [
      { title: 'Bước 1: Xác định mômen uốn cho phép [Mx] từ điều kiện bền kéo', body: 'Gang chịu kéo kém nên điều kiện bền kéo quyết định tải trọng cho phép:', math: '\\frac{[M_x]}{I_x} . y_k^{\\max} \\le [\\sigma]_k \\implies [M_x] = \\frac{[\\sigma]_k . I_x}{y_k^{\\max}} = \\frac{1.5 . 25470}{10.8} = 3537.5\\text{ kN.cm} = 35.375\\text{ kN.m}' },
      { title: 'Bước 2: Tính ứng suất nén lớn nhất tương ứng', body: 'Thay $[M_x] = 3537.5\\text{ kN.cm}$ và $y_n^{\\max} = 19.2\\text{ cm}$:', math: '|\\sigma_{\\min}| = \\frac{[M_x]}{I_x} . y_n^{\\max} = \\frac{3537.5}{25470} . 19.2 = 2.67\\text{ kN/cm}^2' }
    ],
    answer: '(1) $[M_x] = 3537.5\\text{ kN.cm} = 35.375\\text{ kN.m}$; (2) Ứng suất nén lớn nhất $|\\sigma_{\\min}| = 2.67\\text{ kN/cm}^2$.'
  }
];
