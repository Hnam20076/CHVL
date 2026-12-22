// Bộ 15 hình minh họa thực tế kết hợp sơ đồ kỹ thuật chuẩn — Cơ Lý Thuyết (Vũ Duy Cường)
window.SVG_CLT = (function () {
  const DEFS = `
    <defs>
      <pattern id="clt-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" stroke-width="0.7"/>
      </pattern>
      <marker id="ar-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
      </marker>
      <marker id="ar-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
      </marker>
      <marker id="ar-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
      <marker id="ar-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706"/>
      </marker>
      <marker id="ar-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <rect width="760" height="310" fill="#FAFBFD" rx="10"/>
    <rect width="760" height="310" fill="url(#clt-grid)" rx="10"/>`;

  const wrap = (inner) => `<svg viewBox="0 0 760 310" class="tech-svg" role="img" xmlns="http://www.w3.org/2000/svg">${DEFS}${inner}</svg>`;

  const map = {
    'clt-ch01': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Cánh cửa bản lề (mômen trục Δ) &amp; Mái hiên gắn tường (ngàm/thanh chống)</text>
      <!-- Left: Hinged door -->
      <line x1="95" y1="55" x2="95" y2="275" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="6 4" marker-start="url(#ar-blue)"/>
      <text x="72" y="65" class="svg-lbl-b">Δ</text>
      <polygon points="95,85 250,115 250,245 95,245" fill="#EFF6FF" stroke="#334155" stroke-width="2.2"/>
      <rect x="89" y="102" width="12" height="22" rx="2" fill="#475569"/>
      <rect x="89" y="206" width="12" height="22" rx="2" fill="#475569"/>
      <circle cx="232" cy="182" r="5" fill="#0F172A"/>
      <text x="239" y="176" class="svg-lbl">A</text>
      <line x1="232" y1="182" x2="310" y2="145" stroke="#DC2626" stroke-width="2.6" marker-end="url(#ar-red)"/>
      <text x="314" y="148" class="svg-lbl-r">F</text>
      <line x1="232" y1="182" x2="310" y2="182" stroke="#059669" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#ar-green)"/>
      <text x="314" y="190" class="svg-lbl-g">F⊥</text>
      <line x1="95" y1="260" x2="232" y2="260" stroke="#475569" stroke-width="1.3" marker-start="url(#ar-ink)" marker-end="url(#ar-ink)"/>
      <text x="155" y="278" class="svg-sub">Cánh tay đòn d</text>
      <text x="55" y="297" class="svg-note">mΔ(F) = +d . F⊥ (H.1.2)</text>

      <!-- Divider -->
      <line x1="380" y1="45" x2="380" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Wall cantilever & tie rod -->
      <rect x="425" y="60" width="22" height="210" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>
      <line x1="447" y1="175" x2="675" y2="175" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
      <line x1="447" y1="95" x2="615" y2="175" stroke="#059669" stroke-width="3"/>
      <circle cx="447" cy="175" r="6" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.4"/>
      <text x="454" y="196" class="svg-lbl-b">A</text>
      <text x="618" y="195" class="svg-lbl">B</text>
      <text x="455" y="92" class="svg-lbl">C</text>
      <!-- Reactions -->
      <line x1="447" y1="175" x2="505" y2="175" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ar-blue)"/>
      <text x="492" y="166" class="svg-lbl-b">Ax</text>
      <line x1="447" y1="175" x2="447" y2="125" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ar-blue)"/>
      <text x="452" y="135" class="svg-lbl-b">Ay</text>
      <line x1="615" y1="175" x2="560" y2="148" stroke="#059669" stroke-width="2.6" marker-end="url(#ar-green)"/>
      <text x="548" y="142" class="svg-lbl-g">T (dây)</text>
      <!-- Load -->
      <line x1="665" y1="175" x2="665" y2="250" stroke="#DC2626" stroke-width="2.8" marker-end="url(#ar-red)"/>
      <text x="674" y="232" class="svg-lbl-r">P</text>
      <text x="435" y="294" class="svg-note">Giải phóng liên kết: Bản lề A (Ax, Ay) + Dây BC (T > 0)</text>
    `),

    'clt-ch02': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Dầm cầu có đoạn hẫng — Thu gọn tải phân bố đều q0 về hợp lực Q = q0.l</text>
      <!-- Beam -->
      <rect x="85" y="150" width="590" height="16" fill="#E2E8F0" stroke="#334155" stroke-width="2.2"/>
      <!-- Pin support A -->
      <polygon points="115,166 97,196 133,196" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <line x1="88" y1="196" x2="142" y2="196" stroke="#334155" stroke-width="2"/>
      <text x="110" y="216" class="svg-lbl-b">A</text>
      <line x1="115" y1="245" x2="115" y2="202" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ar-blue)"/>
      <text x="122" y="242" class="svg-lbl-b">Ay</text>
      <line x1="45" y1="158" x2="82" y2="158" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ar-blue)"/>
      <text x="44" y="148" class="svg-lbl-b">Ax</text>
      <!-- Roller support B -->
      <polygon points="515,166 497,190 533,190" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <circle cx="505" cy="196" r="5" fill="#FFF" stroke="#2563EB" stroke-width="1.8"/>
      <circle cx="525" cy="196" r="5" fill="#FFF" stroke="#2563EB" stroke-width="1.8"/>
      <line x1="490" y1="202" x2="540" y2="202" stroke="#334155" stroke-width="2"/>
      <text x="510" y="220" class="svg-lbl-b">B</text>
      <line x1="515" y1="252" x2="515" y2="208" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ar-blue)"/>
      <text x="524" y="248" class="svg-lbl-b">By</text>
      <!-- Distributed load q0 -->
      <rect x="115" y="92" width="260" height="58" fill="#FEE2E2" fill-opacity="0.45" stroke="#DC2626" stroke-width="1.5"/>
      <line x1="145" y1="92" x2="145" y2="145" stroke="#DC2626" stroke-width="1.6" marker-end="url(#ar-red)"/>
      <line x1="195" y1="92" x2="195" y2="145" stroke="#DC2626" stroke-width="1.6" marker-end="url(#ar-red)"/>
      <line x1="295" y1="92" x2="295" y2="145" stroke="#DC2626" stroke-width="1.6" marker-end="url(#ar-red)"/>
      <line x1="345" y1="92" x2="345" y2="145" stroke="#DC2626" stroke-width="1.6" marker-end="url(#ar-red)"/>
      <text x="122" y="84" class="svg-lbl-r">q0 (N/m)</text>
      <!-- Equivalent resultant Q -->
      <line x1="245" y1="68" x2="245" y2="146" stroke="#D97706" stroke-width="3.2" marker-end="url(#ar-amber)"/>
      <text x="255" y="82" class="svg-lbl-a">Q = q0.l (tại l/2)</text>
      <!-- Couple M -->
      <path d="M 430 125 A 26 26 0 1 1 460 175" fill="none" stroke="#059669" stroke-width="2.5" marker-end="url(#ar-green)"/>
      <text x="415" y="116" class="svg-lbl-g">M (ngẫu lực)</text>
      <!-- Inclined load F at overhang -->
      <line x1="690" y1="88" x2="645" y2="146" stroke="#DC2626" stroke-width="2.8" marker-end="url(#ar-red)"/>
      <text x="692" y="96" class="svg-lbl-r">F</text>
      <text x="90" y="288" class="svg-note">Cân bằng phẳng: ΣFx = 0; ΣFy = 0; ΣmA = 0 (Ngẫu M chỉ góp vào PT mômen)</text>
    `),

    'clt-ch03': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Giàn mái nhà xưởng 7 thanh &amp; Mặt cắt Ritter m-m (H.3.7–H.3.8, tr. 50)</text>
      <!-- Truss left -->
      <polygon points="75,230 225,230 150,105" fill="none" stroke="#334155" stroke-width="2.6"/>
      <polygon points="225,230 375,230 300,150" fill="none" stroke="#334155" stroke-width="2.6"/>
      <line x1="150" y1="105" x2="300" y2="150" stroke="#334155" stroke-width="2.6"/>
      <line x1="225" y1="230" x2="300" y2="150" stroke="#334155" stroke-width="2.6"/>
      <!-- Nodes -->
      <circle cx="75" cy="230" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="225" cy="230" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="375" cy="230" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="150" cy="105" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="300" cy="150" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>
      <text x="56" y="236" class="svg-lbl">A</text><text x="220" y="252" class="svg-lbl">E</text>
      <text x="382" y="236" class="svg-lbl">B</text><text x="145" y="92" class="svg-lbl">C</text><text x="306" y="145" class="svg-lbl">D</text>
      <!-- Ritter cut m-m -->
      <line x1="228" y1="78" x2="178" y2="262" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="7 5"/>
      <text x="234" y="92" class="svg-lbl-r">m</text><text x="164" y="274" class="svg-lbl-r">m</text>
      <!-- Loads -->
      <line x1="150" y1="55" x2="150" y2="98" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-red)"/>
      <text x="158" y="68" class="svg-lbl-r">F2</text>
      <line x1="300" y1="100" x2="300" y2="142" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-red)"/>
      <text x="308" y="114" class="svg-lbl-r">F3</text>

      <!-- Right: Left portion free-body diagram -->
      <line x1="425" y1="45" x2="425" y2="288" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>
      <text x="455" y="64" class="svg-sub">Tách phần trái mặt cắt m-m (chỉ 3 ẩn):</text>
      <line x1="470" y1="230" x2="545" y2="105" stroke="#334155" stroke-width="2.8"/>
      <line x1="470" y1="230" x2="585" y2="230" stroke="#334155" stroke-width="2.8"/>
      <line x1="545" y1="105" x2="625" y2="130" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ar-blue)"/>
      <text x="630" y="132" class="svg-lbl-b">S4</text>
      <line x1="545" y1="105" x2="598" y2="195" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ar-blue)"/>
      <text x="602" y="198" class="svg-lbl-b">S6</text>
      <line x1="585" y1="230" x2="660" y2="230" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ar-blue)"/>
      <text x="666" y="235" class="svg-lbl-b">S1</text>
      <circle cx="470" cy="230" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="545" cy="105" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>
      <text x="452" y="236" class="svg-lbl">A</text><text x="536" y="95" class="svg-lbl">C</text>
      <text x="455" y="274" class="svg-note">Lấy ΣmC = 0 → giải thẳng S1</text>
      <text x="455" y="294" class="svg-note">Quy ước: mũi tên ra khỏi nút (+) kéo, (-) nén</text>
    `),

    'clt-ch04': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Nón ma sát chân thang &amp; Bánh xe chủ động chịu trượt + lăn (H.4.2, H.4.9)</text>
      <!-- Left: Friction cone -->
      <line x1="55" y1="245" x2="345" y2="245" stroke="#334155" stroke-width="2.5"/>
      <polygon points="200,245 140,105 260,105" fill="#FEF3C7" fill-opacity="0.7" stroke="#D97706" stroke-width="1.8" stroke-dasharray="5 3"/>
      <ellipse cx="200" cy="105" rx="60" ry="12" fill="#FDE68A" fill-opacity="0.55" stroke="#D97706" stroke-width="1.6"/>
      <line x1="200" y1="245" x2="200" y2="78" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ar-blue)"/>
      <text x="208" y="88" class="svg-lbl-b">N</text>
      <line x1="200" y1="245" x2="145" y2="245" stroke="#059669" stroke-width="2.6" marker-end="url(#ar-green)"/>
      <text x="122" y="266" class="svg-lbl-g">Fms ≤ fN</text>
      <line x1="200" y1="245" x2="162" y2="118" stroke="#DC2626" stroke-width="2.6" marker-end="url(#ar-red)"/>
      <text x="140" y="138" class="svg-lbl-r">R</text>
      <text x="215" y="162" class="svg-lbl-a">φ (tgφ = f)</text>
      <text x="65" y="292" class="svg-note">Cân bằng trượt khi R nằm trong nón ma sát (α ≤ φ)</text>

      <line x1="380" y1="45" x2="380" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Wheel rolling + sliding -->
      <line x1="420" y1="245" x2="720" y2="245" stroke="#334155" stroke-width="2.5"/>
      <circle cx="570" cy="165" r="78" fill="#EFF6FF" stroke="#334155" stroke-width="3"/>
      <circle cx="570" cy="165" r="7" fill="#0F172A"/>
      <text x="580" y="160" class="svg-lbl">O</text>
      <line x1="570" y1="165" x2="570" y2="232" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-red)"/>
      <text x="578" y="218" class="svg-lbl-r">P</text>
      <path d="M 528 130 A 52 52 0 0 1 612 130" fill="none" stroke="#DC2626" stroke-width="2.6" marker-end="url(#ar-red)"/>
      <text x="556" y="106" class="svg-lbl-r">M</text>
      <line x1="570" y1="245" x2="645" y2="245" stroke="#059669" stroke-width="2.6" marker-end="url(#ar-green)"/>
      <text x="648" y="264" class="svg-lbl-g">Fms</text>
      <line x1="570" y1="245" x2="570" y2="282" stroke="#2563EB" stroke-width="2.4" marker-start="url(#ar-blue)"/>
      <text x="580" y="282" class="svg-lbl-b">N</text>
      <path d="M 548 256 A 26 16 0 0 1 592 256" fill="none" stroke="#D97706" stroke-width="2.4" marker-start="url(#ar-amber)"/>
      <text x="466" y="272" class="svg-lbl-a">Ml ≤ k2N</text>
      <text x="425" y="297" class="svg-note">Hai điều kiện độc lập: không trượt (fN) &amp; không lăn (k2N)</text>
    `),

    'clt-ch05': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Mặt bích khoét lỗ lệch tâm (bù trừ, H.5.4) &amp; Cân máy bay (H.5.5)</text>
      <!-- Left: Eccentric disk -->
      <line x1="55" y1="165" x2="345" y2="165" stroke="#475569" stroke-width="1.4" marker-end="url(#ar-ink)"/>
      <line x1="185" y1="270" x2="185" y2="55" stroke="#475569" stroke-width="1.4" marker-end="url(#ar-ink)"/>
      <text x="336" y="156" class="svg-sub">x</text><text x="193" y="65" class="svg-sub">y</text>
      <circle cx="185" cy="165" r="88" fill="#DBEAFE" fill-opacity="0.7" stroke="#2563EB" stroke-width="2.4"/>
      <circle cx="230" cy="165" r="38" fill="#FAFBFD" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5 3"/>
      <circle cx="185" cy="165" r="3.5" fill="#2563EB"/><text x="166" y="156" class="svg-lbl-b">C1</text>
      <circle cx="230" cy="165" r="3.5" fill="#DC2626"/><text x="225" y="154" class="svg-lbl-r">C2 (S2 &lt; 0)</text>
      <circle cx="164" cy="165" r="5" fill="#059669"/><text x="148" y="186" class="svg-lbl-g">C</text>
      <text x="58" y="292" class="svg-note">xC = -a.r² / (R² - r²) (trọng tâm dịch xa lỗ khuyết)</text>

      <line x1="380" y1="45" x2="380" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Airplane weighing -->
      <path d="M 435 165 L 690 155 L 705 125 L 675 148 L 485 152 Z" fill="#E2E8F0" stroke="#334155" stroke-width="2.2"/>
      <circle cx="485" cy="195" r="14" fill="#475569"/><circle cx="655" cy="195" r="10" fill="#475569"/>
      <rect x="455" y="210" width="60" height="12" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.6"/>
      <rect x="628" y="210" width="54" height="12" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.6"/>
      <line x1="485" y1="252" x2="485" y2="225" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ar-blue)"/>
      <text x="494" y="248" class="svg-lbl-b">N1</text>
      <line x1="655" y1="252" x2="655" y2="225" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ar-blue)"/>
      <text x="664" y="248" class="svg-lbl-b">N2</text>
      <circle cx="535" cy="162" r="5" fill="#DC2626"/>
      <line x1="535" y1="162" x2="535" y2="232" stroke="#DC2626" stroke-width="2.8" marker-end="url(#ar-red)"/>
      <text x="544" y="220" class="svg-lbl-r">P (tại C)</text>
      <text x="425" y="292" class="svg-note">Thực nghiệm: đo N1, N2 trên 2 bàn cân → xC = l.N2/(N1+N2)</text>
    `),

    'clt-ch06': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Ô tô tăng tốc vào cua (Tam diện động Frenet Mτn, tr. 88)</text>
      <!-- Curved road -->
      <path d="M 70 255 Q 280 55 680 120" fill="none" stroke="#CBD5E1" stroke-width="34" stroke-linecap="round"/>
      <path d="M 70 255 Q 280 55 680 120" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="10 6"/>
      <!-- Car at M -->
      <g transform="translate(340,126) rotate(-13)">
        <rect x="-26" y="-12" width="52" height="24" rx="6" fill="#2563EB" stroke="#0F172A" stroke-width="2"/>
        <rect x="-10" y="-8" width="22" height="16" rx="3" fill="#BFDBFE"/>
      </g>
      <circle cx="340" cy="126" r="4" fill="#FFF"/>
      <text x="325" y="108" class="svg-lbl">M</text>
      <!-- Tangent velocity V & Wt -->
      <line x1="340" y1="126" x2="490" y2="92" stroke="#059669" stroke-width="2.8" marker-end="url(#ar-green)"/>
      <text x="496" y="96" class="svg-lbl-g">V = ṡ.τ (cùng Wτ)</text>
      <!-- Normal acceleration Wn -->
      <line x1="340" y1="126" x2="370" y2="245" stroke="#DC2626" stroke-width="2.6" marker-end="url(#ar-red)"/>
      <text x="378" y="246" class="svg-lbl-r">Wn = V²/ρ (vào tâm cong)</text>
      <!-- Total W -->
      <line x1="340" y1="126" x2="465" y2="215" stroke="#D97706" stroke-width="2.8" marker-end="url(#ar-amber)"/>
      <line x1="435" y1="104" x2="465" y2="215" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="4 3"/>
      <line x1="370" y1="245" x2="465" y2="215" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="4 3"/>
      <text x="472" y="218" class="svg-lbl-a">W = Wτ + Wn</text>
      <text x="70" y="294" class="svg-note">Wτ = s̈ đổi độ lớn vận tốc; Wn = V²/ρ đổi hướng (luôn hướng vào phía lõm quỹ đạo)</text>
    `),

    'clt-ch07': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Hộp giảm tốc bánh răng kéo tời nâng &amp; Phân bố V, W theo bán kính (H.7.5)</text>
      <!-- Left: 2 gears -->
      <circle cx="135" cy="155" r="48" fill="#EFF6FF" stroke="#2563EB" stroke-width="3" stroke-dasharray="8 4"/>
      <circle cx="255" cy="155" r="72" fill="#ECFDF5" stroke="#059669" stroke-width="3" stroke-dasharray="10 4"/>
      <circle cx="135" cy="155" r="5" fill="#0F172A"/><circle cx="255" cy="155" r="5" fill="#0F172A"/>
      <circle cx="255" cy="155" r="26" fill="#FFFFFF" stroke="#334155" stroke-width="2.2"/>
      <line x1="281" y1="155" x2="281" y2="242" stroke="#334155" stroke-width="2.4"/>
      <rect x="266" y="242" width="30" height="28" rx="3" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
      <text x="275" y="261" class="svg-lbl-r">A</text>
      <path d="M 110 128 A 34 34 0 0 1 160 128" fill="none" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ar-blue)"/>
      <text x="115" y="104" class="svg-lbl-b">ω1</text>
      <path d="M 285 110 A 50 50 0 0 0 225 110" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#ar-green)"/>
      <text x="242" y="96" class="svg-lbl-g">ω2 (ngược chiều)</text>
      <text x="58" y="294" class="svg-note">Ăn khớp ngoài: ω2/ω1 = -R1/R2 = -Z1/Z2</text>

      <line x1="380" y1="45" x2="380" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Linear distribution along radius -->
      <circle cx="445" cy="195" r="6" fill="#0F172A"/><text x="428" y="200" class="svg-lbl">O</text>
      <line x1="445" y1="195" x2="685" y2="195" stroke="#334155" stroke-width="3"/>
      <!-- Velocity triangle -->
      <line x1="525" y1="195" x2="525" y2="155" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ar-blue)"/>
      <line x1="605" y1="195" x2="605" y2="115" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ar-blue)"/>
      <line x1="685" y1="195" x2="685" y2="75" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ar-blue)"/>
      <line x1="445" y1="195" x2="685" y2="75" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="5 3"/>
      <text x="692" y="88" class="svg-lbl-b">V = rω</text>
      <!-- Acceleration vectors at constant angle alpha -->
      <line x1="605" y1="195" x2="565" y2="248" stroke="#DC2626" stroke-width="2.2" marker-end="url(#ar-red)"/>
      <line x1="685" y1="195" x2="625" y2="275" stroke="#DC2626" stroke-width="2.5" marker-end="url(#ar-red)"/>
      <text x="635" y="275" class="svg-lbl-r">W (tgα = ε/ω²)</text>
      <text x="435" y="294" class="svg-note">V và W tỉ lệ bậc nhất theo r; góc nghiêng α không đổi</text>
    `),

    'clt-ch08': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Viên bi trượt dọc rãnh trên đĩa quay đều — Dựng gia tốc Coriolis (H.8.6, tr. 107)</text>
      <!-- Rotating disk -->
      <circle cx="245" cy="165" r="102" fill="#EFF6FF" stroke="#334155" stroke-width="2.6"/>
      <rect x="235" y="70" width="20" height="190" rx="4" fill="#FFFFFF" stroke="#64748B" stroke-width="1.8"/>
      <circle cx="245" cy="165" r="5" fill="#0F172A"/><text x="225" y="170" class="svg-lbl">O</text>
      <!-- Rotation omega_e -->
      <path d="M 162 115 A 98 98 0 0 1 215 72" fill="none" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ar-blue)"/>
      <text x="130" y="92" class="svg-lbl-b">ωe (quay đĩa)</text>
      <!-- Bead M -->
      <circle cx="245" cy="112" r="8" fill="#DC2626" stroke="#0F172A" stroke-width="1.8"/>
      <text x="256" y="106" class="svg-lbl">M</text>
      <!-- Vr -->
      <line x1="245" y1="104" x2="245" y2="52" stroke="#059669" stroke-width="2.8" marker-end="url(#ar-green)"/>
      <text x="253" y="64" class="svg-lbl-g">Vr (dọc rãnh)</text>
      <!-- Ve -->
      <line x1="253" y1="112" x2="328" y2="112" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ar-blue)"/>
      <text x="332" y="116" class="svg-lbl-b">Ve ⊥ OM</text>
      <!-- Wc rotated 90 deg in direction of omega_e (CW -> right) -->
      <line x1="253" y1="126" x2="345" y2="126" stroke="#D97706" stroke-width="3" marker-end="url(#ar-amber)"/>
      <text x="350" y="138" class="svg-lbl-a">WC = 2ωe × Vr</text>

      <!-- Right explanation box -->
      <rect x="465" y="75" width="265" height="180" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.6"/>
      <text x="482" y="102" class="svg-lbl">Quy tắc dựng nhanh WC:</text>
      <text x="482" y="130" class="svg-sub">1. Chiếu Vr lên mp vuông góc ωe</text>
      <text x="482" y="156" class="svg-sub">2. Quay Vr⊥ góc 90° theo chiều ωe</text>
      <text x="482" y="182" class="svg-sub">3. Độ lớn: WC = 2 . ωe . Vr⊥</text>
      <text x="482" y="214" class="svg-lbl-r">Lưu ý: WC = 0 khi hệ động</text>
      <text x="482" y="236" class="svg-lbl-r">tịnh tiến (ωe = 0) hoặc Vr // ωe</text>
    `),

    'clt-ch09': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Cơ cấu trục khuỷu – thanh truyền – piston &amp; Tâm vận tốc tức thời P (H.9.5)</text>
      <!-- Crank OA -->
      <circle cx="130" cy="220" r="6" fill="#0F172A"/><text x="112" y="226" class="svg-lbl">O</text>
      <line x1="130" y1="220" x2="215" y2="145" stroke="#2563EB" stroke-width="5" stroke-linecap="round"/>
      <!-- Connecting rod AB -->
      <line x1="215" y1="145" x2="455" y2="220" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
      <!-- Piston B in cylinder -->
      <rect x="425" y="198" width="60" height="44" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/>
      <line x1="395" y1="194" x2="540" y2="194" stroke="#475569" stroke-width="2.4"/>
      <line x1="395" y1="246" x2="540" y2="246" stroke="#475569" stroke-width="2.4"/>
      <circle cx="215" cy="145" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/><text x="196" y="138" class="svg-lbl">A</text>
      <circle cx="455" cy="220" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/><text x="450" y="238" class="svg-lbl">B</text>
      <!-- Velocities -->
      <line x1="215" y1="145" x2="262" y2="196" stroke="#059669" stroke-width="2.6" marker-end="url(#ar-green)"/>
      <text x="266" y="198" class="svg-lbl-g">VA ⊥ OA</text>
      <line x1="455" y1="220" x2="528" y2="220" stroke="#059669" stroke-width="2.6" marker-end="url(#ar-green)"/>
      <text x="534" y="225" class="svg-lbl-g">VB</text>
      <!-- Perpendicular lines to find P -->
      <line x1="215" y1="145" x2="455" y2="-68" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="6 4"/>
      <line x1="130" y1="220" x2="340" y2="36" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="6 4"/>
      <line x1="455" y1="220" x2="455" y2="55" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="6 4"/>
      <circle cx="455" cy="58" r="6" fill="#DC2626"/>
      <text x="466" y="64" class="svg-lbl-r">P (TVTTT: VP = 0, WP ≠ 0)</text>
      <text x="80" y="290" class="svg-note">ωAB = VA / PA = VB / PB • Tuyệt đối KHÔNG dùng P để tính gia tốc!</text>
    `),

    'clt-ch10': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Xe tải chạy qua cầu cong bán kính r (VD 10.1, H.10.2 tr. 149)</text>
      <!-- Arch bridge -->
      <path d="M 110 250 A 290 290 0 0 1 650 250" fill="none" stroke="#94A3B8" stroke-width="14"/>
      <path d="M 110 250 A 290 290 0 0 1 650 250" fill="none" stroke="#334155" stroke-width="2"/>
      <!-- Center O & radius -->
      <circle cx="380" cy="285" r="4" fill="#0F172A"/><text x="388" y="292" class="svg-lbl">O</text>
      <line x1="380" y1="285" x2="380" y2="85" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 4"/>
      <line x1="380" y1="285" x2="288" y2="148" stroke="#475569" stroke-width="1.6" stroke-dasharray="5 3"/>
      <text x="342" y="218" class="svg-sub">φ</text><text x="310" y="242" class="svg-sub">r</text>
      <!-- Truck at M -->
      <g transform="translate(288,136) rotate(-32)">
        <rect x="-24" y="-12" width="48" height="22" rx="4" fill="#2563EB" stroke="#0F172A" stroke-width="2"/>
      </g>
      <!-- Forces at M -->
      <line x1="288" y1="148" x2="288" y2="232" stroke="#DC2626" stroke-width="2.8" marker-end="url(#ar-red)"/>
      <text x="260" y="232" class="svg-lbl-r">P = mg</text>
      <line x1="288" y1="148" x2="245" y2="85" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ar-blue)"/>
      <text x="224" y="88" class="svg-lbl-b">R</text>
      <line x1="288" y1="148" x2="365" y2="98" stroke="#059669" stroke-width="2.4" marker-end="url(#ar-green)"/>
      <text x="368" y="102" class="svg-lbl-g">τ (V)</text>
      <line x1="288" y1="148" x2="326" y2="204" stroke="#D97706" stroke-width="2.6" marker-end="url(#ar-amber)"/>
      <text x="330" y="206" class="svg-lbl-a">n (Wn = V²/r)</text>
      <rect x="495" y="65" width="245" height="92" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="510" y="92" class="svg-lbl">Chiếu lên trục pháp n:</text>
      <text x="510" y="118" class="svg-lbl-b">R = m(g.cosφ - V²/r) &gt; 0</text>
      <text x="510" y="142" class="svg-sub">Nếu R ≤ 0 → xe bay khỏi cầu</text>
    `),

    'clt-ch11': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Bánh xe lăn D'Alembert (VD 11.4) &amp; Đĩa tuabin lắp nghiêng mất cân bằng động (VD 11.8)</text>
      <!-- Left: Wheel D'Alembert -->
      <line x1="40" y1="245" x2="345" y2="245" stroke="#334155" stroke-width="2.5"/>
      <circle cx="190" cy="165" r="76" fill="#EFF6FF" stroke="#334155" stroke-width="2.6"/>
      <circle cx="190" cy="165" r="5" fill="#0F172A"/>
      <line x1="190" y1="165" x2="265" y2="165" stroke="#059669" stroke-width="2.4" marker-end="url(#ar-green)"/>
      <text x="268" y="169" class="svg-lbl-g">WC</text>
      <line x1="190" y1="165" x2="105" y2="165" stroke="#D97706" stroke-width="3" marker-end="url(#ar-amber)"/>
      <text x="55" y="156" class="svg-lbl-a">Rqt = -MWC</text>
      <path d="M 155 125 A 48 48 0 0 0 155 205" fill="none" stroke="#D97706" stroke-width="2.6" marker-end="url(#ar-amber)"/>
      <text x="72" y="205" class="svg-lbl-a">Mqt = -JCε</text>
      <line x1="190" y1="245" x2="255" y2="245" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ar-blue)"/>
      <text x="258" y="264" class="svg-lbl-b">Fms</text>
      <text x="50" y="294" class="svg-note">Cộng Rqt, Mqt ngược chiều gia tốc → giải như tĩnh học</text>

      <line x1="380" y1="45" x2="380" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Tilted turbine disk -->
      <line x1="440" y1="165" x2="705" y2="165" stroke="#334155" stroke-width="4"/>
      <rect x="455" y="150" width="16" height="30" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <rect x="670" y="150" width="16" height="30" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <line x1="535" y1="90" x2="610" y2="240" stroke="#0F172A" stroke-width="7" stroke-linecap="round"/>
      <line x1="548" y1="115" x2="548" y2="62" stroke="#D97706" stroke-width="2.6" marker-end="url(#ar-amber)"/>
      <line x1="598" y1="215" x2="598" y2="268" stroke="#D97706" stroke-width="2.6" marker-end="url(#ar-amber)"/>
      <text x="556" y="74" class="svg-lbl-a">Fqt ly tâm</text>
      <line x1="463" y1="184" x2="463" y2="238" stroke="#DC2626" stroke-width="2.6" marker-end="url(#ar-red)"/>
      <text x="430" y="236" class="svg-lbl-r">Ad</text>
      <line x1="678" y1="146" x2="678" y2="92" stroke="#DC2626" stroke-width="2.6" marker-end="url(#ar-red)"/>
      <text x="688" y="104" class="svg-lbl-r">Bd</text>
      <text x="412" y="294" class="svg-note">xC=yC=0 nhưng Jxz≠0 vẫn sinh cặp phản lực động phá ổ bi</text>
    `),

    'clt-ch12': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Hệ băng chuyền nghiêng kéo hàng qua 2 trống quay — Định lý động năng (H.12.18)</text>
      <!-- Two drums + inclined belt -->
      <circle cx="170" cy="215" r="38" fill="#EFF6FF" stroke="#334155" stroke-width="2.6"/>
      <circle cx="430" cy="115" r="46" fill="#EFF6FF" stroke="#334155" stroke-width="2.6"/>
      <line x1="156" y1="179" x2="412" y2="72" stroke="#334155" stroke-width="3"/>
      <line x1="184" y1="251" x2="446" y2="158" stroke="#334155" stroke-width="3"/>
      <!-- Package A on belt -->
      <g transform="translate(295,120) rotate(-22)">
        <rect x="-24" y="-26" width="48" height="26" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
        <text x="-6" y="-8" class="svg-lbl-a">A</text>
      </g>
      <line x1="295" y1="90" x2="358" y2="64" stroke="#059669" stroke-width="2.8" marker-end="url(#ar-green)"/>
      <text x="330" y="55" class="svg-lbl-g">VA</text>
      <path d="M 412 86 A 32 32 0 0 1 456 96" fill="none" stroke="#DC2626" stroke-width="2.6" marker-end="url(#ar-red)"/>
      <text x="478" y="88" class="svg-lbl-r">M (chủ động)</text>
      <text x="158" y="220" class="svg-lbl">J2</text><text x="418" y="120" class="svg-lbl">J1</text>

      <!-- Formula box -->
      <rect x="515" y="105" width="225" height="150" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="530" y="132" class="svg-lbl">Gom động năng toàn hệ:</text>
      <text x="530" y="158" class="svg-sub">T = ½M.VA² + ½m.VA²</text>
      <text x="530" y="182" class="svg-sub">    + ½J1.ω1² + ½J2.ω2²</text>
      <text x="530" y="214" class="svg-lbl-b">ΔT = ΣA (tìm vận tốc)</text>
      <text x="530" y="238" class="svg-lbl-g">dT/dt = ΣN (tìm gia tốc)</text>
      <text x="65" y="292" class="svg-note">Khử sạch nội lực căng dây băng tải; 1 phương trình vô hướng duy nhất</text>
    `),

    'clt-ch13': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Máy ép cơ khí đòn khuỷu — Nguyên lý di chuyển khả dĩ (H.13.11, tr. 218)</text>
      <!-- Toggle press symmetric -->
      <line x1="220" y1="88" x2="120" y2="165" stroke="#334155" stroke-width="4"/>
      <line x1="220" y1="88" x2="320" y2="165" stroke="#334155" stroke-width="4"/>
      <line x1="120" y1="165" x2="220" y2="232" stroke="#334155" stroke-width="4"/>
      <line x1="320" y1="165" x2="220" y2="232" stroke="#334155" stroke-width="4"/>
      <line x1="120" y1="165" x2="72" y2="165" stroke="#2563EB" stroke-width="3"/>
      <line x1="320" y1="165" x2="368" y2="165" stroke="#2563EB" stroke-width="3"/>
      <rect x="195" y="232" width="50" height="24" rx="3" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
      <!-- Force Q top -->
      <line x1="220" y1="42" x2="220" y2="82" stroke="#DC2626" stroke-width="2.8" marker-end="url(#ar-red)"/>
      <text x="230" y="62" class="svg-lbl-r">Q (nhỏ)</text>
      <!-- Force P bottom -->
      <line x1="220" y1="286" x2="220" y2="260" stroke="#059669" stroke-width="3" marker-end="url(#ar-green)"/>
      <text x="232" y="282" class="svg-lbl-g">P (lực ép lớn)</text>
      <!-- Virtual displacement arrows -->
      <line x1="202" y1="78" x2="202" y2="108" stroke="#D97706" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#ar-amber)"/>
      <text x="172" y="102" class="svg-lbl-a">δyI</text>
      <circle cx="220" cy="88" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="120" cy="165" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="320" cy="165" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="220" cy="232" r="5" fill="#FFF" stroke="#0F172A" stroke-width="2"/>

      <!-- Explanation -->
      <rect x="430" y="75" width="300" height="175" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="448" y="104" class="svg-lbl">Ưu thế của Nguyên lý DCKD:</text>
      <text x="448" y="134" class="svg-sub">• Không cần tách từng thanh hay tính</text>
      <text x="448" y="156" class="svg-sub">  phản lực tại các khớp bản lề.</text>
      <text x="448" y="186" class="svg-lbl-b">ΣδAk = Q.δyI - P.δyE = 0</text>
      <text x="448" y="216" class="svg-sub">• Khi góc β nhỏ → lực ép P khuếch</text>
      <text x="448" y="236" class="svg-sub">  đại lên gấp nhiều lần lực Q.</text>
    `),

    'clt-ch14': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Xe con cầu trục mang tải lắc 2 bậc tự do (y, φ) — Phương trình Lagrange II (VD 14.7)</text>
      <!-- Crane rail -->
      <line x1="65" y1="88" x2="465" y2="88" stroke="#334155" stroke-width="6"/>
      <!-- Trolley m1 -->
      <rect x="190" y="62" width="84" height="36" rx="5" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.4"/>
      <text x="220" y="85" class="svg-lbl-b">m1</text>
      <line x1="274" y1="74" x2="345" y2="74" stroke="#059669" stroke-width="2.6" marker-end="url(#ar-green)"/>
      <text x="350" y="78" class="svg-lbl-g">q1 = y (Xycolic)</text>
      <!-- Cable & swinging load m2 -->
      <line x1="232" y1="98" x2="232" y2="255" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="5 4"/>
      <line x1="232" y1="98" x2="318" y2="232" stroke="#334155" stroke-width="2.6"/>
      <circle cx="318" cy="232" r="16" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.4"/>
      <text x="307" y="237" class="svg-lbl-r">m2</text>
      <path d="M 232 162 A 64 64 0 0 0 266 152" fill="none" stroke="#D97706" stroke-width="2.2"/>
      <text x="242" y="182" class="svg-lbl-a">q2 = φ</text>
      <text x="285" y="160" class="svg-sub">l</text>

      <!-- 5-step box -->
      <rect x="488" y="62" width="250" height="205" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="504" y="88" class="svg-lbl">Quy trình 5 bước Lagrange II:</text>
      <text x="504" y="116" class="svg-sub">1. Chọn tọa độ đủ: q1 = y, q2 = φ</text>
      <text x="504" y="142" class="svg-sub">2. Xác định lực hoạt động (P1, P2)</text>
      <text x="504" y="168" class="svg-sub">3. Tính Q1 = 0, Q2 = -m2gl.sinφ</text>
      <text x="504" y="194" class="svg-sub">4. Tính T(ẏ, φ, φ̇) chuyển động thực</text>
      <text x="504" y="222" class="svg-lbl-b">5. (m1+m2)ẏ + m2l.cosφ.φ̇ = const</text>
      <text x="504" y="246" class="svg-note">(Tích phân Xycolic 14.16, tr. 237)</text>
    `),

    'clt-ch15': wrap(`
      <text x="20" y="26" class="svg-title">Thực tế: Máy đóng cọc 3 giai đoạn (VD 15.1) &amp; Tâm va chạm I trên búa (H.15.6, tr. 252)</text>
      <!-- Left: Pile driver -->
      <rect x="85" y="64" width="54" height="34" rx="4" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.2"/>
      <text x="100" y="86" class="svg-lbl-r">m1</text>
      <line x1="112" y1="100" x2="112" y2="148" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#ar-red)"/>
      <text x="122" y="132" class="svg-sub">h → v1</text>
      <rect x="94" y="156" width="36" height="96" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/>
      <text x="101" y="206" class="svg-lbl-b">m2</text>
      <line x1="55" y1="220" x2="175" y2="220" stroke="#059669" stroke-width="2.4"/>
      <text x="182" y="110" class="svg-sub">GĐ 1: Rơi tự do (cơ năng)</text>
      <text x="182" y="145" class="svg-lbl-r">GĐ 2: Va chạm (động lượng)</text>
      <text x="182" y="180" class="svg-sub">GĐ 3: Lún đất d (động năng)</text>
      <text x="182" y="216" class="svg-lbl-b">Đóng cọc: chọn m1 ≫ m2</text>
      <text x="182" y="242" class="svg-lbl-a">Rèn dập: chọn m1 ≪ m2</text>

      <line x1="415" y1="45" x2="415" y2="290" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 5"/>

      <!-- Right: Center of percussion H.15.6 -->
      <rect x="495" y="66" width="22" height="196" rx="4" fill="#E2E8F0" stroke="#334155" stroke-width="2.4"/>
      <circle cx="506" cy="74" r="6" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.4"/>
      <text x="472" y="80" class="svg-lbl-b">O</text>
      <circle cx="506" cy="164" r="4" fill="#0F172A"/><text x="480" y="168" class="svg-lbl">C</text>
      <circle cx="506" cy="204" r="5" fill="#DC2626"/><text x="480" y="208" class="svg-lbl-r">I</text>
      <line x1="572" y1="204" x2="522" y2="204" stroke="#DC2626" stroke-width="3" marker-end="url(#ar-red)"/>
      <text x="576" y="209" class="svg-lbl-r">S (tại I)</text>
      <line x1="548" y1="74" x2="548" y2="204" stroke="#2563EB" stroke-width="1.6" marker-start="url(#ar-blue)" marker-end="url(#ar-blue)"/>
      <text x="556" y="144" class="svg-lbl-b">OI = 2l/3</text>
      <text x="445" y="290" class="svg-note">Đập tại tâm va chạm I → xung giật ổ trục SO = 0</text>
    `)
  };

  return map;
})();
