// 14 bài tập mẫu có lời giải chi tiết 100% theo giáo trình Cơ Lý Thuyết (Vũ Duy Cường)
window.CLT_EXAMPLES = [
  {
    id: 'clt-ex-02',
    chapter: 'ch02',
    chapterLabel: 'Chương 2: Thu gọn hệ lực & Cân bằng',
    title: 'Ví dụ 2.3 — Cân bằng trục quay trong không gian (tìm điều kiện cân bằng và phản lực ổ trục)',
    bookPage: '32–33',
    pageStart: 32,
    pageEnd: 33,
    problem: 'Xét trục quay cân bằng ở mô hình 8 (H.2.9, H.2.12), chịu tải trọng $Q$ tác dụng lên tang trống lớn bán kính $R$ và ngẫu lực $M$ tác dụng lên trục nhỏ bán kính $r$; hai gối ổ trục (bản lề trụ) đặt tại $A$ và $B$, khoảng cách từ $A$ đến tiết diện đặt lực $Q$ là $a$, từ tiết diện đặt lực $Q$ đến $B$ là $b$ (bỏ qua trọng lượng trục). Tìm điều kiện của mômen $M$ để trục cân bằng và tính phản lực tại $A, B$.',
    steps: [
      { title: 'Bước 1 — Chọn vật khảo sát và đặt lực', body: 'Xét trục quay. Tại $A$ và $B$ là các liên kết bản lề trụ (mỗi gối gồm 2 thành phần phản lực vuông góc trục quay $y$: $A_x, A_z$ và $B_x, B_z$). Hệ lực không gian cân bằng: $\\Phi(\\vec{F}_k) = (\\vec{Q}, \\vec{A}_x, \\vec{A}_z, \\vec{B}_x, \\vec{B}_z, \\text{ngẫu } M) = 0$.' },
      { title: 'Bước 2 — Lập 5 phương trình cân bằng không gian', body: 'Phương trình $\\sum F_{ky} = 0$ tự thỏa mãn. Năm phương trình còn lại:', math: '\\begin{cases} \\sum F_{kx} = A_x + B_x = 0 \\quad (1) \\\\ \\sum F_{kz} = A_z + B_z - Q = 0 \\quad (2) \\\\ \\sum m_x = -aQ + (a+b)B_z = 0 \\quad (3) \\\\ \\sum m_y = RQ - M = 0 \\quad (4) \\\\ \\sum m_z = -(a+b)B_x = 0 \\quad (5) \\end{cases}' },
      { title: 'Bước 3 — Giải hệ phương trình và biện luận', body: 'Hệ có 5 phương trình và 4 ẩn phản lực. Phương trình $(4)$ không chứa phản lực cho điều kiện cân bằng $M = RQ$ (nếu $M \\neq RQ$ trục sẽ quay). Từ $(5)$ và $(1)$ suy ra $B_x = A_x = 0$. Từ $(3)$ và $(2)$ suy ra $B_z = \\frac{a}{a+b}Q$ và $A_z = \\frac{b}{a+b}Q$.' }
    ],
    answer: 'Điều kiện cân bằng: $M = RQ$. Phản lực ổ trục: $A_x = B_x = 0$; $A_z = \\dfrac{b}{a+b}Q$; $B_z = \\dfrac{a}{a+b}Q$.'
  },
  {
    id: 'clt-ex-03',
    chapter: 'ch03',
    chapterLabel: 'Chương 3: Bài toán đặc biệt (Đòn phẳng, Giàn)',
    title: 'Ví dụ 3.2 — Tính nội lực giàn phẳng bằng phương pháp mặt cắt (Ritter)',
    bookPage: '50–51',
    pageStart: 47,
    pageEnd: 51,
    problem: 'Xét giàn phẳng gồm 7 thanh (đánh số 1 đến 7 tạo thành các tam giác đều cạnh $a$, nhịp $AB = 2a$, gối di động tại $A$, gối cố định tại $B$, như H.3.1, H.3.7) chịu các ngoại lực $F_1, F_2, F_3, F_4$ tại các nút. Dùng phương pháp mặt cắt Ritter tính: (a) $S_1, S_6, S_4$; (b) $S_2, S_7$.',
    steps: [
      { title: 'Bước 1 — Xác định phản lực gối tựa $A, B$', body: 'Hóa rắn cả giàn và viết 3 phương trình cân bằng phẳng:', math: 'B_x = \\frac{1}{2}(F_3 + F_4); \\quad A = F_1 + \\frac{3}{4}F_2 + \\frac{\\sqrt{3}}{4}F_3; \\quad B_y = \\frac{1}{4}F_2 + \\frac{\\sqrt{3}}{4}F_3 + \\frac{\\sqrt{3}}{2}F_4' },
      { title: 'Bước 2 — Câu (a): Mặt cắt $m\\text{-}m$ cắt qua 3 thanh $1, 6, 4$ (H.3.7–H.3.8)', body: 'Xét phần bên trái mặt cắt cân bằng dưới tác dụng của $(F_1, F_2, A, S_1, S_4, S_6)$. Lấy mômen lần lượt tại các giao điểm $C, E$ để mỗi phương trình chỉ chứa đúng 1 ẩn:', math: '\\sum m_C = \\frac{a}{2}F_1 - \\frac{a}{2}A + \\frac{a\\sqrt{3}}{2}S_1 = 0 \\Rightarrow S_1 = \\frac{1}{4}(\\sqrt{3}F_2 + F_3)' },
      { title: 'Bước 3 — Tính $S_4$ và $S_6$', body: 'Lấy mômen tại $E$ và chiếu lên phương vuông góc với hai thanh song song:', math: '\\sum m_E = aF_1 - aA - \\frac{a}{2}S_4 + \\frac{a}{2}F_2 = 0 \\Rightarrow S_4 = -\\frac{F_2}{2} - \\frac{\\sqrt{3}}{2}F_3; \\quad S_6 = F_3' },
      { title: 'Bước 4 — Câu (b): Mặt cắt $n\\text{-}n$ cắt qua 3 thanh $4, 7, 2$ (H.3.9)', body: 'Xét phần bên phải mặt cắt với $BH = \\frac{3a}{4}$, $DH = \\frac{a\\sqrt{3}}{4}$:', math: '\\sum m_B = \\frac{a\\sqrt{3}}{2}F_3 + \\frac{a\\sqrt{3}}{2}S_7 = 0 \\Rightarrow S_7 = -F_3; \\quad \\sum m_D = 0 \\Rightarrow S_2 = \\frac{1}{4}(\\sqrt{3}F_2 + F_3)' }
    ],
    answer: '$S_1 = S_2 = \\dfrac{1}{4}(\\sqrt{3}F_2 + F_3)$ (kéo); $S_4 = -\\dfrac{1}{2}(F_2 + \\sqrt{3}F_3)$ (nén); $S_6 = F_3$ (kéo); $S_7 = -F_3$ (nén).'
  },
  {
    id: 'clt-ex-04',
    chapter: 'ch04',
    chapterLabel: 'Chương 4: Ma sát',
    title: 'Ví dụ 4.3 — Ma sát dây mềm ôm trụ tròn cố định (Công thức Euler)',
    bookPage: '63–64',
    pageStart: 63,
    pageEnd: 64,
    problem: 'Dây mềm ôm trụ tròn cố định với góc ôm $\\alpha$ (H.4.6). Lực $P$ đặt vào một đầu dây. Biết hệ số ma sát trượt giữa dây và trục là $f$. Tìm lực $Q$ nhỏ nhất đặt vào đầu dây kia để dây không trượt. Áp dụng số với dây gai – gỗ ($f = 0{,}5$) quấn 2 vòng ($\\alpha = 4\\pi$) và $P = 10000\\text{ N}$.',
    steps: [
      { title: 'Bước 1 — Cân bằng phần tử dây vô cùng bé $AB$', body: 'Xét phần tử dây $AB$ ứng với góc ở tâm $d\\theta$ ở trạng thái sắp trượt theo chiều lực $P$, chịu hệ lực $(T, T+dT, dN, dF) = 0$. Viết 2 phương trình chiếu và bỏ qua vô cùng bé bậc hai ($\\cos\\frac{d\\theta}{2} \\approx 1$, $\\sin\\frac{d\\theta}{2} \\approx \\frac{d\\theta}{2}$):', math: 'dF = dT \\quad (1); \\qquad dN = T\\,d\\theta \\quad (2)' },
      { title: 'Bước 2 — Áp dụng điều kiện sắp trượt và tích phân', body: 'Thay điều kiện sắp trượt $dF = f\\,dN$ vào $(1)$ và $(2)$ được $\\frac{dT}{T} = f\\,d\\theta$. Tích phân từ $Q$ đến $P$ ứng với $\\theta$ từ $0$ đến $\\alpha$:', math: '\\int_Q^P \\frac{dT}{T} = \\int_0^\\alpha f\\,d\\theta \\Rightarrow \\ln\\frac{P}{Q} = f\\alpha \\Rightarrow Q = P\\,e^{-f\\alpha}' },
      { title: 'Bước 3 — Thay số thực tế', body: 'Với $f = 0{,}5$ và quấn 2 vòng ($\\alpha = 4\\pi$), tỉ số $Q/P = e^{-2\\pi} \\approx 0{,}002$. Do đó với $P = 10000\\text{ N}$ chỉ cần lực giữ $Q = 20\\text{ N}$.' }
    ],
    answer: '$Q_{\\min} = P\\,e^{-f\\alpha}$. Khi $f = 0{,}5$, $\\alpha = 4\\pi$, $P = 10000\\text{ N}$ thì $Q = 20\\text{ N}$.'
  },
  {
    id: 'clt-ex-05',
    chapter: 'ch05',
    chapterLabel: 'Chương 5: Trọng tâm',
    title: 'Ví dụ 5.2 — Trọng tâm bản tròn khoét lỗ lệch tâm (Phương pháp bù trừ)',
    bookPage: '78',
    pageStart: 78,
    pageEnd: 78,
    problem: 'Xác định vị trí trọng tâm của bản tròn đồng chất bán kính $R$ (tâm $C_1$) có một lỗ khuyết tròn bán kính $r$ (tâm $C_2$) như H.5.4. Biết khoảng cách $C_1C_2 = a$.',
    steps: [
      { title: 'Bước 1 — Chọn hệ trục tọa độ', body: 'Vì $C_1C_2$ là trục đối xứng nên trọng tâm $C$ nằm trên $C_1C_2$. Đặt gốc $O \\equiv C_1$, trục $Ox$ hướng theo $C_1C_2$ nên $y_C = 0$.' },
      { title: 'Bước 2 — Chia phần nguyên và phần khuyết (diện tích âm)', body: 'Phần I (đĩa nguyên): $S_1 = \\pi R^2$, $x_1 = 0$. Phần II (lỗ khuyết mang dấu âm): $S_2 = -\\pi r^2$, $x_2 = a$. Tổng diện tích: $S = S_1 + S_2 = \\pi(R^2 - r^2)$.' },
      { title: 'Bước 3 — Tính tọa độ trọng tâm theo (5.7)', body: 'Thay vào công thức tọa độ trọng tâm bản phẳng:', math: 'x_C = \\frac{S_1 x_1 + S_2 x_2}{S} = \\frac{0 - \\pi r^2 a}{\\pi(R^2 - r^2)} = -\\frac{ar^2}{R^2 - r^2}; \\quad y_C = 0' }
    ],
    answer: '$x_C = -\\dfrac{ar^2}{R^2 - r^2}$, $y_C = 0$ (nằm bên trái tâm $C_1$, phía đối diện lỗ khuyết).'
  },
  {
    id: 'clt-ex-06',
    chapter: 'ch06',
    chapterLabel: 'Chương 6: Động học điểm',
    title: 'Ví dụ 6.4 — Khảo sát chuyển động Parabol của động điểm',
    bookPage: '90–91',
    pageStart: 90,
    pageEnd: 91,
    problem: 'Động điểm chuyển động trong mặt phẳng $Oxy$ theo quy luật $x = 300t$, $y = 400t - 5t^2$ (m, s). Tìm vận tốc $V$, gia tốc $W$, độ cao cực đại $h_{\\max}$, tầm xa $S$ và bán kính cong $\\rho$ của quỹ đạo tại độ cao cực đại.',
    steps: [
      { title: 'Bước 1 — Tính vận tốc và gia tốc', body: 'Đạo hàm tọa độ theo thời gian:', math: 'V_x = \\dot{x} = 300\\text{ m/s}; \\quad V_y = \\dot{y} = 400 - 10t\\text{ m/s}; \\quad W_x = 0; \\quad W_y = -10\\text{ m/s}^2' },
      { title: 'Bước 2 — Độ cao cực đại $h_{\\max}$ và tầm xa $S$', body: 'Đạt đỉnh khi $V_y = 0 \\Rightarrow t = 40\\text{ s} \\Rightarrow h_{\\max} = y(40) = 400(40) - 5(40)^2 = 8000\\text{ m}$. Chạm đất khi $y = 0 \\Rightarrow t = 80\\text{ s} \\Rightarrow S = x(80) = 300 . 80 = 24000\\text{ m}$.' },
      { title: 'Bước 3 — Bán kính cong $\\rho$ tại đỉnh quỹ đạo ($t = 40\\text{ s}$)', body: 'Tại $t = 40\\text{ s}$ có $V(40) = V_x = 300\\text{ m/s}$, $W_t = 0$ nên $W_n(40) = |W_y| = 10\\text{ m/s}^2$:', math: '\\rho = \\frac{V^2}{W_n} = \\frac{300^2}{10} = 9000\\text{ m}' }
    ],
    answer: '$h_{\\max} = 8000\\text{ m}$; $S = 24000\\text{ m}$; $\\rho(h_{\\max}) = 9000\\text{ m}$.'
  },
  {
    id: 'clt-ex-07',
    chapter: 'ch07',
    chapterLabel: 'Chương 7: Chuyển động cơ bản của vật rắn',
    title: 'Ví dụ 7.2 — Cơ cấu truyền động ma sát giữa hai trục vuông góc',
    bookPage: '99',
    pageStart: 99,
    pageEnd: 99,
    problem: 'Cho cơ cấu truyền động giữa hai trục vuông góc như H.7.10 (đĩa I bán kính $R_1 = 0{,}4\\text{ m}$ tiếp xúc không trượt với đĩa II tại $E$). Trục I dịch chuyển dọc trục theo luật $x = 0{,}1 + 0{,}2t$ (m, s) và quay đều với $n_1 = 120\\text{ vòng/phút}$. Tìm $\\omega_2$ và $\\varepsilon_2$ của trục II.',
    steps: [
      { title: 'Bước 1 — Quan hệ tiếp xúc không trượt tại $E$', body: 'Tốc độ dài của hai đĩa tại điểm tiếp xúc $E$ bằng nhau: $R_1\\omega_1 = x\\omega_2$. Đổi tốc độ quay trục I: $\\omega_1 = \\frac{120\\pi}{30} = 4\\pi\\text{ rad/s}$.' },
      { title: 'Bước 2 — Tính vận tốc góc $\\omega_2$ và gia tốc góc $\\varepsilon_2$', body: 'Rút $\\omega_2$ theo $t$ rồi đạo hàm theo thời gian:', math: '\\omega_2 = \\frac{R_1}{x}\\omega_1 = \\frac{0{,}4 . 4\\pi}{0{,}1 + 0{,}2t} = \\frac{1{,}6\\pi}{0{,}1 + 0{,}2t}\\text{ (rad/s)}; \\quad \\varepsilon_2 = \\dot{\\omega}_2 = -\\frac{0{,}32\\pi}{(0{,}1 + 0{,}2t)^2}\\text{ (rad/s}^2)' },
      { title: 'Bước 3 — Kết luận tính chất quay', body: 'Vì $\\omega_2 . \\varepsilon_2 < 0$ nên trục II quay chậm dần.' }
    ],
    answer: '$\\omega_2 = \\dfrac{1{,}6\\pi}{0{,}1 + 0{,}2t}\\text{ rad/s}$; $\\varepsilon_2 = -\\dfrac{0{,}32\\pi}{(0{,}1 + 0{,}2t)^2}\\text{ rad/s}^2$ (quay chậm dần).'
  },
  {
    id: 'clt-ex-08',
    chapter: 'ch08',
    chapterLabel: 'Chương 8: Chuyển động phức hợp của điểm',
    title: 'Ví dụ 8.3 — Vận tốc, gia tốc và gia tốc Coriolis của quả văng ly tâm',
    bookPage: '106–108',
    pageStart: 106,
    pageEnd: 108,
    problem: 'Bộ điều tiết ly tâm quay đều quanh trục đứng với $\\omega_0 = 6\\text{ rad/s}$ (H.8.5). Khối tâm $I$ của quả văng dao động dọc rãnh trên đĩa theo luật $OI = x = 0{,}1 + 0{,}05\\sin 8\\pi t$ (m, s). Tính: (a) $V_a, W_a$ tại thời điểm gia tốc Coriolis lớn nhất; (b) $W_c$ khi quả văng xa tâm nhất.',
    steps: [
      { title: 'Bước 1 — Chọn đĩa quay làm hệ động', body: 'Chuyển động tương đối là dao động thẳng dọc rãnh $Ox$; chuyển động theo là quay đều với $\\omega_0 = 6\\text{ rad/s}$ ($\\varepsilon_0 = 0$).' },
      { title: 'Bước 2 — Biểu thức các thành phần vận tốc và gia tốc', body: 'Áp dụng định lý hợp vận tốc và hợp gia tốc (H.8.6):', math: 'V_r = \\dot{x} = 0{,}4\\pi\\cos 8\\pi t; \\quad V_e = x\\omega_0; \\quad W_r = \\ddot{x} = -3{,}2\\pi^2\\sin 8\\pi t; \\quad W_e^n = x\\omega_0^2; \\quad W_c = 2\\omega_0 V_r = 4{,}8\\pi\\cos 8\\pi t' },
      { title: 'Bước 3 — Câu (a): Khi $W_c$ cực đại ($|\\cos 8\\pi t_1| = 1 \\Rightarrow \\sin 8\\pi t_1 = 0$)', body: 'Thay vào được $x_1 = 0{,}1\\text{ m}$, $V_{r1} = 0{,}4\\pi$, $V_{e1} = 0{,}6$, $W_{e1}^n = 3{,}6$, $W_{r1} = 0$, $W_{c1} = 4{,}8\\pi$. Do $\\vec{V}_r \\perp \\vec{V}_e$ và $\\vec{W}_e^n \\perp \\vec{W}_c$:', math: 'V_a = \\sqrt{V_{r1}^2 + V_{e1}^2} = 1{,}4\\text{ m/s}; \\qquad W_a = \\sqrt{(W_{e1}^n)^2 + W_{c1}^2} = 15{,}5\\text{ m/s}^2' },
      { title: 'Bước 4 — Câu (b): Khi quả văng xa nhất', body: '$\\sin 8\\pi t_2 = 1 \\Rightarrow \\cos 8\\pi t_2 = 0 \\Rightarrow V_r = 0 \\Rightarrow W_{c2} = 0$.' }
    ],
    answer: 'a) $V_a = 1{,}4\\text{ m/s}$, $W_a = 15{,}5\\text{ m/s}^2$; b) $W_{c2} = 0$.'
  },
  {
    id: 'clt-ex-09',
    chapter: 'ch09',
    chapterLabel: 'Chương 9: Chuyển động song phẳng của vật rắn',
    title: 'Ví dụ 9.6 — Thanh trượt trên hai rãnh vuông góc (Vận tốc góc & Gia tốc góc)',
    bookPage: '134–136',
    pageStart: 134,
    pageEnd: 136,
    problem: 'Thanh cứng $AB$ dài $l = 2\\text{ m}$ nối hai con chạy $A$ (trượt trên rãnh ngang $Ox$) và $B$ (trượt trên rãnh đứng $Oy$, H.9.19). Biết $A$ chuyển động theo luật $x = \\sin\\frac{\\pi}{4}t$ (m, s). Tìm $\\omega$ và $\\varepsilon$ của thanh $AB$ tại $t_1 = 0$ và $t_2 = 2\\text{ s}$.',
    steps: [
      { title: 'Bước 1 — Tìm $\\omega$ từ $\\vec{V}_A = \\vec{V}_B + \\vec{V}_{AB}$', body: 'Ta có $V_A = \\dot{x} = \\frac{\\pi}{4}\\cos\\frac{\\pi}{4}t$ và $V_{AB} = 2\\omega$. Chiếu lên trục ngang $Ox$ (khử $V_B$):', math: 't_1 = 0: \\frac{\\pi}{4} = -2\\omega \\Rightarrow \\omega = -\\frac{\\pi}{8}\\text{ rad/s}; \\qquad t_2 = 2\\text{ s}: V_A = 0 \\Rightarrow \\omega = 0' },
      { title: 'Bước 2 — Tìm $\\varepsilon$ từ $\\vec{W}_A = \\vec{W}_B + \\vec{W}_{AB}^n + \\vec{W}_{AB}^t$', body: 'Với $W_A = \\ddot{x} = -\\frac{\\pi^2}{16}\\sin\\frac{\\pi}{4}t$, chiếu lên $Ox$:', math: 't_1 = 0: W_A = 0 \\Rightarrow \\varepsilon = 0; \\qquad t_2 = 2\\text{ s}: -\\frac{\\pi^2}{16} = -2\\varepsilon\\sin 60^\\circ \\Rightarrow \\varepsilon = \\frac{\\pi^2}{16\\sqrt{3}}\\text{ rad/s}^2' }
    ],
    answer: 'Tại $t_1 = 0$: $\\omega = -\\dfrac{\\pi}{8}\\text{ rad/s},\\; \\varepsilon = 0$. Tại $t_2 = 2\\text{ s}$: $\\omega = 0,\\; \\varepsilon = \\dfrac{\\pi^2}{16\\sqrt{3}}\\text{ rad/s}^2$ (ngược chiều KĐH).'
  },
  {
    id: 'clt-ex-10',
    chapter: 'ch10',
    chapterLabel: 'Chương 10: PTVP chuyển động chất điểm',
    title: 'Ví dụ 10.1 — Áp lực của xe tải chuyển động đều trên cầu cong',
    bookPage: '149',
    pageStart: 149,
    pageEnd: 149,
    problem: 'Xe tải khối lượng $m$ chuyển động đều trên cầu cong bán kính $r$ với vận tốc $V$ (H.10.2). Tìm áp lực của xe lên cầu tại vị trí góc $\\varphi$ bất kỳ và điều kiện để xe không bay khỏi mặt cầu.',
    steps: [
      { title: 'Bước 1 — Đặt lực và lập phương trình chuyển động', body: 'Xem xe như chất điểm $M$ tại góc $\\varphi$ bất kỳ chịu trọng lực $\\vec{P} = m\\vec{g}$, phản lực pháp tuyến $\\vec{R}$ và lực tiếp tuyến tổng hợp $\\vec{F}$: $m\\vec{W} = \\vec{P} + \\vec{R} + \\vec{F}$.' },
      { title: 'Bước 2 — Chiếu lên trục pháp tuyến $n$ của hệ tự nhiên $M\\tau nb$', body: 'Vì đã biết quỹ đạo tròn bán kính $r$, chiếu lên trục $n$ hướng vào tâm $O$:', math: 'mW_n = m\\frac{V^2}{r} = P\\cos\\varphi - R \\Rightarrow R = m\\left(g\\cos\\varphi - \\frac{V^2}{r}\\right)' },
      { title: 'Bước 3 — Biện luận điều kiện áp lực', body: 'Để xe không bay khỏi cầu cần $R > 0 \\Leftrightarrow g\\cos\\varphi - \\frac{V^2}{r} > 0$. Áp lực lớn nhất tại đỉnh cầu ($\\varphi = 0$) và nhỏ nhất tại chân cầu ($\\varphi_{\\max}$).' }
    ],
    answer: '$R = m\\left(g\\cos\\varphi - \\dfrac{V^2}{r}\\right)$; điều kiện không rời mặt cầu: $g\\cos\\varphi - \\dfrac{V^2}{r} > 0$.'
  },
  {
    id: 'clt-ex-11',
    chapter: 'ch11',
    chapterLabel: "Chương 11: Nguyên lý D'Alembert",
    title: "Ví dụ 11.4 — Bánh xe chủ động lăn không trượt theo Nguyên lý D'Alembert",
    bookPage: '167–168',
    pageStart: 167,
    pageEnd: 168,
    problem: 'Bánh xe chủ động ô tô bán kính $R$, khối lượng $m$, bán kính quán tính $\\rho$, chịu ngẫu chủ động $M$ và tải trọng thẳng đứng qua trục $P_1 = 4mg$ (H.11.16). Biết hệ số ma sát trượt là $f$, bỏ qua ma sát lăn. Tìm phản lực tại $I$ và điều kiện của $M$ để bánh xe lăn không trượt.',
    steps: [
      { title: 'Bước 1 — Đặt lực thực và hệ lực quán tính thu gọn tại khối tâm $C$', body: 'Lực thực gồm $P = mg$, $P_1 = 4mg$, $N_I$, $F_I$ và ngẫu $M$. Hệ lực quán tính thu gọn gồm $R_C^{qt} = mW_C = mR\\varepsilon$ và ngẫu $M_C^{qt} = J_C\\varepsilon = m\\rho^2\\varepsilon$ (ngược chiều gia tốc).' },
      { title: 'Bước 2 — Lập 3 phương trình cân bằng D\'Alembert', body: 'Viết cân bằng cho hệ lực thực + quán tính:', math: '\\begin{cases} \\sum X = F_I - mR\\varepsilon = 0 \\\\ \\sum Y = N_I - P - P_1 = 0 \\\\ \\sum m_C = m\\rho^2\\varepsilon - M + RF_I = 0 \\end{cases} \\Rightarrow \\varepsilon = \\frac{M}{m(\\rho^2+R^2)},\\; F_I = \\frac{MR}{\\rho^2+R^2},\\; N_I = 5mg' },
      { title: 'Bước 3 — Kiểm tra điều kiện lăn không trượt', body: 'Áp dụng định luật Coulomb ma sát tĩnh $F_I \\le f N_I$:', math: '\\frac{MR}{\\rho^2 + R^2} \\le 5fmg \\iff M \\le \\frac{5fm(\\rho^2 + R^2)g}{R}' }
    ],
    answer: '$N_I = 5mg$; $F_I = \\dfrac{MR}{\\rho^2+R^2}$; điều kiện lăn không trượt: $M \\le \\dfrac{5fm(\\rho^2+R^2)g}{R}$.'
  },
  {
    id: 'clt-ex-12',
    chapter: 'ch12',
    chapterLabel: 'Chương 12: Các định lý tổng quát ĐLH',
    title: 'Ví dụ 12.10 — Định lý động năng cho hệ băng chuyền nghiêng hai trống',
    bookPage: '193–195',
    pageStart: 193,
    pageEnd: 195,
    problem: 'Băng chuyền nghiêng góc $\\alpha$ gồm 2 trống $O_1, O_2$ ($R_1, R_2, J_1, J_2$), băng tải khối lượng $m$, kiện hàng $A$ khối lượng $M$, ban đầu đứng yên (H.12.18). Tìm $V_A, W_A$ khi: (a) trục $O_1$ chịu ngẫu không đổi $\\mathcal{M} = a$; (b) có thêm mômen cản $M_c = b\\omega_1$.',
    steps: [
      { title: 'Bước 1 — Gom động năng toàn cơ hệ theo $V_A$', body: 'Từ liên hệ động học $\\omega_1 = V_A/R_1$, $\\omega_2 = V_A/R_2$, $V_{\\text{đai}} = V_A$:', math: 'T = \\frac{1}{2}\\left(M + m + \\frac{J_1}{R_1^2} + \\frac{J_2}{R_2^2}\\right)V_A^2' },
      { title: 'Bước 2 — Câu (a): Định lý động năng dạng đạo hàm $dT/dt = \\sum N_k$', body: 'Chỉ trọng lực tải $A$ và ngẫu $\\mathcal{M} = a$ sinh công ($\\sum A^i = 0$):', math: 'W_A = \\frac{\\frac{a}{R_1} - Mg\\sin\\alpha}{M + m + \\frac{J_1}{R_1^2} + \\frac{J_2}{R_2^2}} = \\text{const}; \\qquad V_A = W_A t' },
      { title: 'Bước 3 — Câu (b): Thêm mômen cản $M_c = b\\omega_1$', body: 'Tương tự được $W_A = E - \\delta V_A$. Tích phân $\\frac{dV_A}{dt} = E - \\delta V_A$ với $V_A(0) = 0$:', math: 'V_A = \\frac{E}{\\delta}\\left(1 - e^{-\\delta t}\\right) \\quad \\left(E = \\frac{a/R_1 - Mg\\sin\\alpha}{\\Sigma},\\; \\delta = \\frac{b/R_1^2}{\\Sigma}\\right)' }
    ],
    answer: 'a) $W_A = E$, $V_A = Et$; b) $V_A = \\dfrac{E}{\\delta}(1 - e^{-\\delta t})$ với $\\Sigma = M + m + \\dfrac{J_1}{R_1^2} + \\dfrac{J_2}{R_2^2}$.'
  },
  {
    id: 'clt-ex-13',
    chapter: 'ch13',
    chapterLabel: 'Chương 13: Nguyên lý di chuyển khả dĩ',
    title: 'Ví dụ 13.11 — Quan hệ khuếch đại lực trong máy ép đòn khuỷu',
    bookPage: '218–219',
    pageStart: 218,
    pageEnd: 219,
    problem: 'Tìm mối quan hệ giữa lực ép đứng $P$ (tại $D, E$) và lực dẫn động đứng $Q$ (tại $I$) trong máy ép đối xứng H.13.11 ($AB = a$, $CD = b$, $BC = e$, $AI = d$; góc nghiêng $\\beta, \\alpha$).',
    steps: [
      { title: 'Bước 1 — Viết tung độ điểm đặt lực và liên hệ hình học', body: 'Cơ hệ 1 bậc tự do; các lực đều thẳng đứng nên chỉ cần tung độ $y_I = 2a\\cos\\beta$, $y_D = a\\cos\\beta + b\\sin\\alpha$, $y_E = a\\cos\\beta - b\\sin\\alpha$, cùng liên hệ $b\\cos\\alpha + a\\sin\\beta = d + e = \\text{const}$.' },
      { title: 'Bước 2 — Lấy biến phân khử $\\delta\\alpha$ theo $\\delta\\beta$', body: 'Từ liên hệ hình học: $\\delta\\alpha = \\frac{a\\cos\\beta}{b\\sin\\alpha}\\delta\\beta$. Suy ra:', math: '\\delta y_I = -2a\\sin\\beta\\,\\delta\\beta; \\quad \\delta y_D = a(-\\sin\\beta + \\cot\\alpha\\cos\\beta)\\delta\\beta; \\quad \\delta y_E = a(-\\sin\\beta - \\cot\\alpha\\cos\\beta)\\delta\\beta' },
      { title: 'Bước 3 — Áp dụng Nguyên lý DCKD $\\sum \\delta A_k = 0$', body: 'Thay vào $\\delta A(Q) + \\delta A(P_D) + \\delta A(P_E) = 0$:', math: '(2aQ\\sin\\beta - 2Pa\\cot\\alpha\\cos\\beta)\\delta\\beta = 0 \\implies Q = P\\cot\\alpha\\cot\\beta' }
    ],
    answer: '$Q = P\\cot\\alpha\\cot\\beta$.'
  },
  {
    id: 'clt-ex-14',
    chapter: 'ch14',
    chapterLabel: 'Chương 14: Phương trình Lagrange loại II',
    title: 'Ví dụ 14.7 — Phương trình Lagrange II và Tích phân Xycolic cho con lắc Elliptic',
    bookPage: '233–234, 237',
    pageStart: 233,
    pageEnd: 234,
    problem: 'Con chạy $A$ khối lượng $m_1$ trượt trên thanh ngang nhẵn mang quả nặng $B$ khối lượng $m_2$ qua thanh cứng nhẹ $AB$ dài $l$ (H.14.7). Bỏ qua ma sát, lập hệ phương trình vi phân chuyển động bằng Lagrange loại II.',
    steps: [
      { title: 'Bước 1 — Tọa độ suy rộng đủ và lực suy rộng $Q_1, Q_2$', body: 'Hệ 2 bậc tự do: chọn $q_1 = y$ và $q_2 = \\varphi$. Chọn gốc thế năng tại mức $A$ được $\\Pi = -m_2gl\\cos\\varphi$, suy ra $Q_1 = -\\frac{\\partial \\Pi}{\\partial y} = 0$ và $Q_2 = -\\frac{\\partial \\Pi}{\\partial \\varphi} = -m_2gl\\sin\\varphi$.' },
      { title: 'Bước 2 — Tính động năng $T$ trong chuyển động thực', body: 'Dùng định lý hợp vận tốc cho $B$ ($\\vec{V}_B = \\vec{V}_e + \\vec{V}_r$):', math: 'T = \\frac{1}{2}(m_1 + m_2)\\dot{y}^2 + \\frac{1}{2}m_2 l^2\\dot{\\varphi}^2 + m_2 l\\dot{y}\\dot{\\varphi}\\cos\\varphi' },
      { title: 'Bước 3 — Thay vào phương trình Lagrange loại II (14.12)', body: 'Lấy đạo hàm theo $y, \\dot{y}, \\varphi, \\dot{\\varphi}$ và rút gọn (chú ý $y$ là tọa độ Xycolic nên $(m_1+m_2)\\dot{y} + m_2l\\cos\\varphi\\,\\dot{\\varphi} = \\text{const}$):', math: '\\begin{cases} (m_1 + m_2)\\ddot{y} + m_2 l\\cos\\varphi\\,\\ddot{\\varphi} - m_2 l\\sin\\varphi\\,\\dot{\\varphi}^2 = 0 \\\\ \\cos\\varphi\\,\\ddot{y} + l\\ddot{\\varphi} + g\\sin\\varphi = 0 \\end{cases}' }
    ],
    answer: 'Hệ 2 PTVP: $(m_1+m_2)\\ddot{y} + m_2l\\cos\\varphi\\,\\ddot{\\varphi} - m_2l\\sin\\varphi\\,\\dot{\\varphi}^2 = 0$ và $\\cos\\varphi\\,\\ddot{y} + l\\ddot{\\varphi} + g\\sin\\varphi = 0$.'
  },
  {
    id: 'clt-ex-15',
    chapter: 'ch15',
    chapterLabel: 'Chương 15: Lý thuyết va chạm',
    title: 'Ví dụ 15.1 — Va chạm mềm 3 giai đoạn trong bài toán đóng cọc',
    bookPage: '248–249',
    pageStart: 248,
    pageEnd: 249,
    problem: 'Búa khối lượng $m_1$ rơi tự do từ độ cao $h$ xuống đầu cọc khối lượng $m_2$. Sau va chạm mềm, cọc lún sâu vào đất một đoạn $d$ rồi dừng lại (H.15.3). Tìm lực cản trung bình $F_{tb}$ của đất.',
    steps: [
      { title: 'Bước 1 — Quá trình 1 (Trước va chạm): tìm vận tốc búa $v_1$', body: 'Áp dụng định lý động năng cho búa rơi tự do từ độ cao $h$:', math: '\\frac{1}{2}m_1 v_1^2 - 0 = m_1 g h \\implies v_1 = \\sqrt{2gh}' },
      { title: 'Bước 2 — Quá trình 2 (Va chạm mềm $k = 0$): tìm vận tốc chung $u$', body: 'Áp dụng định lý bảo toàn động lượng (công thức 15.13 với $v_2 = 0$):', math: 'u = \\frac{m_1 v_1}{m_1 + m_2} = \\frac{m_1}{m_1 + m_2}\\sqrt{2gh}' },
      { title: 'Bước 3 — Quá trình 3 (Sau va chạm): tìm lực cản đất $F_{tb}$', body: 'Áp dụng định lý động năng cho hệ búa + cọc lún đoạn $d$ đến khi dừng:', math: '0 - \\frac{1}{2}(m_1 + m_2)u^2 = (m_1 + m_2)gd - F_{tb} d \\implies F_{tb} = g\\left(m_1 + m_2 + \\frac{m_1^2}{m_1 + m_2}.\\frac{h}{d}\\right)' }
    ],
    answer: '$F_{tb} = g\\left(m_1 + m_2 + \\dfrac{m_1^2}{m_1 + m_2}.\\dfrac{h}{d}\\right)$.'
  }
];
