// Dữ liệu 15 chương Giáo trình Sức Bền Vật Liệu (Đỗ Kiến Quốc chủ biên, NXB ĐHQG TP.HCM)
window.SBVL_DATA = {
  id: 'sbvl',
  title: 'Sức Bền Vật Liệu',
  author: 'TS. Đỗ Kiến Quốc (Chủ biên) và nhóm tác giả — ĐH Bách Khoa, ĐHQG TP.HCM',
  subtitle: '15 Chương lý thuyết & Bài tập cuối chương (tr. 9–301) • Phụ lục thép hình (tr. 302–305)',
  themeColor: '#059669',
  exerciseChapters: [
    { id: 'ch02', label: 'Bài tập Chương 2 — Lý thuyết nội lực' },
    { id: 'ch03', label: 'Bài tập Chương 3 — Kéo - nén đúng tâm' },
    { id: 'ch04', label: 'Bài tập Chương 4 — Trạng thái ứng suất' },
    { id: 'ch05', label: 'Bài tập Chương 5 — Lý thuyết bền' },
    { id: 'ch06', label: 'Bài tập Chương 6 — Đặc trưng hình học MCN' },
    { id: 'ch07', label: 'Bài tập Chương 7 — Uốn phẳng thanh thẳng' },
    { id: 'ch08', label: 'Bài tập Chương 8 — Chuyển vị dầm chịu uốn' },
    { id: 'ch09', label: 'Bài tập Chương 9 — Xoắn thuần túy' },
    { id: 'ch10', label: 'Bài tập Chương 10 — Thanh chịu lực phức tạp' },
    { id: 'ch11', label: 'Bài tập Chương 11 — Ổn định thanh chịu nén' },
    { id: 'ch12', label: 'Bài tập Chương 12 — Uốn ngang và uốn dọc' },
    { id: 'ch13', label: 'Bài tập Chương 13 — Tải trọng động' },
    { id: 'ch14', label: 'Bài tập Chương 14 — Trạng thái giới hạn' },
    { id: 'ch15', label: 'Bài tập Chương 15 — Độ bền mỏi' }
  ],
  chapters: [
    {
      id: 'ch01',
      part: 'Nền tảng & Nội lực',
      number: 'Chương 1',
      title: 'Các khái niệm cơ bản',
      pages: 'tr. 9–16',
      coreSummary: [
        'Mọi kết cấu phải thỏa mãn 3 điều kiện làm việc: bền (không gãy vỡ), cứng (biến dạng/chuyển vị trong giới hạn) và ổn định (bảo toàn dạng cân bằng ban đầu).',
        'Đối tượng chính của môn học là thanh (mô hình hóa bằng trục thanh và mặt cắt ngang), với 3 liên kết phẳng cơ bản: gối di động (V), gối cố định (V, H) và ngàm (V, H, M).',
        'Phân biệt rõ biến dạng (biến dạng dài tương đối ε và góc trượt γ) với chuyển vị (dài và góc).',
        'Hệ giả thiết vật liệu liên tục, đồng nhất, đẳng hướng, đàn hồi tuyến tính và biến dạng bé là cơ sở của nguyên lý cộng tác dụng.'
      ],
      theorySections: [
        {
          heading: '1.1 Mô hình hóa kết cấu và phân loại ngoại lực',
          body: 'Để giải quyết mâu thuẫn giữa an toàn và tiết kiệm vật liệu, kết cấu thực tế (như dầm cầu, khung nhà) được đơn giản hóa thành sơ đồ tính gồm trục thanh, các liên kết chuẩn và tải trọng tập trung hoặc phân bố (đường [F/L], diện tích [F/L²], thể tích [F/L³]).'
        },
        {
          heading: '1.2 Bốn dạng chịu lực và nguyên lý cộng tác dụng',
          body: 'Bốn dạng chịu lực cơ bản gồm kéo/nén, xoắn, cắt và uốn. Khi vật liệu đàn hồi tuyến tính và chuyển vị bé, kết quả do nhiều lực tác dụng đồng thời bằng tổng kết quả do từng lực tác dụng riêng rẽ (tr. 16).'
        }
      ],
      formulas: [
        { label: 'Ba phương trình cân bằng phẳng (tr. 13)', latex: '\\sum X = 0; \\quad \\sum Y = 0; \\quad \\sum M_O = 0', note: 'Có thể thay bằng 3 PT mômen với A, B, C không thẳng hàng.' },
        { label: 'Biến dạng dài tương đối (tr. 13)', latex: '\\varepsilon_x = \\frac{\\Delta dx}{dx}', note: 'Không thứ nguyên; phân biệt với biến dạng góc trượt γ.' },
        { label: 'Nguyên lý cộng tác dụng (tr. 16)', latex: '\\Delta(P_1, P_2) = \\Delta(P_1) + \\Delta(P_2)', note: 'Chỉ đúng trong miền đàn hồi tuyến tính và biến dạng bé.' }
      ],
      commonMistakes: [
        'Nhầm lẫn giữa biến dạng (ε, γ) và chuyển vị (độ võng, góc xoay).',
        'Giải phóng liên kết đặt thiếu phản lực ngang H ở gối cố định hoặc thiếu mômen M ở ngàm.',
        'Áp dụng nguyên lý cộng tác dụng khi kết cấu đã chảy dẻo hoặc chịu uốn dọc lớn (Chương 12).'
      ],
      realWorldTitle: 'Chuyển đổi cầu dầm thực tế sang sơ đồ tính (H.1.6–H.1.7, tr. 12–13)',
      realWorldCaption: 'Dầm cầu tựa trên mố cố định (V, H) và gối con lăn di động (V); trọng lượng bản thân thành tải phân bố đều q, tải xe thành lực tập trung P.',
      svgId: 'sbvl-ch01'
    },
    {
      id: 'ch02',
      part: 'Nền tảng & Nội lực',
      number: 'Chương 2',
      title: 'Lý thuyết nội lực',
      pages: 'tr. 17–36',
      coreSummary: [
        'Dùng phương pháp mặt cắt xác định 6 thành phần nội lực (trục z dọc trục thanh): lực dọc Nz, lực cắt Qx, Qy, mômen uốn Mx, My và mômen xoắn Mz.',
        'Quy ước dấu bài toán phẳng (yz): Nz > 0 kéo; Qy > 0 làm quay đoạn thanh thuận chiều kim đồng hồ (vẽ trên); Mx > 0 căng thớ dưới (vẽ dưới).',
        'Liên hệ vi phân: đạo hàm của Mx là Qy, đạo hàm của Qy là tải phân bố q(z) (với quy ước q > 0 hướng lên).',
        'Bề lõm parabol biểu đồ Mx luôn hứng lấy chiều tải phân bố q; tại lực tập trung P có bước nhảy trên Qy; tại mômen tập trung M0 có bước nhảy trên Mx.'
      ],
      theorySections: [
        {
          heading: '2.1 Quy ước dấu và cách vẽ nhanh biểu đồ nội lực',
          body: 'Khi vẽ biểu đồ phẳng theo giáo trình ĐH Bách Khoa TP.HCM: tung độ Qy dương vẽ phía trên trục chuẩn, tung độ Mx dương vẽ phía dưới trục chuẩn (căng thớ nào vẽ về phía thớ đó). Tại vị trí Qy = 0, biểu đồ Mx đạt cực trị địa phương.'
        },
        {
          heading: '2.2 Kiểm tra cân bằng nút trong khung phẳng',
          body: 'Với hệ khung nhiều thanh nối nhau tại góc vuông (như khung cổng nhà xưởng), sau khi vẽ xong biểu đồ Nz, Qy, Mx của từng thanh phải tách nút góc kiểm tra ΣFx = 0, ΣFy = 0 và ΣM = 0 để chắc chắn không nhầm thớ căng.'
        }
      ],
      formulas: [
        { label: 'Ứng suất toàn phần (2.1, tr. 18)', latex: 'p_v^2 = \\sigma_v^2 + \\tau_v^2', note: 'Ứng suất pháp σv vuông góc mặt cắt, ứng suất tiếp τv nằm trong mặt cắt.' },
        { label: 'Liên hệ nội lực – ứng suất (2.4, tr. 19)', latex: 'N_z = \\int_A \\sigma_z dA; \\quad Q_y = \\int_A \\tau_{zy} dA; \\quad M_x = \\int_A \\sigma_z y\\,dA', note: 'Tương tự cho Qx, My và Mz = ∫(τzy.x - τzx.y)dA.' },
        { label: 'Liên hệ vi phân thanh thẳng (2.14–2.16, tr. 25–26)', latex: '\\frac{dQ_y}{dz} = q(z); \\quad \\frac{dM_x}{dz} = Q_y; \\quad \\frac{d^2 M_x}{dz^2} = q(z)', note: 'Quy ước sách: tải phân bố q(z) hướng lên trên lấy dấu (+), hướng xuống lấy dấu (-).' }
      ],
      commonMistakes: [
        'Xét cân bằng phần bên phải mặt cắt nhưng lại vẽ chiều dương Qy, Mx giống hệt phần bên trái.',
        'Vẽ ngược phía biểu đồ Mx (vẽ dương lên trên) hoặc vẽ sai chiều bề lõm parabol.',
        'Quên ngắt đoạn thanh tại điểm đặt lực tập trung, mômen tập trung hoặc điểm bắt đầu/kết thúc tải phân bố.'
      ],
      realWorldTitle: 'Dầm ban công có đầu thừa chịu tải phân bố q, lực P và mômen M0 (H.2.12)',
      realWorldCaption: 'Xếp thẳng hàng sơ đồ dầm với biểu đồ Qy (dương trên, bước nhảy tại P) và biểu đồ Mx (dương dưới, bước nhảy tại M0, parabol lõm hứng chiều tải q).',
      svgId: 'sbvl-ch02'
    },
    {
      id: 'ch03',
      part: 'Nền tảng & Nội lực',
      number: 'Chương 3',
      title: 'Kéo - nén đúng tâm',
      pages: 'tr. 37–56',
      coreSummary: [
        'Trên mặt cắt ngang thanh chịu kéo-nén đúng tâm, ứng suất pháp phân bố đều σz = Nz/A; biến dạng dọc ΔL = Σ(Nzi.Li)/(Ei.Ai) và biến dạng ngang εx = εy = -μ.εz.',
        'Vật liệu dẻo (thép) có thềm chảy rõ (σch kéo ≈ σch nén), phá hoại có thắt cổ; vật liệu giòn (gang, bê tông) chỉ có σb và chịu nén tốt hơn chịu kéo rất nhiều.',
        'Ba bài toán cơ bản của điều kiện bền: kiểm tra bền (cho phép vượt nhẹ trong phạm vi ±5%), chọn tiết diện và định tải trọng cho phép [P].',
        'Bài toán siêu tĩnh kéo-nén cần viết thêm phương trình điều kiện biến dạng (tương thích chuyển vị) bên cạnh các phương trình cân bằng tĩnh học.'
      ],
      theorySections: [
        {
          heading: '3.1 Biểu đồ thí nghiệm kéo σ – ε và hiện tượng biến cứng nguội',
          body: 'Đồ thị kéo thép chuẩn gồm 3 giai đoạn: đàn hồi (đến σtl), chảy dẻo (tại σch ứng suất không tăng nhưng biến dạng tăng mạnh) và củng cố (đến σb). Khi dỡ tải từ miền dẻo, đường dỡ tải song song đường đàn hồi OA, để lại biến dạng dư.'
        },
        {
          heading: '3.2 Thế năng biến dạng đàn hồi và hệ siêu tĩnh',
          body: 'Cân bằng công ngoại lực và thế năng đàn hồi U giúp tính nhanh chuyển vị điểm đặt lực. Trong hệ thanh treo xiên siêu tĩnh, vẽ sơ đồ biến dạng nhỏ (dựng đường vuông góc tại đầu các đoạn giãn dài) để lập quan hệ giữa các ΔLi.'
        }
      ],
      formulas: [
        { label: 'Ứng suất pháp & Định luật Hooke (3.1, tr. 38)', latex: '\\sigma_z = \\frac{N_z}{A}; \\quad \\varepsilon_z = \\frac{\\sigma_z}{E}', note: 'EA là độ cứng kéo-nén của mặt cắt ngang.' },
        { label: 'Biến dạng dọc & Hệ số Poisson (3.3\', 3.4)', latex: '\\Delta L = \\sum \\frac{N_{zi} L_i}{E_i A_i}; \\quad \\varepsilon_x = \\varepsilon_y = -\\mu\\varepsilon_z', note: '0 ≤ μ ≤ 0,5; giữ nguyên dấu âm của Nz khi thanh chịu nén.' },
        { label: 'Thế năng biến dạng đàn hồi (3.13\', tr. 46)', latex: 'U = \\sum \\frac{N_{zi}^2 L_i}{2E_i A_i}; \\quad u = \\frac{\\sigma_z^2}{2E}', note: 'Với thanh 1 đoạn: U = P.ΔL / 2.' },
        { label: 'Điều kiện bền kéo-nén (3.15–3.16, tr. 48–49)', latex: '\\sigma_z = \\frac{|N_z|}{A} \\le [\\sigma] = \\frac{\\sigma_0}{n}', note: 'Dẻo: σ0 = σch; giòn: σ0 = σb. Kiểm tra bền cho phép sai số ±5%.' }
      ],
      commonMistakes: [
        'Quên dấu âm của lực dọc nén Nz khi cộng tổng biến dạng ΔL của thanh nhiều đoạn.',
        'Trong sơ đồ biến dạng nhỏ của hệ thanh treo xiên, viết ngược quan hệ ΔL = AA\'/cosα thay vì ΔL = AA\'.cosα.',
        'Khi định tải [P] cho hệ nhiều thanh, lấy giá trị lớn nhất thay vì lấy min của các giá trị cho phép.'
      ],
      realWorldTitle: 'Cần cẩu thanh treo xiên và biểu đồ thí nghiệm kéo σ – ε (H.3.3, H.3.8–H.3.9)',
      realWorldCaption: 'So sánh trực quan đường cong kéo vật liệu dẻo (thép có thềm chảy σch) và vật liệu giòn (gang phá hủy đột ngột tại σb), kèm sơ đồ phân bố đều ứng suất σz = Nz/A.',
      svgId: 'sbvl-ch03'
    },
    {
      id: 'ch04',
      part: 'Ứng suất & Lý thuyết bền',
      number: 'Chương 4',
      title: 'Trạng thái ứng suất',
      pages: 'tr. 57–83',
      coreSummary: [
        'Trạng thái ứng suất (TTUS) tại một điểm xác định bởi 6 thành phần độc lập (3 pháp, 3 tiếp đối ứng τxy = τyx); luôn sắp xếp 3 ứng suất chính theo thứ tự đại số σ1 ≥ σ2 ≥ σ3.',
        'Trên mặt chính có ứng suất tiếp bằng 0; ứng suất tiếp cực trị τmax nằm trên mặt nghiêng 45° so với mặt chính.',
        'Vòng tròn Mohr ứng suất trong sách chọn trục τ hướng xuống dưới để góc quay 2α trên vòng tròn cùng chiều với góc α trên phân tố; dùng điểm cực P tìm rất nhanh mọi mặt nghiêng.',
        'Định luật Hooke tổng quát liên hệ ứng suất – biến dạng 3 chiều (G = E/[2(1+μ)]); tách thế năng riêng u = utt + uhd làm nền cho thuyết bền 4.'
      ],
      theorySections: [
        {
          heading: '4.1 Giải tích TTUS phẳng và hai trường hợp đặc biệt',
          body: 'Hai trường hợp xuất hiện xuyên suốt các chương sau là TTUS phẳng đặc biệt (chỉ có σx = σ và τxy = τ, σy = 0) trong uốn-cắt, uốn-xoắn và TTUS trượt thuần túy (σx = σy = 0, chỉ có τ) trong xoắn thuần túy.'
        },
        {
          heading: '4.2 Dựng vòng tròn Mohr ứng suất (H.4.14–H.4.15, tr. 67)',
          body: 'Vẽ trục ngang σ sang phải, trục đứng τ hướng xuống dưới. Xác định hai điểm D(σx, τxy) và D\'(σy, -τxy) là hai đầu đường kính vòng tròn. Với TTUS khối, dựng 3 vòng tròn Mohr; τmax toàn phần bằng (σ1 - σ3)/2.'
        }
      ],
      formulas: [
        { label: 'Chuyển đổi ứng suất phẳng (4.5a,b, tr. 62)', latex: '\\sigma_u = \\frac{\\sigma_x+\\sigma_y}{2} + \\frac{\\sigma_x-\\sigma_y}{2}\\cos 2\\alpha + \\tau_{xy}\\sin 2\\alpha; \\quad \\tau_{uv} = -\\frac{\\sigma_x-\\sigma_y}{2}\\sin 2\\alpha + \\tau_{xy}\\cos 2\\alpha', note: 'Bất biến: σu + σv = σx + σy (4.7).' },
        { label: 'Phương chính & Ứng suất chính (4.8, 4.10, tr. 64)', latex: '\\tan 2\\alpha_0 = \\frac{2\\tau_{xy}}{\\sigma_x - \\sigma_y}; \\quad \\sigma_{\\max,\\min} = \\frac{\\sigma_x+\\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}', note: 'TTUS phẳng đặc biệt (σy=0): σ1,3 = σ/2 ± ½√(σ² + 4τ²) (4.16).' },
        { label: 'Định luật Hooke tổng quát (4.27–4.32, tr. 75–77)', latex: '\\varepsilon_x = \\frac{1}{E}[\\sigma_x - \\mu(\\sigma_y + \\sigma_z)]; \\quad \\gamma_{xy} = \\frac{\\tau_{xy}}{G}; \\quad G = \\frac{E}{2(1+\\mu)}', note: 'Biến dạng thể tích: θ = ε1 + ε2 + ε3 = [(1-2μ)/E](σ1 + σ2 + σ3).' },
        { label: 'Thế năng biến đổi hình dạng (4.42, tr. 80)', latex: 'u_{hd} = \\frac{1+\\mu}{3E}(\\sigma_1^2 + \\sigma_2^2 + \\sigma_3^2 - \\sigma_1\\sigma_2 - \\sigma_2\\sigma_3 - \\sigma_3\\sigma_1)', note: 'Tổng thế năng riêng u = utt + uhd.' }
      ],
      commonMistakes: [
        'Nhầm góc α trên phân tố thực với góc 2α ở tâm vòng tròn Mohr.',
        'Dựng trục τ hướng lên trên nhưng vẫn quay góc ngược chiều kim đồng hồ gây ngược dấu ứng suất tiếp.',
        'Trong TTUS phẳng, quên thành phần ứng suất chính thứ ba bằng 0 khi sắp xếp σ1 ≥ σ2 ≥ σ3.'
      ],
      realWorldTitle: 'Phân tố trên bụng dầm thép và vòng tròn Mohr ứng suất (H.4.14–H.4.15)',
      realWorldCaption: 'Trục τ hướng xuống dưới giúp quay đường kính D–D\' một góc 2α cùng chiều xoay phân tố để đọc thẳng ứng suất chính σmax, σmin tại A, B và τmax tại đỉnh vòng tròn.',
      svgId: 'sbvl-ch04'
    },
    {
      id: 'ch05',
      part: 'Ứng suất & Lý thuyết bền',
      number: 'Chương 5',
      title: 'Lý thuyết bền',
      pages: 'tr. 84–92',
      coreSummary: [
        'Lý thuyết bền quy đổi trạng thái ứng suất phức tạp (σ1, σ2, σ3) thành một ứng suất tương đương σtđ để so sánh với [σ]k từ thí nghiệm kéo đơn.',
        'Với vật liệu dẻo ([σ]k = [σ]n): dùng Thuyết bền 3 (ứng suất tiếp cực đại) hoặc Thuyết bền 4 (thế năng biến đổi hình dạng cực đại, sát thực nghiệm hơn).',
        'Với vật liệu giòn ([σ]k ≠ [σ]n): dùng Thuyết bền 5 (Mohr) với tỉ số α = [σ]k/[σ]n hoặc Thuyết bền 1, 2.',
        'Ghi nhớ cặp công thức rút gọn cho TTUS phẳng đặc biệt: √(σ² + 4τ²) cho TB3 và √(σ² + 3τ²) cho TB4.'
      ],
      theorySections: [
        {
          heading: '5.1 Năm thuyết bền kinh điển (tr. 85–90)',
          body: 'Thuyết 1 và 2 dựa trên ứng suất pháp và biến dạng dài cực đại (ít dùng cho vật liệu dẻo). Thuyết 3 (Tresca) và Thuyết 4 (von Mises) là hai thuyết chủ lực cho thép. Thuyết 5 (Mohr) tuyến tính hóa đường bao tiếp xúc hai vòng tròn Mohr giới hạn kéo và nén, rất hợp với gang và bê tông.'
        },
        {
          heading: '5.2 Chọn thuyết bền theo loại vật liệu (tr. 90)',
          body: 'Trạng thái ứng suất đơn: dùng TB1. Trạng thái phức tạp vật liệu dẻo: ưu tiên TB4 hoặc TB3 (thiên về an toàn hơn TB4 tối đa 15%). Trạng thái phức tạp vật liệu giòn: dùng TB5 (Mohr).'
        }
      ],
      formulas: [
        { label: 'Thuyết bền 3 — Ứng suất tiếp cực đại (5.3, 5.5)', latex: '\\sigma_{t3} = \\sigma_1 - \\sigma_3 \\le [\\sigma]; \\quad \\text{Phẳng ĐB: } \\sqrt{\\sigma^2 + 4\\tau^2} \\le [\\sigma]', note: 'Trượt thuần túy: |τ| ≤ [σ]/2 (5.7).' },
        { label: 'Thuyết bền 4 — Thế năng biến đổi hình dạng (5.4, 5.6)', latex: '\\sigma_{t4} = \\sqrt{\\sigma_1^2+\\sigma_2^2+\\sigma_3^2-\\sigma_1\\sigma_2-\\sigma_2\\sigma_3-\\sigma_3\\sigma_1} \\le [\\sigma]; \\quad \\text{Phẳng ĐB: } \\sqrt{\\sigma^2 + 3\\tau^2} \\le [\\sigma]', note: 'Trượt thuần túy: |τ| ≤ [σ]/√3 (5.8).' },
        { label: 'Thuyết bền 5 — Thuyết bền Mohr (5.9, tr. 90)', latex: '\\sigma_1 - \\alpha\\sigma_3 \\le [\\sigma]_k \\quad \\left(\\alpha = \\frac{[\\sigma]_k}{[\\sigma]_n}\\right)', note: 'Chuyên dùng cho vật liệu giòn (gang, bê tông, đá).' }
      ],
      commonMistakes: [
        'Dùng Thuyết bền 3 hoặc 4 cho gang, bê tông (vật liệu giòn có [σ]k ≪ [σ]n).',
        'Quên dấu âm của ứng suất nén σ3 khi thay vào biểu thức σ1 - σ3 hoặc σ1 - ασ3.',
        'Áp dụng công thức rút gọn √(σ² + 3τ²) cho phân tố có cả σx và σy khác 0.'
      ],
      realWorldTitle: 'Đường bao thuyết bền Mohr cho chi tiết gang/bê tông (H.5.2–H.5.3, tr. 88–89)',
      realWorldCaption: 'Hai vòng tròn giới hạn nén [σ]n (lớn) và kéo [σ]k (nhỏ) tạo đường bao tiếp tuyến: mọi vòng tròn Mohr của phân tố nằm gọn bên trong đường bao đều đảm bảo bền.',
      svgId: 'sbvl-ch05'
    },
    {
      id: 'ch06',
      part: 'Đặc trưng hình học & Uốn',
      number: 'Chương 6',
      title: 'Đặc trưng hình học của mặt cắt ngang',
      pages: 'tr. 93–108',
      coreSummary: [
        'Khả năng chịu uốn phụ thuộc mạnh vào hình dạng và cách đặt tiết diện (cùng diện tích, đặt đứng chịu uốn tốt hơn đặt nằm ngang rất nhiều).',
        'Hệ trục quán tính chính trung tâm (QTCTT) là hệ trục qua trọng tâm C có mômen quán tính ly tâm Ixy = 0 (nếu hình có trục đối xứng thì trục đối xứng chắc chắn là trục chính).',
        'Quy trình 3 bước tìm QTCTT cho hình ghép bất kỳ: (1) tìm trọng tâm C; (2) chuyển trục song song từ tâm từng hình về C; (3) xoay trục tìm α0 và Imax, Imin.',
        'Vòng tròn Mohr quán tính đặt trục đứng Iuv hướng LÊN TRÊN (ngược chiều với trục τ của Mohr ứng suất) và luôn nằm hẳn bên phải trục tung.'
      ],
      theorySections: [
        {
          heading: '6.1 Momen tĩnh và công thức chuyển trục song song',
          body: 'Để tìm trọng tâm mặt cắt tổ hợp (thép chữ I, chữ C, bản thép), chia thành các hình đơn giản rồi tính xC = ΣAixi/A và yC = ΣAiyi/A. Khi chuyển từ trục trung tâm của từng hình sang trục song song chung, cộng thêm b²A (cho IX), a²A (cho IY) và abA (cho IXY).'
        },
        {
          heading: '6.2 Xoay trục và tìm Imax, Imin (tr. 103–104)',
          body: 'Trong các trục song song, mômen quán tính đối với trục trung tâm là nhỏ nhất. Khi xoay trục quanh trọng tâm C, tổng Ix + Iy = Iu + Iv = Iρ bất biến, và góc xoay sang hệ trục chính xác định bởi tg2α0 = -2Ixy/(Ix - Iy).'
        }
      ],
      formulas: [
        { label: 'Momen quán tính hình cơ bản (6.14–6.16)', latex: 'I_{x,\\text{CN}} = \\frac{bh^3}{12}; \\quad I_{x,\\text{tròn}} = \\frac{\\pi D^4}{64} \\approx 0{,}05D^4; \\quad I_{\\rho,\\text{tròn}} = \\frac{\\pi D^4}{32} \\approx 0{,}1D^4', note: 'Bán kính quán tính: ix = √(Ix/A), iy = √(Iy/A).' },
        { label: 'Chuyển trục song song (6.19, tr. 101)', latex: 'I_X = I_x + b^2 A; \\quad I_Y = I_y + a^2 A; \\quad I_{XY} = I_{xy} + abA', note: 'Bắt buộc xuất phát từ hệ trục trung tâm xy của từng hình thành phần.' },
        { label: 'Xoay trục tìm phương chính (6.25–6.27, tr. 104)', latex: '\\operatorname{tg}2\\alpha_0 = -\\frac{2I_{xy}}{I_x - I_y}; \\quad I_{\\max,\\min} = \\frac{I_x+I_y}{2} \\pm \\frac{1}{2}\\sqrt{(I_x-I_y)^2 + 4I_{xy}^2}', note: 'Chú ý dấu trừ (-) trước phân số ở công thức tg2α0.' }
      ],
      commonMistakes: [
        'Nhầm giữa b²A (khoảng cách theo phương y) và a²A (khoảng cách theo phương x) khi tính IX, IY.',
        'Dùng công thức chuyển trục song song từ một trục không đi qua trọng tâm của hình thành phần.',
        'Quên đổi vai trò Ix và Iy khi đặt thép chữ I hoặc chữ C nằm ngang thay vì đặt đứng như bảng tra.'
      ],
      realWorldTitle: 'Mặt cắt dầm thép tổ hợp (I + C) và vòng tròn Mohr quán tính (H.6.13, tr. 104)',
      realWorldCaption: 'Ghép nhiều hình chuẩn bằng công thức chuyển trục song song về trọng tâm chung C; vòng tròn Mohr quán tính với trục Iuv hướng lên cho ngay Imax, Imin và phương chính.',
      svgId: 'sbvl-ch06'
    },
    {
      id: 'ch07',
      part: 'Đặc trưng hình học & Uốn',
      number: 'Chương 7',
      title: 'Uốn phẳng thanh thẳng',
      pages: 'tr. 109–135',
      coreSummary: [
        'Trong uốn phẳng, trục trung hòa đi qua trọng tâm mặt cắt; ứng suất pháp σz phân bố bậc nhất theo y (bằng 0 tại trục trung hòa, cực đại tại thớ biên).',
        'Ứng suất tiếp τzy (công thức Juravski) phân bố parabol theo chiều cao, đạt cực đại tại trục trung hòa và có bước nhảy lớn tại vị trí nối cánh – thân của thép chữ I, T.',
        'Kiểm tra bền đầy đủ dầm uốn ngang phẳng phải xét 3 loại phân tố: phân tố biên (ứng suất đơn), phân tố trục trung hòa (trượt thuần túy) và phân tố chỗ tiếp giáp cánh–thân (ứng suất phẳng đặc biệt).',
        'Quỹ đạo ứng suất chính cắt trục trung hòa góc 45°, là cơ sở để bố trí cốt thép chịu kéo và cốt xiên 45° trong dầm bê tông cốt thép.'
      ],
      theorySections: [
        {
          heading: '7.1 Ứng suất pháp và 3 bài toán bền uốn (tr. 114–116)',
          body: 'Với vật liệu dẻo có tiết diện đối xứng, chỉ cần kiểm tra |Mx|max/Wx ≤ [σ]. Với tiết diện không đối xứng (chữ T) hoặc vật liệu giòn ([σk] ≠ [σn]), phải kiểm tra riêng cả thớ kéo và thớ nén tại những mặt cắt có Mx đạt cực trị dương và âm.'
        },
        {
          heading: '7.2 Ứng suất tiếp Juravski và phân tố tiếp giáp cánh–thân',
          body: 'Tại vị trí chuyển tiếp từ cánh rộng sang thân mỏng t của dầm chữ I, bề rộng bc giảm đột ngột làm τzy nhảy vọt trong khi σz vẫn còn rất lớn. Phải kiểm tra phân tố này bằng TB3 (7.52) hoặc TB4 (7.54).'
        }
      ],
      formulas: [
        { label: 'Ứng suất pháp uốn phẳng (7.10–7.12, tr. 114)', latex: '\\sigma_z = \\pm \\frac{|M_x|}{I_x}|y|; \\quad \\sigma_{\\max} = \\frac{|M_x|}{W_x^k}; \\quad \\sigma_{\\min} = -\\frac{|M_x|}{W_x^n}', note: 'Chữ nhật: Wx = bh²/6 (7.16); tròn: Wx = πd³/32 ≈ 0,1d³ (7.17).' },
        { label: 'Ứng suất tiếp Juravski (7.28, 7.31, tr. 121)', latex: '\\tau_{zy} = \\frac{Q_y S_x^c}{I_x b^c}; \\quad \\text{Chữ nhật: } \\tau_{\\max} = \\frac{3}{2}\\frac{Q_y}{A}', note: 'Tròn đặc: τmax = (4/3).Qy/(πR²) (7.43).' },
        { label: 'Kiểm tra phân tố tiếp giáp cánh–thân (7.52, 7.54)', latex: '\\text{TB3: } \\sqrt{\\sigma_z^2 + 4\\tau_{zy}^2} \\le [\\sigma]; \\quad \\text{TB4: } \\sqrt{\\sigma_z^2 + 3\\tau_{zy}^2} \\le [\\sigma]', note: 'Tính σz tại y = h/2 - t và dùng bề rộng thân d (không dùng bề rộng cánh).' },
        { label: 'Thế năng biến dạng dầm uốn (7.64, tr. 134)', latex: 'U = \\int_0^L \\frac{M_x^2}{2EI_x}\\,dz + \\int_0^L \\eta\\frac{Q_y^2}{2GA}\\,dz', note: 'Hệ số η = 1,2 (chữ nhật), 10/9 (tròn), F/Flòng (chữ I).' }
      ],
      commonMistakes: [
        'Khi tính τzy ở chỗ nối cánh–thân chữ I, thay nhầm bc bằng bề rộng cánh thay vì chiều dày thân.',
        'Tính σz tại chỗ nối cánh–thân nhưng lại thay y = h/2 (mép ngoài) thay vì y = h/2 - t.',
        'Nhầm vị trí cực đại của σz (tại biên) với vị trí cực đại của τzy (tại trục trung hòa).'
      ],
      realWorldTitle: 'Dầm cầu trục thép chữ I với biểu đồ σz, τzy và 3 phân tố kiểm tra bền (H.7.15, tr. 121–127)',
      realWorldCaption: 'Trên mặt cắt chữ I, σz lớn nhất ở mép cánh, τzy đạt cực đại ở trục trung hòa và nhảy bậc đột ngột ngay chỗ nối cánh–thân (phân tố ứng suất phẳng đặc biệt).',
      svgId: 'sbvl-ch07'
    },
    {
      id: 'ch08',
      part: 'Đặc trưng hình học & Uốn',
      number: 'Chương 8',
      title: 'Chuyển vị của dầm chịu uốn',
      pages: 'tr. 136–160',
      coreSummary: [
        'Quy ước dấu đường đàn hồi: độ võng y > 0 hướng xuống dưới; góc xoay φ = y\' > 0 thuận chiều kim đồng hồ; phương trình vi phân gần đúng y" = -Mx/(EIx).',
        'Ba phương pháp tính chuyển vị: tích phân không định hạn (dễ lập tổng quát), tải trọng giả tạo (đổi sang bài toán nội lực theo Bảng 8.1, rất tiện khi EI thay đổi theo đoạn) và diện tích mômen (nhanh cho từng điểm, dùng cả cho khung phẳng).',
        'Điều kiện cứng kiểm soát độ võng lớn nhất f/L ≤ [f/L] (thường từ 1/100 đến 1/1000).',
        'Giải dầm siêu tĩnh bằng cách giải phóng gối thừa thành ẩn lực rồi viết phương trình tương thích chuyển vị (y = 0 tại gối thừa).'
      ],
      theorySections: [
        {
          heading: '8.1 Phương pháp tải trọng giả tạo (Bảng 8.1, tr. 147)',
          body: 'Đổi dầm thực sang dầm giả tạo: ngàm ↔ đầu tự do; gối biên ↔ gối biên; gối trung gian ↔ khớp trung gian. Chất tải giả tạo qgt = -Mx/(EIx) (Mx dương nằm dưới thì qgt hướng xuống). Khi đó y\' = Qgt và y = Mgt.'
        },
        {
          heading: '8.2 Phương pháp diện tích mômen (tr. 151–152)',
          body: 'Định lý 1: Hiệu góc xoay φB - φA bằng âm diện tích biểu đồ Mx/(EIx) giữa A và B. Định lý 2: Khoảng cách tBA từ B đến tiếp tuyến tại A bằng âm mômen tĩnh của diện tích đó đối với điểm B.'
        }
      ],
      formulas: [
        { label: 'PTVP đường đàn hồi (8.1, tr. 138)', latex: "y'' = -\\frac{M_x}{EI_x}; \\quad \\varphi = y'(z); \\quad \\frac{f}{L} \\le \\left[\\frac{f}{L}\\right]", note: 'y > 0 hướng xuống dưới; φ > 0 quay thuận chiều kim đồng hồ.' },
        { label: 'Độ võng chuẩn công-xôn & tựa đơn (VD 8.1–8.4)', latex: '\\text{Công-xôn: } \\frac{PL^3}{3EI},\\; \\frac{qL^4}{8EI}; \\quad \\text{Tựa đơn: } \\frac{PL^3}{48EI},\\; \\frac{5qL^4}{384EI}', note: 'Rất hay dùng để cộng tác dụng và giải nhanh dầm siêu tĩnh.' },
        { label: 'Phương pháp tải trọng giả tạo (tr. 146–147)', latex: 'q_{gt} = -\\frac{M_x}{EI_x}; \\quad y\' = Q_{gt}; \\quad y = M_{gt}', note: 'Chuyển đổi liên kết đúng theo Bảng 8.1.' },
        { label: 'Phương pháp diện tích mômen (8.4–8.5, tr. 151)', latex: '\\varphi_B - \\varphi_A = -S_{AB}; \\quad y_B = y_A + \\varphi_A(z_B - z_A) - z_C S_{AB}', note: 'zC là khoảng cách từ trọng tâm hình SAB đến điểm B.' }
      ],
      commonMistakes: [
        'Quên dấu trừ trong y" = -Mx/(EIx) hoặc đổi sai chiều dương góc xoay φ.',
        'Đổi sai liên kết khi dựng dầm giả tạo (quên đổi ngàm thành đầu tự do, hoặc quên chia biểu đồ Mx cho 2EI ở đoạn tăng cứng).',
        'Lấy nhầm cánh tay đòn zC tính từ A thay vì từ B trong công thức diện tích mômen (8.5).'
      ],
      realWorldTitle: 'Đường đàn hồi dầm công-xôn và chuỗi 4 tầng tải trọng giả tạo (H.8.3, Bảng 8.1)',
      realWorldCaption: 'Dầm thực độ cứng thay đổi chuyển qua biểu đồ Mx/EI rồi chất thành tải qgt lên dầm giả tạo (ngàm đổi thành đầu tự do) để đọc thẳng y\' = Qgt và y = Mgt.',
      svgId: 'sbvl-ch08'
    },
    {
      id: 'ch09',
      part: 'Xoắn & Lực phức tạp',
      number: 'Chương 9',
      title: 'Xoắn thuần túy',
      pages: 'tr. 161–186',
      coreSummary: [
        'Quy ước dấu: Mz > 0 khi nhìn vào mặt cắt thấy Mz quay thuận chiều kim đồng hồ; đổi công suất động cơ sang mômen xoắn bằng Mo = 9740.W(kW)/n.',
        'Thanh tiết diện tròn (đặc, rỗng): τρ phân bố bậc nhất theo bán kính (0 ở tâm, lớn nhất ở chu vi); kiểm tra đồng thời điều kiện bền τmax ≤ [τ] và điều kiện cứng θmax ≤ [θ].',
        'Thanh tiết diện chữ nhật bị vênh mặt cắt; τmax đạt tại trung điểm cạnh dài (ở 4 góc τ = 0), tra α, β, γ theo Bảng 9.1.',
        'Thanh thành mỏng kín (công thức Bredt) chịu xoắn vượt trội hoàn toàn so với thanh thành mỏng hở cùng trọng lượng (ứng suất nhỏ hơn ~33 lần, độ cứng lớn hơn ~324 lần ở VD 9.6).'
      ],
      theorySections: [
        {
          heading: '9.1 Ba dạng phá hoại thực tế khi xoắn thanh tròn',
          body: 'Vật liệu dẻo (thép) cắt đứt theo mặt phẳng vuông góc trục thanh (do τmax). Vật liệu giòn (gang) nứt theo mặt xoắn ốc nghiêng 45° (do ứng suất kéo chính σ1 = τmax). Gỗ nứt dọc theo đường sinh (do ứng suất tiếp dọc thớ).'
        },
        {
          heading: '9.2 Lò xo hình trụ bước ngắn và thanh thành mỏng',
          body: 'Dây lò xo chịu đồng thời lực cắt Qy = P và mômen xoắn Mz = PD/2; điểm nguy hiểm ở mép trong vòng lò xo nơi hai ứng suất tiếp cộng hưởng cùng chiều. Với ống thành mỏng kín, dòng ứng suất tiếp q = Mo/(2Ω) là hằng số dọc chu vi (Ω là diện tích bao bởi đường trung bình).'
        }
      ],
      formulas: [
        { label: 'Quy đổi công suất động cơ (9.1–9.2, tr. 163)', latex: 'M_o = 7162\\frac{W(\\text{CV})}{n} = 9740\\frac{W(\\text{kW})}{n} \\; (\\text{Nm})', note: 'n là tốc độ quay (vòng/phút).' },
        { label: 'Xoắn thanh tròn — Bền & Cứng (9.3–9.10, tr. 165–167)', latex: '\\tau_{\\max} = \\frac{|M_z|}{W_p} \\le [\\tau]; \\quad \\theta = \\frac{M_z}{GI_p} \\le [\\theta]; \\quad \\varphi = \\sum \\frac{M_{zi}L_i}{G_i I_{pi}}', note: 'Tròn đặc: Wp ≈ 0,2D³, Ip ≈ 0,1D⁴. Đổi [θ]: rad/m = (°/m).π/180.' },
        { label: 'Chữ nhật & Lò xo trụ (9.14–9.18, tr. 172–175)', latex: '\\tau_{\\max,\\text{CN}} = \\frac{M_z}{\\alpha h b^2}; \\quad \\tau_{\\max,\\text{LX}} = k\\frac{8PD}{\\pi d^3}; \\quad \\lambda = \\frac{8PD^3 n}{Gd^4}', note: 'Lò xo: k = (D/d + 0,25)/(D/d - 1); chữ nhật tra α, β, γ ở Bảng 9.1.' },
        { label: 'Thành mỏng kín Bredt vs. Hở (9.20, 9.30, tr. 179–181)', latex: '\\text{Kín: } \\tau = \\frac{M_o}{2t\\Omega},\\; J = \\frac{4\\Omega^2 t}{S}; \\quad \\text{Hở: } J = \\sum \\frac{b_i t_i^3}{3},\\; \\tau_{\\max} = \\frac{M_o t_i}{J}', note: 'Ω là diện tích miền bao bởi đường trung bình ống kín.' }
      ],
      commonMistakes: [
        'Quên đổi góc xoắn cho phép [θ] từ độ/m sang rad/m khi tính đường kính theo điều kiện cứng.',
        'Nhầm Wp, Ip của xoắn với Wx, Ix của uốn (chênh nhau gấp 2 lần).',
        'Cho rằng ứng suất tiếp cực đại trên mặt cắt chữ nhật nằm ở 4 góc thay vì trung điểm cạnh dài.',
        'Thay diện tích vật liệu A vào chỗ diện tích miền bao Ω trong công thức Bredt.'
      ],
      realWorldTitle: 'Trục truyền động puli với 3 dạng gãy và đối chiếu ống kín vs. chữ C hở (H.9.4, H.9.24)',
      realWorldCaption: 'Trên mặt cắt tròn, τρ tăng tuyến tính ra biên; thép cắt ngang, gang nứt 45°, gỗ nứt dọc. Ống hộp kín khép dòng ứng suất q = const nên cứng hơn thanh hở hàng trăm lần.',
      svgId: 'sbvl-ch09'
    },
    {
      id: 'ch10',
      part: 'Xoắn & Lực phức tạp',
      number: 'Chương 10',
      title: 'Thanh chịu lực phức tạp',
      pages: 'tr. 187–213',
      coreSummary: [
        'Áp dụng nguyên lý cộng tác dụng (bỏ qua ảnh hưởng lực cắt nhỏ): phân tích các tổ hợp uốn xiên, uốn cộng kéo/nén, kéo/nén lệch tâm, uốn cộng xoắn và chịu lực tổng quát.',
        'Uốn xiên: đường trung hòa luôn đi qua trọng tâm mặt cắt; tiết diện tròn quy ngay về uốn phẳng với Mu = √(Mx² + My²).',
        'Kéo/nén lệch tâm: đường trung hòa không đi qua trọng tâm; nếu điểm đặt lực nằm trong lõi tiết diện thì toàn bộ mặt cắt chỉ chịu một dấu ứng suất (rất quan trọng cho móng, cột bê tông/gạch đá).',
        'Uốn cộng xoắn trên tiết diện chữ nhật kiểm tra 3 vị trí (4 góc, trung điểm cạnh dài, trung điểm cạnh ngắn); trên tiết diện tròn kiểm tra 2 điểm biên theo TB3 hoặc TB4.'
      ],
      theorySections: [
        {
          heading: '10.1 Công thức kỹ thuật và đường trung hòa',
          body: 'Để tránh sai dấu trong uốn xiên và uốn cộng kéo-nén, dùng công thức kỹ thuật: lấy trị tuyệt đối từng thành phần rồi gán dấu (+) nếu gây kéo và dấu (-) nếu gây nén tại góc phần tư đang xét.'
        },
        {
          heading: '10.2 Lõi tiết diện (H.10.15–H.10.16, tr. 200)',
          body: 'Với cột móng chịu nén bằng vật liệu không chịu kéo (gạch đá, bê tông không cốt thép), lực nén phải đặt bên trong lõi tiết diện: hình thoi đỉnh (±b/6, ±h/6) cho mặt cắt chữ nhật và hình tròn bán kính D/8 cho mặt cắt tròn.'
        }
      ],
      formulas: [
        { label: 'Uốn xiên & Uốn cộng kéo-nén (10.2, 10.10)', latex: '\\sigma_z = \\pm\\frac{|N_z|}{A} \\pm \\frac{|M_x|}{I_x}|y| \\pm \\frac{|M_y|}{I_y}|x|', note: 'Lấy (+) khi thành phần tương ứng gây kéo, (-) khi gây nén.' },
        { label: 'Đường trung hòa đoạn chắn (10.16–10.17, tr. 199)', latex: '\\frac{x}{a} + \\frac{y}{b} = 1 \\quad \\left(a = -\\frac{i_y^2}{x_K},\\; b = -\\frac{i_x^2}{y_K}\\right)', note: 'Điểm đặt lực lệch tâm K(xK, yK); lõi chữ nhật là hình thoi b/6 × h/6; lõi tròn bán kính D/8.' },
        { label: 'Trục tròn chịu uốn + xoắn (10.22, tr. 205)', latex: '\\sigma_{\\max} = \\frac{M_u}{W_u}; \\quad \\tau_{\\max} = \\frac{M_z}{W_p}; \\quad \\text{TB3: } \\frac{\\sqrt{M_u^2 + M_z^2}}{W_u} \\le [\\sigma]', note: 'Với Mu = √(Mx² + My²); theo TB4 thay hệ số của Mz² là 0,75.' }
      ],
      commonMistakes: [
        'Không vẽ sơ đồ phân vùng kéo (+)/nén (-) trên mặt cắt nên cộng sai dấu các thành phần ứng suất.',
        'Trên mặt cắt chữ nhật chịu uốn + xoắn, lấy σmax tại góc cộng với τmax tại trung điểm cạnh dài (tại góc thực tế τ = 0).',
        'Tưởng đường trung hòa trong uốn xiên luôn vuông góc với mặt phẳng mômen tổng (chỉ đúng khi Ix = Iy).'
      ],
      bookNote: 'Lưu ý bản in gốc tr. 200 (H.10.16): phép tính ra chính xác bán kính lõi hình tròn là yK = -D/8 (đường kính D/4) và hình vẽ ghi đúng D/8, nhưng dòng chữ kết luận bên dưới in nhầm "đường kính D/10".',
      realWorldTitle: 'Đế móng cột chịu nén lệch tâm và lõi tiết diện hình thoi b/6 × h/6 (H.10.14–H.10.15)',
      realWorldCaption: 'Khi lực nén nằm trong lõi hình thoi (b/6 × h/6), đáy móng chịu nén toàn phần; khi lực vượt ra ngoài lõi, đường trung hòa cắt vào mặt cắt làm xuất hiện vùng kéo/nhấc móng.',
      svgId: 'sbvl-ch10'
    },
    {
      id: 'ch11',
      part: 'Ổn định & Tải động',
      number: 'Chương 11',
      title: 'Ổn định của thanh thẳng chịu nén',
      pages: 'tr. 215–230',
      coreSummary: [
        'Mất ổn định (oằn) là hiện tượng thanh mảnh chịu nén bị uốn cong đột ngột khi lực đạt giá trị tới hạn Pth, nguy hiểm dù ứng suất nén còn thấp hơn giới hạn chảy.',
        'Công thức Euler chỉ áp dụng trong miền đàn hồi khi độ mảnh λ = μl/r ≥ λ0 (thép λ0 ≈ 100); nắm đủ 5 sơ đồ liên kết của H.11.5 (μ = 2; 1; 0,7; 0,5 và ngàm–ngàm trượt μ = 1).',
        'Khi λ < λ0 (ngoài miền đàn hồi): độ mảnh vừa dùng công thức thực nghiệm Iasinski σth = a - bλ; độ mảnh bé thanh phá hoại theo độ bền vật liệu.',
        'Thực hành tính ổn định bằng hệ số uốn dọc φ (Bảng 11.1): P/(φA) ≤ [σ]n; bài toán chọn tiết diện lặp đúng dần 2–3 bước đến khi sai số ≤ 5%.'
      ],
      theorySections: [
        {
          heading: '11.1 Công thức Euler và giới hạn áp dụng',
          body: 'Thanh luôn mất ổn định trong mặt phẳng có độ mảnh λ lớn nhất (nếu liên kết hai phương giống nhau thì uốn quanh trục có Imin). Trong miền đàn hồi, dùng thép cường độ cao KHÔNG làm tăng Pth vì môđun đàn hồi E của các loại thép gần như nhau.'
        },
        {
          heading: '11.2 Phương pháp hệ số uốn dọc φ và phương pháp năng lượng',
          body: 'Khi thanh có khoét lỗ giảm yếu cục bộ (diện tích còn Ag), kiểm tra bền dùng Ag còn kiểm tra ổn định vẫn dùng diện tích nguyên A. Phương pháp năng lượng (A = U) cho xấp xỉ Pth luôn lớn hơn giá trị chính xác.'
        }
      ],
      formulas: [
        { label: 'Công thức Euler miền đàn hồi (11.9, 11.11)', latex: 'P_{th} = \\frac{\\pi^2 EI}{(\\mu l)^2}; \\quad \\sigma_{th} = \\frac{\\pi^2 E}{\\lambda^2} \\quad \\left(\\lambda = \\frac{\\mu l}{r} \\ge \\lambda_0 = \\pi\\sqrt{\\frac{E}{\\sigma_{tl}}}\\right)', note: '5 sơ đồ H.11.5: μ = 2 (ngàm–tự do), 1 (khớp–khớp), 0,7 (ngàm–khớp), 0,5 (ngàm–ngàm), 1 (ngàm–ngàm trượt).' },
        { label: 'Ngoài miền đàn hồi — Iasinski & Engesser (11.15, 11.19)', latex: '\\sigma_{th} = a - b\\lambda \\; (\\lambda_1 \\le \\lambda \\le \\lambda_0); \\quad P_{th} = \\frac{\\pi^2 E_t I}{(\\mu l)^2}', note: 'Et = dσ/dε là môđun tiếp tuyến.' },
        { label: 'Phương pháp thực hành hệ số φ (11.24–11.27)', latex: '\\frac{P}{\\varphi A} \\le [\\sigma]_n; \\quad A \\ge \\frac{P}{\\varphi [\\sigma]_n}', note: 'Chọn tiết diện: giả thiết φ0 = 0,5, tính lại λ → φ\'0, lấy trung bình φ1 = (φ0+φ\'0)/2.' }
      ],
      commonMistakes: [
        'Dùng thẳng công thức Euler mà quên kiểm tra điều kiện λ ≥ λ0.',
        'Khi hai mặt phẳng có liên kết khác nhau, chỉ lấy rmin thay vì tính riêng λx, λy để chọn λmax.',
        'Dùng diện tích giảm yếu Ag cho điều kiện ổn định thay vì diện tích nguyên A.',
        'Lầm tưởng thay thép thường bằng thép cường độ cao sẽ tăng khả năng chống oằn của cột mảnh.'
      ],
      realWorldTitle: 'Đủ 5 dạng mất ổn định cột nén theo H.11.5 (tr. 219) và đồ thị 3 vùng σth – λ',
      realWorldCaption: 'Hệ số chiều dài quy đổi μ phụ thuộc chặt vào liên kết hai đầu cột; đồ thị σth – λ chia 3 miền rõ rệt: chảy/bền, đường thẳng Iasinski và nhánh hyperbola Euler.',
      svgId: 'sbvl-ch11'
    },
    {
      id: 'ch12',
      part: 'Ổn định & Tải động',
      number: 'Chương 12',
      title: 'Uốn ngang và uốn dọc đồng thời',
      pages: 'tr. 232–240',
      coreSummary: [
        'Khi thanh mảnh vừa chịu tải ngang (hoặc nén lệch tâm) vừa chịu lực nén dọc lớn P, lực P tạo thêm mômen phụ P.y(z) trên sơ đồ biến dạng.',
        'Quan hệ ứng suất – tải trọng là phi tuyến hình học nên KHÔNG áp dụng được nguyên lý cộng tác dụng.',
        'Phương pháp gần đúng khuếch đại độ võng y0 và mômen uốn M0 lên theo hệ số 1/(1 - P/Pth), trong đó Pth tính theo mặt phẳng uốn.',
        'Kiểm tra bền bắt buộc nhân hệ số an toàn n vào tải trọng (nP, nM0) rồi so sánh với σch (12.10), không kiểm tra theo σmax ≤ [σ].'
      ],
      theorySections: [
        {
          heading: '12.1 Phương pháp gần đúng và kiểm tra bền theo tải trọng',
          body: 'Vì mẫu số (1 - P/Pth) tiến về 0 khi P tiến gần Pth, độ võng và ứng suất tăng vọt nhanh hơn nhiều so với tốc độ tăng tải. Do đó nếu chỉ kiểm tra σmax ≤ [σ] sẽ thiên về không an toàn.'
        },
        {
          heading: '12.2 Thanh cong ban đầu và cột mảnh nén lệch tâm (Công thức Secant)',
          body: 'Cột có độ lệch tâm ban đầu e chịu lực nén P có độ võng và mômen tăng theo hàm 1/cos((l/2)√(P/EI)), tiệm cận đường đứng P = Pth.'
        }
      ],
      formulas: [
        { label: 'Hệ số khuếch đại gần đúng (12.6–12.7, tr. 234)', latex: 'y(z) = \\frac{y_0(z)}{1 - P/P_{th}}; \\quad M(z) = \\frac{M_0(z)}{1 - P/P_{th}}', note: 'Pth = π²EI/(μl)² lấy theo độ cứng EI trong mặt phẳng uốn.' },
        { label: 'Điều kiện an toàn theo tải trọng (12.10, tr. 234)', latex: '\\frac{nP}{A} + \\frac{nM_0}{W\\left(1 - \\frac{nP}{P_{th}}\\right)} \\le \\sigma_{ch}', note: 'Bắt buộc nhân n vào tải trọng do tính phi tuyến.' },
        { label: 'Công thức Secant cho cột nén lệch tâm (12.31, tr. 239)', latex: '\\sigma_{\\max} = \\frac{P}{A}\\left[1 + \\frac{ec}{r^2}\\frac{1}{\\cos\\left(\\frac{l}{2}\\sqrt{\\frac{P}{EI}}\\right)}\\right]', note: 'Với e là độ lệch tâm, c là khoảng cách thớ biên, r là bán kính quán tính.' }
      ],
      commonMistakes: [
        'Lấy Imin để tính Pth thay vì lấy I trong mặt phẳng uốn của tải trọng ngang.',
        'Kiểm tra bền bằng σmax ≤ [σ] thay vì nhân hệ số an toàn n vào tải trọng như (12.10).',
        'Áp dụng cộng tác dụng tuyến tính khi lực nén dọc P chiếm tỉ lệ đáng kể so với Pth.'
      ],
      realWorldTitle: 'Cột khung nhà xưởng chịu đồng thời tải mái nén dọc P và tải gió ngang q (H.12.1, H.12.9)',
      realWorldCaption: 'Tải gió gây võng ban đầu y0, lực nén dọc P ngay lập tức sinh mômen phụ P.y làm độ võng khuếch đại phi tuyến theo 1/(1 - P/Pth) và tiệm cận Pth.',
      svgId: 'sbvl-ch12'
    },
    {
      id: 'ch13',
      part: 'Ổn định & Tải động',
      number: 'Chương 13',
      title: 'Tải trọng động',
      pages: 'tr. 241–271',
      coreSummary: [
        'Tải trọng động (gia tốc hằng, quay đều, dao động cưỡng bức, va chạm) được quy về bài toán tĩnh nhân với hệ số động Kd.',
        'Dao động hệ 1 bậc tự do có tần số riêng ω = √(g/Δt); miền cộng hưởng nguy hiểm nằm trong r/ω ∈ [0,75; 1,5] (nên thiết kế r/ω > 2 hoặc lắp giảm chấn).',
        'Trong va chạm đứng (rơi từ độ cao H), đặt đột ngột (H = 0) cho ngay Kd = 2; tăng độ mềm/lắp lò xo làm tăng yt sẽ giảm mạnh hệ số động Kd.',
        'Khi tính ứng suất tổng σd = σt,Q.Kd + σt,P, chỉ nhân Kd vào tải động hoặc tải va chạm Q, KHÔNG nhân vào tải trọng tĩnh đặt sẵn P.'
      ],
      theorySections: [
        {
          heading: '13.1 Gia tốc hằng, vô lăng quay đều và dao động cộng hưởng',
          body: 'Cáp nâng hạ tăng tốc đi lên (hoặc hãm khi đi xuống) có Kd = 1 + a/g. Khi tính tần số riêng của dầm có kể khối lượng bản thân qL, thu gọn khối lượng về điểm đặt tải với hệ số μ = 17/35 (giữa dầm đơn), 33/140 (đầu công-xôn) hoặc 1/3 (thanh dọc).'
        },
        {
          heading: '13.2 Va chạm đứng và va chạm ngang (tr. 261–263)',
          body: 'Dùng bảo toàn năng lượng (bỏ qua tổn thất nhiệt) suy ra Kd phụ thuộc nghịch biến với chuyển vị tĩnh yt do riêng vật va chạm Q gây ra. Vì vậy kết cấu càng cứng (yt càng nhỏ) thì ứng suất va chạm càng lớn.'
        }
      ],
      formulas: [
        { label: 'Gia tốc hằng & Vô lăng quay đều (13.3, 13.6)', latex: 'K_d = 1 + \\frac{a}{g}; \\quad \\sigma_{d,\\text{vô lăng}} = \\gamma\\frac{D^2\\omega^2}{4g} \\le [\\sigma]_k', note: 'Tính thiết kế lấy trường hợp gia tốc làm tăng lực căng (Kd > 1).' },
        { label: 'Tần số riêng & Cộng hưởng 1 BTD (13.11, 13.18)', latex: '\\omega = \\sqrt{\\frac{g}{\\Delta_t}}; \\quad K_d = \\frac{1}{|1 - r^2/\\omega^2|}; \\quad \\sigma_d = \\sigma_t K_d + \\sigma_{t,\\text{đs}}', note: 'Thu gọn khối lượng dầm: μ = 17/35 (đơn), 33/140 (công-xôn), 1/3 (kéo-nén).' },
        { label: 'Va chạm đứng (13.28–13.30, tr. 262)', latex: 'K_d = 1 + \\sqrt{1 + \\frac{2H}{y_t(1 + P/Q)}}; \\quad \\sigma_d = \\sigma_{t,Q} K_d + \\sigma_{t,P}', note: 'Đặt đột ngột (H = 0) ⇒ Kd = 2; khi P = 0 bỏ mẫu (1 + P/Q).' },
        { label: 'Va chạm ngang (13.34, tr. 263)', latex: 'K_d = \\frac{V_0}{\\sqrt{g\\,y_t(1 + P/Q)}}', note: 'yt là chuyển vị tĩnh tại điểm va chạm chỉ do lực Q gây ra.' }
      ],
      commonMistakes: [
        'Nhân Kd vào cả trọng lượng bản thân dầm hoặc tải trọng tĩnh P đặt sẵn.',
        'Nhầm Δt (độ võng do tổng khối lượng dao động P + μqL) với yt (chuyển vị tĩnh chỉ do vật rơi Q).',
        'Quên cộng độ lún của lò xo gối tựa vào yt trong bài toán va chạm có gối đàn hồi.',
        'Nghĩ rằng làm dầm cứng hơn sẽ chịu va chạm tốt hơn (thực tế dầm cứng làm yt giảm và Kd vọt lên).'
      ],
      realWorldTitle: 'Mô tơ rung trên dầm thép (đồ thị cộng hưởng) và kiện hàng rơi lên dầm có lò xo (H.13.11, H.13.21)',
      realWorldCaption: 'Tránh vùng cộng hưởng r/ω ∈ [0,75; 1,5] nơi biên độ tăng vọt; lắp thêm lò xo giảm chấn tại gối giúp tăng yt và hạ mạnh lực xung kích khi va chạm.',
      svgId: 'sbvl-ch13'
    },
    {
      id: 'ch14',
      part: 'Trạng thái giới hạn & Mỏi',
      number: 'Chương 14',
      title: 'Tính độ bền theo trạng thái giới hạn',
      pages: 'tr. 272–283',
      coreSummary: [
        'Khác với phương pháp ứng suất cho phép (dừng khi 1 điểm đạt σch), phương pháp TTGH khai thác dự trữ dẻo toàn tiết diện và sự phân phối lại nội lực trong hệ siêu tĩnh (giản đồ Prandtl).',
        'Hệ thanh kéo-nén tĩnh định cho cùng kết quả như USCP; hệ siêu tĩnh chỉ sụp đổ khi đủ số thanh chảy dẻo tạo cơ cấu biến hình (phải xét mọi phương án chảy dẻo khả dĩ và lấy Pgh = min).',
        'Trong uốn dẻo hoàn toàn, đường trung hòa chảy dẻo x1 chia đôi diện tích tiết diện (Ak = An), KHÔNG nhất thiết đi qua trọng tâm nếu tiết diện không đối xứng.',
        'Thanh tròn đặc chịu xoắn dẻo hoàn toàn tăng khả năng chịu tải gấp 1,333 lần giới hạn đàn hồi (Wp(pl) = πd³/12).'
      ],
      theorySections: [
        {
          heading: '14.1 Tiến hóa ứng suất uốn dẻo và khớp dẻo (H.14.3, tr. 276)',
          body: 'Khi mômen tăng vượt Mdh, vùng dẻo lan từ hai mép biên vào trong cho đến khi toàn bộ tiết diện đạt ±σch (mômen chảy dẻo Md = σch.Wd). Tại mặt cắt đạt Md hình thành một khớp dẻo quay tự do dưới mômen không đổi Md; dầm siêu tĩnh sụp đổ khi đủ khớp dẻo tạo cơ cấu biến hình.'
        },
        {
          heading: '14.2 Hệ số dự trữ hình dạng α = Wd/Wx (Bảng 14.1, tr. 277)',
          body: 'Tiết diện chữ nhật có Wd = bh²/4 = 1,5.Wx; tròn đặc Wd = 1,7.Wx; chữ I chỉ có α ≈ 1,15÷1,17 (vì phần lớn diện tích đã dồn ra cánh); tam giác α = 2,36.'
        }
      ],
      formulas: [
        { label: 'Điều kiện bền TTGH (14.2, tr. 273)', latex: 'P_{\\max} \\le [P] = \\frac{P_{gh}}{n}', note: 'Chỉ áp dụng cho vật liệu dẻo có thềm chảy rõ.' },
        { label: 'Uốn dẻo hoàn toàn (tr. 276–277)', latex: 'M_d = \\sigma_{ch} W_d; \\quad W_d = |S_{x_1}^{(k)}| + |S_{x_1}^{(n)}|; \\quad A_k = A_n', note: 'Chữ nhật: Wd = bh²/4 = 1,5Wx; tròn: 1,7Wx; đối xứng: Wd = 2Smax.' },
        { label: 'Xoắn dẻo thanh tròn đặc (14.19–14.20, tr. 279)', latex: 'M_{gh} = \\tau_{ch} W_{p(pl)} = 1{,}333\\,M_{ch}; \\quad W_{p(pl)} = \\frac{\\pi d^3}{12}', note: 'Dự trữ dẻo khi xoắn tròn đạt 33,3%.' }
      ],
      commonMistakes: [
        'Lấy trục đi qua trọng tâm làm trục trung hòa chảy dẻo cho tiết diện không đối xứng (chữ T, tam giác) thay vì chia đôi diện tích Ak = An.',
        'Trong hệ thanh siêu tĩnh, chỉ giải một phương án chảy dẻo mà không kiểm tra các cơ cấu biến hình khác để lấy Pgh nhỏ nhất.',
        'Áp dụng phương pháp TTGH dẻo cho vật liệu giòn.'
      ],
      realWorldTitle: 'Tiến hóa ứng suất uốn dẻo 3 giai đoạn và hình thành khớp dẻo (H.14.3, H.14.7)',
      realWorldCaption: 'Tiết diện dầm thép đi từ đàn hồi (tam giác) → đàn-dẻo → dẻo hoàn toàn (hai khối chữ nhật ±σch chia đôi diện tích Ak = An), tạo khớp dẻo tại ngàm và nhịp.',
      svgId: 'sbvl-ch14'
    },
    {
      id: 'ch15',
      part: 'Trạng thái giới hạn & Mỏi',
      number: 'Chương 15',
      title: 'Tính độ bền khi ứng suất thay đổi theo thời gian',
      pages: 'tr. 284–299',
      coreSummary: [
        'Hiện tượng mỏi làm chi tiết gãy đột ngột dưới tải trọng lặp dù ứng suất thấp hơn nhiều so với giới hạn bền (do vết nứt vi mô hình thành và lan truyền).',
        'Mọi chu trình ứng suất bất đối xứng đều tách thành tổng chu trình tĩnh (ptb) và chu trình đối xứng (pbđ).',
        'Ba yếu tố làm giảm giới hạn mỏi — tập trung ứng suất K, trạng thái bề mặt β và kích thước ε — CHỈ tác động lên thành phần biên độ pbđ, KHÔNG nhân vào ptb.',
        'Luôn kiểm tra đồng thời hệ số an toàn về mỏi nm và hệ số an toàn về chảy nch, lấy giá trị nhỏ hơn so với [n] (thường 1,5 ÷ 2,5).'
      ],
      theorySections: [
        {
          heading: '15.1 Đường cong Wöhler và biểu đồ giới hạn mỏi (H.15.5, H.15.14)',
          body: 'Đường cong mỏi Wöhler (σ – N) tiệm cận giới hạn mỏi σ-1 sau số chu trình cơ sở N0 = 10⁷ (với thép, σ-1 ≈ 0,5σb). Biểu đồ giới hạn mỏi tuyến tính hóa (ptb, pbđ) chia thành hai miền: miền phá hủy mỏi AOC và miền chảy dẻo COE.'
        },
        {
          heading: '15.2 Biện pháp công nghệ nâng cao độ bền mỏi (H.15.15, tr. 297)',
          body: 'Giảm tập trung ứng suất bằng cách tăng bán kính góc lượn chuyển bậc r2 > r1, cắt rãnh giảm tải, mài bóng bề mặt loại bỏ vết xước, phun bi tạo ứng suất nén dư bề mặt hoặc nhiệt luyện thấm cacbon/nitơ.'
        }
      ],
      formulas: [
        { label: 'Đặc trưng chu trình ứng suất (15.1–15.3, tr. 286)', latex: 'p_{tb} = \\frac{p_{\\max} + p_{\\min}}{2}; \\quad p_{b\\text{đ}} = \\frac{p_{\\max} - p_{\\min}}{2}; \\quad r = \\frac{p_{\\min}}{p_{\\max}}', note: 'p đại diện cho ứng suất pháp σ hoặc ứng suất tiếp τ.' },
        { label: 'Hệ số an toàn mỏi & chảy (tr. 296)', latex: 'n_m = \\frac{p_{-1}}{\\frac{K}{\\beta\\varepsilon}p_{b\\text{đ}} + \\psi p_{tb}}; \\quad n_{ch} = \\frac{p_{ch}}{p_{\\max}}; \\quad \\min(n_m, n_{ch}) \\ge [n]', note: 'Hệ số độ nhạy bất đối xứng ψ = (2p-1 - p0)/p0.' },
        { label: 'Tổ hợp uốn + xoắn cho thép & gang (tr. 297)', latex: '\\text{Thép: } n_m = \\frac{n_\\sigma n_\\tau}{\\sqrt{n_\\sigma^2 + n_\\tau^2}}; \\quad \\text{Gang: } \\left(\\frac{n_m}{n_\\sigma}\\right)^2\\left(\\frac{\\sigma_{-1}}{\\tau_{-1}}-1\\right) + \\frac{n_m}{n_\\sigma}\\left(2-\\frac{\\sigma_{-1}}{\\tau_{-1}}\\right) + \\left(\\frac{n_m}{n_\\tau}\\right)^2 = 1', note: 'Đã đối chiếu trực tiếp trang 297 sách gốc; thường chọn [n] = 1,5 ÷ 2,5.' }
      ],
      commonMistakes: [
        'Nhân hệ số K/(βε) vào cả thành phần ứng suất trung bình ptb (chỉ được nhân vào pbđ).',
        'Quên kiểm tra hệ số an toàn về chảy nch khi tải tĩnh lớn (chu trình nằm trong miền COE).',
        'Nhầm lẫn giới hạn mỏi uốn σ-1 với kéo-nén σ-1k (≈ 0,7–0,8 σ-1) và xoắn τ-1 (≈ 0,4–0,7 σ-1).'
      ],
      realWorldTitle: 'Trục bậc có góc lượn giảm tải (H.15.15), đường cong Wöhler và biểu đồ giới hạn mỏi (H.15.14)',
      realWorldCaption: 'Trục bánh xe quay chịu chu trình ứng suất đối xứng; tăng bán kính lượn r2 và tạo rãnh giảm tải giúp hạ mạnh hệ số tập trung ứng suất K, nâng trực tiếp hệ số an toàn mỏi nm.',
      svgId: 'sbvl-ch15'
    }
  ]
};
