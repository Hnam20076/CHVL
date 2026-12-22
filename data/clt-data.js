// Dữ liệu 15 chương Giáo trình Cơ Lý Thuyết (Vũ Duy Cường, NXB ĐHQG TP.HCM)
window.CLT_DATA = {
  id: 'clt',
  title: 'Cơ Lý Thuyết',
  author: 'ThS. Vũ Duy Cường — ĐH Bách Khoa, ĐHQG TP.HCM',
  subtitle: '3 Phần • 15 Chương lý thuyết (tr. 9–252) & Bài tập tự giải Phần IV (tr. 253–302)',
  themeColor: '#2563EB',
  exerciseChapters: [
    { id: 'bt-tinh', label: 'Phần IV.A — Bài tập Tĩnh học (tr. 253–266)' },
    { id: 'bt-donghoc', label: 'Phần IV.B — Bài tập Động học (tr. 267–273)' },
    { id: 'bt-dongluchoc', label: 'Phần IV.C — Bài tập Động lực học (tr. 274–302)' }
  ],
  chapters: [
    {
      id: 'ch01',
      part: 'Phần I: Tĩnh học vật rắn',
      number: 'Chương 1',
      title: 'Các khái niệm cơ bản và hệ tiên đề tĩnh học',
      pages: 'tr. 10–18',
      coreSummary: [
        'Vật rắn tuyệt đối là vật có khoảng cách giữa hai điểm bất kỳ không đổi khi chịu lực; nhờ đó lực tác dụng lên vật rắn là vectơ trượt trên giá của nó.',
        'Mômen lực đối với tâm O là đại lượng vectơ vuông góc mặt phẳng chứa O và lực; mômen lực đối với trục Δ là đại lượng đại số bằng hình chiếu mômen tâm lên trục.',
        'Sáu tiên đề tĩnh học (trọng tâm là Tiên đề 4 tương tác, Tiên đề 5 hóa rắn và Tiên đề 6 giải phóng liên kết) là nền tảng cho mọi bài toán cân bằng.',
        'Phản lực liên kết luôn hướng ngược chiều xu hướng chuyển động bị cản trở; cường độ của nó là ẩn số phụ thuộc vào các lực hoạt động.'
      ],
      theorySections: [
        {
          heading: '1.1 Mô hình lực và mômen lực',
          body: 'Tác dụng cơ học giữa hai vật được mô hình hóa bằng lực tập trung (đặt tại một điểm A) hoặc lực phân bố trên một miền. Để đo khả năng làm quay của lực quanh tâm O hoặc quanh trục Δ cố định, ta dùng mômen tâm (vectơ) và mômen trục (đại số).'
        },
        {
          heading: '1.2 Hệ 6 tiên đề tĩnh học',
          body: 'Tiên đề 1–2 xác lập cặp lực cân bằng và phép thêm bớt cặp lực cân bằng (suy ra hệ quả trượt lực). Tiên đề 3 là quy tắc hình bình hành lực. Tiên đề 4 (tác dụng và phản tác dụng) dùng khi tách hệ vật. Tiên đề 5 (hóa rắn) cho phép xem vật biến dạng cân bằng như vật rắn. Tiên đề 6 cho phép bỏ liên kết và thay bằng phản lực liên kết tương ứng.'
        },
        {
          heading: '1.3 Nhận diện 8 mô hình phản lực liên kết (tr. 14–18)',
          body: 'Liên kết tựa một chiều (phản lực N vuông góc mặt tựa, hướng vào vật khảo sát) và liên kết dây (sức căng T hướng dọc dây ra khỏi vật) có chiều xác định nên kết quả tính phải dương. Bản lề trụ có 2 thành phần (Ax, Ay); bản lề cầu có 3 thành phần; ngàm phẳng có 3 thành phần (Ax, Ay, MA); ngàm không gian có 6 thành phần; liên kết thanh chỉ đúng khi thanh không chịu tải trung gian.'
        }
      ],
      formulas: [
        { label: 'Mômen lực đối với tâm O (1.1)', latex: '\\vec{m}_O(\\vec{F}) = \\overrightarrow{OA} \\times \\vec{F} = \\vec{r} \\times \\vec{F}', note: 'Độ lớn bằng d.F; bằng 0 khi giá của F đi qua O.' },
        { label: 'Biểu thức tọa độ mômen tâm (1.2)', latex: '\\vec{m}_O(\\vec{F}) = (Zy - Yz)\\vec{i} + (Xz - Zx)\\vec{j} + (Yx - Xy)\\vec{k}', note: 'Với r = (x, y, z) và F = (X, Y, Z).' },
        { label: 'Mômen lực đối với trục Δ (1.3)', latex: 'm_\\Delta(\\vec{F}) = \\pm d . F_\\perp', note: 'Dấu (+) nếu nhìn từ đỉnh trục thấy F⊥ quay ngược chiều kim đồng hồ.' },
        { label: 'Định lý liên hệ tâm – trục (1.4)', latex: '\\text{hc}_\\Delta[\\vec{m}_{O \\in \\Delta}(\\vec{F})] = m_\\Delta(\\vec{F})', note: 'Bằng 0 khi F song song hoặc cắt trục Δ.' }
      ],
      commonMistakes: [
        'Vẽ sai chiều phản lực tựa một chiều hoặc dây cáp; cả hai liên kết này không thể đổi chiều nên nghiệm tính ra âm đồng nghĩa vật bị nhấc khỏi tựa hoặc dây chùng.',
        'Đặt thiếu mômen ngẫu MA khi giải phóng liên kết ngàm phẳng (hoặc thiếu 3 thành phần mômen ở ngàm không gian).',
        'Áp dụng mô hình liên kết thanh cho thanh có lực đặt ở giữa nhịp hoặc chịu trọng lượng đáng kể.'
      ],
      realWorldTitle: 'Cánh cửa bản lề và cần trục mái hiên gắn tường (H.1.1, H.1.2, tr. 11–18)',
      realWorldCaption: 'Khi đẩy xiên tay nắm cửa, chỉ thành phần lực vuông góc bản lề F⊥ tạo ra mômen mở cửa mΔ = d.F⊥. Ở mái hiên gắn tường, ngàm phẳng giữ 3 ẩn (Ax, Ay, MA), còn thanh chống chéo chịu lực dọc trục S.',
      svgId: 'clt-ch01'
    },
    {
      id: 'ch02',
      part: 'Phần I: Tĩnh học vật rắn',
      number: 'Chương 2',
      title: 'Thu gọn hệ lực. Phương trình cân bằng của hệ lực',
      pages: 'tr. 19–45',
      coreSummary: [
        'Mọi hệ lực bất kỳ đều thu gọn được về một tâm O thành hai đại lượng đặc trưng: vectơ chính R\' và vectơ mômen chính MO.',
        'Ngẫu lực có vectơ chính bằng 0 nhưng mômen khác 0; mômen ngẫu là vectơ tự do, chỉ xuất hiện trong phương trình mômen.',
        'Hệ lực phẳng có 3 dạng phương trình cân bằng độc lập; chọn đúng tâm mômen đi qua giao điểm 2 ẩn lực giúp giải thẳng từng ẩn không cần lập hệ.',
        'Với hệ nhiều vật rắn, phối hợp phương pháp hóa rắn (tìm ngoại lực) và tách vật (tìm nội lực tại khớp nối theo cặp lực trực đối).'
      ],
      theorySections: [
        {
          heading: '2.1 Định lý tương đương và thu gọn lực phân bố',
          body: 'Hai hệ lực tương đương khi và chỉ khi có cùng vectơ chính R\' và cùng mômen chính MO tại một tâm O (Định lý 2.2). Lực phân bố phẳng q(x) trên đoạn l thu gọn về một hợp lực R bằng diện tích biểu đồ tải trọng, đặt tại trọng tâm biểu đồ đó (phân bố đều đặt ở l/2; tam giác đặt cách đầu nhọn 2l/3).'
        },
        {
          heading: '2.2 Các hệ phương trình cân bằng chuẩn',
          body: 'Hệ lực không gian có tối đa 6 phương trình cân bằng độc lập (3 hình chiếu + 3 mômen trục). Hệ lực phẳng có 3 phương trình và có 3 dạng tương đương: dạng 1 (2 chiếu + 1 mômen), dạng 2 (1 chiếu + 2 mômen với AB không vuông góc trục chiếu), dạng 3 (3 mômen với A, B, C không thẳng hàng).'
        },
        {
          heading: '2.3 Quy trình 4 bước giải cân bằng vật và hệ vật',
          body: 'Bước 1: Chọn vật hoặc hệ vật khảo sát. Bước 2: Giải phóng liên kết, vẽ đủ lực hoạt động và phản lực (đổi chiều cặp nội lực khi tách vật). Bước 3: Chọn dạng phương trình cân bằng khử nhiều ẩn nhất. Bước 4: Giải ẩn và kiểm tra dấu của các liên kết một chiều.'
        }
      ],
      formulas: [
        { label: 'Vectơ chính và mômen chính (2.1, 2.3)', latex: "\\vec{R}' = \\sum \\vec{F}_k; \\quad \\vec{M}_O = \\sum \\vec{m}_O(\\vec{F}_k)", note: 'Điều kiện cân bằng tổng quát: R\' = 0 và MO = 0 (2.8).' },
        { label: 'Thu gọn lực phân bố phẳng (2.5, 2.6)', latex: 'R = \\int_0^l q(x)\\,dx; \\quad d = \\frac{\\int_0^l q(x)x\\,dx}{R}', note: 'Phân bố đều: R = q0.l đặt tại l/2; tam giác: R = q0.l/2 đặt tại 2l/3.' },
        { label: 'Cân bằng phẳng dạng 1 (2.13)', latex: '\\sum F_{kx} = 0; \\quad \\sum F_{ky} = 0; \\quad \\sum m_A(\\vec{F}_k) = 0', note: 'Quy ước phẳng (2.12): quay ngược chiều kim đồng hồ lấy dấu (+).' },
        { label: 'Cân bằng phẳng dạng 2 & 3 (2.14, 2.15)', latex: '\\sum F_{kx}=0,\\; \\sum m_A=0,\\; \\sum m_B=0 \\quad (AB \\not\\perp Ox)', note: 'Dạng 3: ΣmA = ΣmB = ΣmC = 0 với A, B, C không thẳng hàng.' }
      ],
      commonMistakes: [
        'Đưa giá trị ngẫu lực M vào phương trình hình chiếu lực ΣFx = 0 hoặc ΣFy = 0.',
        'Dùng dạng 2 nhưng chọn đoạn AB vuông góc trục chiếu Ox, hoặc dùng dạng 3 với 3 điểm A, B, C thẳng hàng làm phương trình phụ thuộc tuyến tính.',
        'Khi tách hai vật nối nhau qua bản lề B, quên đặt phản lực nội tại hai vật ngược chiều nhau (B\'x = -Bx, B\'y = -By).'
      ],
      realWorldTitle: 'Dầm cầu có đầu thừa chịu tải hỗn hợp và hệ dầm nối khớp (H.2.5–H.2.7)',
      realWorldCaption: 'Tải trọng tự trọng rải đều q0 được gom thành hợp lực Q = q0.l tại trung điểm đoạn tải; lực bánh xe nghiêng F phân tích theo Ox, Oy; ngẫu M chỉ góp vào phương trình mômen.',
      svgId: 'clt-ch02'
    },
    {
      id: 'ch03',
      part: 'Phần I: Tĩnh học vật rắn',
      number: 'Chương 3',
      title: 'Các bài toán đặc biệt (Đòn phẳng, Giàn)',
      pages: 'tr. 46–57',
      coreSummary: [
        'Bài toán đòn phẳng tìm nhanh điều kiện cân bằng chỉ bằng 1 phương trình mômen đối với trục quay O để loại bỏ hoàn toàn phản lực ổ trục.',
        'Giàn phẳng tĩnh định thỏa mãn điều kiện hình học k = 2n - 3 (k là số thanh, n là số nút); mọi thanh chỉ chịu kéo hoặc nén đúng tâm.',
        'Quy ước khi tính giàn: luôn vẽ mũi tên ứng lực thanh hướng ra khỏi nút (nghiệm dương là thanh chịu kéo, nghiệm âm là thanh chịu nén).',
        'Dùng phương pháp tách nút khi cần tính toàn bộ giàn và phương pháp mặt cắt Ritter (cắt tối đa 3 thanh ẩn) khi chỉ cần tìm nhanh vài thanh chỉ định.'
      ],
      theorySections: [
        {
          heading: '3.1 Bài toán đòn phẳng',
          body: 'Đòn phẳng là vật rắn có một trục quay cố định O chịu các lực nằm trong mặt phẳng vuông góc trục quay. Viết ΣmO(Fk) = 0 cho ngay quan hệ giữa lực phát động và lực cản.'
        },
        {
          heading: '3.2 Phương pháp tách nút',
          body: 'Tính trước các phản lực gối tựa bên ngoài của cả giàn. Sau đó tách lần lượt từng nút bắt đầu từ nút chỉ có tối đa 2 thanh chưa biết ứng lực; tại mỗi nút, hệ lực đồng quy phẳng cho 2 phương trình ΣFx = 0 và ΣFy = 0.'
        },
        {
          heading: '3.3 Phương pháp mặt cắt Ritter và tĩnh đồ Maxwell–Cremona',
          body: 'Cắt tưởng tượng giàn thành hai phần sao cho mặt cắt đi qua tối đa 3 thanh ẩn. Xét cân bằng một phần giàn, chọn tâm mômen tại giao điểm hai thanh ẩn để tìm trực tiếp thanh thứ ba trong 1 phương trình. Biểu đồ Maxwell–Cremona ghép các đa giác lực nút thành một hình khép kín.'
        }
      ],
      formulas: [
        { label: 'Cân bằng đòn phẳng (tr. 46)', latex: '\\sum m_O(\\vec{F}_k) = 0', note: 'Triệt tiêu trực tiếp phản lực tại trục quay O.' },
        { label: 'Điều kiện giàn phẳng tĩnh định (tr. 47)', latex: 'k = 2n - 3', note: 'k < 2n - 3: giàn biến hình; k > 2n - 3: giàn siêu tĩnh.' },
        { label: 'Quy tắc mặt cắt Ritter (tr. 50)', latex: '\\sum m_C(\\vec{F}_k) = 0; \\quad \\sum m_E(\\vec{F}_k) = 0; \\quad \\sum m_B(\\vec{F}_k) = 0', note: 'Ví dụ 3.2 (H.3.7–H.3.8): cắt qua S1, S4, S6, mỗi PT chỉ còn đúng 1 ẩn.' }
      ],
      commonMistakes: [
        'Đổi dấu sai khi mang giá trị ứng lực thanh đã tính từ nút trước sang nút kế tiếp (nếu giữ nguyên chiều mũi tên ra khỏi nút thì phải thay nguyên giá trị đại số kể cả dấu âm).',
        'Dựng mặt cắt Ritter cắt qua 4 thanh ẩn trở lên khiến hệ phương trình không giải trực tiếp được.',
        'Đọc nhầm chiều kéo/nén trên biểu đồ Maxwell–Cremona do quên đi vòng quanh từng nút theo chiều kim đồng hồ.'
      ],
      realWorldTitle: 'Giàn mái nhà xưởng 7 thanh với mặt cắt Ritter m-m (H.3.1, H.3.7–H.3.8)',
      realWorldCaption: 'Khung giàn tam giác đỡ mái chịu lực tại các nút đỉnh. Mặt cắt Ritter m-m cắt qua 3 thanh S1, S4, S6; lấy mômen quanh C loại bỏ S4 và S6 để giải thẳng S1.',
      svgId: 'clt-ch03'
    },
    {
      id: 'ch04',
      part: 'Phần I: Tĩnh học vật rắn',
      number: 'Chương 4',
      title: 'Ma sát (Ma sát trượt và ma sát lăn)',
      pages: 'tr. 58–71',
      coreSummary: [
        'Tại vùng tiếp xúc thực tế có ma sát, phản lực thu gọn về điểm tựa A gồm phản lực pháp N, lực ma sát trượt Fms, mômen ma sát xoay Mx và mômen ma sát lăn Ml.',
        'Định luật Coulomb ma sát tĩnh là bất đẳng thức (Fms ≤ fN) nên vật cân bằng trong cả một miền giá trị; dấu bằng chỉ xảy ra ở trạng thái giới hạn sắp trượt.',
        'Điều kiện cân bằng hình học qua nón ma sát: hợp lực toàn phần R phải nằm trong hoặc trên biên nón có nửa góc đỉnh φ (tgφ = f).',
        'Trong bài toán con lăn có cả trượt và lăn, hai điều kiện không trượt (Fms ≤ fN) và không lăn (Ml ≤ k2N) là độc lập nhau.'
      ],
      theorySections: [
        {
          heading: '4.1 Định luật Coulomb cho ma sát tĩnh và động',
          body: 'Sách phân biệt rõ hệ số ma sát tĩnh (f, k1, k2) ở (4.1) và hệ số ma sát động (f\', k\'1, k\'2) ở (4.2). Chiều của lực ma sát trượt và ngẫu ma sát lăn luôn ngược với xu hướng chuyển động tương đối của vật khảo sát.'
        },
        {
          heading: '4.2 Dây mềm ôm trụ tròn (Euler–Eytelwein)',
          body: 'Khi dây quấn quanh tang trụ cố định một góc ôm α (radian) với hệ số ma sát trượt f, lực giữ nhỏ nhất Q để chống lại lực kéo P giảm theo hàm mũ Q = P.e^(-fα). Chỉ cần quấn 2 vòng (α = 4π) với f = 0,5, lực giữ 20 N đã giữ được tải 10.000 N.'
        },
        {
          heading: '4.3 Cân bằng con lăn kết hợp ma sát trượt và lăn',
          body: 'Khi con lăn chịu lực kéo ngang Q và ngẫu dẫn động M, phải kiểm tra riêng trạng thái tới hạn trượt và tới hạn lăn; để khởi động lăn không trượt tĩnh cần RQ + kP < M ≤ (Rf + k)P.'
        }
      ],
      formulas: [
        { label: 'Định luật Coulomb ma sát tĩnh (4.1)', latex: 'F_{ms} \\le fN; \\quad M_x \\le k_1 N; \\quad M_l \\le k_2 N', note: 'Hệ số ma sát động tương ứng là f\', k\'1, k\'2 với dấu bằng (4.2).' },
        { label: 'Góc ma sát và nón ma sát (tr. 61)', latex: '\\operatorname{tg}\\varphi = f; \\quad \\alpha \\le \\varphi', note: 'Phản lực toàn phần R phải nằm trong nón ma sát góc đỉnh 2φ.' },
        { label: 'Dây mềm ôm trụ có ma sát (tr. 64)', latex: 'Q = P\\,e^{-f\\alpha} \\iff \\ln\\frac{P}{Q} = f\\alpha', note: 'Góc ôm α tính bằng radian.' },
        { label: 'Khởi động con lăn lăn không trượt (tr. 71)', latex: 'RQ + kP < M \\le (Rf + k)P', note: 'Đảm bảo vượt ngưỡng lăn nhưng chưa vượt ngưỡng trượt.' }
      ],
      commonMistakes: [
        'Tự động thay Fms = fN ngay từ đầu ở mọi bài toán tĩnh thay vì viết bất đẳng thức Fms ≤ fN.',
        'Cho rằng vật đạt đồng thời trạng thái sắp trượt và sắp lăn tại cùng một thời điểm.',
        'Quên xét hai chiều xu hướng trượt ngược nhau (lên dốc và xuống dốc) nên bỏ mất một đầu biên của miền cân bằng.'
      ],
      realWorldTitle: 'Thang tựa tường với nón ma sát và bánh xe chịu đồng thời ma sát trượt – lăn (H.4.2, H.4.9)',
      realWorldCaption: 'Tại chân thang, phản lực toàn phần R hợp bởi N và Fms phải nằm trong nón góc 2φ để thang không trượt. Trên bánh xe chủ động, Fms đẩy xe tiến tới trong khi ngẫu Ml cản chiều lăn.',
      svgId: 'clt-ch04'
    },
    {
      id: 'ch05',
      part: 'Phần I: Tĩnh học vật rắn',
      number: 'Chương 5',
      title: 'Trọng tâm',
      pages: 'tr. 72–82',
      coreSummary: [
        'Trọng tâm C là tâm của hệ lực trọng trường song song; vị trí của C gắn cố định với vật rắn và có thể nằm ngoài phần vật chất (như vành khăn, bản chữ U).',
        'Với vật đồng chất, bài toán tìm trọng tâm quy về hình học thuần túy theo thể tích V, diện tích phẳng S hoặc chiều dài đường cong L.',
        'Năm phương pháp thực hành: đối xứng, phân chia, bù trừ (gán diện tích/thể tích âm cho lỗ khuyết), tích phân và thực nghiệm (treo dây, cân phản lực).',
        'Cần thuộc lòng vị trí trọng tâm các hình cơ bản: cung tròn, hình quạt tròn, tam giác và khối chóp/nón.'
      ],
      theorySections: [
        {
          heading: '5.1 Công thức tổng quát và vật đồng chất',
          body: 'Từ định lý Varignon cho hệ lực song song, tọa độ trọng tâm bằng tổng tích tọa độ nhân trọng lượng chia tổng trọng lượng. Khi vật đồng chất, trọng lượng riêng triệt tiêu khỏi tử và mẫu nên chỉ còn tỉ số hình học theo V, S hoặc L.'
        },
        {
          heading: '5.2 Phương pháp phân chia và bù trừ lỗ khuyết',
          body: 'Khi gặp bản phẳng có khoét lỗ (như mặt bích tròn khoét lỗ lệch tâm H.5.4), ta bù đầy lỗ thành hình nguyên S1 rồi trừ đi phần lỗ S2 (gán S2 mang dấu âm ở cả tử số và mẫu số).'
        },
        {
          heading: '5.3 Phương pháp thực nghiệm cân phản lực',
          body: 'Với kết cấu phức tạp không đồng chất (như máy bay H.5.5), đặt các bánh lên bàn cân đo phản lực N1, N2 rồi viết phương trình mômen để tìm ngay hoành độ trọng tâm.'
        }
      ],
      formulas: [
        { label: 'Trọng tâm bản phẳng đồng chất (5.7)', latex: 'x_C = \\frac{\\sum S_k x_k}{\\sum S_k}; \\quad y_C = \\frac{\\sum S_k y_k}{\\sum S_k}', note: 'Dạng tích phân: xC = (1/S)∫x dS (5.11); tương tự cho V và L.' },
        { label: 'Cung tròn & Hình quạt tròn (5.13, tr. 80–81)', latex: 'x_{C,\\text{cung}} = R\\frac{\\sin\\alpha}{\\alpha}; \\quad x_{C,\\text{quạt}} = \\frac{2}{3}R\\frac{\\sin\\alpha}{\\alpha}', note: 'Góc ở tâm là 2α; α tính bằng radian.' },
        { label: 'Khối chóp và khối nón (5.15, tr. 82)', latex: 'CC_1 = \\frac{1}{3}CE = \\frac{1}{4}C_1E', note: 'Cách đáy một đoạn bằng 1/4 chiều cao trên đoạn nối đỉnh E với trọng tâm đáy C1.' }
      ],
      commonMistakes: [
        'Trong phương pháp bù trừ lỗ khuyết, quên trừ diện tích lỗ ở mẫu số (chỉ trừ ở tử số).',
        'Thay góc α bằng độ thay vì radian vào mẫu số công thức cung tròn và quạt tròn, hoặc nhầm góc ở tâm 2α với α.',
        'Quên dấu âm của tọa độ tâm hình thành phần khi nó nằm ở phía âm của hệ trục Oxy.'
      ],
      realWorldTitle: 'Đĩa mặt bích khoét lỗ lệch tâm (H.5.4) và cân trọng tâm máy bay (H.5.5)',
      realWorldCaption: 'Khoét lỗ bán kính r lệch tâm một đoạn a làm trọng tâm tổng C dịch sang phía đối diện một đoạn xC = -a.r²/(R² - r²).',
      svgId: 'clt-ch05'
    },
    {
      id: 'ch06',
      part: 'Phần II: Động học',
      number: 'Chương 6',
      title: 'Động học điểm',
      pages: 'tr. 84–91',
      coreSummary: [
        'Ba hệ mô tả chuyển động điểm: Descartes (x, y, z) khi chưa biết quỹ đạo; tọa độ cực (r, φ) cho chuyển động phẳng tâm; tọa độ tự nhiên (s) gắn tam diện Frenet khi đã biết quỹ đạo.',
        'Gia tốc tiếp Wτ = s̈ đặc trưng cho sự thay đổi độ lớn vận tốc; gia tốc pháp Wn = V²/ρ đặc trưng cho sự đổi hướng vận tốc và luôn hướng vào phía lõm quỹ đạo.',
        'Kiểm tra tính chất chuyển động: thẳng khi V × W = 0; nhanh dần khi V . W > 0; chậm dần khi V . W < 0.',
        'Từ phương trình Descartes tính được bán kính cong quỹ đạo ρ = V² / √(W² - Wτ²).'
      ],
      theorySections: [
        {
          heading: '6.1 Hệ tọa độ Descartes và tọa độ cực',
          body: 'Trong hệ Descartes, các vectơ đơn vị cố định nên chỉ cần đạo hàm trực tiếp tọa độ theo thời gian. Trong tọa độ cực, hai vectơ đơn vị r0 và φ0 quay theo góc φ(t) nên công thức gia tốc xuất hiện số hạng hướng tâm -rφ̇² và số hạng 2ṙφ̇.'
        },
        {
          heading: '6.2 Tọa độ tự nhiên và tam diện Frenet (Mτnb)',
          body: 'Gắn hệ trục động tại điểm M: trục tiếp tuyến τ dọc theo chiều tăng cung s, trục pháp tuyến chính n hướng vào tâm cong, trục trùng pháp tuyến b = τ × n. Vận tốc luôn nằm trên trục τ, gia tốc nằm trọn trong mặt phẳng mật tiếp (τ, n).'
        },
        {
          heading: '6.3 Quỹ đạo Xycloit của điểm trên vành bánh xe',
          body: 'Điểm trên vành bánh xe bán kính R lăn không trượt với vận tốc tâm V0 = Rω vẽ đường cong vòm Xycloit; vận tốc của nó luôn hướng về đỉnh cao nhất của bánh xe.'
        }
      ],
      formulas: [
        { label: 'Vận tốc & gia tốc Descartes (6.3, 6.4)', latex: '\\vec{V} = \\dot{\\vec{r}} = (\\dot{x},\\dot{y},\\dot{z}); \\quad \\vec{W} = \\ddot{\\vec{r}} = (\\ddot{x},\\ddot{y},\\ddot{z})', note: 'Đánh giá nhanh/chậm dần: d(V²)/dt = 2 V.W (6.6).' },
        { label: 'Tọa độ cực (6.9, 6.10)', latex: '\\vec{V} = \\dot{r}\\vec{r}_0 + r\\dot{\\varphi}\\vec{\\varphi}_0; \\quad \\vec{W} = (\\ddot{r} - r\\dot{\\varphi}^2)\\vec{r}_0 + (r\\ddot{\\varphi} + 2\\dot{r}\\dot{\\varphi})\\vec{\\varphi}_0', note: 'Đạo hàm vectơ đơn vị: ṙ0 = φ̇.φ0 và φ̇0 = -φ̇.r0 (6.8).' },
        { label: 'Tọa độ tự nhiên Frenet (6.12–6.15)', latex: '\\vec{V} = \\dot{s}\\vec{\\tau}; \\quad \\vec{W} = \\ddot{s}\\vec{\\tau} + \\frac{\\dot{s}^2}{\\rho}\\vec{n}; \\quad W_\\tau = \\ddot{s},\\; W_n = \\frac{V^2}{\\rho}', note: 'Bán kính cong quỹ đạo: ρ = V² / Wn.' }
      ],
      commonMistakes: [
        'Nhầm độ lớn gia tốc tiếp Wτ = |dV/dt| với độ lớn gia tốc toàn phần W = √(Wτ² + Wn²).',
        'Nghĩ rằng chuyển động cong đều có gia tốc bằng 0 (thực tế Wτ = 0 nhưng Wn = V²/ρ khác 0).',
        'Lưu ý lỗi in nhỏ ở tr. 86 bản gốc: mục d ghi "V giảm theo thời gian ⇔ V.W = 0" (đúng phải là V = const).'
      ],
      realWorldTitle: 'Ô tô tăng tốc qua đoạn đường cua cong (tam diện Frenet Mτn)',
      realWorldCaption: 'Khi xe vừa vào cua vừa tăng ga, gia tốc tiếp Wτ cùng chiều vận tốc V, gia tốc pháp Wn hướng vào tâm cua; tổng hai vectơ tạo nên gia tốc toàn phần W.',
      svgId: 'clt-ch06'
    },
    {
      id: 'ch07',
      part: 'Phần II: Động học',
      number: 'Chương 7',
      title: 'Chuyển động cơ bản của vật rắn',
      pages: 'tr. 92–100',
      coreSummary: [
        'Vật rắn chuyển động tịnh tiến khi mọi đoạn thẳng thuộc vật luôn giữ nguyên phương; mọi điểm có cùng vận tốc, cùng gia tốc và quỹ đạo y hệt nhau (có thể là tịnh tiến cong hoặc tịnh tiến tròn).',
        'Trong chuyển động quay quanh trục cố định, vận tốc và gia tốc các điểm trên một tia bán kính phân bố tuyến tính theo r; góc nghiêng α của vectơ gia tốc không phụ thuộc r.',
        'Đổi đơn vị bắt buộc: từ số vòng/phút n sang rad/s bằng ω = nπ/30.',
        'Tỉ số truyền động đai, xích, bánh răng bằng tỉ lệ nghịch bán kính hoặc số răng; ăn khớp ngoài quay ngược chiều (dấu -), ăn khớp trong và đai hở quay cùng chiều (dấu +).'
      ],
      theorySections: [
        {
          heading: '7.1 Chuyển động tịnh tiến của vật rắn',
          body: 'Không được đánh đồng tịnh tiến với chuyển động thẳng. Ví dụ thanh truyền của cơ cấu 4 khâu hình bình hành hoặc cabin đu quay công viên chuyển động tịnh tiến theo quỹ đạo tròn: mọi điểm trên cabin đều có cùng V và W.'
        },
        {
          heading: '7.2 Chuyển động quay quanh trục cố định',
          body: 'Vị trí vật xác định bằng một góc quay φ(t). Điểm M cách trục quay đoạn r có vận tốc vuông góc bán kính V = rω, gia tốc tiếp Wτ = rε và gia tốc pháp hướng vào trục Wn = rω². Quay nhanh dần khi ωε > 0, chậm dần khi ωε < 0.'
        },
        {
          heading: '7.3 Cơ cấu truyền động cơ bản',
          body: 'Hai bánh răng ăn khớp có vận tốc tại điểm tiếp xúc bằng nhau nên ω1R1 = ω2R2. Cơ cấu cam biến chuyển động quay của đĩa cam thành chuyển động tịnh tiến của cần đẩy.'
        }
      ],
      formulas: [
        { label: 'Chuyển động tịnh tiến (7.2, 7.3)', latex: '\\vec{V}_B = \\vec{V}_A; \\quad \\vec{W}_B = \\vec{W}_A', note: 'Mọi điểm thuộc vật tịnh tiến có trạng thái động học như nhau.' },
        { label: 'Vận tốc & gia tốc vật quay (tr. 95–96)', latex: 'V = r\\omega; \\quad W_\\tau = r\\varepsilon; \\quad W_n = r\\omega^2; \\quad W = r\\sqrt{\\varepsilon^2 + \\omega^4}', note: 'Góc nghiêng gia tốc: tgα = Wτ/Wn = ε/ω² không phụ thuộc r (H.7.5).' },
        { label: 'Dạng vectơ quay quanh trục cố định (tr. 96)', latex: '\\vec{V} = \\vec{\\omega} \\times \\vec{\\rho}; \\quad \\vec{W} = \\vec{\\varepsilon} \\times \\vec{\\rho} + \\vec{\\omega} \\times \\vec{V}', note: 'Đổi tốc độ vòng/phút: ω = nπ/30 (rad/s).' },
        { label: 'Tỉ số truyền động bánh răng / đai (7.11)', latex: '\\frac{\\omega_2}{\\omega_1} = \\pm \\frac{R_1}{R_2} = \\pm \\frac{Z_1}{Z_2}', note: 'Dấu (+) khi quay cùng chiều (đai hở, ăn khớp trong); dấu (-) khi ăn khớp ngoài.' }
      ],
      commonMistakes: [
        'Nhầm tịnh tiến tròn với chuyển động quay quanh trục.',
        'Thay trực tiếp n (vòng/phút) vào công thức V = rω mà quên nhân π/30.',
        'Đặt sai chiều quay cho bánh răng ăn khớp ngoài (phải ngược chiều nhau).'
      ],
      realWorldTitle: 'Hộp giảm tốc bánh răng kéo tời nâng và phân bố tuyến tính V, W (H.7.5)',
      realWorldCaption: 'Hai bánh răng ăn khớp ngoài quay ngược chiều với ω2/ω1 = -R1/R2; trên mỗi tia bán kính của bánh quay, vận tốc phân bố dạng tam giác vuông và gia tốc nghiêng một góc α không đổi.',
      svgId: 'clt-ch07'
    },
    {
      id: 'ch08',
      part: 'Phần II: Động học',
      number: 'Chương 8',
      title: 'Chuyển động phức hợp của điểm',
      pages: 'tr. 101–114',
      coreSummary: [
        'Tách chuyển động của điểm M thành 3 thành phần: tuyệt đối (trong hệ cố định), tương đối (trong hệ động) và chuyển động theo (của trùng điểm M* gắn chặt vào hệ động tại thời điểm xét).',
        'Định lý hợp vận tốc: Va = Vr + Ve. Định lý hợp gia tốc: Wa = Wr + We + WC (thêm gia tốc Coriolis).',
        'Gia tốc Coriolis WC = 2ωe × Vr bằng 0 khi hệ động tịnh tiến (ωe = 0) hoặc khi Vr song song với ωe.',
        'Quy tắc thực hành dựng WC: chiếu Vr lên mặt phẳng vuông góc ωe rồi quay 90° theo đúng chiều quay của ωe.'
      ],
      theorySections: [
        {
          heading: '8.1 Cách chọn hệ động thông minh',
          body: 'Chọn hệ động sao cho quỹ đạo tương đối của điểm M đơn giản nhất (thường là khâu có rãnh trượt thẳng hoặc cung tròn). Luôn giải xong bài toán vận tốc trước để biết chính xác độ lớn và chiều thật của Vr, ωe rồi mới giải gia tốc.'
        },
        {
          heading: '8.2 Gia tốc Coriolis WC',
          body: 'WC sinh ra do sự tương tác giữa chuyển động tương đối Vr và chuyển động quay ωe của hệ động. Độ lớn WC = 2ωe.Vr⊥. Khi viết phương trình chiếu vectơ gia tốc, chọn trục chiếu vuông góc với thành phần ẩn thừa (ví dụ chiếu lên phương vuông góc rãnh trượt để loại Wrτ).'
        }
      ],
      formulas: [
        { label: 'Định lý hợp vận tốc (8.7)', latex: '\\vec{V}_a = \\vec{V}_r + \\vec{V}_e', note: 'Dùng hình bình hành hoặc phương trình chiếu lên 2 trục vuông góc.' },
        { label: 'Định lý hợp gia tốc (8.8)', latex: '\\vec{W}_a = \\vec{W}_r + \\vec{W}_e + \\vec{W}_C', note: 'Triển khai đầy đủ gồm các thành phần tiếp tuyến và pháp tuyến.' },
        { label: 'Gia tốc Coriolis (8.9)', latex: '\\vec{W}_C = 2\\vec{\\omega}_e \\times \\vec{V}_r; \\quad W_C = 2\\omega_e V_{r\\perp}', note: 'Hướng của WC: quay vectơ Vr⊥ một góc 90° theo chiều ωe.' }
      ],
      commonMistakes: [
        'Quên hẳn thành phần gia tốc Coriolis WC khi hệ động đang quay.',
        'Quay ngược chiều 90° khi xác định hướng WC, hoặc dùng nhầm chiều giả định thay vì chiều thật của Vr sau khi giải vận tốc.',
        'Quên thành phần gia tốc pháp Wen hoặc Wrn khi quỹ đạo theo hoặc quỹ đạo tương đối là đường cong.'
      ],
      realWorldTitle: 'Viên bi trượt dọc rãnh trên đĩa quay đều (H.8.6, tr. 107)',
      realWorldCaption: 'Gắn hệ động Oxy lên đĩa quay ωe: vận tốc tương đối Vr dọc theo rãnh, vận tốc theo Ve vuông góc OI; gia tốc Coriolis WC = 2ωeVr hướng vuông góc Vr theo chiều quay của đĩa.',
      svgId: 'clt-ch08'
    },
    {
      id: 'ch09',
      part: 'Phần II: Động học',
      number: 'Chương 9',
      title: 'Chuyển động song phẳng của vật rắn',
      pages: 'tr. 115–143',
      coreSummary: [
        'Chuyển động song phẳng của hình phẳng S phân tích thành tịnh tiến theo cực A và quay quanh cực A với ω, ε (không phụ thuộc cách chọn cực).',
        'Phương pháp Tâm vận tốc tức thời (TVTTT) P (nơi VP = 0) giúp tìm vận tốc mọi điểm cực nhanh theo công thức VM = PM.ω.',
        'Tìm gia tốc dùng quan hệ gia tốc hai điểm WM = WN + WMNτ + WMNn; tuyệt đối KHÔNG dùng TVTTT P để tính gia tốc vì WP ≠ 0.',
        'Nắm vững công thức Willis cho cơ cấu bánh răng hành tinh/vi sai và công thức ròng rọc động.'
      ],
      theorySections: [
        {
          heading: '9.1 Bốn quy tắc dựng Tâm vận tốc tức thời P (H.9.5, tr. 119)',
          body: '1) Biết phương vận tốc 2 điểm M, N không song song: dựng 2 đường vuông góc với VM và VN cắt nhau tại P. 2) Biết VM // VN và vuông góc MN: P là giao điểm MN và đường nối 2 đầu mút vectơ. 3) VM // VN nhưng không vuông góc MN: hình phẳng tịnh tiến tức thời (ω = 0). 4) Bánh xe lăn không trượt trên nền cố định: tiếp điểm là P.'
        },
        {
          heading: '9.2 Quan hệ gia tốc hai điểm',
          body: 'Phân tích WM = WN + WMNτ + WMNn, trong đó WMNn = MN.ω² luôn hướng từ M về cực N, còn WMNτ = MN.ε vuông góc MN. Chiếu phương trình vectơ lên trục MN hoặc trục vuông góc để tìm ẩn.'
        },
        {
          heading: '9.3 Cơ cấu vi sai / hành tinh (Công thức Willis, H.9.11)',
          body: 'Chọn cần quay OA làm hệ động và chọn chiều dương chung cho các vận tốc góc đại số. Công thức Willis liên hệ trực tiếp ω1, ω2 và ωo, đạo hàm hai vế cho ngay quan hệ gia tốc góc ε1, ε2, εo.'
        }
      ],
      formulas: [
        { label: 'Vận tốc hai điểm & TVTTT P (9.8, tr. 118–119)', latex: '\\vec{V}_M = \\vec{V}_N + \\vec{\\omega} \\times \\overrightarrow{NM}; \\quad V_M = PM . \\omega', note: 'Hình chiếu vận tốc hai điểm lên đường nối MN bằng nhau.' },
        { label: 'Gia tốc hai điểm (9.10–9.11, tr. 120)', latex: '\\vec{W}_M = \\vec{W}_N + \\vec{W}_{MN}^\\tau + \\vec{W}_{MN}^n \\quad (W_{MN}^n = MN.\\omega^2,\\; W_{MN}^\\tau = MN.\\varepsilon)', note: 'WMNn luôn hướng từ M về cực N.' },
        { label: 'Công thức Willis cơ cấu vi sai (9.15–9.16, tr. 124)', latex: '\\frac{\\bar{\\omega}_1 - \\omega_o}{\\bar{\\omega}_2 - \\omega_o} = \\pm \\frac{R_2}{R_1}', note: 'Tiếp xúc trong (+): ω1 = ((R1-R2)/R1)ωo + (R2/R1)ω2; tiếp xúc ngoài (-).' },
        { label: 'Ròng rọc động (tr. 125)', latex: '\\omega = \\frac{V_H - V_I}{R + r}; \\quad \\varepsilon = \\frac{W_H - W_I}{R + r}', note: 'H và I là hai điểm dây tiếp xúc với hai nhánh song song.' }
      ],
      commonMistakes: [
        'Lỗi nặng nhất: coi TVTTT P có gia tốc bằng 0 để tính gia tốc (thực tế điểm tiếp xúc bánh xe lăn không trượt có WP = Rω² hướng vào tâm).',
        'Vẽ ngược chiều gia tốc pháp tương đối WMNn (phải hướng từ điểm đang tìm M về cực N).',
        'Quên dấu đại số khi hai bánh răng trong cơ cấu hành tinh quay ngược chiều nhau.'
      ],
      realWorldTitle: 'Cơ cấu trục khuỷu – thanh truyền – piston và dựng TVTTT P (H.9.5)',
      realWorldCaption: 'Thanh truyền AB trong động cơ đốt trong chuyển động song phẳng: giao điểm hai đường vuông góc với VA và VB xác định ngay Tâm vận tốc tức thời P để tìm tốc độ piston VB.',
      svgId: 'clt-ch09'
    },
    {
      id: 'ch10',
      part: 'Phần III: Động lực học',
      number: 'Chương 10',
      title: 'Mở đầu động lực học. PTVP chuyển động chất điểm và hệ chất điểm',
      pages: 'tr. 145–154',
      coreSummary: [
        'Thiết lập phương trình vi phân chuyển động dựa trên định luật II Newton trong hệ quy chiếu quán tính.',
        'Chọn hệ tọa độ Descartes khi chưa biết quỹ đạo, và chọn hệ tọa độ tự nhiên Mτnb khi đã biết trước hình dạng quỹ đạo.',
        'Hai bài toán cơ bản: bài toán thuận (biết chuyển động → đạo hàm tìm lực) và bài toán nghịch (biết lực → tích phân kèm điều kiện đầu tìm quy luật chuyển động).',
        'Luôn viết PTVP tại vị trí bất kỳ (không chọn vị trí đặc biệt) và kiểm tra điều kiện ràng buộc vật lý như áp lực R > 0.'
      ],
      theorySections: [
        {
          heading: '10.1 PTVP chuyển động chất điểm (tr. 147)',
          body: 'Trong hệ tự nhiên Mτnb, phương trình theo trục pháp tuyến n cho phép tính trực tiếp phản lực pháp tuyến R của mặt đường cong lên vật (như bài toán xe tải chạy qua cầu cong VD 10.1).'
        },
        {
          heading: '10.2 Dao động lò xo và hệ chất điểm (tr. 148–153)',
          body: 'Khi đặt gốc tọa độ tại vị trí cân bằng tĩnh của vật treo lò xo, trọng lực mg tự khử với lực đàn hồi tĩnh cδ, đưa về phương trình dao động điều hòa chuẩn ẍ + (g/δ)x = 0.'
        }
      ],
      formulas: [
        { label: 'PTVP dạng vectơ & Descartes (10.1–10.2)', latex: 'm\\ddot{\\vec{r}} = \\vec{F} \\iff m\\ddot{x}=F_x,\\; m\\ddot{y}=F_y,\\; m\\ddot{z}=F_z', note: 'Áp dụng khi chưa biết trước hình dạng quỹ đạo.' },
        { label: 'PTVP dạng tọa độ tự nhiên (10.3)', latex: 'm\\ddot{s} = F_\\tau; \\quad m\\frac{V^2}{\\rho} = F_n; \\quad 0 = F_b', note: 'Dùng trực tiếp khi đã biết quỹ đạo cong bán kính ρ.' },
        { label: 'Xe chạy qua cầu cong bán kính r (VD 10.1, tr. 149)', latex: 'R = m\\left(g\\cos\\varphi - \\frac{V^2}{r}\\right) > 0', note: 'Điều kiện để bánh xe không bay khỏi mặt cầu.' },
        { label: 'PTVP hệ chất điểm (10.4–10.5)', latex: 'm_k\\vec{W}_k = \\vec{F}_k^e + \\vec{F}_k^i = \\vec{F}_k + \\vec{R}_k', note: 'Phân loại theo ngoại/nội lực hoặc hoạt động/liên kết.' }
      ],
      commonMistakes: [
        'Lập phương trình vi phân tại vị trí cân bằng hoặc đỉnh cầu thay vì một vị trí góc φ bất kỳ.',
        'Quên kiểm tra điều kiện áp lực R > 0 khi vật chuyển động trên bề mặt tựa một chiều.',
        'Quên khử độ giãn tĩnh δ của lò xo khi đặt gốc tọa độ tại vị trí cân bằng tĩnh.'
      ],
      realWorldTitle: 'Xe tải chạy qua cầu cong bán kính r (H.10.2, VD 10.1 tr. 149)',
      realWorldCaption: 'Xét xe tại vị trí góc φ bất kỳ với hệ trục tự nhiên Mτn: chiếu lên phương pháp tuyến n hướng về tâm O cho áp lực lên cầu R = m(g.cosφ - V²/r).',
      svgId: 'clt-ch10'
    },
    {
      id: 'ch11',
      part: 'Phần III: Động lực học',
      number: 'Chương 11',
      title: "Nguyên lý D'Alembert",
      pages: 'tr. 155–175',
      coreSummary: [
        'Momen quán tính trục JΔ đo mức quán tính quay của vật rắn; dùng Định lý dời trục song song JΔ = JΔC + Md² khi trục quay không qua khối tâm.',
        'Nguyên lý D\'Alembert: cộng thêm lực quán tính Fqt = -mW (ngược chiều gia tốc) vào hệ lực thực để giải bài toán động lực học bằng các phương trình cân bằng tĩnh học.',
        'Với vật rắn chuyển động song phẳng, hệ lực quán tính thu gọn về khối tâm C thành lực Rqt = -MWC và ngẫu MCqt = -εJCz.',
        'Điều kiện cân bằng động trục quay (triệt tiêu hoàn toàn phản lực động ở ổ bi): trục quay phải là trục quán tính chính trung tâm (xC = yC = 0 và Jzx = Jzy = 0).'
      ],
      theorySections: [
        {
          heading: '11.1 Momen quán tính và tích quán tính (tr. 156–158)',
          body: 'Nhớ nhanh các vật đồng chất: thanh dài L qua đầu J = ML²/3 (qua giữa ML²/12); vành tròn J = MR²; đĩa tròn / trụ đặc J = MR²/2. Tích quán tính Jxz, Jyz đo mức độ lệch đối xứng khối lượng dọc theo trục quay.'
        },
        {
          heading: '11.2 Cân bằng động ổ trục quay (tr. 161–163)',
          body: 'Ngay cả khi khối tâm nằm đúng trên trục quay (xC = yC = 0, cân bằng tĩnh), nếu đĩa tuabin lắp nghiêng một góc α làm tích quán tính Jxz ≠ 0 thì khi quay nhanh vẫn sinh ra cặp phản lực động rất lớn phá hỏng ổ bi.'
        }
      ],
      formulas: [
        { label: 'Định lý dời trục song song (11.12)', latex: 'J_\\Delta = J_{\\Delta C} + Md^2', note: 'Thanh qua đầu: ML²/3 (11.9); vành: MR² (11.10); đĩa đặc: MR²/2 (11.11).' },
        { label: 'Thu gọn lực quán tính song phẳng (11.19, 11.22)', latex: '\\vec{R}^{qt} = -M\\vec{W}_C; \\quad \\vec{M}_C^{qt} = -\\varepsilon J_{Cz}\\vec{k}', note: 'Luôn vẽ ngược chiều với gia tốc khối tâm WC và gia tốc góc ε.' },
        { label: 'Điều kiện cân bằng động trục quay (11.25)', latex: 'x_C = y_C = 0; \\quad J_{zx} = J_{zy} = 0', note: 'Trục quay phải là trục quán tính chính trung tâm.' },
        { label: 'PTVP chuyển động song phẳng (11.26)', latex: 'M\\ddot{x}_C = \\sum F_{kx}^e; \\quad M\\ddot{y}_C = \\sum F_{ky}^e; \\quad J_{z_C}\\ddot{\\varphi} = \\sum m_{z_C}(\\vec{F}_k^e)', note: 'Suy trực tiếp từ D\'Alembert cho tấm phẳng.' }
      ],
      commonMistakes: [
        'Vẽ lực quán tính Rqt hoặc ngẫu MCqt cùng chiều thay vì ngược chiều với WC và ε.',
        'Cho rằng chỉ cần cân bằng tĩnh (xC = yC = 0) là đủ để triệt tiêu phản lực động ở ổ trục.',
        'Trong bài toán lăn không trượt, giải xong không kiểm tra lại điều kiện |Fms| ≤ fN.'
      ],
      realWorldTitle: 'Đĩa tuabin lắp nghiêng gây phản lực động ổ trục & bánh xe lăn (H.11.8, VD 11.4, 11.8)',
      realWorldCaption: 'Đặt thêm Rqt = -MWC và Mqt = -JCε ngược chiều gia tốc lên bánh xe lăn không trượt, ta viết ngay 3 phương trình cân bằng tĩnh để tìm phản lực N, Fms và gia tốc.',
      svgId: 'clt-ch11'
    },
    {
      id: 'ch12',
      part: 'Phần III: Động lực học',
      number: 'Chương 12',
      title: 'Các định lý tổng quát động lực học',
      pages: 'tr. 176–205',
      coreSummary: [
        'Ba định lý khối tâm, động lượng và mômen động lượng chỉ phụ thuộc ngoại lực (khử sạch nội lực liên kết giữa các vật trong hệ).',
        'Định lý động năng (dạng hữu hạn ΔT = ΣA tìm vận tốc; dạng đạo hàm dT/dt = ΣN tìm gia tốc) là công cụ nhanh nhất cho cơ hệ 1 bậc tự do nhiều vật nối với nhau.',
        'Động năng vật chuyển động song phẳng gồm đủ 2 số hạng: tịnh tiến khối tâm và quay quanh khối tâm (T = ½MVc² + ½Jcω²).',
        'Lực ma sát tĩnh khi vật lăn không trượt có công bằng 0 (vì vận tốc tiếp điểm bằng 0); chỉ ngẫu ma sát lăn Ml sinh công âm -Ml.φ.'
      ],
      theorySections: [
        {
          heading: '12.1 Định lý chuyển động khối tâm, động lượng và mômen động lượng',
          body: 'Khi tổng hình chiếu ngoại lực theo trục x bằng 0 và hệ đứng yên ban đầu, hoành độ khối tâm bảo toàn (Σmk.Δxk = 0). Định lý động lượng đặc biệt mạnh cho bài toán dòng chất lỏng chảy qua ống cong (VD 12.5).'
        },
        {
          heading: '12.2 Định lý động năng và bảo toàn cơ năng',
          body: 'Tổng công nội lực của vật rắn tuyệt đối bằng 0 (12.32), nhưng công nội lực đàn hồi của lò xo phải được tính đầy đủ. Trong trường lực thế (trọng lực, lò xo), cơ năng E = T + Π bảo toàn.'
        }
      ],
      formulas: [
        { label: 'Chuyển động khối tâm & Động lượng (12.6, 12.8)', latex: 'M\\vec{W}_C = \\sum \\vec{F}_k^e; \\quad \\frac{d\\vec{Q}}{dt} = \\sum \\vec{F}_k^e', note: 'Động lượng hệ Q = M.VC (12.5); bảo toàn khi ΣFe = 0.' },
        { label: 'Mômen động lượng vật quay (12.12, 12.15)', latex: '\\frac{dL_\\Delta}{dt} = \\sum m_\\Delta(\\vec{F}_k^e); \\quad J_\\Delta\\varepsilon = \\sum m_\\Delta(\\vec{F}_k^e)', note: 'LΔ = JΔ.ω cho vật quay quanh trục cố định (12.4).' },
        { label: 'Động năng vật chuyển động song phẳng (12.37)', latex: 'T = \\frac{1}{2}J_C\\omega^2 + \\frac{1}{2}MV_C^2', note: 'Tịnh tiến: ½MV² (12.34); quay cố định: ½JΔω² (12.35).' },
        { label: 'Định lý động năng (12.40, 12.41)', latex: '\\Delta T = T - T_0 = \\sum A_k^e + \\sum A_k^i; \\quad \\frac{dT}{dt} = \\sum N_k^e + \\sum N_k^i', note: 'Lăn không trượt: dA(Fms) = 0 (12.30), dA(Ml) = -Ml.dφ (12.31).' }
      ],
      commonMistakes: [
        'Tính công của lực ma sát tĩnh Fms trong chuyển động lăn không trượt khác 0.',
        'Tính thiếu số hạng quay ½JCω² hoặc thiếu số hạng tịnh tiến ½MVC² khi gom động năng con lăn song phẳng.',
        'Đưa nhầm nội lực vào định lý động lượng hoặc quên tính công trọng lực của đoạn dây có khối lượng thay đổi.'
      ],
      realWorldTitle: 'Dòng nước qua cút ống cong (VD 12.5) và hệ băng chuyền nghiêng hai trống (H.12.18)',
      realWorldCaption: 'Áp dụng định lý động năng cho băng chuyền nghiêng giúp gom động năng hai trống quay, băng tải và kiện hàng vào một phương trình vô hướng duy nhất để tìm nhanh vận tốc và gia tốc.',
      svgId: 'clt-ch12'
    },
    {
      id: 'ch13',
      part: 'Phần III: Động lực học',
      number: 'Chương 13',
      title: 'Nguyên lý di chuyển khả dĩ',
      pages: 'tr. 206–221',
      coreSummary: [
        'Di chuyển khả dĩ {δrk} là dịch chuyển vô cùng bé phù hợp liên kết tại thời điểm đang xét (xem thời gian t cố định). Liên kết lý tưởng có tổng công khả dĩ phản lực bằng 0.',
        'Số bậc tự do r bằng số tọa độ suy rộng độc lập tối thiểu đủ xác định vị trí cả cơ hệ.',
        'Nguyên lý DCKD: cơ hệ có liên kết lý tưởng cân bằng khi và chỉ khi tổng công khả dĩ các lực hoạt động bằng 0 (tương đương mọi lực suy rộng Qi = 0).',
        'Ứng dụng mạnh nhất: tìm trực tiếp quan hệ lực cân bằng máy cơ khí hoặc tìm thẳng 1 phản lực liên kết bằng cách giải phóng đúng liên kết đó.'
      ],
      theorySections: [
        {
          heading: '13.1 Ba phương pháp tính lực suy rộng Qi',
          body: 'Cách 1: Tính trực tiếp từ định nghĩa Qi = ΣFk . (∂rk/∂qi). Cách 2 (dùng nhiều nhất): Cho riêng tọa độ qi một số gia δqi > 0 (giữ cố định các qj khác), tính tổng công khả dĩ rồi chia cho δqi. Cách 3: Với lực thế, Qi = -∂Π/∂qi.'
        },
        {
          heading: '13.2 Tìm phản lực liên kết không cần tách vật',
          body: 'Bỏ đúng một liên kết cần tìm phản lực (ví dụ gối tựa C của dầm ghép Gerber), thay bằng phản lực RC đóng vai trò lực hoạt động mới. Cơ hệ trở thành hệ 1 bậc tự do; viết ΣδAk = 0 giải thẳng RC trong một dòng.'
        }
      ],
      formulas: [
        { label: 'Công khả dĩ và lực suy rộng (13.9–13.11)', latex: '\\sum \\delta A_k = \\sum \\vec{F}_k . \\delta\\vec{r}_k = \\sum_{i=1}^r Q_i\\,\\delta q_i; \\quad Q_i = \\sum \\vec{F}_k . \\frac{\\partial \\vec{r}_k}{\\partial q_i}', note: 'Với lực thế: Qi = -∂Π/∂qi + Qi(không thế) (tr. 214).' },
        { label: 'Nguyên lý di chuyển khả dĩ (13.13–13.14)', latex: '\\sum_{k=1}^N \\vec{F}_k . \\delta\\vec{r}_k = 0 \\iff Q_i = 0 \\quad (i = 1\\dots r)', note: 'Áp dụng cho cơ hệ có liên kết giữ, lý tưởng.' }
      ],
      commonMistakes: [
        'Viết tổng công khả dĩ nhưng quên dùng phương trình hình học khử các biến phân phụ thuộc nhau.',
        'Sai dấu khi lấy biến phân hàm lượng giác: δ(cosβ) = -sinβ.δβ.',
        'Giải phóng thừa nhiều hơn một liên kết khi tìm phản lực khiến cơ hệ có 2 bậc tự do.'
      ],
      realWorldTitle: 'Máy ép cơ khí đòn khuỷu đối xứng khuếch đại lực (H.13.11, tr. 218)',
      realWorldCaption: 'Tác dụng lực nhỏ Q ở đỉnh I tạo lực ép lớn P lên phôi tại D và E; cho cơ cấu di chuyển khả dĩ δα, δβ thu ngay quan hệ khuếch đại lực mà không cần tính phản lực từng khớp.',
      svgId: 'clt-ch13'
    },
    {
      id: 'ch14',
      part: 'Phần III: Động lực học',
      number: 'Chương 14',
      title: 'Phương trình tổng quát động lực học và phương trình Lagrange II',
      pages: 'tr. 222–237',
      coreSummary: [
        'Phương trình tổng quát ĐLH kết hợp Nguyên lý D\'Alembert với DCKD, loại bỏ hoàn toàn phản lực liên kết lý tưởng để tìm thẳng gia tốc của cơ hệ nhiều bậc tự do.',
        'Phương trình Lagrange loại II thiết lập hệ r phương trình vi phân chuyển động hoàn toàn từ các đại lượng vô hướng (động năng T và lực suy rộng Qi hoặc hàm Lagrange L = T - Π).',
        'Quy trình 5 bước chuẩn: tìm số bậc tự do → chọn tọa độ đủ qi → tính Qi → tính T(qi, q̇i) trong chuyển động thực → đạo hàm thay vào (14.12).',
        'Tích phân Xycolic: nếu T không chứa qi tường minh và Qi = 0 thì động lượng suy rộng ∂T/∂q̇i bảo toàn.'
      ],
      theorySections: [
        {
          heading: '14.1 Phương trình tổng quát động lực học (tr. 223)',
          body: 'Đặt các lực quán tính thu gọn lên từng vật rắn, sau đó cho cơ hệ thực hiện lần lượt r di chuyển khả dĩ độc lập. Chú ý: ma sát tĩnh khi con lăn lăn không trượt không sinh công khả dĩ nên vẫn là liên kết lý tưởng.'
        },
        {
          heading: '14.2 Quy trình 5 bước lập phương trình Lagrange II (tr. 228–229)',
          body: 'Điểm mấu chốt là động năng T phải tính trong chuyển động thực (có mặt đầy đủ mọi vận tốc suy rộng q̇1, ..., q̇r), còn lực suy rộng Qi có thể tính bằng cách cố định từng tọa độ khi cho DCKD riêng phần.'
        }
      ],
      formulas: [
        { label: 'Phương trình tổng quát ĐLH (14.3)', latex: '\\sum_{k=1}^N (\\vec{F}_k - m_k\\vec{W}_k) . \\delta\\vec{r}_k = 0', note: 'Khử hoàn toàn phản lực của mọi liên kết lý tưởng.' },
        { label: 'Phương trình Lagrange loại II (14.12)', latex: '\\frac{d}{dt}\\left(\\frac{\\partial T}{\\partial \\dot{q}_i}\\right) - \\frac{\\partial T}{\\partial q_i} = Q_i \\quad (i = 1\\dots r)', note: 'Hệ bảo toàn với L = T - Π: d/dt(∂L/∂q̇i) - ∂L/∂qi = 0 (14.13).' },
        { label: 'Tích phân Xycolic (14.14–14.15)', latex: '\\frac{\\partial T}{\\partial q_i} = 0,\\; Q_i = 0 \\implies \\frac{\\partial T}{\\partial \\dot{q}_i} = \\text{const}', note: 'Ví dụ xe con cầu trục mang con lắc: tọa độ ngang y là tọa độ Xycolic.' }
      ],
      commonMistakes: [
        'Cố định bớt một tọa độ suy rộng khi tính động năng T (sai nghiêm trọng; T phải tính trong chuyển động thực).',
        'Đạo hàm toàn phần theo thời gian d/dt(∂T/∂q̇i) bị thiếu số hạng đạo hàm hàm hợp theo qi.',
        'Lầm tưởng ma sát tĩnh ở con lăn lăn không trượt làm mất tính lý tưởng của liên kết.'
      ],
      realWorldTitle: 'Xe con cầu trục mang tải lắc 2 bậc tự do (VD 14.7) và bộ điều tốc ly tâm (VD 14.8)',
      realWorldCaption: 'Xe con khối lượng m1 chạy ngang (tọa độ Xycolic y) treo tải m2 lắc góc φ: phương trình Lagrange II sinh ngay hệ 2 PTVP và tích phân bảo toàn động lượng ngang.',
      svgId: 'clt-ch14'
    },
    {
      id: 'ch15',
      part: 'Phần III: Động lực học',
      number: 'Chương 15',
      title: 'Lý thuyết va chạm',
      pages: 'tr. 238–252',
      coreSummary: [
        'Ba giả thiết va chạm: bỏ qua mọi lực thông thường (chỉ giữ xung lực va chạm S); bỏ qua di chuyển của vật trong thời gian τ rất ngắn; hệ số khôi phục Newton k = S2/S1 là hằng số (0 ≤ k ≤ 1).',
        'Trong giai đoạn va chạm chỉ dùng Định lý động lượng và Định lý mômen động lượng; KHÔNG dùng bảo toàn cơ năng (động năng bị tổn thất ΔT khi k < 1).',
        'Ứng dụng tỉ số khối lượng ngược nhau: rèn dập cần tăng ΔT (chọn búa nhẹ, đe nặng m1 ≪ m2); đóng cọc cần giảm ΔT (chọn búa nặng hơn cọc m1 ≫ m2).',
        'Tâm va chạm I của vật quay quanh trục cố định O là điểm đặt xung lực S vuông góc OC cách O đoạn OI = JO/(Ma) để xung phản lực ổ trục SO = 0.'
      ],
      theorySections: [
        {
          heading: '15.1 Va chạm thẳng xuyên tâm 2 vật tịnh tiến',
          body: 'Tách bài toán thực tế (như đóng cọc VD 15.1) thành 3 giai đoạn tách biệt: (1) Trước va chạm dùng bảo toàn cơ năng tìm v1; (2) Trong va chạm dùng động lượng tìm vận tốc chung u; (3) Sau va chạm dùng định lý động năng tìm độ lún d.'
        },
        {
          heading: '15.2 Va chạm vật quay và tâm va chạm I (H.15.6, tr. 251–252)',
          body: 'Với thanh đồng chất dài l, khoảng cách giữa trục quay O và tâm va chạm I thỏa mãn 12(½ - y)(½ - x) = l². Nếu trục quay ở đầu mút thì tâm va chạm cách trục đoạn 2l/3 (như búa máy nghiền đá); ngược lại nếu đập ở đầu búa cầm tay thì tay cầm đặt cách đuôi cán l/3 để không bị giật tay.'
        }
      ],
      formulas: [
        { label: 'Động lượng & mômen động lượng va chạm (15.4, 15.7)', latex: 'M(\\vec{u}_C - \\vec{v}_C) = \\sum \\vec{S}_k^e; \\quad J(\\omega_2 - \\omega_1) = \\sum m_\\Delta(\\vec{S}_k^e)', note: 'Xung lực S = ∫N dt (15.1); hệ số khôi phục k = S2/S1 = (u2 - u1)/(v1 - v2).' },
        { label: 'Vận tốc sau va chạm xuyên tâm (15.16–15.17)', latex: 'u_1 = v_1 - (1+k)\\frac{m_2}{m_1+m_2}(v_1 - v_2); \\quad u_2 = v_2 + (1+k)\\frac{m_1}{m_1+m_2}(v_1 - v_2)', note: 'Va chạm mềm (k=0): u1 = u2 = (m1v1 + m2v2)/(m1 + m2).' },
        { label: 'Tổn thất động năng (15.21)', latex: '\\Delta T = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(1 - k^2)(v_1 - v_2)^2', note: 'Đàn hồi hoàn toàn (k = 1) thì ΔT = 0; mềm (k = 0) tổn thất lớn nhất.' },
        { label: 'Điều kiện Tâm va chạm I (15.38–15.39)', latex: '\\alpha = \\frac{\\pi}{2}; \\quad OI = \\frac{J_O}{Ma} = a + \\frac{J_C}{Ma}', note: 'Thanh đồng chất dài l treo đầu mút: OI = 2l/3 (H.15.6).' }
      ],
      commonMistakes: [
        'Áp dụng định lý bảo toàn cơ năng xuyên suốt qua thời điểm va chạm mềm/đàn hồi.',
        'Đưa trọng lực hoặc lực cản đất vào phương trình động lượng trong khoảng thời gian va chạm.',
        'Thay nhầm JC vào vị trí JO trong công thức OI = JO/(Ma), hoặc nhầm quy tắc chọn búa giữa rèn dập và đóng cọc.'
      ],
      bookNote: 'Lưu ý bản in gốc tr. 245: phương trình (15.9) in nhầm dấu "-S2" ở vế phải (đúng bản chất hai vật chịu cặp xung lực nội đối nhau là "+S1"); các công thức kết quả (15.13)–(15.17) ngay bên dưới hoàn toàn chính xác.',
      realWorldTitle: 'Máy đóng cọc 3 giai đoạn (VD 15.1) và Tâm va chạm trên búa cầm tay / búa nghiền (H.15.6)',
      realWorldCaption: 'Tách rõ 3 giai đoạn cho bài toán đóng cọc; với thanh búa dài l, đặt tay cầm hoặc trục treo cách điểm đập đúng 2l/3 giúp triệt tiêu hoàn toàn xung giật SO tại ổ trục.',
      svgId: 'clt-ch15'
    }
  ]
};
