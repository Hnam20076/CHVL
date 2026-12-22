// Bộ 15 hình minh họa thực tế kết hợp sơ đồ kỹ thuật chuẩn — Sức Bền Vật Liệu (Đỗ Kiến Quốc chủ biên)
window.SVG_SBVL = (function () {
  const DEFS = `
    <defs>
      <pattern id="sbvl-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" stroke-width="0.7"/>
      </pattern>
      <marker id="sr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
      </marker>
      <marker id="sr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
      </marker>
      <marker id="sr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
      <marker id="sr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706"/>
      </marker>
      <marker id="sr-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <rect width="760" height="310" fill="#FAFBFD" rx="10"/>
    <rect width="760" height="310" fill="url(#sbvl-grid)" rx="10"/>`;

  const wrap = (inner) => `<svg viewBox="0 0 760 310" class="tech-svg" role="img" xmlns="http://www.w3.org/2000/svg">${DEFS}${inner}</svg>`;

  return {
    'sbvl-ch01': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Chuyển cầu dầm thực sang sơ đồ tính (H.1.6–H.1.7, tr. 12–13)</text>
      <!-- Left: Real bridge -->
      <rect x="45" y="135" width="270" height="22" rx="3" fill="#CBD5E1" stroke="#334155" stroke-width="2.2"/>
      <rect x="52" y="157" width="30" height="80" fill="#94A3B8" stroke="#334155" stroke-width="2"/>
      <rect x="278" y="157" width="30" height="80" fill="#94A3B8" stroke="#334155" stroke-width="2"/>
      <rect x="145" y="102" width="76" height="28" rx="5" fill="#059669" stroke="#0F172A" stroke-width="2"/>
      <circle cx="163" cy="132" r="7" fill="#0F172A"/><circle cx="203" cy="132" r="7" fill="#0F172A"/>
      <text x="85" y="268" class="svg-sub">Kết cấu cầu dầm thực tế</text>

      <!-- Arrow transform -->
      <line x1="335" y1="150" x2="390" y2="150" stroke="#059669" stroke-width="3" marker-end="url(#sr-green)"/>
      <text x="336" y="138" class="svg-lbl-g">Mô hình</text>

      <!-- Right: Calculation model -->
      <line x1="435" y1="150" x2="705" y2="150" stroke="#0F172A" stroke-width="4.5"/>
      <rect x="435" y="112" width="270" height="36" fill="#FEE2E2" fill-opacity="0.45" stroke="#DC2626" stroke-width="1.4"/>
      <line x1="475" y1="112" x2="475" y2="144" stroke="#DC2626" stroke-width="1.5" marker-end="url(#sr-red)"/>
      <line x1="570" y1="70" x2="570" y2="144" stroke="#DC2626" stroke-width="3" marker-end="url(#sr-red)"/>
      <line x1="665" y1="112" x2="665" y2="144" stroke="#DC2626" stroke-width="1.5" marker-end="url(#sr-red)"/>
      <text x="580" y="88" class="svg-lbl-r">P (tải xe)</text>
      <text x="442" y="104" class="svg-lbl-r">q (tự trọng)</text>
      <!-- Pin & Roller -->
      <polygon points="435,152 420,178 450,178" fill="#D1FAE5" stroke="#059669" stroke-width="2"/>
      <polygon points="705,152 690,174 720,174" fill="#D1FAE5" stroke="#059669" stroke-width="2"/>
      <circle cx="697" cy="180" r="4" fill="#FFF" stroke="#059669" stroke-width="1.8"/>
      <circle cx="713" cy="180" r="4" fill="#FFF" stroke="#059669" stroke-width="1.8"/>
      <line x1="435" y1="224" x2="435" y2="184" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sr-blue)"/>
      <text x="442" y="220" class="svg-lbl-b">VA, HA</text>
      <line x1="705" y1="224" x2="705" y2="188" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sr-blue)"/>
      <text x="676" y="220" class="svg-lbl-b">VB</text>
      <text x="435" y="268" class="svg-note">3 yêu cầu: Bền • Cứng • Ổn định</text>
    `),

    'sbvl-ch02': wrap(`
      <text x="20" y="24" class="svg-title">Quy ước vẽ biểu đồ nội lực phẳng: Qy dương vẽ TRÊN, Mx dương (căng thớ dưới) vẽ DƯỚI</text>
      <!-- Beam -->
      <line x1="90" y1="78" x2="640" y2="78" stroke="#0F172A" stroke-width="4.5"/>
      <rect x="90" y="48" width="380" height="28" fill="#FEE2E2" fill-opacity="0.5" stroke="#DC2626" stroke-width="1.4"/>
      <line x1="170" y1="48" x2="170" y2="73" stroke="#DC2626" stroke-width="1.5" marker-end="url(#sr-red)"/>
      <line x1="280" y1="48" x2="280" y2="73" stroke="#DC2626" stroke-width="1.5" marker-end="url(#sr-red)"/>
      <line x1="390" y1="48" x2="390" y2="73" stroke="#DC2626" stroke-width="1.5" marker-end="url(#sr-red)"/>
      <text x="258" y="44" class="svg-lbl-r">q</text>
      <line x1="640" y1="36" x2="640" y2="72" stroke="#DC2626" stroke-width="2.6" marker-end="url(#sr-red)"/>
      <text x="648" y="54" class="svg-lbl-r">P</text>
      <polygon points="90,80 78,98 102,98" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
      <polygon points="470,80 458,98 482,98" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>

      <!-- Qy diagram -->
      <line x1="90" y1="158" x2="640" y2="158" stroke="#475569" stroke-width="1.6"/>
      <text x="30" y="162" class="svg-lbl-b">Qy</text>
      <polygon points="90,158 90,122 250,158" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <polygon points="250,158 470,192 470,158" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
      <polygon points="470,158 470,132 640,132 640,158" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <text x="125" y="148" class="svg-lbl-b">+</text>
      <text x="410" y="176" class="svg-lbl-r">-</text>
      <text x="545" y="148" class="svg-lbl-b">+</text>
      <text x="652" y="150" class="svg-sub">Nhảy tại P</text>

      <!-- Mx diagram (positive DOWN!) -->
      <line x1="90" y1="238" x2="640" y2="238" stroke="#475569" stroke-width="1.6"/>
      <text x="30" y="242" class="svg-lbl-g">Mx</text>
      <path d="M 90 238 Q 250 302 470 206 L 640 238 Z" fill="#D1FAE5" fill-opacity="0.7" stroke="#059669" stroke-width="2.4"/>
      <line x1="250" y1="158" x2="250" y2="274" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="235" y="294" class="svg-lbl-g">+ Mmax (tại Qy=0)</text>
      <text x="462" y="200" class="svg-lbl-r">- (căng trên)</text>
      <text x="650" y="255" class="svg-sub">Lõm hứng q</text>
    `),

    'sbvl-ch03': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Đồ thị thí nghiệm kéo σ – ε (Thép dẻo vs. Gang giòn, H.3.8–H.3.9 tr. 42)</text>
      <!-- Axes -->
      <line x1="85" y1="260" x2="430" y2="260" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <line x1="85" y1="260" x2="85" y2="55" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <text x="435" y="265" class="svg-lbl">ε</text><text x="68" y="64" class="svg-lbl">σ</text>
      <!-- Ductile steel curve -->
      <path d="M 85 260 L 145 142 L 210 142 Q 290 78 355 102 L 395 135" fill="none" stroke="#2563EB" stroke-width="3"/>
      <line x1="85" y1="142" x2="145" y2="142" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="48" y="146" class="svg-lbl-b">σch</text>
      <line x1="85" y1="90" x2="318" y2="90" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="52" y="94" class="svg-lbl-b">σb</text>
      <!-- Unloading line parallel to OA -->
      <line x1="270" y1="102" x2="195" y2="260" stroke="#059669" stroke-width="1.8" stroke-dasharray="5 3"/>
      <text x="195" y="278" class="svg-lbl-g">ε dư</text>
      <text x="275" y="78" class="svg-lbl-b">Thép (dẻo: có thềm chảy)</text>
      <!-- Brittle curve -->
      <path d="M 85 260 Q 112 185 132 162" fill="none" stroke="#DC2626" stroke-width="2.8"/>
      <circle cx="132" cy="162" r="4" fill="#DC2626"/>
      <text x="142" y="176" class="svg-lbl-r">Gang (giòn)</text>

      <!-- Right: Uniform normal stress bar -->
      <line x1="470" y1="45" x2="470" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>
      <rect x="515" y="128" width="135" height="54" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/>
      <line x1="650" y1="138" x2="705" y2="138" stroke="#DC2626" stroke-width="2" marker-end="url(#sr-red)"/>
      <line x1="650" y1="155" x2="705" y2="155" stroke="#DC2626" stroke-width="2" marker-end="url(#sr-red)"/>
      <line x1="650" y1="172" x2="705" y2="172" stroke="#DC2626" stroke-width="2" marker-end="url(#sr-red)"/>
      <text x="664" y="126" class="svg-lbl-r">σz = Nz / A</text>
      <text x="505" y="220" class="svg-sub">Phân bố đều trên toàn MCN</text>
      <text x="505" y="246" class="svg-lbl-b">ΔL = Σ(Nzi.Li)/(Ei.Ai)</text>
      <text x="505" y="272" class="svg-note">Kiểm tra bền: |Nz|/A ≤ [σ] (±5%)</text>
    `),

    'sbvl-ch04': wrap(`
      <text x="20" y="26" class="svg-title">Vòng tròn Mohr ứng suất — Trục τ hướng XUỐNG DƯỚI (H.4.14–H.4.15, tr. 67)</text>
      <!-- Left: Stress element -->
      <rect x="115" y="108" width="96" height="96" fill="#EFF6FF" stroke="#334155" stroke-width="2.4"/>
      <line x1="211" y1="156" x2="262" y2="156" stroke="#DC2626" stroke-width="2.6" marker-end="url(#sr-red)"/>
      <line x1="115" y1="156" x2="64" y2="156" stroke="#DC2626" stroke-width="2.6" marker-end="url(#sr-red)"/>
      <text x="258" y="148" class="svg-lbl-r">σx</text>
      <line x1="163" y1="108" x2="163" y2="64" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sr-blue)"/>
      <line x1="163" y1="204" x2="163" y2="248" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sr-blue)"/>
      <text x="172" y="78" class="svg-lbl-b">σy</text>
      <line x1="220" y1="196" x2="220" y2="116" stroke="#059669" stroke-width="2.2" marker-end="url(#sr-green)"/>
      <text x="228" y="124" class="svg-lbl-g">τxy</text>
      <text x="65" y="286" class="svg-note">Phân tố phẳng (σx, σy, τxy)</text>

      <!-- Right: Mohr circle (tau downward!) -->
      <line x1="360" y1="162" x2="720" y2="162" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <line x1="415" y1="62" x2="415" y2="282" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <text x="722" y="166" class="svg-lbl">σ</text>
      <text x="424" y="282" class="svg-lbl-g">τ (hướng xuống)</text>
      <circle cx="555" cy="162" r="88" fill="#DBEAFE" fill-opacity="0.35" stroke="#2563EB" stroke-width="2.6"/>
      <line x1="490" y1="103" x2="620" y2="221" stroke="#DC2626" stroke-width="2"/>
      <circle cx="620" cy="221" r="4.5" fill="#DC2626"/><text x="628" y="232" class="svg-lbl-r">D(σx, τxy)</text>
      <circle cx="490" cy="103" r="4.5" fill="#DC2626"/><text x="426" y="100" class="svg-lbl-r">D'(σy,-τxy)</text>
      <circle cx="643" cy="162" r="5" fill="#059669"/><text x="650" y="152" class="svg-lbl-g">σmax</text>
      <circle cx="467" cy="162" r="5" fill="#059669"/><text x="436" y="152" class="svg-lbl-g">σmin</text>
      <circle cx="555" cy="250" r="4.5" fill="#D97706"/><text x="562" y="266" class="svg-lbl-a">τmax = R</text>
      <text x="566" y="154" class="svg-sub">2α0</text>
    `),

    'sbvl-ch05': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Đường bao Thuyết bền Mohr cho vật liệu giòn — Gang/Bê tông (H.5.2–H.5.3, tr. 88–89)</text>
      <!-- Axes -->
      <line x1="65" y1="185" x2="690" y2="185" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <line x1="445" y1="55" x2="445" y2="285" stroke="#334155" stroke-width="2"/>
      <text x="696" y="190" class="svg-lbl">σ</text><text x="454" y="68" class="svg-lbl">τ</text>
      <!-- Compression limit circle [sigma]_n (large, left) -->
      <circle cx="295" cy="185" r="150" fill="#FEE2E2" fill-opacity="0.3" stroke="#DC2626" stroke-width="2.4"/>
      <text x="155" y="205" class="svg-lbl-r">-[σ]n (nén lớn)</text>
      <!-- Tension limit circle [sigma]_k (small, right) -->
      <circle cx="505" cy="185" r="60" fill="#DBEAFE" fill-opacity="0.45" stroke="#2563EB" stroke-width="2.4"/>
      <text x="550" y="205" class="svg-lbl-b">+[σ]k</text>
      <!-- Tangent envelope lines -->
      <line x1="230" y1="52" x2="605" y2="146" stroke="#059669" stroke-width="2.8"/>
      <line x1="230" y1="318" x2="605" y2="224" stroke="#059669" stroke-width="2.8"/>
      <!-- Safe state circle inside -->
      <circle cx="400" cy="185" r="78" fill="none" stroke="#D97706" stroke-width="2.2" stroke-dasharray="6 4"/>
      <text x="358" y="140" class="svg-lbl-a">TTUS an toàn</text>
      <text x="510" y="96" class="svg-lbl-g">Đường bao Mohr:</text>
      <text x="510" y="118" class="svg-lbl-g">σ1 - α.σ3 ≤ [σ]k</text>
      <text x="510" y="140" class="svg-sub">(α = [σ]k / [σ]n)</text>
    `),

    'sbvl-ch06': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Mặt cắt dầm thép tổ hợp &amp; Vòng tròn Mohr quán tính — Trục Iuv hướng LÊN (H.6.13)</text>
      <!-- Left: Composite T/I section -->
      <rect x="115" y="75" width="170" height="26" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/>
      <rect x="184" y="101" width="32" height="142" fill="#D1FAE5" stroke="#059669" stroke-width="2.2"/>
      <line x1="70" y1="138" x2="335" y2="138" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="6 4" marker-end="url(#sr-red)"/>
      <line x1="200" y1="265" x2="200" y2="52" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="6 4" marker-end="url(#sr-red)"/>
      <circle cx="200" cy="138" r="5" fill="#DC2626"/><text x="208" y="132" class="svg-lbl-r">C (QTCTT)</text>
      <circle cx="200" cy="88" r="3.5" fill="#2563EB"/><text x="210" y="92" class="svg-lbl-b">C1</text>
      <circle cx="200" cy="172" r="3.5" fill="#059669"/><text x="224" y="176" class="svg-lbl-g">C2</text>
      <text x="68" y="288" class="svg-note">Chuyển trục song song: IX = Ix + b²A</text>

      <line x1="375" y1="45" x2="375" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Inertia Mohr circle (Iuv UP!) -->
      <line x1="405" y1="180" x2="725" y2="180" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <line x1="425" y1="275" x2="425" y2="62" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <text x="720" y="198" class="svg-lbl">Iu</text>
      <text x="434" y="72" class="svg-lbl-g">Iuv (hướng lên)</text>
      <circle cx="575" cy="180" r="82" fill="#ECFDF5" fill-opacity="0.7" stroke="#059669" stroke-width="2.6"/>
      <circle cx="493" cy="180" r="4.5" fill="#2563EB"/><text x="470" y="200" class="svg-lbl-b">Imin</text>
      <circle cx="657" cy="180" r="4.5" fill="#DC2626"/><text x="662" y="200" class="svg-lbl-r">Imax</text>
      <text x="435" y="290" class="svg-note">Luôn nằm bên phải trục Iuv • tg2α0 = -2Ixy/(Ix - Iy)</text>
    `),

    'sbvl-ch07': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Dầm thép chữ I chịu uốn ngang — Phân bố σz, τzy (nhảy bậc) &amp; 3 phân tố kiểm tra bền</text>
      <!-- I-beam cross section -->
      <path d="M 75 70 H 215 V 96 H 158 V 224 H 215 V 250 H 75 V 224 H 132 V 96 H 75 Z" fill="#E2E8F0" stroke="#334155" stroke-width="2.4"/>
      <line x1="55" y1="160" x2="235" y2="160" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 4"/>
      <!-- 3 critical elements -->
      <rect x="140" y="72" width="10" height="10" fill="#DC2626"/><text x="220" y="84" class="svg-lbl-r">① Biên (đơn)</text>
      <rect x="140" y="96" width="10" height="10" fill="#D97706"/><text x="220" y="110" class="svg-lbl-a">② Cánh-thân (phẳng)</text>
      <rect x="140" y="155" width="10" height="10" fill="#059669"/><text x="220" y="165" class="svg-lbl-g">③ Trung hòa (trượt)</text>

      <!-- Sigma_z diagram -->
      <line x1="435" y1="66" x2="435" y2="254" stroke="#334155" stroke-width="2"/>
      <polygon points="435,160 375,70 435,70" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
      <polygon points="435,160 495,250 435,250" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <text x="372" y="62" class="svg-lbl-r">-σmin (nén)</text>
      <text x="448" y="266" class="svg-lbl-b">+σmax (kéo)</text>
      <text x="398" y="288" class="svg-note">Biểu đồ σz = (Mx/Ix).y</text>

      <!-- Tau_zy diagram (Juravski jump!) -->
      <line x1="585" y1="66" x2="585" y2="254" stroke="#334155" stroke-width="2"/>
      <path d="M 585 70 Q 596 84 602 96 L 668 96 Q 705 160 668 224 L 602 224 Q 596 236 585 250 Z" fill="#D1FAE5" stroke="#059669" stroke-width="2.4"/>
      <text x="676" y="164" class="svg-lbl-g">τmax</text>
      <text x="632" y="92" class="svg-lbl-a">Nhảy bậc!</text>
      <text x="568" y="288" class="svg-note">Juravski τzy = Qy.Sxc/(Ix.bc)</text>
    `),

    'sbvl-ch08': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Đường đàn hồi dầm công-xôn &amp; Quy tắc dầm giả tạo (H.8.3, Bảng 8.1 tr. 147)</text>
      <!-- Left: Cantilever elastic curve -->
      <rect x="65" y="75" width="18" height="120" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>
      <line x1="83" y1="125" x2="340" y2="125" stroke="#94A3B8" stroke-width="2" stroke-dasharray="6 4"/>
      <path d="M 83 125 Q 200 132 338 205" fill="none" stroke="#2563EB" stroke-width="3.5"/>
      <line x1="338" y1="70" x2="338" y2="118" stroke="#DC2626" stroke-width="2.8" marker-end="url(#sr-red)"/>
      <text x="346" y="92" class="svg-lbl-r">P</text>
      <line x1="338" y1="125" x2="338" y2="202" stroke="#059669" stroke-width="2.2" marker-end="url(#sr-green)"/>
      <text x="242" y="226" class="svg-lbl-g">f = ymax = PL³/(3EI)</text>
      <text x="125" y="262" class="svg-sub">y &gt; 0 hướng xuống • φ &gt; 0 thuận KĐH</text>
      <text x="125" y="286" class="svg-note">Điều kiện cứng: f / L ≤ [f / L]</text>

      <line x1="400" y1="45" x2="400" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Conjugate beam rules Table 8.1 -->
      <rect x="425" y="64" width="310" height="205" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="442" y="92" class="svg-lbl">Đổi liên kết Dầm thực → Dầm giả tạo:</text>
      <text x="442" y="124" class="svg-lbl-b">• Ngàm cố định  ↔  Đầu tự do</text>
      <text x="442" y="154" class="svg-lbl-b">• Gối tựa biên  ↔  Gối tựa biên</text>
      <text x="442" y="184" class="svg-lbl-b">• Gối trung gian ↔ Khớp trung gian</text>
      <line x1="442" y1="202" x2="718" y2="202" stroke="#E2E8F0" stroke-width="1.4"/>
      <text x="442" y="228" class="svg-lbl-g">Tải giả tạo: qgt = -Mx / (EIx)</text>
      <text x="442" y="252" class="svg-sub">Suy ra ngay: y' = Qgt và y = Mgt</text>
    `),

    'sbvl-ch09': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Xoắn trục tròn (3 dạng gãy) &amp; So sánh ống thành mỏng kín vs. hở (H.9.24)</text>
      <!-- Left: Circular shaft stress + 3 fractures -->
      <circle cx="150" cy="145" r="68" fill="#EFF6FF" stroke="#334155" stroke-width="2.6"/>
      <line x1="150" y1="145" x2="218" y2="145" stroke="#475569" stroke-width="1.4"/>
      <line x1="184" y1="145" x2="184" y2="122" stroke="#2563EB" stroke-width="2" marker-end="url(#sr-blue)"/>
      <line x1="218" y1="145" x2="218" y2="96" stroke="#DC2626" stroke-width="2.6" marker-end="url(#sr-red)"/>
      <line x1="150" y1="145" x2="218" y2="96" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="225" y="106" class="svg-lbl-r">τmax = Mz/Wp</text>
      <text x="62" y="242" class="svg-sub">Phá hoại: Thép cắt ngang • Gang nứt 45° • Gỗ nứt dọc</text>
      <text x="62" y="266" class="svg-lbl-b">ĐK cứng: θ = Mz/(GIp) ≤ [θ] (đổi rad/m!)</text>

      <line x1="425" y1="45" x2="425" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Closed vs Open thin-walled -->
      <circle cx="515" cy="145" r="46" fill="none" stroke="#059669" stroke-width="10"/>
      <circle cx="515" cy="145" r="46" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="488" y="150" class="svg-lbl-g">Ω kín</text>
      <text x="458" y="216" class="svg-lbl-g">Kín (Bredt): τ = Mo/(2tΩ)</text>

      <path d="M 685 112 A 46 46 0 1 0 685 178" fill="none" stroke="#DC2626" stroke-width="10"/>
      <text x="635" y="150" class="svg-lbl-r">Hở</text>
      <text x="458" y="248" class="svg-lbl-r">Cắt khe hở: τ tăng ~33 lần, φ tăng ~324 lần!</text>
    `),

    'sbvl-ch10': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Đế móng cột nén lệch tâm &amp; Lõi tiết diện hình thoi b/6 × h/6 (H.10.15–H.10.16)</text>
      <!-- Left: Rectangular core -->
      <rect x="105" y="75" width="160" height="170" fill="#EFF6FF" stroke="#334155" stroke-width="2.4"/>
      <line x1="75" y1="160" x2="295" y2="160" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 3"/>
      <line x1="185" y1="55" x2="185" y2="265" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 3"/>
      <polygon points="185,132 212,160 185,188 158,160" fill="#D1FAE5" stroke="#059669" stroke-width="2.4"/>
      <circle cx="195" cy="152" r="4.5" fill="#059669"/>
      <text x="218" y="150" class="svg-lbl-g">Lõi (b/6, h/6)</text>
      <text x="95" y="286" class="svg-note">K trong lõi → cả mặt cắt chỉ chịu nén</text>

      <line x1="365" y1="45" x2="365" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Circular core D/8 + stress state -->
      <circle cx="480" cy="155" r="72" fill="#EFF6FF" stroke="#334155" stroke-width="2.4"/>
      <circle cx="480" cy="155" r="18" fill="#D1FAE5" stroke="#059669" stroke-width="2.2"/>
      <line x1="480" y1="155" x2="498" y2="155" stroke="#DC2626" stroke-width="2"/>
      <text x="502" y="150" class="svg-lbl-g">r = D/8</text>
      <text x="415" y="256" class="svg-sub">Lõi tròn: bán kính D/8 (đường kính D/4)</text>
      <text x="415" y="282" class="svg-lbl-r">Lưu ý: Sách tr.200 in nhầm chữ "D/10"</text>
      <!-- Bending + Torsion circular shaft note -->
      <rect x="576" y="75" width="166" height="122" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="590" y="102" class="svg-lbl">Trục tròn Uốn + Xoắn:</text>
      <text x="590" y="128" class="svg-sub">Mu = √(Mx² + My²)</text>
      <text x="590" y="154" class="svg-lbl-b">TB3: √(Mu²+Mz²)/Wu</text>
      <text x="590" y="178" class="svg-lbl-g">TB4: √(Mu²+0,75Mz²)/Wu</text>
    `),

    'sbvl-ch11': wrap(`
      <text x="20" y="26" class="svg-title">Đủ 5 dạng mất ổn định cột nén theo H.11.5 (tr. 219) &amp; Đồ thị 3 vùng σth – λ</text>
      <!-- Left: 5 buckling modes from H.11.5 -->
      <!-- 1: Fixed-Free mu=2 -->
      <line x1="65" y1="225" x2="65" y2="95" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M 65 225 Q 68 150 92 95" fill="none" stroke="#DC2626" stroke-width="3"/>
      <line x1="48" y1="225" x2="82" y2="225" stroke="#334155" stroke-width="3"/>
      <text x="52" y="248" class="svg-lbl-r">μ = 2</text>
      <!-- 2: Pin-Pin mu=1 -->
      <line x1="145" y1="225" x2="145" y2="95" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M 145 225 Q 170 160 145 95" fill="none" stroke="#2563EB" stroke-width="3"/>
      <text x="132" y="248" class="svg-lbl-b">μ = 1</text>
      <!-- 3: Fixed-Pin mu=0.7 -->
      <line x1="220" y1="225" x2="220" y2="95" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M 220 225 C 220 175 245 140 220 95" fill="none" stroke="#059669" stroke-width="3"/>
      <text x="202" y="248" class="svg-lbl-g">μ = 0,7</text>
      <!-- 4: Fixed-Fixed mu=0.5 -->
      <line x1="295" y1="225" x2="295" y2="95" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M 295 225 C 295 190 318 175 318 160 C 318 145 295 130 295 95" fill="none" stroke="#059669" stroke-width="3"/>
      <text x="276" y="248" class="svg-lbl-g">μ = 0,5</text>
      <!-- 5: Fixed-Guided Fixed mu=1 -->
      <line x1="370" y1="225" x2="370" y2="95" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M 370 225 C 370 165 395 155 395 95" fill="none" stroke="#D97706" stroke-width="3"/>
      <text x="352" y="248" class="svg-lbl-a">μ = 1*</text>
      <text x="45" y="284" class="svg-note">*5 sơ đồ H.11.5 (gồm ngàm–ngàm trượt μ = 1)</text>

      <line x1="422" y1="45" x2="422" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: sigma_th vs lambda -->
      <line x1="460" y1="245" x2="725" y2="245" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <line x1="460" y1="245" x2="460" y2="62" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <text x="726" y="248" class="svg-lbl">λ</text><text x="444" y="64" class="svg-lbl">σth</text>
      <line x1="460" y1="100" x2="515" y2="100" stroke="#DC2626" stroke-width="3"/>
      <line x1="515" y1="100" x2="585" y2="145" stroke="#D97706" stroke-width="3"/>
      <path d="M 585 145 Q 635 205 715 228" fill="none" stroke="#2563EB" stroke-width="3"/>
      <line x1="585" y1="145" x2="585" y2="245" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="4 3"/>
      <text x="576" y="264" class="svg-lbl-b">λ0</text>
      <text x="466" y="92" class="svg-lbl-r">Chảy</text>
      <text x="530" y="114" class="svg-lbl-a">Iasinski</text>
      <text x="628" y="182" class="svg-lbl-b">Euler (π²E/λ²)</text>
    `),

    'sbvl-ch12': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Cột khung nhà xưởng chịu tải mái P + gió q &amp; Đường cong phi tuyến P – δ (H.12.9)</text>
      <!-- Left: Deflected column -->
      <line x1="155" y1="255" x2="155" y2="75" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="5 4"/>
      <path d="M 155 255 Q 218 165 155 75" fill="none" stroke="#2563EB" stroke-width="3.6"/>
      <line x1="155" y1="36" x2="155" y2="70" stroke="#DC2626" stroke-width="3" marker-end="url(#sr-red)"/>
      <text x="165" y="56" class="svg-lbl-r">P (nén dọc)</text>
      <line x1="90" y1="125" x2="152" y2="125" stroke="#059669" stroke-width="2" marker-end="url(#sr-green)"/>
      <line x1="90" y1="165" x2="178" y2="165" stroke="#059669" stroke-width="2" marker-end="url(#sr-green)"/>
      <line x1="90" y1="205" x2="152" y2="205" stroke="#059669" stroke-width="2" marker-end="url(#sr-green)"/>
      <text x="52" y="169" class="svg-lbl-g">q gió</text>
      <line x1="155" y1="165" x2="186" y2="165" stroke="#D97706" stroke-width="2.4"/>
      <text x="196" y="170" class="svg-lbl-a">y(z) → M phụ = P.y</text>
      <text x="45" y="290" class="svg-note">KHÔNG cộng tác dụng • Khuếch đại: 1 / (1 - P/Pth)</text>

      <line x1="385" y1="45" x2="385" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Nonlinear P-delta curve -->
      <line x1="435" y1="255" x2="720" y2="255" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <line x1="435" y1="255" x2="435" y2="62" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <line x1="435" y1="95" x2="710" y2="95" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="6 4"/>
      <text x="404" y="100" class="svg-lbl-r">Pth</text>
      <path d="M 435 255 Q 455 112 705 102" fill="none" stroke="#2563EB" stroke-width="2.6"/>
      <path d="M 435 255 Q 505 132 705 112" fill="none" stroke="#059669" stroke-width="2.6"/>
      <text x="530" y="138" class="svg-lbl-b">e1 nhỏ</text>
      <text x="565" y="176" class="svg-lbl-g">e2 lớn</text>
      <text x="716" y="272" class="svg-lbl">δ</text>
      <text x="435" y="290" class="svg-note">Kiểm tra bền: nhân n vào tải (nP, nM0) ≤ σch</text>
    `),

    'sbvl-ch13': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Đồ thị cộng hưởng 1 BTD (H.13.11) &amp; Va chạm rơi trên dầm có lò xo giảm chấn (H.13.21)</text>
      <!-- Left: Resonance curve -->
      <line x1="65" y1="250" x2="360" y2="250" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <line x1="65" y1="250" x2="65" y2="60" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <rect x="148" y="65" width="76" height="185" fill="#FEE2E2" fill-opacity="0.55"/>
      <line x1="175" y1="65" x2="175" y2="250" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="5 4"/>
      <path d="M 65 210 Q 150 202 168 72" fill="none" stroke="#2563EB" stroke-width="2.6"/>
      <path d="M 183 72 Q 200 220 345 242" fill="none" stroke="#2563EB" stroke-width="2.6"/>
      <path d="M 65 210 Q 155 198 175 112 Q 202 225 345 243" fill="none" stroke="#059669" stroke-width="2.4" stroke-dasharray="5 3"/>
      <text x="165" y="268" class="svg-lbl-r">1,0</text>
      <text x="132" y="84" class="svg-lbl-r">Cộng hưởng</text>
      <text x="236" y="232" class="svg-lbl-g">Thiết kế r/ω &gt; 2</text>
      <text x="330" y="268" class="svg-lbl">r/ω</text><text x="42" y="72" class="svg-lbl">Kd</text>

      <line x1="395" y1="45" x2="395" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Impact on beam with spring -->
      <rect x="528" y="64" width="44" height="32" rx="4" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.2"/>
      <text x="543" y="85" class="svg-lbl-r">Q</text>
      <line x1="550" y1="98" x2="550" y2="156" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#sr-red)"/>
      <text x="560" y="132" class="svg-sub">Rơi cao H</text>
      <line x1="440" y1="165" x2="690" y2="165" stroke="#0F172A" stroke-width="5"/>
      <polygon points="440,168 428,192 452,192" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <!-- Spring at right support -->
      <path d="M 690 168 L 680 178 L 700 188 L 680 198 L 700 208 L 690 218" fill="none" stroke="#059669" stroke-width="2.4"/>
      <line x1="670" y1="218" x2="710" y2="218" stroke="#334155" stroke-width="2.2"/>
      <text x="435" y="254" class="svg-lbl-b">Kd = 1 + √[1 + 2H / (yt(1 + P/Q))]</text>
      <text x="435" y="282" class="svg-note">Lò xo làm tăng yt → giảm mạnh hệ số động Kd</text>
    `),

    'sbvl-ch14': wrap(`
      <text x="20" y="26" class="svg-title">Tiến hóa 3 giai đoạn ứng suất uốn dẻo (H.14.3, tr. 276) &amp; Khớp dẻo dầm siêu tĩnh</text>
      <!-- Stage 1: Elastic -->
      <line x1="125" y1="70" x2="125" y2="210" stroke="#334155" stroke-width="2"/>
      <polygon points="125,140 75,75 125,75" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
      <polygon points="125,140 175,205 125,205" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <text x="72" y="236" class="svg-lbl">① Đàn hồi (Mdh)</text>
      <!-- Arrow -->
      <line x1="190" y1="140" x2="225" y2="140" stroke="#64748B" stroke-width="2" marker-end="url(#sr-ink)"/>
      <!-- Stage 2: Elastoplastic -->
      <line x1="305" y1="70" x2="305" y2="210" stroke="#334155" stroke-width="2"/>
      <polygon points="305,140 255,110 255,75 305,75" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
      <polygon points="305,140 355,170 355,205 305,205" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <text x="255" y="236" class="svg-lbl">② Đàn – dẻo</text>
      <!-- Arrow -->
      <line x1="370" y1="140" x2="405" y2="140" stroke="#64748B" stroke-width="2" marker-end="url(#sr-ink)"/>
      <!-- Stage 3: Fully plastic -->
      <line x1="485" y1="70" x2="485" y2="210" stroke="#334155" stroke-width="2"/>
      <rect x="435" y="75" width="50" height="65" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.2"/>
      <rect x="485" y="140" width="50" height="65" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/>
      <text x="424" y="66" class="svg-lbl-r">-σch</text><text x="505" y="222" class="svg-lbl-b">+σch</text>
      <text x="425" y="246" class="svg-lbl-g">③ Dẻo hoàn toàn (Md)</text>

      <!-- Plastic hinge beam on right -->
      <rect x="572" y="74" width="166" height="175" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="588" y="102" class="svg-lbl">Quy tắc cốt lõi:</text>
      <text x="588" y="132" class="svg-lbl-g">• Chia đôi diện tích:</text>
      <text x="602" y="154" class="svg-lbl-b">Ak = An (x1)</text>
      <text x="588" y="184" class="svg-sub">• Chữ nhật: Wd = 1,5.Wx</text>
      <text x="588" y="208" class="svg-sub">• Tròn đặc: Wd = 1,7.Wx</text>
      <text x="588" y="232" class="svg-sub">• Xoắn tròn: 1,333.Mch</text>
      <text x="65" y="286" class="svg-note">Dầm siêu tĩnh chỉ sụp đổ khi đủ khớp dẻo tạo cơ cấu biến hình (Pgh = min)</text>
    `),

    'sbvl-ch15': wrap(`
      <text x="20" y="26" class="svg-title">Đường cong mỏi Wöhler (H.15.5) &amp; Biểu đồ giới hạn mỏi tuyến tính (H.15.14, tr. 295–297)</text>
      <!-- Left: Wohler S-N curve -->
      <line x1="65" y1="245" x2="345" y2="245" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <line x1="65" y1="245" x2="65" y2="62" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <path d="M 85 88 Q 145 178 225 190 L 335 190" fill="none" stroke="#2563EB" stroke-width="3"/>
      <line x1="65" y1="190" x2="225" y2="190" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="5 3"/>
      <line x1="225" y1="190" x2="225" y2="245" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="34" y="194" class="svg-lbl-r">σ-1</text>
      <text x="202" y="264" class="svg-lbl-b">N0 = 10⁷</text>
      <text x="336" y="264" class="svg-lbl">N</text><text x="48" y="72" class="svg-lbl">σ</text>
      <text x="85" y="288" class="svg-note">Đường cong Wöhler (thép: σ-1 ≈ 0,5σb)</text>

      <line x1="382" y1="45" x2="382" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Fatigue limit diagram (ptb, pbd) -->
      <line x1="430" y1="245" x2="725" y2="245" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <line x1="430" y1="245" x2="430" y2="62" stroke="#334155" stroke-width="2" marker-end="url(#sr-ink)"/>
      <polygon points="430,245 430,128 575,165" fill="#DBEAFE" fill-opacity="0.65" stroke="#2563EB" stroke-width="2"/>
      <polygon points="430,245 575,165 655,245" fill="#FEF3C7" fill-opacity="0.7" stroke="#D97706" stroke-width="2"/>
      <text x="402" y="132" class="svg-lbl-b">A</text><text x="578" y="158" class="svg-lbl">C</text>
      <text x="650" y="264" class="svg-lbl-a">E (pch)</text><text x="708" y="264" class="svg-lbl">ptb</text>
      <text x="438" y="74" class="svg-lbl">pbđ</text>
      <text x="448" y="176" class="svg-lbl-b">Miền mỏi AOC</text>
      <text x="542" y="232" class="svg-lbl-a">Chảy COE</text>
      <text x="415" y="288" class="svg-note">K, β, ε CHỈ nhân vào pbđ • Kiểm tra min(nm, nch) ≥ [n]</text>
    `)
  };
})();
