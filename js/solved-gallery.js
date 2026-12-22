// Tab riêng: Quá trình giải chi tiết từ thư mục "Ảnh đã giải" & Đề gốc Đề 3
// Tuân thủ tuyệt đối AGENTS.md: chỉ dùng dấu trừ ASCII '-' và dấu chấm '.'
window.SolvedGallery = (function () {
  const BOARD_IMGS = {
    bai1: [
      { file: 'assets/solved/board_01.jpg', caption: 'Bảng giải 1 (đã tách sạch nền) - Bài 1: Trục bậc xoắn thuần túy (kiểm tra bền & cứng)' }
    ],
    bai2: [
      { file: 'assets/solved/de_goc_bai2.png', caption: 'Đề gốc Bài 2 (Đề 3 đã chọn: a=120, b=20, c=100, d=20 cm)' },
      { file: 'assets/solved/board_02.jpg', caption: 'Bảng giải 2 (đã tách sạch nền) - Câu a: Trọng tâm C(60; 82.73) của mặt cắt chữ T' },
      { file: 'assets/solved/board_03.jpg', caption: 'Bảng giải 3 (đã tách sạch nền) - Câu b: Mômen quán tính chính trung tâm Ix, Iy' },
      { file: 'assets/solved/board_04.jpg', caption: 'Bảng giải 4 (đã tách sạch nền) - Câu c: Phản lực liên kết VA, VB và mặt cắt 1-1' },
      { file: 'assets/solved/board_05.jpg', caption: 'Bảng giải 5 (đã tách sạch nền) - Câu c: Phương trình nội lực đoạn AB và BC' },
      { file: 'assets/solved/board_07.jpg', caption: 'Bảng giải 6 (đã tách sạch nền) - Câu c: Biểu đồ nội lực Qy và Mx' },
      { file: 'assets/solved/board_09.jpg', caption: 'Bảng giải 7 (đã tách sạch nền) - Câu d: Kiểm tra bền ứng suất pháp kéo & nén' },
      { file: 'assets/solved/board_10.jpg', caption: 'Bảng giải 8 (đã tách sạch nền) - Câu d: Kiểm tra bền ứng suất tiếp Zurapski tại ĐTH' }
    ]
  };

  // SVG 1 (Bài 2 - Câu a & b): Vẽ lại mặt cắt ngang chữ T tỉ lệ thực (a=120, b=20, c=100, d=20 cm)
  function svgBai2Section() {
    // Tổng cao 120 cm, rộng 120 cm -> scale = 1.8 px/cm => 216 x 216 px
    // Đáy tại y = 266, Đỉnh tại y = 50; Tâm đối xứng x = 230
    // Cánh trên: y = 50..86 (h=36), x = 122..338 (w=216), C1(230, 68)
    // Bụng đứng: y = 86..266 (h=180), x = 212..248 (w=36), C2(230, 176)
    // Trọng tâm C: yC = 82.73 cm từ đáy => y_px = 266 - 82.73*1.8 = 117.1
    return `<svg viewBox="0 0 760 320" class="tech-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="sg-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#64748B" stroke-width="1" stroke-opacity="0.45"/>
        </pattern>
      </defs>
      <rect width="760" height="320" fill="#FAFBFD" rx="10"/>
      <text x="18" y="24" class="svg-title">Hình vẽ lại 1: Mặt cắt ngang chữ T (Đề 3: a=120, b=20, c=100, d=20 cm) &amp; Hệ trục Cxy</text>
      <!-- Cánh trên (Hình 1) -->
      <rect x="122" y="50" width="216" height="36" fill="url(#sg-hatch)" stroke="#0F172A" stroke-width="2.2"/>
      <line x1="122" y1="50" x2="338" y2="86" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="338" y1="50" x2="122" y2="86" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3"/>
      <circle cx="230" cy="68" r="4" fill="#2563EB"/>
      <text x="238" y="65" class="svg-lbl-b">C1(60; 110)</text>
      <circle cx="150" cy="68" r="10" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.5"/>
      <text x="146" y="72" class="svg-lbl-b">1</text>
      <!-- Bụng đứng (Hình 2) -->
      <rect x="212" y="86" width="36" height="180" fill="url(#sg-hatch)" stroke="#0F172A" stroke-width="2.2"/>
      <line x1="212" y1="86" x2="248" y2="266" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="248" y1="86" x2="212" y2="266" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3"/>
      <circle cx="230" cy="176" r="4" fill="#2563EB"/>
      <text x="255" y="180" class="svg-lbl-b">C2(60; 50)</text>
      <circle cx="230" cy="222" r="10" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.5"/>
      <text x="226" y="226" class="svg-lbl-b">2</text>
      <!-- Hệ trục quán tính chính trung tâm Cxy -->
      <line x1="88" y1="117.1" x2="390" y2="117.1" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="6 4"/>
      <line x1="230" y1="36" x2="230" y2="286" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="5 3"/>
      <circle cx="230" cy="117.1" r="5" fill="#DC2626"/>
      <text x="342" y="111" class="svg-lbl-r">ĐTH (x)</text>
      <text x="236" y="44" class="svg-lbl-b">y</text>
      <!-- Kích thước -->
      <line x1="122" y1="40" x2="338" y2="40" stroke="#334155" stroke-width="1.2"/>
      <text x="195" y="37" class="svg-sub">a = 120 cm</text>
      <line x1="106" y1="50" x2="106" y2="86" stroke="#334155" stroke-width="1.2"/>
      <text x="48" y="72" class="svg-sub">b = 20</text>
      <line x1="106" y1="86" x2="106" y2="266" stroke="#334155" stroke-width="1.2"/>
      <text x="42" y="180" class="svg-sub">c = 100</text>
      <line x1="212" y1="280" x2="248" y2="280" stroke="#334155" stroke-width="1.2"/>
      <text x="206" y="295" class="svg-sub">d = 20 cm</text>
      <!-- Khoảng cách y_trên, y_dưới -->
      <line x1="368" y1="50" x2="368" y2="117.1" stroke="#059669" stroke-width="1.5"/>
      <text x="376" y="88" class="svg-lbl-g">y_trên = 37.27 cm</text>
      <line x1="368" y1="117.1" x2="368" y2="266" stroke="#DC2626" stroke-width="1.5"/>
      <text x="376" y="198" class="svg-lbl-r">y_dưới = yC = 82.73 cm</text>
      <!-- Bảng tóm tắt phải -->
      <rect x="520" y="54" width="222" height="210" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
      <text x="536" y="82" class="svg-lbl">Thông số Đề 3 đã tính:</text>
      <text x="536" y="108" class="svg-sub">A1 = 120 . 20 = 2400 cm²</text>
      <text x="536" y="130" class="svg-sub">A2 = 20 . 100 = 2000 cm²</text>
      <text x="536" y="152" class="svg-lbl-b">A = 4400 cm²</text>
      <text x="536" y="176" class="svg-sub">xC = 60 cm; yC = 82.73 cm</text>
      <text x="536" y="200" class="svg-lbl-g">Ix = 5673939.39 cm⁴</text>
      <text x="536" y="224" class="svg-sub">Iy = 2946666.67 cm⁴</text>
      <text x="536" y="248" class="svg-sub">Sx(ĐTH) = 68438.02 cm³</text>
    </svg>`;
  }

  // SVG 2 (Bài 2 - Câu c): Vẽ lại 2 sơ đồ tách vật mặt cắt 1-1 và 2-2 (giống Ảnh bảng 4)
  function svgBai2Cuts() {
    return `<svg viewBox="0 0 760 220" class="tech-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="sg-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
        </marker>
        <marker id="sg-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
        </marker>
        <marker id="sg-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
        </marker>
      </defs>
      <rect width="760" height="220" fill="#FAFBFD" rx="10"/>
      <text x="18" y="24" class="svg-title">Hình vẽ lại 2: Sơ đồ tách vật phương pháp mặt cắt 1-1 (đoạn AB) &amp; mặt cắt 2-2 (đoạn BC)</text>
      <!-- Panel trái: Mặt cắt 1-1 (0 <= z1 <= 4 m) -->
      <rect x="18" y="38" width="352" height="166" rx="8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.3"/>
      <text x="32" y="58" class="svg-lbl-b">Mặt cắt 1-1 (xét phần bên trái, 0 &le; z1 &le; 4 m)</text>
      <!-- Thanh và tải q -->
      <line x1="72" y1="126" x2="262" y2="126" stroke="#0F172A" stroke-width="4"/>
      <line x1="72" y1="84" x2="262" y2="84" stroke="#DC2626" stroke-width="1.6"/>
      <line x1="72" y1="84" x2="72" y2="120" stroke="#DC2626" stroke-width="1.5" marker-end="url(#sg-red)"/>
      <line x1="120" y1="84" x2="120" y2="120" stroke="#DC2626" stroke-width="1.5" marker-end="url(#sg-red)"/>
      <line x1="168" y1="84" x2="168" y2="120" stroke="#DC2626" stroke-width="1.5" marker-end="url(#sg-red)"/>
      <line x1="216" y1="84" x2="216" y2="120" stroke="#DC2626" stroke-width="1.5" marker-end="url(#sg-red)"/>
      <line x1="262" y1="84" x2="262" y2="120" stroke="#DC2626" stroke-width="1.5" marker-end="url(#sg-red)"/>
      <text x="130" y="78" class="svg-lbl-r">q = 10 kN/m</text>
      <!-- VA tại A -->
      <line x1="72" y1="168" x2="72" y2="132" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sg-blue)"/>
      <text x="34" y="182" class="svg-lbl-b">VA = -105</text>
      <!-- Nội lực Qy1 (xuống), Mx1 (ngược KĐH) tại O1 -->
      <line x1="262" y1="126" x2="262" y2="168" stroke="#059669" stroke-width="2.4" marker-end="url(#sg-green)"/>
      <text x="270" y="166" class="svg-lbl-g">Qy1</text>
      <path d="M 278 144 A 22 22 0 0 0 278 106" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#sg-green)"/>
      <text x="294" y="122" class="svg-lbl-g">Mx1</text>
      <text x="248" y="142" class="svg-sub">O1</text>
      <line x1="72" y1="190" x2="262" y2="190" stroke="#64748B" stroke-width="1.2"/>
      <text x="158" y="186" class="svg-sub">z1</text>
      <!-- Panel phải: Mặt cắt 2-2 (0 <= z2 <= 2 m) -->
      <rect x="388" y="38" width="354" height="166" rx="8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.3"/>
      <text x="402" y="58" class="svg-lbl-b">Mặt cắt 2-2 (xét phần bên phải từ C, 0 &le; z2 &le; 2 m)</text>
      <line x1="472" y1="126" x2="668" y2="126" stroke="#0F172A" stroke-width="4"/>
      <!-- P = 250 kN tại C -->
      <line x1="668" y1="74" x2="668" y2="120" stroke="#DC2626" stroke-width="2.8" marker-end="url(#sg-red)"/>
      <text x="626" y="70" class="svg-lbl-r">P = 250 kN</text>
      <text x="676" y="130" class="svg-lbl">C</text>
      <!-- Nội lực Qy2 (lên), Mx2 (thuận KĐH) tại O2 -->
      <line x1="472" y1="126" x2="472" y2="82" stroke="#059669" stroke-width="2.4" marker-end="url(#sg-green)"/>
      <text x="434" y="92" class="svg-lbl-g">Qy2</text>
      <path d="M 454 146 A 22 22 0 0 1 454 106" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#sg-green)"/>
      <text x="410" y="144" class="svg-lbl-g">Mx2</text>
      <text x="478" y="142" class="svg-sub">O2</text>
      <line x1="472" y1="190" x2="668" y2="190" stroke="#64748B" stroke-width="1.2"/>
      <text x="562" y="186" class="svg-sub">z2</text>
    </svg>`;
  }

  // SVG 3 (Bài 2 - Câu c): Vẽ lại sơ đồ dầm ABC + Biểu đồ Qy + Biểu đồ Mx chuẩn SGK (giống Ảnh bảng 6 & 7)
  function svgBai2Diagrams() {
    // xA = 100, xB = 460 (4m -> 90 px/m), xC = 640 (2m -> 180 px)
    // yBeam = 86, yQ = 228 (scale 0.25 px/kN), yM = 408 (scale 0.16 px/kNm -> 500 = 80px lên trên)
    // Parabol AB: Mx(z) = -105z - 5z^2 (tại z=0: 0; z=2: -230 -> y=408-36.8=371.2; z=4: -500 -> y=328)
    const mPts = ['100,408'];
    for (let i = 0; i <= 40; i++) {
      const z = (4 * i) / 40;
      const x = 100 + z * 90;
      const mx = -105 * z - 5 * z * z; // âm => vẽ phía TRÊN đường chuẩn (căng thớ trên)
      const y = 408 + mx * 0.16;
      mPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    // Đoạn BC: đường thẳng từ (460, 328) về (640, 408)
    mPts.push('640,408');

    let qArrows = '<line x1="100" y1="48" x2="460" y2="48" stroke="#DC2626" stroke-width="1.8"/>';
    for (let i = 0; i <= 8; i++) {
      const x = 100 + i * 45;
      qArrows += `<line x1="${x}" y1="48" x2="${x}" y2="80" stroke="#DC2626" stroke-width="1.4" marker-end="url(#sg-red)"/>`;
    }

    return `<svg viewBox="0 0 760 456" class="tech-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="sg-hatch-v" width="8" height="8" patternUnits="userSpaceOnUse">
          <line x1="4" y1="0" x2="4" y2="8" stroke="#64748B" stroke-width="0.9" stroke-opacity="0.55"/>
        </pattern>
      </defs>
      <rect width="760" height="456" fill="#FAFBFD" rx="10"/>
      <text x="18" y="24" class="svg-title">Hình vẽ lại 3: Sơ đồ dầm có đầu thừa ABC &amp; Biểu đồ nội lực Qy (kN), Mx (kN.m)</text>
      <!-- Đường gióng đứng -->
      <line x1="100" y1="88" x2="100" y2="424" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <line x1="460" y1="88" x2="460" y2="424" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <line x1="640" y1="88" x2="640" y2="424" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <!-- Tải trọng & Dầm -->
      ${qArrows}
      <text x="236" y="42" class="svg-lbl-r">q = 10 kN/m</text>
      <line x1="640" y1="40" x2="640" y2="80" stroke="#DC2626" stroke-width="2.8" marker-end="url(#sg-red)"/>
      <text x="598" y="36" class="svg-lbl-r">P = 250 kN</text>
      <line x1="100" y1="86" x2="640" y2="86" stroke="#0F172A" stroke-width="4.5"/>
      <!-- Gối A (cố định) & VA = -105 (hướng xuống) -->
      <polygon points="100,88 89,106 111,106" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.8"/>
      <line x1="83" y1="106" x2="117" y2="106" stroke="#0F172A" stroke-width="2"/>
      <line x1="100" y1="112" x2="100" y2="146" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sg-blue)"/>
      <text x="36" y="136" class="svg-lbl-b">VA=-105</text>
      <text x="80" y="84" class="svg-lbl">A</text>
      <!-- Gối B (di động) & VB = 395 (hướng lên) -->
      <polygon points="460,88 449,104 471,104" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.8"/>
      <circle cx="454" cy="108" r="3" fill="#FFF" stroke="#0F172A" stroke-width="1.4"/>
      <circle cx="466" cy="108" r="3" fill="#FFF" stroke="#0F172A" stroke-width="1.4"/>
      <line x1="460" y1="148" x2="460" y2="114" stroke="#2563EB" stroke-width="2.6" marker-end="url(#sg-blue)"/>
      <text x="470" y="138" class="svg-lbl-b">VB = 395 kN</text>
      <text x="466" y="80" class="svg-lbl">B</text>
      <text x="648" y="90" class="svg-lbl">C</text>
      <text x="268" y="106" class="svg-sub">4 m</text>
      <text x="542" y="106" class="svg-sub">2 m</text>
      <!-- Biểu đồ Qy -->
      <circle cx="42" cy="228" r="16" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
      <text x="32" y="233" class="svg-lbl-b">Qy</text>
      <text x="26" y="258" class="svg-sub">(kN)</text>
      <!-- Đoạn AB âm (-105 -> -145) nằm dưới -->
      <polygon points="100,228 100,254.2 460,264.2 460,228" fill="url(#sg-hatch-v)" stroke="#2563EB" stroke-width="2.2"/>
      <!-- Đoạn BC dương (+250) nằm trên -->
      <polygon points="460,228 460,165.5 640,165.5 640,228" fill="url(#sg-hatch-v)" stroke="#2563EB" stroke-width="2.2"/>
      <line x1="100" y1="228" x2="640" y2="228" stroke="#0F172A" stroke-width="2.2"/>
      <circle cx="280" cy="245" r="10" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.5"/>
      <text x="276" y="249" class="svg-lbl-r">-</text>
      <circle cx="550" cy="197" r="10" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.5"/>
      <text x="546" y="201" class="svg-lbl-b">+</text>
      <text x="72" y="272" class="svg-lbl-r">-105</text>
      <text x="424" y="280" class="svg-lbl-r">-145</text>
      <text x="466" y="160" class="svg-lbl-b">+250</text>
      <text x="614" y="160" class="svg-lbl-b">+250</text>
      <!-- Biểu đồ Mx (căng thớ trên -> vẽ phía trên đường chuẩn, không ghi dấu +/- theo SGK) -->
      <circle cx="42" cy="380" r="16" fill="#ECFDF5" stroke="#059669" stroke-width="1.8"/>
      <text x="31" y="385" class="svg-lbl-g">Mx</text>
      <text x="18" y="410" class="svg-sub">(kN.m)</text>
      <polygon points="${mPts.join(' ')}" fill="url(#sg-hatch-v)" stroke="#059669" stroke-width="2.4"/>
      <line x1="100" y1="408" x2="640" y2="408" stroke="#0F172A" stroke-width="2.2"/>
      <line x1="460" y1="328" x2="460" y2="408" stroke="#059669" stroke-width="1.8"/>
      <text x="444" y="320" class="svg-lbl-g">500 kN.m (căng thớ trên)</text>
      <text x="216" y="396" class="svg-sub">Parabol bậc 2 (lõm hứng tải q)</text>
      <text x="506" y="396" class="svg-sub">Bậc 1</text>
      <text x="18" y="444" class="svg-note">Mặt cắt nguy hiểm nhất tại gối B: |Mx|max = 500 kN.m = 50000 kN.cm (căng thớ trên), |Qy|max = 250 kN.</text>
    </svg>`;
  }

  // SVG 4 (Bài 2 - Câu d): Biểu đồ phân bố ứng suất pháp σz và ứng suất tiếp τzy trên mặt cắt chữ T tại gối B
  function svgBai2Stress() {
    // yTop = 58, yFlange = 90 (b=20), yDTH = 117.6 (yTop=37.27 -> 59.6px), yBot = 250 (totalH=120 -> 192px, scale=1.6)
    return `<svg viewBox="0 0 760 300" class="tech-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="sg-hatch-h" width="8" height="8" patternUnits="userSpaceOnUse">
          <line x1="0" y1="4" x2="8" y2="4" stroke="#64748B" stroke-width="0.9" stroke-opacity="0.55"/>
        </pattern>
      </defs>
      <rect width="760" height="300" fill="#FAFBFD" rx="10"/>
      <text x="18" y="24" class="svg-title">Hình vẽ lại 4: Biểu đồ ứng suất pháp σz &amp; ứng suất tiếp τzy tại mặt cắt nguy hiểm B</text>
      <!-- Mặt cắt T thu gọn bên trái -->
      <rect x="66" y="58" width="160" height="32" fill="#DBEAFE" stroke="#0F172A" stroke-width="2"/>
      <rect x="130" y="90" width="32" height="160" fill="#DBEAFE" stroke="#0F172A" stroke-width="2"/>
      <!-- Đường gióng ngang -->
      <line x1="226" y1="58" x2="700" y2="58" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <line x1="162" y1="90" x2="700" y2="90" stroke="#D97706" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="40" y1="117.6" x2="700" y2="117.6" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="6 4"/>
      <line x1="162" y1="250" x2="700" y2="250" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <circle cx="146" cy="117.6" r="4" fill="#DC2626"/>
      <text x="42" y="112" class="svg-lbl-r">ĐTH (x)</text>
      <!-- Biểu đồ σz (Mx < 0 -> thớ trên kéo +0.3285 sang phải, thớ dưới nén -0.7290 sang trái) -->
      <polygon points="390,117.6 426,58 390,58" fill="url(#sg-hatch-h)" stroke="#2563EB" stroke-width="2.2"/>
      <polygon points="390,117.6 310,250 390,250" fill="url(#sg-hatch-h)" stroke="#DC2626" stroke-width="2.2"/>
      <line x1="390" y1="48" x2="390" y2="262" stroke="#0F172A" stroke-width="2"/>
      <text x="342" y="44" class="svg-lbl-b">Biểu đồ σz (kN/cm²)</text>
      <text x="430" y="64" class="svg-lbl-b">+0.3285 (kéo)</text>
      <text x="234" y="246" class="svg-lbl-r">-0.7290 (nén)</text>
      <!-- Biểu đồ τzy (Zurapski: nhảy bậc tại cánh-bụng, cực đại 0.1508 tại ĐTH) -->
      <path d="M 590 58 Q 602 74 606 90 L 664 90 Q 674 117.6 590 250 Z" fill="url(#sg-hatch-h)" stroke="#059669" stroke-width="2.2"/>
      <line x1="590" y1="48" x2="590" y2="262" stroke="#0F172A" stroke-width="2"/>
      <text x="556" y="44" class="svg-lbl-g">Biểu đồ τzy (kN/cm²)</text>
      <text x="670" y="122" class="svg-lbl-g">τmax = 0.1508</text>
      <text x="612" y="85" class="svg-lbl-a">Nhảy bậc cánh-bụng</text>
      <text x="18" y="286" class="svg-note">Kiểm tra bền: σk = 0.3285 &le; 1.2; |σn| = 0.7290 &le; 1.2 (kN/cm²); τmax = 0.1508 &le; 0.7 (kN/cm²) => DẦM ĐỦ BỀN.</text>
    </svg>`;
  }

  // SVG 5 (Bài 1 - Ảnh bảng 1): Sơ đồ trục bậc xoắn thuần túy E-D-C-B-A & Biểu đồ Mz
  function svgBai1Torsion() {
    // E=90, D=270 (0.4m), C=360 (0.2m), B=540 (0.4m), A=630 (0.2m, ngàm)
    return `<svg viewBox="0 0 760 320" class="tech-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="sg-t-hatch" width="8" height="8" patternUnits="userSpaceOnUse">
          <line x1="4" y1="0" x2="4" y2="8" stroke="#64748B" stroke-width="0.9" stroke-opacity="0.55"/>
        </pattern>
      </defs>
      <rect width="760" height="320" fill="#FAFBFD" rx="10"/>
      <text x="18" y="24" class="svg-title">Hình vẽ lại (Bài 1 - Ảnh bảng 1): Trục bậc xoắn thuần túy ABCDE &amp; Biểu đồ Mz (kN.m)</text>
      <!-- Đường gióng -->
      <line x1="90" y1="100" x2="90" y2="288" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <line x1="270" y1="100" x2="270" y2="288" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <line x1="360" y1="100" x2="360" y2="288" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <line x1="540" y1="100" x2="540" y2="288" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <line x1="630" y1="100" x2="630" y2="288" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <!-- Trục bậc: đoạn CE (D2=3cm) to hơn đoạn CA (D1=2cm) -->
      <rect x="90" y="66" width="270" height="34" fill="#DBEAFE" stroke="#0F172A" stroke-width="2.2"/>
      <rect x="360" y="72" width="270" height="22" fill="#EFF6FF" stroke="#0F172A" stroke-width="2.2"/>
      <rect x="630" y="54" width="14" height="58" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>
      <text x="84" y="58" class="svg-lbl">E</text>
      <text x="264" y="58" class="svg-lbl">D</text>
      <text x="354" y="58" class="svg-lbl">C</text>
      <text x="534" y="58" class="svg-lbl">B</text>
      <text x="648" y="88" class="svg-lbl">A (Ngàm)</text>
      <text x="172" y="88" class="svg-lbl-b">D2 = 3 cm</text>
      <text x="462" y="88" class="svg-lbl-b">D1 = 2 cm</text>
      <text x="164" y="116" class="svg-sub">0.4 m</text>
      <text x="302" y="116" class="svg-sub">0.2 m</text>
      <text x="434" y="116" class="svg-sub">0.4 m</text>
      <text x="572" y="116" class="svg-sub">0.2 m</text>
      <!-- Biểu đồ Mz -->
      <circle cx="42" cy="212" r="16" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
      <text x="31" y="217" class="svg-lbl-b">Mz</text>
      <text x="18" y="242" class="svg-sub">(kN.m)</text>
      <!-- ED: -1.8 kN.m (dưới đường chuẩn) -->
      <rect x="90" y="212" width="180" height="62" fill="url(#sg-t-hatch)" stroke="#DC2626" stroke-width="2.2"/>
      <!-- DC, CB, BA: +0.4 kN.m (trên đường chuẩn) -->
      <rect x="270" y="194" width="360" height="18" fill="url(#sg-t-hatch)" stroke="#2563EB" stroke-width="2.2"/>
      <line x1="90" y1="212" x2="630" y2="212" stroke="#0F172A" stroke-width="2.2"/>
      <text x="150" y="248" class="svg-lbl-r">-1.8 kN.m (-)</text>
      <text x="412" y="186" class="svg-lbl-b">+0.4 kN.m (+)</text>
      <text x="18" y="304" class="svg-note">Kết luận: τmax(CE)=33.33 &gt; 8 kN/cm²; θmax(AC)=0.3125 &gt; 0.00436 rad/m => KHÔNG ĐỦ BỀN VÀ CỨNG.</text>
    </svg>`;
  }

  function render(activeKey, renderHtmlFn) {
    const isBai1 = activeKey === 'bai1';
    const bodyHtml = isBai1 ? `
      <section class="card">
        <h2 class="card-title">Đề bài &amp; Sơ đồ trục bậc (từ Ảnh bảng 1)</h2>
        <p style="font-size:0.92rem;margin-bottom:12px">
          Trục tròn bậc $ABCDE$ ngàm tại $A$, vật liệu thép có $G = 8 . 10^3\\text{ kN/cm}^2$, $[\\tau] = 8\\text{ kN/cm}^2$, $[\\theta] = 0.25^\\circ/\\text{m} = 0.00436\\text{ rad/m}$. Đường kính đoạn $AC$ là $D_1 = 2\\text{ cm}$, đoạn $CE$ là $D_2 = 3\\text{ cm}$. Kiểm tra điều kiện bền và điều kiện cứng của trục.
        </p>
        <div class="svg-wrap">${svgBai1Torsion()}</div>
      </section>

      <section class="card">
        <h2 class="card-title">Quá trình giải chi tiết từng bước</h2>
        <div class="sol-step" style="margin-bottom:16px">
          <div class="sol-step-title">1. Mômen xoắn nội lực từng đoạn &amp; Đặc trưng hình học</div>
          <div class="sol-step-body">
            <div class="sol-step-math">$$M_z^{(ED)} = -1.8\\text{ kN.m} = -180\\text{ kN.cm}; \\qquad M_z^{(DC)} = M_z^{(BC)} = M_z^{(AB)} = 0.4\\text{ kN.m} = 40\\text{ kN.cm}$$</div>
            <div class="sol-step-math">$$I_p^{(AC)} = 0.1 . D_1^4 = 0.1 . 2^4 = 1.6\\text{ cm}^4; \\qquad W_p^{(AC)} = 0.2 . D_1^3 = 0.2 . 2^3 = 1.6\\text{ cm}^3$$</div>
            <div class="sol-step-math">$$I_p^{(CE)} = 0.1 . D_2^4 = 0.1 . 3^4 = 8.1\\text{ cm}^4; \\qquad W_p^{(CE)} = 0.2 . D_2^3 = 0.2 . 3^3 = 5.4\\text{ cm}^3$$</div>
          </div>
        </div>
        <div class="sol-step" style="margin-bottom:16px">
          <div class="sol-step-title">2. Kiểm tra điều kiện bền theo ứng suất tiếp</div>
          <div class="sol-step-body">
            <div class="sol-step-math">$$\\tau_{\\max}^{(AC)} = \\frac{|M_z|_{\\max}^{(AC)}}{W_p^{(AC)}} = \\frac{40}{1.6} = 25.00\\text{ kN/cm}^2 > [\\tau] = 8\\text{ kN/cm}^2$$</div>
            <div class="sol-step-math">$$\\tau_{\\max}^{(CE)} = \\frac{|M_z|_{\\max}^{(CE)}}{W_p^{(CE)}} = \\frac{180}{5.4} = 33.33\\text{ kN/cm}^2 > [\\tau] = 8\\text{ kN/cm}^2$$</div>
          </div>
        </div>
        <div class="sol-step">
          <div class="sol-step-title">3. Kiểm tra điều kiện cứng theo góc xoắn tỷ đối</div>
          <div class="sol-step-body">
            <div class="sol-step-math">$$\\theta_{\\max}^{(AC)} = \\frac{|M_z|_{\\max}^{(AC)}}{G . I_p^{(AC)}} = \\frac{40}{8.10^3 . 1.6} = 3.125 . 10^{-3}\\text{ rad/cm} = 0.3125\\text{ rad/m} > [\\theta] = 0.00436\\text{ rad/m}$$</div>
            <div class="sol-step-math">$$\\theta_{\\max}^{(CE)} = \\frac{|M_z|_{\\max}^{(CE)}}{G . I_p^{(CE)}} = \\frac{180}{8.10^3 . 8.1} = 2.778 . 10^{-3}\\text{ rad/cm} = 0.2778\\text{ rad/m} > [\\theta] = 0.00436\\text{ rad/m}$$</div>
            <div class="answer-banner" style="background:#FEF2F2;border-color:#FECACA;color:#991B1B"><strong>Kết luận Bài 1:</strong> Trục KHÔNG đảm bảo cả điều kiện bền lẫn điều kiện cứng.</div>
          </div>
        </div>
      </section>
    ` : `
      <section class="card">
        <h2 class="card-title">Đề gốc Bài 2 (Chỉ giữ lại Đề 3 đã giải)</h2>
        <div class="compare-source-box">
          <img src="assets/solved/de_goc_bai2.png" alt="Đề gốc Bài 2 - Đề 3" data-sg-lb="0">
          <div class="compare-source-meta">
            <strong>Thông số Đề 3 (bấm vào ảnh để phóng to đối chiếu):</strong>
            Dầm có đầu thừa $ABC$ ($AB = 4\\text{ m}$, $BC = 2\\text{ m}$), tải phân bố $q = 10\\text{ kN/m}$ trên $AB$, lực tập trung $P = 250\\text{ kN}$ tại $C$.
            Vật liệu có $[\\sigma] = 1.2\\text{ kN/cm}^2$, $[\\tau] = 0.7\\text{ kN/cm}^2$.
            Mặt cắt ngang chữ T (Hình 3): $a = 120\\text{ cm}$, $b = 20\\text{ cm}$, $c = 100\\text{ cm}$, $d = 20\\text{ cm}$.
          </div>
        </div>
      </section>

      <section class="card">
        <h2 class="card-title">Câu a. Xác định trọng tâm của mặt cắt ngang chữ T</h2>
        <div class="svg-wrap">${svgBai2Section()}</div>
        <div class="sol-step" style="margin-top:14px">
          <div class="sol-step-title">Chia mặt cắt thành 2 hình chữ nhật (chọn gốc tọa độ tại góc dưới trái)</div>
          <div class="sol-step-body">
            <ul class="summary-list">
              <li><strong>Hình 1 (cánh ngang trên):</strong> $b_1 = 120\\text{ cm}$, $h_1 = 20\\text{ cm} \\Rightarrow A_1 = 120 . 20 = 2400\\text{ cm}^2$, trọng tâm $C_1(60;\\; 110)$.</li>
              <li><strong>Hình 2 (bụng đứng dưới):</strong> $b_2 = 20\\text{ cm}$, $h_2 = 100\\text{ cm} \\Rightarrow A_2 = 20 . 100 = 2000\\text{ cm}^2$, trọng tâm $C_2(60;\\; 50)$.</li>
            </ul>
            <div class="sol-step-math">$$A = A_1 + A_2 = 2400 + 2000 = 4400\\text{ cm}^2$$</div>
            <div class="sol-step-math">$$x_C = \\frac{A_1 x_1 + A_2 x_2}{A} = \\frac{2400 . 60 + 2000 . 60}{4400} = 60\\text{ cm}$$</div>
            <div class="sol-step-math">$$y_C = \\frac{A_1 y_1 + A_2 y_2}{A} = \\frac{2400 . 110 + 2000 . 50}{4400} = \\frac{364000}{4400} = 82.73\\text{ cm}$$</div>
            <p>Khoảng cách từ trọng tâm $C$ (đường trung hòa $x$) đến 2 biên mặt cắt:</p>
            <div class="sol-step-math">$$y_{\\text{dưới}} = y_C = 82.73\\text{ cm}; \\qquad y_{\\text{trên}} = 120 - 82.73 = 37.27\\text{ cm}$$</div>
          </div>
        </div>
      </section>

      <section class="card">
        <h2 class="card-title">Câu b. Xác định đặc trưng hình học của mặt cắt ngang (Ix, Iy)</h2>
        <div class="sol-step">
          <div class="sol-step-title">Áp dụng công thức chuyển trục song song (Steiner - Huygens)</div>
          <div class="sol-step-body">
            <div class="sol-step-math">$$I_{x1} = \\frac{b_1 h_1^3}{12} + A_1 (y_1 - y_C)^2 = \\frac{120 . 20^3}{12} + 2400 . (110 - 82.7273)^2 = 1865123.97\\text{ cm}^4$$</div>
            <div class="sol-step-math">$$I_{x2} = \\frac{b_2 h_2^3}{12} + A_2 (y_2 - y_C)^2 = \\frac{20 . 100^3}{12} + 2000 . (50 - 82.7273)^2 = 3808815.43\\text{ cm}^4$$</div>
            <div class="sol-step-math">$$I_x = I_{x1} + I_{x2} = 1865123.97 + 3808815.43 = 5673939.39\\text{ cm}^4$$</div>
            <div class="sol-step-math">$$I_y = \\frac{h_1 b_1^3}{12} + \\frac{h_2 b_2^3}{12} = \\frac{20 . 120^3}{12} + \\frac{100 . 20^3}{12} = 2880000 + 66666.67 = 2946666.67\\text{ cm}^4$$</div>
            <p style="font-size:0.84rem;color:var(--text-muted)"><em>Ghi chú đối chiếu Ảnh bảng 3:</em> Khi làm tròn $y_C = 82.73$ trên bảng ta được $I_x = 5673939.427\\text{ cm}^4$ (chênh lệch không đáng kể); riêng $I_{y1} = 20.120^3/12 = 2880000\\text{ cm}^4$ (trên bảng nháp ghi thiếu số 0 thành $24000$).</p>
          </div>
        </div>
      </section>

      <section class="card">
        <h2 class="card-title">Câu c. Tính phản lực liên kết, nội lực từng đoạn &amp; Vẽ biểu đồ Qy, Mx</h2>
        <div class="sol-step" style="margin-bottom:14px">
          <div class="sol-step-title">1) Tính phản lực liên kết tại gối cố định A và gối di động B</div>
          <div class="sol-step-body">
            <div class="sol-step-math">$$\\sum F_x = 0 \\Rightarrow H_A = 0$$</div>
            <div class="sol-step-math">$$\\sum M_A = 0 \\Rightarrow P . 6 + q . 4 . 2 - V_B . 4 = 0 \\Rightarrow V_B = \\frac{250 . 6 + 10 . 4 . 2}{4} = 395\\text{ kN (hướng lên)}$$</div>
            <div class="sol-step-math">$$\\sum M_B = 0 \\Rightarrow P . 2 - q . 4 . 2 + V_A . 4 = 0 \\Rightarrow V_A = -105\\text{ kN (âm => hướng xuống)}$$</div>
            <p><strong>Kiểm tra độc lập:</strong> $\\sum F_y = V_A + V_B - q . 4 - P = -105 + 395 - 40 - 250 = 0$ (chính xác).</p>
          </div>
        </div>

        <div class="svg-wrap" style="margin-bottom:14px">${svgBai2Cuts()}</div>

        <div class="sol-step" style="margin-bottom:14px">
          <div class="sol-step-title">2) Viết biểu thức nội lực theo phương pháp mặt cắt từng đoạn</div>
          <div class="sol-step-body">
            <ul class="summary-list">
              <li><strong>Mặt cắt 1-1 (đoạn $AB$, $0 \\le z_1 \\le 4\\text{ m}$, xét phần bên trái):</strong>
                $Q_{y1}(z_1) = V_A - q . z_1 = -105 - 10 z_1$ ($z_1 = 0 \\Rightarrow -105\\text{ kN}$; $z_1 = 4 \\Rightarrow -145\\text{ kN}$).
                $M_{x1}(z_1) = V_A . z_1 - \\frac{q z_1^2}{2} = -105 z_1 - 5 z_1^2$ ($z_1 = 0 \\Rightarrow 0$; $z_1 = 4 \\Rightarrow -500\\text{ kN.m}$).</li>
              <li><strong>Mặt cắt 2-2 (đoạn $BC$, $0 \\le z_2 \\le 2\\text{ m}$, xét phần bên phải từ $C$):</strong>
                $Q_{y2}(z_2) = +P = +250\\text{ kN}$ (hằng số).
                $M_{x2}(z_2) = -P . z_2 = -250 z_2$ ($z_2 = 0 \\Rightarrow 0$; $z_2 = 2 \\Rightarrow -500\\text{ kN.m}$).</li>
            </ul>
          </div>
        </div>

        <div class="svg-wrap">${svgBai2Diagrams()}</div>
      </section>

      <section class="card">
        <h2 class="card-title">Câu d. Tính ứng suất trên đường trung hòa và 2 biên của mặt cắt</h2>
        <div class="svg-wrap" style="margin-bottom:14px">${svgBai2Stress()}</div>
        <div class="sol-step">
          <div class="sol-step-title">Kiểm tra bền tại mặt cắt nguy hiểm nhất (tại gối B)</div>
          <div class="sol-step-body">
            <p>Tại gối $B$: $|M_x|_{\\max} = 500\\text{ kN.m} = 50000\\text{ kN.cm}$ (dấu âm $\\Rightarrow$ <strong>căng thớ trên, nén thớ dưới</strong>) và $|Q_y|_{\\max} = 250\\text{ kN}$.</p>
            <div class="sol-step-math">$$\\sigma_k = \\frac{|M_x|_{\\max}}{I_x} . y_{\\text{trên}} = \\frac{50000}{5673939.39} . 37.2727 = 0.3285\\text{ kN/cm}^2 \\le [\\sigma] = 1.2\\text{ kN/cm}^2$$</div>
            <div class="sol-step-math">$$|\\sigma_n| = \\frac{|M_x|_{\\max}}{I_x} . y_{\\text{dưới}} = \\frac{50000}{5673939.39} . 82.7273 = 0.7290\\text{ kN/cm}^2 \\le [\\sigma] = 1.2\\text{ kN/cm}^2$$</div>
            <p><strong>Ứng suất tiếp lớn nhất trên đường trung hòa (công thức Zurapski):</strong></p>
            <div class="sol-step-math">$$S_x = A_{\\text{dưới}} . d_c = (20 . 82.7273) . \\frac{82.7273}{2} = 68438.02\\text{ cm}^3$$</div>
            <div class="sol-step-math">$$\\tau_{\\max} = \\frac{|Q_y|_{\\max} . S_x}{I_x . b_c} = \\frac{250 . 68438.02}{5673939.39 . 20} = 0.1508\\text{ kN/cm}^2 \\le [\\tau] = 0.7\\text{ kN/cm}^2$$</div>
            <p style="font-size:0.84rem;color:var(--text-muted)"><em>Lưu ý nhỏ so với nháp bảng (Ảnh 8-10):</em> Khi tính ứng suất nhớ đổi $500\\text{ kN.m} = 50000\\text{ kN.cm}$ (nhân $100$) và ghi đơn vị ứng suất là $\\text{kN/cm}^2$ (trên bảng có chỗ ghi nhầm $\\text{kN/cm}^3$ và $\\sigma_n = 0.0728$ trước khi sửa lại $0.728$).</p>
            <div class="answer-banner"><strong>Kết luận Bài 2 (Đề 3):</strong> Cả ứng suất pháp kéo, nén tại 2 biên và ứng suất tiếp tại đường trung hòa đều nhỏ hơn ứng suất cho phép $\\Rightarrow$ <strong>Dầm đảm bảo điều kiện bền</strong>.</div>
          </div>
        </div>
      </section>
    `;

    const imgs = BOARD_IMGS[isBai1 ? 'bai1' : 'bai2'];
    const galleryHtml = `
      <section class="card">
        <h2 class="card-title">Ảnh viết bảng gốc đối chiếu (bấm vào ảnh để phóng to)</h2>
        <div class="fig-grid">
          ${imgs.map((im, idx) => `
            <figure class="fig-card" data-sg-lb="${idx}">
              <img src="${im.file}" alt="${im.caption}" loading="lazy">
              <figcaption>${im.caption}</figcaption>
            </figure>`).join('')}
        </div>
      </section>`;

    return `
      <div class="content-container" style="max-width:1040px">
        <div class="chapter-header">
          <div>
            <div class="chapter-kicker"><span>Tổng hợp từ thư mục "Ảnh đã giải" &amp; Đề gốc Đề 3 • Vẽ lại hình vector chuẩn SGK</span></div>
            <h1>Quá trình giải chi tiết bài làm của bạn</h1>
          </div>
        </div>

        <div class="preset-row" style="margin-bottom:18px">
          <button type="button" class="link-btn ${!isBai1 ? 'is-active' : ''}" data-sg-tab="bai2" style="${!isBai1 ? 'background:var(--accent);color:#fff;border-color:var(--accent)' : ''}">Bài 2 (Đề 3): Dầm chữ T đầu thừa ABC (Ảnh 2 - 10)</button>
          <button type="button" class="link-btn ${isBai1 ? 'is-active' : ''}" data-sg-tab="bai1" style="${isBai1 ? 'background:var(--accent);color:#fff;border-color:var(--accent)' : ''}">Bài 1: Trục bậc xoắn thuần túy ABCDE (Ảnh 1)</button>
        </div>

        ${renderHtmlFn(bodyHtml)}
        ${galleryHtml}
      </div>`;
  }

  return { render, BOARD_IMGS };
})();
