// 14 bài tập mẫu có lời giải chi tiết 100% theo giáo trình Sức Bền Vật Liệu (Đỗ Kiến Quốc chủ biên)
// Ghi chú: Chương 15 trong bản in gốc không có ví dụ số liệu, nên bổ sung thêm Ví dụ 7.3 (dầm gang giòn) từ giáo trình.
window.SBVL_EXAMPLES = [
  {
    id: 'sbvl-ex-02',
    chapter: 'ch02',
    chapterLabel: 'Chương 2: Lý thuyết nội lực',
    title: 'Ví dụ 2.6 — Vẽ biểu đồ nội lực dầm đơn giản chịu tải phân bố tam giác',
    bookPage: '26–27',
    pageStart: 26,
    pageEnd: 27,
    problem: 'Vẽ biểu đồ nội lực cho dầm đơn giản $AB$ dài $l$ chịu tải trọng phân bố bậc nhất dạng tam giác vuông (cường độ $0$ tại $A$, tăng tuyến tính đến $q_0$ tại $B$, như H.2.12).',
    steps: [
      { title: 'Bước 1 — Xác định phản lực liên kết', body: 'Xét cân bằng toàn dầm, $H_A = 0$:', math: '\\sum M_B = 0 \\Rightarrow V_A = \\frac{q_0 l}{6}; \\qquad \\sum F_y = 0 \\Rightarrow V_B = \\frac{q_0 l}{3}' },
      { title: 'Bước 2 — Biểu thức $Q_y(z)$ và $M_x(z)$ tại mặt cắt cách $A$ đoạn $z$', body: 'Cường độ tải tại $z$ là $q(z) = q_0\\frac{z}{l}$. Cân bằng phần trái mặt cắt 1-1:', math: 'Q_y(z) = \\frac{q_0 l}{6} - \\frac{q_0 z^2}{2l}; \\qquad M_x(z) = \\frac{q_0 l}{6}z - \\frac{q_0 z^3}{6l}' },
      { title: 'Bước 3 — Xác định cực trị và vẽ biểu đồ', body: 'Đồ thị $Q_y$ bậc 2 từ $+\\frac{q_0l}{6}$ đến $-\\frac{q_0l}{3}$. Cho $Q_y(z) = 0 \\Rightarrow z = \\frac{l}{\\sqrt{3}}$, tại đây $M_x$ (bậc 3) đạt cực đại:', math: 'M_{x,\\max} = \\frac{q_0 l}{6}.\\frac{l}{\\sqrt{3}} - \\frac{q_0}{6l}\\left(\\frac{l}{\\sqrt{3}}\\right)^3 = \\frac{q_0 l^2}{9\\sqrt{3}}' }
    ],
    answer: '$V_A = \\dfrac{q_0 l}{6}$; $V_B = \\dfrac{q_0 l}{3}$; $M_{x,\\max} = \\dfrac{q_0 l^2}{9\\sqrt{3}}$ tại $z = \\dfrac{l}{\\sqrt{3}}$.'
  },
  {
    id: 'sbvl-ex-03',
    chapter: 'ch03',
    chapterLabel: 'Chương 3: Kéo - nén đúng tâm',
    title: 'Ví dụ 3.5 — Bài toán siêu tĩnh thanh hai đầu ngàm chịu kéo nén đúng tâm',
    bookPage: '51',
    pageStart: 51,
    pageEnd: 51,
    problem: 'Thanh thẳng tiết diện không đổi ($EA = \\text{const}$) ngàm chặt hai đầu $A$ và $B$, chịu lực dọc trục $P$ tại $C$ cách $A$ đoạn $a$ và cách $B$ đoạn $b$ (H.3.18a). Xác định phản lực tại hai ngàm $V_A, V_B$.',
    steps: [
      { title: 'Bước 1 — Phương trình cân bằng tĩnh học', body: 'Bài toán siêu tĩnh bậc 1 với 2 ẩn phản lực: $V_A + V_B - P = 0 \\quad (a)$.' },
      { title: 'Bước 2 — Phương trình điều kiện biến dạng', body: 'Bỏ ngàm $B$ thay bằng phản lực $V_B$ (H.3.18b). Do hai đầu ngàm cố định nên tổng biến dạng dài bằng 0 ($N_{BC} = -V_B$, $N_{CA} = -V_B + P$):', math: '\\Delta L = \\frac{-V_B b}{EA} + \\frac{(-V_B + P)a}{EA} = 0 \\implies V_B = \\frac{Pa}{a+b}' },
      { title: 'Bước 3 — Tìm phản lực còn lại', body: 'Thay $V_B$ vào $(a)$ suy ra $V_A = P - V_B = \\dfrac{Pb}{a+b}$.' }
    ],
    answer: '$V_A = \\dfrac{Pb}{a+b}$; $V_B = \\dfrac{Pa}{a+b}$.'
  },
  {
    id: 'sbvl-ex-04',
    chapter: 'ch04',
    chapterLabel: 'Chương 4: Trạng thái ứng suất',
    title: 'Ví dụ 4.2 — Tìm ứng suất chính và phương chính của trạng thái ứng suất phẳng',
    bookPage: '64–65',
    pageStart: 64,
    pageEnd: 65,
    problem: 'Tìm ứng suất chính và phương chính của phân tố trạng thái ứng suất phẳng trên H.4.11a với $\\sigma_x = 4\\text{ kN/cm}^2$, $\\sigma_y = 2\\text{ kN/cm}^2$, $\\tau_{xy} = -1\\text{ kN/cm}^2$.',
    steps: [
      { title: 'Bước 1 — Xác định vị trí hai mặt chính theo (4.8)', body: 'Thay số vào công thức phương chính:', math: '\\tan 2\\alpha_0 = \\frac{2\\tau_{xy}}{\\sigma_x - \\sigma_y} = \\frac{-2}{4 - 2} = -1 \\implies \\alpha_0^{(1)} = -22^\\circ 30\', \\quad \\alpha_0^{(2)} = 67^\\circ 30\'' },
      { title: 'Bước 2 — Tính các ứng suất chính theo (4.10)', body: 'Áp dụng công thức ứng suất cực trị:', math: '\\sigma_{\\max,\\min} = \\frac{4+2}{2} \\pm \\sqrt{\\left(\\frac{4-2}{2}\\right)^2 + (-1)^2} = 3 \\pm \\sqrt{2} \\implies \\sigma_{\\max} = 4{,}41,\\; \\sigma_{\\min} = 1{,}58\\text{ kN/cm}^2' },
      { title: 'Bước 3 — Gán đúng ứng suất chính cho từng mặt', body: 'Thay $\\alpha_0^{(1)} = -22^\\circ 30\'$ vào $\\sigma_u$ cho $\\sigma_u = 4{,}41\\text{ kN/cm}^2$, suy ra $\\sigma_1$ tác dụng trên mặt $\\alpha_0^{(1)}$ và $\\sigma_2$ trên mặt $\\alpha_0^{(2)}$.' }
    ],
    answer: '$\\sigma_1 = 4{,}41\\text{ kN/cm}^2$ ($\\alpha_0^{(1)} = -22^\\circ 30\'$); $\\sigma_2 = 1{,}58\\text{ kN/cm}^2$ ($\\alpha_0^{(2)} = 67^\\circ 30\'$).'
  },
  {
    id: 'sbvl-ex-05',
    chapter: 'ch05',
    chapterLabel: 'Chương 5: Lý thuyết bền',
    title: 'Ví dụ 5.2 — Kiểm tra bền phân tố ở trạng thái ứng suất khối theo TB3 & TB4',
    bookPage: '90–91',
    pageStart: 90,
    pageEnd: 91,
    problem: 'Kiểm tra bền phân tố trạng thái ứng suất khối (H.5.4) có $\\sigma_x = -5$, $\\sigma_y = 6$, $\\sigma_z = 0$, $\\tau_{yz} = 4\\text{ kN/cm}^2$ (các thành phần tiếp khác bằng 0). Biết $[\\sigma] = 16\\text{ kN/cm}^2$.',
    steps: [
      { title: 'Bước 1 — Tìm ba ứng suất chính và sắp xếp $\\sigma_1 \\ge \\sigma_2 \\ge \\sigma_3$', body: 'Mặt vuông góc trục $x$ là mặt chính có $\\sigma_x = -5$. Hai ứng suất chính còn lại trong mặt phẳng $yOz$:', math: '\\sigma_{\\max,\\min} = \\frac{6+0}{2} \\pm \\sqrt{3^2 + 4^2} = 3 \\pm 5 \\implies \\sigma_1 = 8,\\; \\sigma_2 = -2,\\; \\sigma_3 = -5\\text{ kN/cm}^2' },
      { title: 'Bước 2 — Kiểm tra theo Thuyết bền 3 và Thuyết bền 4', body: 'Thay ba ứng suất chính vào (5.3) và (5.4):', math: '\\sigma_{\\text{tđ}3} = \\sigma_1 - \\sigma_3 = 8 - (-5) = 13 < 16\\text{ kN/cm}^2; \\quad \\sigma_{\\text{tđ}4} = \\sqrt{8^2+(-2)^2+(-5)^2-8(-2)-8(-5)-(-2)(-5)} = 11{,}79 < 16' }
    ],
    answer: '$\\sigma_{\\text{tđ}3} = 13\\text{ kN/cm}^2$ và $\\sigma_{\\text{tđ}4} = 11{,}79\\text{ kN/cm}^2$ đều nhỏ hơn $16\\text{ kN/cm}^2$ → Phân tố đảm bảo bền.'
  },
  {
    id: 'sbvl-ex-06',
    chapter: 'ch06',
    chapterLabel: 'Chương 6: Đặc trưng hình học mặt cắt ngang',
    title: 'Ví dụ 6.1 — Xác định trọng tâm C của mặt cắt thép tổ hợp (Bản + I + [)',
    bookPage: '96–97',
    pageStart: 96,
    pageEnd: 97,
    problem: 'Thanh ghép đặt đối xứng qua trục $y$ (H.6.6) gồm: bản chữ nhật trên cùng $150 \\times 12\\text{ mm}$ (hình 1), thép chữ $I$ $\\text{N}^\\circ 55$ ở giữa (hình 2), và thép chữ $[$ $\\text{N}^\\circ 27$ úp dưới (hình 3). Xác định trọng tâm $C$ của mặt cắt ghép.',
    steps: [
      { title: 'Bước 1 — Tra bảng đặc trưng từng hình thành phần', body: 'Hình 1: $A_1 = 18\\text{ cm}^2$. Hình 2 ($I$ $\\text{N}^\\circ 55$): $h_2 = 550\\text{ mm}$, $A_2 = 113\\text{ cm}^2$. Hình 3 ($[$ $\\text{N}^\\circ 27$): $A_3 = 35{,}2\\text{ cm}^2$, $z_3 = 24{,}7\\text{ mm}$.' },
      { title: 'Bước 2 — Chọn gốc tại trọng tâm $C_2$ của thép chữ $I$', body: 'Tung độ trọng tâm 3 hình: $y_1 = 275 + 6 = 281\\text{ mm}$; $y_2 = 0$; $y_3 = -(275 + 24{,}7) = -299{,}7\\text{ mm}$.' },
      { title: 'Bước 3 — Tính diện tích $A$, mômen tĩnh $S_x$ và tọa độ $y_C$', body: 'Do đối xứng qua trục $y$ nên $x_C = 0$:', math: 'A = 16620\\text{ mm}^2; \\quad S_x = 281(1800) - 299{,}7(3520) = -549144\\text{ mm}^3 \\implies y_C = \\frac{S_x}{A} = -33{,}04\\text{ mm}' }
    ],
    answer: '$x_C = 0$; $y_C = -33{,}04\\text{ mm}$ (nằm dưới trọng tâm thép chữ $I$ $\\text{N}^\\circ 55$ một đoạn $33{,}04\\text{ mm}$).'
  },
  {
    id: 'sbvl-ex-07a',
    chapter: 'ch07',
    chapterLabel: 'Chương 7: Uốn phẳng thanh thẳng',
    title: 'Ví dụ 7.7 — Định tải trọng cho phép [P] dầm thép chữ I (kiểm tra đủ 3 loại phân tố)',
    bookPage: '129–131',
    pageStart: 129,
    pageEnd: 131,
    problem: 'Xác định tải trọng cho phép $[P]$ của dầm thép chữ $I$ $\\text{N}^\\circ 10$ (H.7.23, nhịp $2a$, mút thừa $a$, chịu $2P$ giữa nhịp và $P$ ở đầu mút). Biết $a = 80\\text{ cm}$, $[\\sigma] = 16\\text{ kN/cm}^2$.',
    steps: [
      { title: 'Bước 1 — Tra bảng $I$ $\\text{N}^\\circ 10$ và định $[P]$ theo ứng suất pháp biên', body: 'Từ biểu đồ có $|M_{x,\\max}| = \\frac{7}{4}Pa$, $|Q_{y,\\max}| = \\frac{7}{4}P$. Tra bảng: $I_x = 198\\text{ cm}^4$, $W_x = 39{,}7\\text{ cm}^3$, $S_x = 23\\text{ cm}^3$, $d = 0{,}45\\text{ cm}$, $t = 0{,}72\\text{ cm}$, $b = 5{,}5\\text{ cm}$:', math: 'P \\le \\frac{4[\\sigma]W_x}{7a} = \\frac{4 \\times 16 \\times 39{,}7}{7 \\times 80} = 4{,}537\\text{ kN} \\implies \\text{chọn } [P] = 4{,}53\\text{ kN}' },
      { title: 'Bước 2 — Kiểm tra phân tố trượt thuần túy (tại trục trung hòa)', body: 'Với $|Q_{y,\\max}| = 7{,}923\\text{ kN}$:', math: '\\tau_{\\max} = \\frac{7{,}923 \\times 23}{198 \\times 0{,}45} = 2{,}046\\text{ kN/cm}^2 < [\\tau] = 8\\text{ kN/cm}^2 \\; (\\text{thỏa})' },
      { title: 'Bước 3 — Kiểm tra phân tố tiếp giáp bản bụng – bản cánh (ứng suất phẳng ĐB)', body: 'Tính $S_c\' = 5{,}5 \\times 0{,}72 \\times \\frac{10 - 0{,}72}{2} = 18{,}37\\text{ cm}^3$:', math: '\\tau_{zy} = 1{,}634,\\; \\sigma_z = \\frac{634{,}2}{198}(5 - 0{,}72) = 13{,}71 \\implies \\sigma_{\\text{tđ}3} = \\sqrt{13{,}71^2 + 4(1{,}634)^2} = 14{,}09 < 16\\text{ kN/cm}^2' }
    ],
    answer: 'Tải trọng cho phép $[P] = 4{,}53\\text{ kN}$ (thỏa mãn cả 3 loại phân tố).'
  },
  {
    id: 'sbvl-ex-07b',
    chapter: 'ch07',
    chapterLabel: 'Chương 7: Uốn phẳng thanh thẳng',
    title: 'Ví dụ 7.3 — Xác định mômen uốn cho phép của dầm gang (vật liệu giòn)',
    bookPage: '118',
    pageStart: 118,
    pageEnd: 118,
    problem: 'Dầm bằng gang mặt cắt không đối xứng có khoảng cách từ trục trung hòa đến mép kéo $y_{\\max} = 108\\text{ mm}$, đến mép nén $y_{\\min} = 192\\text{ mm}$ và $I_x = 25470\\text{ cm}^4$ (H.7.13). Biết $[\\sigma]_k = 15\\text{ MN/m}^2$. Tìm $[M_x]$ và ứng suất nén lớn nhất tương ứng.',
    steps: [
      { title: 'Bước 1 — Xác định $[M_x]$ theo điều kiện bền chịu kéo (7.21)', body: 'Đổi đồng nhất đơn vị sang mét:', math: '[M_x] = [\\sigma]_k \\frac{I_x}{y_{\\max}} = 15. 10^6 . \\frac{25470 . 10^{-8}}{10{,}8 . 10^{-2}} = 3{,}54 . 10^4\\text{ N}.\\text{m}' },
      { title: 'Bước 2 — Tính ứng suất nén lớn nhất $\\sigma_{\\min}$', body: 'Thay $[M_x]$ và $y_{\\min}$ vào công thức ứng suất pháp:', math: '\\sigma_{\\min} = -\\frac{[M_x] y_{\\min}}{I_x} = -\\frac{3{,}54. 10^4 . 19{,}2. 10^{-2}}{2{,}547. 10^{-4}} = -26{,}69\\text{ MN/m}^2' }
    ],
    answer: '$[M_x] = 3{,}54 \\times 10^4\\text{ N}.\\text{m}$; ứng suất nén lớn nhất $\\sigma_{\\min} = -26{,}69\\text{ MN/m}^2$.'
  },
  {
    id: 'sbvl-ex-08',
    chapter: 'ch08',
    chapterLabel: 'Chương 8: Chuyển vị của dầm chịu uốn',
    title: 'Ví dụ 8.2 — Độ võng và góc xoay lớn nhất của dầm công-xôn tải phân bố đều',
    bookPage: '140–141',
    pageStart: 140,
    pageEnd: 141,
    problem: 'Tính độ võng và góc xoay lớn nhất của dầm công-xôn dài $L$ ngàm tại $B$ ($z = L$), đầu tự do $A$ ($z = 0$), chịu tải phân bố đều $q$ hướng xuống trên toàn dầm (H.8.6). Cho $EI_x = \\text{const}$.',
    steps: [
      { title: 'Bước 1 — Viết mômen $M_x(z)$ và tích phân phương trình đường đàn hồi', body: 'Với $M_x(z) = -\\frac{qz^2}{2}$, tích phân hai lần $y\'\' = \\frac{M_x}{EI_x}$:', math: '\\varphi = y\' = -\\frac{qz^3}{6EI_x} + C; \\qquad y = -\\frac{qz^4}{24EI_x} + Cz + D' },
      { title: 'Bước 2 — Tìm hằng số $C, D$ từ điều kiện biên tại ngàm $z = L$', body: 'Từ $\\varphi(L) = 0$ và $y(L) = 0$ suy ra $C = \\frac{qL^3}{6EI_x}$ và $D = -\\frac{qL^4}{8EI_x}$.' },
      { title: 'Bước 3 — Giá trị cực đại tại đầu tự do $z = 0$', body: 'Thay $z = 0$ vào phương trình góc xoay và độ võng:', math: '|y_{\\max}| = \\frac{qL^4}{8EI_x}; \\qquad \\varphi_{\\max} = \\frac{qL^3}{6EI_x}' }
    ],
    answer: '$y_{\\max} = \\dfrac{qL^4}{8EI_x}$ (hướng xuống); $\\varphi_{\\max} = \\dfrac{qL^3}{6EI_x}$ tại đầu tự do $A$.'
  },
  {
    id: 'sbvl-ex-09',
    chapter: 'ch09',
    chapterLabel: 'Chương 9: Xoắn thuần túy',
    title: 'Ví dụ 9.2 — Thanh tròn hai đầu ngàm siêu tĩnh chịu xoắn thuần túy',
    bookPage: '171–172',
    pageStart: 171,
    pageEnd: 172,
    problem: 'Thanh tròn đường kính $D$ hai đầu ngàm $A, E$, dài $3a$ ($AB = a/2$, $BC = a$, $CD = a$, $DE = a/2$), chịu mômen xoắn $M_0$ tại $B$, $2M_0$ tại $C$ (cùng chiều) và $M_0$ tại $D$ (ngược chiều, H.9.13). Vẽ biểu đồ $M_z$ và định $M_0$ theo điều kiện bền.',
    steps: [
      { title: 'Bước 1 — Phương trình cân bằng và điều kiện biến dạng', body: 'Cân bằng: $M_A + M_E = 2M_0$. Bỏ ngàm $E$ thay bằng ẩn $M_E$, điều kiện biến dạng là góc xoay tại $E$ bằng 0 ($\\varphi_E = 0$):', math: '\\varphi_E = \\frac{M_E(3a) - M_0(2{,}5a) - 2M_0(1{,}5a) + M_0(0{,}5a)}{GI_p} = 0 \\implies M_E = \\frac{5}{3}M_0,\\; M_A = \\frac{1}{3}M_0' },
      { title: 'Bước 2 — Điều kiện bền tại đoạn nguy hiểm $DE$', body: 'Từ biểu đồ $M_z$ có $M_{z,\\max} = \\frac{5}{3}M_0$:', math: '\\tau_{\\max} = \\frac{5M_0}{3 . 0{,}2 D^3} \\le [\\tau] \\implies M_0 \\le 0{,}12 D^3 [\\tau]' }
    ],
    answer: '$M_E = \\dfrac{5}{3}M_0$; $M_A = \\dfrac{1}{3}M_0$; điều kiện bền $M_0 \\le 0{,}12 D^3 [\\tau]$.'
  },
  {
    id: 'sbvl-ex-10',
    chapter: 'ch10',
    chapterLabel: 'Chương 10: Thanh chịu lực phức tạp',
    title: 'Ví dụ 10.1 — Uốn xiên dầm công-xôn tiết diện chữ T',
    bookPage: '191–193',
    pageStart: 191,
    pageEnd: 193,
    problem: 'Dầm công-xôn dài $L = 2\\text{ m}$ tiết diện chữ $T$ ($a = 5\\text{ cm}$, $y_0 = \\frac{7a}{4}$, $I_x = \\frac{109a^4}{6}$, $I_y = \\frac{34a^4}{6}$) chịu tải đều $q = 4\\text{ kN/m}$ trong mp $yOz$ và lực $P = qL$ ở đầu tự do nghiêng $30^\\circ$ so với trục $x$ (H.10.6a). Tìm đường trung hòa tại ngàm và $\\sigma_{\\max}, \\sigma_{\\min}$.',
    steps: [
      { title: 'Bước 1 — Nội lực tại mặt cắt ngàm', body: 'Phân tích $P_x = \\frac{\\sqrt{3}}{2}qL$, $P_y = \\frac{1}{2}qL$. Tại ngàm: $M_x = \\frac{qL^2}{2} + P_y L = qL^2$ và $M_y = P_x L = \\frac{\\sqrt{3}}{2}qL^2$.' },
      { title: 'Bước 2 — Phương trình đường trung hòa', body: 'Chọn chiều dương $x, y$ về phía gây kéo:', math: 'y = -\\frac{M_y}{M_x}.\\frac{I_x}{I_y}x = -\\frac{\\sqrt{3}}{2}.\\frac{109}{34}x = -2{,}77x' },
      { title: 'Bước 3 — Ứng suất cực trị tại $A(2a, \\frac{7a}{4})$ và $C(2a, \\frac{3a}{4})$', body: 'Thay số vào công thức uốn xiên (H.10.7b):', math: '\\sigma_{\\max} = \\sigma_A = 5{,}145\\text{ kN/cm}^2; \\qquad \\sigma_{\\min} = \\sigma_C = -3{,}384\\text{ kN/cm}^2' }
    ],
    answer: 'Đường trung hòa: $y = -2{,}77x$; $\\sigma_{\\max} = 5{,}145\\text{ kN/cm}^2$; $\\sigma_{\\min} = -3{,}384\\text{ kN/cm}^2$.'
  },
  {
    id: 'sbvl-ex-11',
    chapter: 'ch11',
    chapterLabel: 'Chương 11: Ổn định thanh thẳng chịu nén',
    title: 'Ví dụ 11.1 — Lực tới hạn của cột thép chữ I theo Euler và Iasinski',
    bookPage: '221–222',
    pageStart: 221,
    pageEnd: 222,
    problem: 'Tính $\\sigma_{\\text{th}}$ và $N_{\\text{th}}$ của cột thép CT3 tiết diện $I$ $\\text{N}^\\circ 22\\text{a}$ liên kết khớp hai đầu ($\\mu = 1$) cho 2 trường hợp: (a) $l = 3{,}0\\text{ m}$; (b) $l = 2{,}25\\text{ m}$. Biết $E = 2{,}1. 10^4$, $\\sigma_{\\text{ch}} = 21$, $a = 33{,}6$, $b = 0{,}147\\text{ kN/cm}^2$, $\\lambda_0 \\approx 100$.',
    steps: [
      { title: 'Bước 1 — Trường hợp (a) $l = 3{,}0\\text{ m}$ (Miền đàn hồi Euler)', body: 'Tra bảng $I$ $\\text{N}^\\circ 22\\text{a}$: $r_{\\min} = 2{,}5\\text{ cm}$, $A = 32{,}4\\text{ cm}^2$. Tính độ mảnh $\\lambda = \\frac{1\\times 300}{2{,}5} = 120 > \\lambda_0$:', math: '\\sigma_{\\text{th}} = \\frac{\\pi^2 E}{\\lambda^2} = \\frac{\\pi^2 . 2{,}1. 10^4}{120^2} = 14{,}3\\text{ kN/cm}^2 \\implies N_{\\text{th}} = 14{,}3 \\times 32{,}4 = 463{,}32\\text{ kN}' },
      { title: 'Bước 2 — Trường hợp (b) $l = 2{,}25\\text{ m}$ (Ngoài miền đàn hồi — Iasinski)', body: 'Độ mảnh $\\lambda = \\frac{225}{2{,}5} = 90$. Vì $\\lambda_1 = \\frac{33{,}6 - 21}{0{,}147} = 85{,}7 < 90 < 100$, dùng công thức Iasinski:', math: '\\sigma_{\\text{th}} = 33{,}6 - 0{,}147(90) = 20{,}37\\text{ kN/cm}^2 \\implies N_{\\text{th}} = 20{,}37 \\times 32{,}4 = 660\\text{ kN}' }
    ],
    answer: '(a) $\\sigma_{\\text{th}} = 14{,}3\\text{ kN/cm}^2$, $N_{\\text{th}} = 463{,}32\\text{ kN}$; (b) $\\sigma_{\\text{th}} = 20{,}37\\text{ kN/cm}^2$, $N_{\\text{th}} = 660\\text{ kN}$.'
  },
  {
    id: 'sbvl-ex-12',
    chapter: 'ch12',
    chapterLabel: 'Chương 12: Uốn ngang và uốn dọc đồng thời',
    title: 'Ví dụ 12.1 — Mômen và độ võng lớn nhất của dầm chịu uốn ngang + nén dọc',
    bookPage: '235',
    pageStart: 235,
    pageEnd: 235,
    problem: 'Dầm đơn giản thép $I$ $\\text{N}^\\circ 36$ dài $l = 4\\text{ m}$ đặt nằm ngang ($I_y = 516\\text{ cm}^4$, $E = 2{,}1. 10^4\\text{ kN/cm}^2$) chịu đồng thời tải phân bố đều $q = 2\\text{ kN/m}$ và lực nén dọc $S = 120\\text{ kN}$ (H.12.4). Tìm độ võng và mômen uốn lớn nhất.',
    steps: [
      { title: 'Bước 1 — Tính $M_0, y_0$ do riêng tải ngang và $P_{\\text{th}}$ trong mặt phẳng uốn', body: 'Tính các giá trị cơ sở:', math: 'M_0 = \\frac{ql^2}{8} = 4\\text{ kN}.\\text{m}; \\quad y_0 = \\frac{5ql^4}{384EI_y} = 0{,}615\\text{ cm}; \\quad P_{\\text{th}} = \\frac{\\pi^2 E I_y}{l^2} = 668\\text{ kN}' },
      { title: 'Bước 2 — Khuếch đại theo công thức gần đúng (12.6–12.7)', body: 'Thay $S/P_{\\text{th}} = 120/668$:', math: 'y = \\frac{0{,}615}{1 - 120/668} = 0{,}75\\text{ cm}; \\qquad M = M_0 + Sy = 4{,}9\\text{ kN}.\\text{m} \\;\\left(\\text{hoặc } \\frac{M_0}{1 - S/P_{\\text{th}}} = 4{,}87\\right)' }
    ],
    answer: '$y_{\\max} = 0{,}75\\text{ cm}$ (tăng 22% so với $y_0$); $M_{\\max} = 4{,}9\\text{ kN}.\\text{m}$ (hoặc $4{,}87\\text{ kN}.\\text{m}$).'
  },
  {
    id: 'sbvl-ex-13',
    chapter: 'ch13',
    chapterLabel: 'Chương 13: Tải trọng động',
    title: 'Ví dụ 13.1 — Thanh kéo lên với gia tốc hằng số $a$',
    bookPage: '243',
    pageStart: 243,
    pageEnd: 243,
    problem: 'Thanh dài $L = 10\\text{ m}$, tiết diện vuông $30 \\times 30\\text{ cm}$, $\\gamma = 2500\\text{ kG/m}^3$, kéo thẳng đứng lên với gia tốc $a = 5\\text{ m/s}^2$ bằng 2 dây treo cách đều hai đầu đoạn $b$ (H.13.2). Tìm $b$ để mômen âm tại gối bằng mômen dương giữa nhịp và tính $\\sigma_{\\max}$ ($g = 10\\text{ m/s}^2$).',
    steps: [
      { title: 'Bước 1 — Tải trọng phân bố động $q$', body: 'Cộng thêm tải quán tính hướng xuống ($K_d = 1 + a/g = 1{,}5$):', math: 'q = \\gamma A\\left(1 + \\frac{a}{g}\\right) = 2500(0{,}09)(1{,}5) = 337{,}5\\text{ kG/m}' },
      { title: 'Bước 2 — Tìm đoạn mút thừa $b$ và $\\sigma_{\\max}$', body: 'Cân bằng mômen tại gối và giữa nhịp:', math: '\\frac{qb^2}{2} = \\frac{q(L-2b)^2}{8} - \\frac{qb^2}{2} \\Rightarrow b = 0{,}206L = 2{,}06\\text{ m}; \\quad M_{\\max} = 716{,}11\\text{ kG}.\\text{m}; \\quad \\sigma_{\\max} = \\frac{M_{\\max}}{W_x} = 15{,}9\\text{ kG/cm}^2' }
    ],
    answer: '$b = 2{,}06\\text{ m}$; $M_{x,\\max} = 716{,}11\\text{ kG}.\\text{m}$; $\\sigma_{\\max} = 15{,}9\\text{ kG/cm}^2$.'
  },
  {
    id: 'sbvl-ex-14',
    chapter: 'ch14',
    chapterLabel: 'Chương 14: Trạng thái giới hạn',
    title: 'Ví dụ 3 — Mômen giới hạn đàn hồi và dẻo của trục bậc siêu tĩnh chịu xoắn',
    bookPage: '281–282',
    pageStart: 281,
    pageEnd: 282,
    problem: 'Trục tròn $AB$ hai đầu ngàm có 2 đoạn dài $a$ ($d_1 = d$, $d_2 = 2d$) chịu mômen xoắn $M_z$ tại mặt cắt thay đổi tiết diện (H.14.9). Tính $M_{z\\text{đh}}$, $M_{z\\text{gh}}$ và hệ số vượt tải tối thiểu $n$ để trục làm việc hoàn toàn đàn hồi.',
    steps: [
      { title: 'Bước 1 — Giải xoắn đàn hồi siêu tĩnh và tìm $M_{z\\text{đh}}$', body: 'Do $I_{p2}/I_{p1} = 16$, ta có $M_1 = \\frac{M_z}{17}$, $M_2 = \\frac{16M_z}{17}$. Vì $\\tau_2 = \\frac{2M_z}{17W_{p1}} > \\tau_1$, đoạn 2 chảy dẻo trước:', math: 'M_{z\\text{đh}} = \\frac{17}{2}W_{p1}\\tau_{\\text{ch}} = 8{,}5\\frac{\\pi d^3}{16}\\tau_{\\text{ch}}' },
      { title: 'Bước 2 — Tìm mômen giới hạn dẻo $M_{z\\text{gh}}$ và hệ số $n$', body: 'Ở trạng thái dẻo hoàn toàn ($W_{pd} = \\frac{4}{3}W_p$ cho cả hai đoạn):', math: 'M_{z\\text{gh}} = \\frac{4}{3}(W_{p1} + W_{p2})\\tau_{\\text{ch}} = 12\\frac{\\pi d^3}{16}\\tau_{\\text{ch}}; \\qquad n_{\\min} = \\frac{M_{z\\text{gh}}}{M_{z\\text{đh}}} = \\frac{12}{8{,}5} = 1{,}41' }
    ],
    answer: '$M_{z\\text{đh}} = 8{,}5\\dfrac{\\pi d^3}{16}\\tau_{\\text{ch}}$; $M_{z\\text{gh}} = 12\\dfrac{\\pi d^3}{16}\\tau_{\\text{ch}}$; $n_{\\min} = 1{,}41$.'
  }
];
