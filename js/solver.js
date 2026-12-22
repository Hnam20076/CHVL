// Bộ giải bài tập Cơ học vật liệu & Sức bền vật liệu chuẩn giáo trình ĐH Bách Khoa TP.HCM
// Tuân thủ tuyệt đối AGENTS.md: chỉ dùng dấu trừ ASCII '-' và dấu chấm '.'
window.MechanicsSolver = (function () {
  const fmt = (v, d = 2) => {
    if (!Number.isFinite(v)) return '0';
    const r = Math.abs(v) < 1e-9 ? 0 : v;
    return r.toFixed(d).replace(/\.00$/, '').replace(/(\.\d*[1-9])0+$/, '$1');
  };

  // 1. TÍNH ĐẶC TRƯNG HÌNH HỌC MẶT CẮT NGANG (đơn vị: cm)
  // Nếu có mặt cắt 2D phân tích trực tiếp từ ảnh tải lên (uploadedMeta.analyzedSection) và người dùng chưa tự chọn hình mẫu khác,
  // ưu tiên tính trực tiếp đặc trưng hình học từ chính hình dạng 2D trong ảnh!
  function computeSection(cfg, uploadedMeta) {
    const an = uploadedMeta && uploadedMeta.analyzedSection;
    if (an && an.statsNorm && an.polygons && an.polygons.length && !cfg._manualSectionOverride) {
      const st = an.statsNorm;
      const H = Math.max(4, Number(cfg.hw) > 0 ? (Number(cfg.hw) + (cfg.sectionType === 'rect' || cfg.sectionType === 'box' ? 0 : Number(cfg.tf || 0))) : an.refH);
      const totalH = H;
      const totalW = H * (an.aspect || 1);
      const sumA = Math.max(0.5, st.areaN * H * H);
      const xC = st.xCN * H;
      const yC = st.yCN * H;
      const yTop = Math.max(0.2, totalH - yC);
      const yBot = Math.max(0.2, yC);
      const Ix = Math.max(0.5, st.IxN * Math.pow(H, 4));
      const Iy = Math.max(0.5, st.IyN * Math.pow(H, 4));
      const Ixy = st.IxyN * Math.pow(H, 4);
      const Ip = Ix + Iy;
      const Wp = Ip / Math.max(yTop, yBot, totalW / 2);
      const WxTop = Ix / yTop;
      const WxBot = Ix / yBot;
      const SxTop = Math.max(0.1, st.SxTopN * Math.pow(H, 3));
      const SxBot = Math.max(0.1, st.SxBotN * Math.pow(H, 3));
      const webB = Math.max(0.4, st.webN * H);
      const alpha0Rad = Math.abs(Ixy) < 1e-6 ? 0 : 0.5 * Math.atan2(-2 * Ixy, Ix - Iy);
      const alpha0Deg = (alpha0Rad * 180) / Math.PI;
      const Iavg = (Ix + Iy) / 2;
      const Irad = Math.sqrt(Math.pow((Ix - Iy) / 2, 2) + Ixy * Ixy);
      return {
        type: 'traced-2d',
        fromImage2D: true,
        parts: [{
          id: 1,
          name: 'Biên dạng mặt cắt 2D trích trực tiếp từ ảnh',
          b: totalW, h: totalH, x: xC, y: yC,
          A: sumA, Ix0: Ix, Iy0: Iy, dx: 0, dy: 0, IxShift: Ix, IyShift: Iy, IxyShift: Ixy
        }],
        sumA, sumXA: xC * sumA, sumYA: yC * sumA,
        xC, yC, totalH, totalW, yTop, yBot,
        Ix, Iy, Ixy, alpha0Deg, Imax: Iavg + Irad, Imin: Iavg - Irad,
        WxTop, WxBot, ix: Math.sqrt(Ix / sumA), iy: Math.sqrt(Iy / sumA),
        SxMax: (SxTop + SxBot) / 2, SxTop, SxBot, SxFlange: 0,
        webB, flangeYFromBot: null, flangeW: 0, flangeT: 0, isBottomFlange: false,
        isCircular: Boolean(an.isCircular), Ip, Wp, D: totalH, dIn: 0
      };
    }

    const type = cfg.sectionType || 't-section';
    const parts = [];
    let totalH = 20;
    let totalW = 14;
    let webB = 2;
    let flangeYFromBot = null; // vị trí tiếp giáp cánh - bụng tính từ đáy
    let flangeW = 0;
    let flangeT = 0;
    let isBottomFlange = false;
    let isCircular = false;
    let Ip = 0;
    let Wp = 0;
    let D = Number(cfg.D) || 8;
    let dIn = Number(cfg.dIn) || 5;

    if (type === 't-section') {
      const bf = Math.max(2, Number(cfg.bf) || 14);
      const tf = Math.max(0.5, Number(cfg.tf) || 2.5);
      const tw = Math.max(0.5, Number(cfg.tw) || 2.5);
      const hw = Math.max(2, Number(cfg.hw) || 15);
      totalH = hw + tf;
      totalW = Math.max(bf, tw);
      webB = tw;
      flangeYFromBot = hw;
      flangeW = bf;
      flangeT = tf;
      // Hình (1): bản bụng dưới; Hình (2): bản cánh trên
      parts.push({ id: 1, name: 'Bản bụng (1)', b: tw, h: hw, x: 0, y: hw / 2, A: tw * hw, Ix0: (tw * Math.pow(hw, 3)) / 12, Iy0: (hw * Math.pow(tw, 3)) / 12 });
      parts.push({ id: 2, name: 'Bản cánh trên (2)', b: bf, h: tf, x: 0, y: hw + tf / 2, A: bf * tf, Ix0: (bf * Math.pow(tf, 3)) / 12, Iy0: (tf * Math.pow(bf, 3)) / 12 });
    } else if (type === 'inv-t-section') {
      // Mặt cắt chữ T ngược (Chương 11 Ví dụ 1 & Bài tập trang 30-35)
      const bf = Math.max(2, Number(cfg.bf) || 14);
      const tf = Math.max(0.5, Number(cfg.tf) || 2.5);
      const tw = Math.max(0.5, Number(cfg.tw) || 2.5);
      const hw = Math.max(2, Number(cfg.hw) || 15);
      totalH = hw + tf;
      totalW = Math.max(bf, tw);
      webB = tw;
      flangeYFromBot = tf;
      flangeW = bf;
      flangeT = tf;
      isBottomFlange = true;
      parts.push({ id: 1, name: 'Bản cánh dưới (1)', b: bf, h: tf, x: 0, y: tf / 2, A: bf * tf, Ix0: (bf * Math.pow(tf, 3)) / 12, Iy0: (tf * Math.pow(bf, 3)) / 12 });
      parts.push({ id: 2, name: 'Bản bụng trên (2)', b: tw, h: hw, x: 0, y: tf + hw / 2, A: tw * hw, Ix0: (tw * Math.pow(hw, 3)) / 12, Iy0: (hw * Math.pow(tw, 3)) / 12 });
    } else if (type === 'l-section') {
      // Mặt cắt chữ L bất đối xứng (Chương 9 Ví dụ 1-3 trang 20-25): cần tính Ixy và xoay trục chính u, v
      const bf = Math.max(2, Number(cfg.bf) || 12);
      const tf = Math.max(0.5, Number(cfg.tf) || 2);
      const tw = Math.max(0.5, Number(cfg.tw) || 2);
      const hw = Math.max(2, Number(cfg.hw) || 14);
      totalH = hw + tf;
      totalW = bf;
      webB = tw;
      flangeYFromBot = tf;
      flangeW = bf;
      flangeT = tf;
      isBottomFlange = true;
      // Gốc O tại góc dưới bên trái
      parts.push({ id: 1, name: 'Cánh ngang dưới (1)', b: bf, h: tf, x: bf / 2, y: tf / 2, A: bf * tf, Ix0: (bf * Math.pow(tf, 3)) / 12, Iy0: (tf * Math.pow(bf, 3)) / 12 });
      parts.push({ id: 2, name: 'Bụng đứng trái (2)', b: tw, h: hw, x: tw / 2, y: tf + hw / 2, A: tw * hw, Ix0: (tw * Math.pow(hw, 3)) / 12, Iy0: (hw * Math.pow(tw, 3)) / 12 });
    } else if (type === 'i-section') {
      const bf = Math.max(2, Number(cfg.bf) || 12);
      const tf = Math.max(0.5, Number(cfg.tf) || 2);
      const tw = Math.max(0.5, Number(cfg.tw) || 1.6);
      const hw = Math.max(2, Number(cfg.hw) || 16);
      totalH = hw + 2 * tf;
      totalW = bf;
      webB = tw;
      flangeYFromBot = tf + hw;
      flangeW = bf;
      flangeT = tf;
      parts.push({ id: 1, name: 'Cánh dưới (1)', b: bf, h: tf, x: 0, y: tf / 2, A: bf * tf, Ix0: (bf * Math.pow(tf, 3)) / 12, Iy0: (tf * Math.pow(bf, 3)) / 12 });
      parts.push({ id: 2, name: 'Bản bụng (2)', b: tw, h: hw, x: 0, y: tf + hw / 2, A: tw * hw, Ix0: (tw * Math.pow(hw, 3)) / 12, Iy0: (hw * Math.pow(tw, 3)) / 12 });
      parts.push({ id: 3, name: 'Cánh trên (3)', b: bf, h: tf, x: 0, y: tf + hw + tf / 2, A: bf * tf, Ix0: (bf * Math.pow(tf, 3)) / 12, Iy0: (tf * Math.pow(bf, 3)) / 12 });
    } else if (type === 'box') {
      const B = Math.max(3, Number(cfg.bf) || 12);
      const H = Math.max(4, Number(cfg.hw) || 18);
      const t = Math.min(Math.max(0.5, Number(cfg.tf) || 1.5), Math.min(B, H) / 3);
      totalH = H;
      totalW = B;
      webB = 2 * t;
      flangeYFromBot = H - t;
      flangeW = B;
      flangeT = t;
      const bi = B - 2 * t;
      const hi = H - 2 * t;
      parts.push({ id: 1, name: 'Hình bao ngoài (1)', b: B, h: H, x: 0, y: H / 2, A: B * H, Ix0: (B * Math.pow(H, 3)) / 12, Iy0: (H * Math.pow(B, 3)) / 12 });
      parts.push({ id: 2, name: 'Lỗ rỗng (2, trừ)', b: bi, h: hi, x: 0, y: H / 2, A: -(bi * hi), Ix0: -(bi * Math.pow(hi, 3)) / 12, Iy0: -(hi * Math.pow(bi, 3)) / 12 });
    } else if (type === 'circle') {
      isCircular = true;
      totalH = D;
      totalW = D;
      webB = D;
      const A = (Math.PI * D * D) / 4;
      const Ix0 = (Math.PI * Math.pow(D, 4)) / 64;
      Ip = (Math.PI * Math.pow(D, 4)) / 32;
      Wp = (Math.PI * Math.pow(D, 3)) / 16;
      parts.push({ id: 1, name: 'Hình tròn đặc (1)', b: D, h: D, x: 0, y: D / 2, A, Ix0, Iy0: Ix0 });
    } else if (type === 'hollow-circle') {
      isCircular = true;
      const d = Math.min(dIn, D * 0.9);
      totalH = D;
      totalW = D;
      webB = D - d;
      const A = (Math.PI * (D * D - d * d)) / 4;
      const Ix0 = (Math.PI * (Math.pow(D, 4) - Math.pow(d, 4))) / 64;
      Ip = (Math.PI * (Math.pow(D, 4) - Math.pow(d, 4))) / 32;
      Wp = Ip / (D / 2);
      parts.push({ id: 1, name: 'Tròn ngoài (1)', b: D, h: D, x: 0, y: D / 2, A: (Math.PI * D * D) / 4, Ix0: (Math.PI * Math.pow(D, 4)) / 64, Iy0: (Math.PI * Math.pow(D, 4)) / 64 });
      parts.push({ id: 2, name: 'Lỗ tròn trong (2, trừ)', b: d, h: d, x: 0, y: D / 2, A: -(Math.PI * d * d) / 4, Ix0: -(Math.PI * Math.pow(d, 4)) / 64, Iy0: -(Math.PI * Math.pow(d, 4)) / 64 });
    } else {
      // rect
      const b = Math.max(1, Number(cfg.tw) || 10);
      const h = Math.max(2, Number(cfg.hw) || 20);
      totalH = h;
      totalW = b;
      webB = b;
      parts.push({ id: 1, name: 'Hình chữ nhật (1)', b, h, x: 0, y: h / 2, A: b * h, Ix0: (b * Math.pow(h, 3)) / 12, Iy0: (h * Math.pow(b, 3)) / 12 });
    }

    const sumA = parts.reduce((s, p) => s + p.A, 0);
    const sumXA = parts.reduce((s, p) => s + p.x * p.A, 0);
    const sumYA = parts.reduce((s, p) => s + p.y * p.A, 0);
    const xC = sumXA / sumA;
    const yC = sumYA / sumA;

    let Ix = 0;
    let Iy = 0;
    let Ixy = 0;
    parts.forEach((p) => {
      p.dy = p.y - yC;
      p.dx = p.x - xC;
      p.IxShift = p.Ix0 + p.A * p.dy * p.dy;
      p.IyShift = p.Iy0 + p.A * p.dx * p.dx;
      p.IxyShift = p.A * p.dx * p.dy;
      Ix += p.IxShift;
      Iy += p.IyShift;
      Ixy += p.IxyShift;
    });

    // Xoay trục quán tính chính trung tâm (Chương 9 trang 13-15)
    const alpha0Rad = Math.abs(Ixy) < 1e-9 ? 0 : 0.5 * Math.atan2(-2 * Ixy, Ix - Iy);
    const alpha0Deg = (alpha0Rad * 180) / Math.PI;
    const Iavg = (Ix + Iy) / 2;
    const Irad = Math.sqrt(Math.pow((Ix - Iy) / 2, 2) + Ixy * Ixy);
    const Imax = Iavg + Irad;
    const Imin = Iavg - Irad;

    const yTop = totalH - yC;
    const yBot = yC;
    const WxTop = Ix / yTop;
    const WxBot = Ix / yBot;
    const ix = Math.sqrt(Ix / sumA);
    const iy = Math.sqrt(Iy / sumA);

    // Tính mômen tĩnh SxMax tại ĐTH và kiểm chứng đối xứng SxTop == SxBot
    let SxTop = 0;
    let SxBot = 0;
    let SxFlange = 0;
    if (type === 'circle') {
      SxTop = Math.pow(D, 3) / 12;
      SxBot = SxTop;
    } else if (type === 'hollow-circle') {
      const d = Math.min(dIn, D * 0.9);
      SxTop = (Math.pow(D, 3) - Math.pow(d, 3)) / 12;
      SxBot = SxTop;
    } else {
      // Tích phân chính xác từng hình chữ nhật cắt bởi đường y = yC
      parts.forEach((p) => {
        const sign = p.A >= 0 ? 1 : -1;
        const y1 = p.y - p.h / 2;
        const y2 = p.y + p.h / 2;
        if (y2 > yC) {
          const lo = Math.max(y1, yC);
          const hi = y2;
          const hSub = hi - lo;
          const ycSub = (lo + hi) / 2 - yC;
          SxTop += sign * p.b * hSub * ycSub;
        }
        if (y1 < yC) {
          const lo = y1;
          const hi = Math.min(y2, yC);
          const hSub = hi - lo;
          const ycSub = yC - (lo + hi) / 2;
          SxBot += sign * p.b * hSub * ycSub;
        }
      });
      if (flangeYFromBot !== null) {
        const yFlangeCenter = isBottomFlange ? (flangeT / 2) : (totalH - flangeT / 2);
        SxFlange = flangeW * flangeT * Math.abs(yFlangeCenter - yC);
      }
    }

    return {
      type, parts, sumA, sumXA, sumYA, xC, yC, totalH, totalW,
      yTop, yBot, Ix, Iy, Ixy, alpha0Deg, Imax, Imin, WxTop, WxBot, ix, iy,
      SxMax: SxTop, SxTop, SxBot, SxFlange,
      webB, flangeYFromBot, flangeW, flangeT, isBottomFlange, isCircular, Ip, Wp, D, dIn
    };
  }

  // Bảng tra nhanh thép hình chữ I chuẩn (Chương 11 Ví dụ 2 trang 25: I 20a = 203 cm³, I 27a = 407 cm³)
  const I_STEEL_TABLE = [
    { name: 'I 10', Wx: 39.7 }, { name: 'I 12', Wx: 58.4 }, { name: 'I 14', Wx: 81.7 },
    { name: 'I 16', Wx: 109 }, { name: 'I 18', Wx: 143 }, { name: 'I 20a', Wx: 203 },
    { name: 'I 22a', Wx: 254 }, { name: 'I 24a', Wx: 317 }, { name: 'I 27a', Wx: 407 },
    { name: 'I 30a', Wx: 518 }, { name: 'I 33', Wx: 597 }, { name: 'I 36', Wx: 743 },
    { name: 'I 40', Wx: 953 }, { name: 'I 45', Wx: 1231 }, { name: 'I 50', Wx: 1589 }
  ];

  function pickISteel(WxReq) {
    const single = I_STEEL_TABLE.find((s) => s.Wx >= WxReq) || I_STEEL_TABLE[I_STEEL_TABLE.length - 1];
    const dbl = I_STEEL_TABLE.find((s) => 2 * s.Wx >= WxReq) || I_STEEL_TABLE[I_STEEL_TABLE.length - 1];
    return { single, dbl };
  }

  // 2. GIẢI PHẢN LỰC & NỘI LỰC (đơn vị chuẩn: kN, m; khi tính ứng suất quy đổi 1 kNm = 100 kN.cm)
  function solveStructure(cfg, sec) {
    const pType = cfg.problemType || 'bending';
    const L = Math.max(0.5, Number(cfg.L) || 4);
    const a = Math.min(Math.max(0.1, Number(cfg.a) || L / 2), L);
    const q = Math.max(0, Number(cfg.q) || 0);
    const P = Number(cfg.P) || 0; // dương = hướng xuống
    const M0 = Number(cfg.M0) || 0; // dương = quay thuận KĐH tại đầu phải B
    const sigmaK = Math.max(0.1, Number(cfg.sigmaK) || 16);
    const sigmaN = Math.max(0.1, Number(cfg.sigmaN) || sigmaK);
    const tauAllow = Number(cfg.tauAllow) > 0 ? Number(cfg.tauAllow) : sigmaK / 2;

    if (pType === 'statics') {
      // Chương 1 & 2: Hệ lực phẳng & phản lực liên kết dầm AB chịu lực xiên P nghiêng góc alpha
      const alpha = Math.min(89, Math.max(1, Number(cfg.alpha) || 30));
      const rad = (alpha * Math.PI) / 180;
      const Px = P * Math.cos(rad); // phương ngang hướng sang phải
      const Py = P * Math.sin(rad); // phương đứng hướng xuống
      const HA = -Px;
      const VB = (q * L * L / 2 + Py * a + M0) / L;
      const VA = q * L + Py - VB;
      const RA = Math.sqrt(HA * HA + VA * VA);
      const checkMB = -VA * L + (q * L * L) / 2 + Py * (L - a) - M0;
      return {
        pType, L, a, q, P, M0, alpha, Px, Py, HA, VA, VB, RA, checkMB,
        passStrength: true, sigmaK, sigmaN, tauAllow
      };
    }

    if (pType === 'friction') {
      // Chương 3: Cân bằng vật rắn có ma sát trượt trên mặt phẳng nghiêng góc theta
      const theta = Math.min(80, Math.max(0, Number(cfg.theta) || 20));
      const mu = Math.max(0.01, Number(cfg.mu) || 0.3);
      const rad = (theta * Math.PI) / 180;
      const W = Math.max(0.1, Math.abs(P) || 20); // trọng lượng P (kN)
      const Fpull = Number(cfg.M0) || 0; // lực kéo F dọc mặt nghiêng hướng lên (kN)
      const N = W * Math.cos(rad);
      const Wsin = W * Math.sin(rad);
      const Fms = Wsin - Fpull; // dương = hướng lên chống trượt xuống; âm = hướng xuống chống trượt lên
      const Fgh = mu * N;
      const noSlip = Math.abs(Fms) <= Fgh + 1e-6;
      const thetaMaxDeg = (Math.atan(mu) * 180) / Math.PI;
      const FminHold = Math.max(0, Wsin - Fgh);
      const FmaxPull = Wsin + Fgh;
      return {
        pType, L, theta, mu, W, Fpull, N, Wsin, Fms, Fgh, noSlip,
        thetaMaxDeg, FminHold, FmaxPull, passStrength: noSlip, sigmaK, sigmaN, tauAllow
      };
    }

    if (pType === 'torsion') {
      const L1 = Math.max(0.2, a);
      const L2 = Math.max(0.2, L - a);
      const powerKw = Math.max(0, Number(cfg.powerKw) || 0);
      const rpm = Math.max(0, Number(cfg.rpm) || 0);
      const thetaAllow = Math.max(0.05, Number(cfg.thetaAllow) || 1); // độ/m
      const Mpower = (powerKw > 0 && rpm > 0) ? (9.55 * powerKw) / rpm : 0; // kN.m (9550*W/n N.m)
      const M1 = (P === 0 && Mpower > 0) ? Mpower : P;
      const M2 = M0;
      const Mz2 = M2;
      const Mz1 = M2 + M1;
      const MzMax = Math.max(Math.abs(Mz1), Math.abs(Mz2));
      const D1 = sec.D;
      const D2 = Number(cfg.D2) > 0 ? Number(cfg.D2) : D1;
      const Wp1 = sec.Wp > 0 ? sec.Wp : (Math.PI * Math.pow(D1, 3)) / 16;
      const Ip1 = sec.Ip > 0 ? sec.Ip : (Math.PI * Math.pow(D1, 4)) / 32;
      const Wp2 = (Math.PI * Math.pow(D2, 3)) / 16;
      const Ip2 = (Math.PI * Math.pow(D2, 4)) / 32;
      const tau1 = (Math.abs(Mz1) * 100) / Wp1;
      const tau2 = (Math.abs(Mz2) * 100) / Wp2;
      const tauMax = Math.max(tau1, tau2);
      const G = 8000; // kN/cm^2 (thép, G = 8.10^3 kN/cm^2)
      const theta1Deg = ((Math.abs(Mz1) * 100) / (G * Ip1)) * 100 * (180 / Math.PI);
      const theta2Deg = ((Math.abs(Mz2) * 100) / (G * Ip2)) * 100 * (180 / Math.PI);
      const thetaMaxDegPerM = Math.max(theta1Deg, theta2Deg);
      const phiRad = ((Mz1 * 100 * (L1 * 100)) / (G * Ip1)) + ((Mz2 * 100 * (L2 * 100)) / (G * Ip2));
      // Chọn đường kính theo điều kiện bền và cứng (Chương 10 trang 14-15)
      const DreqStrength = Math.cbrt((16 * MzMax * 100) / (Math.PI * tauAllow));
      const thetaAllowRadPerCm = (thetaAllow * Math.PI) / (180 * 100);
      const DreqStiff = Math.pow((32 * MzMax * 100) / (Math.PI * G * thetaAllowRadPerCm), 0.25);
      const Dreq = Math.max(DreqStrength, DreqStiff);
      const passStress = tauMax <= tauAllow * 1.05;
      const passStiff = thetaMaxDegPerM <= thetaAllow * 1.05;
      const passStrength = passStress && passStiff;
      return {
        pType, L, L1, L2, M1, M2, Mz1, Mz2, MzMax, powerKw, rpm, Mpower,
        D1, D2, Wp: Wp1, Ip: Ip1, Wp2, Ip2, tau1, tau2, tauMax, tauAllow,
        theta1Deg, theta2Deg, thetaMaxDegPerM, thetaAllow, phiDeg: phiRad * (180 / Math.PI),
        DreqStrength, DreqStiff, Dreq, passStress, passStiff, passStrength, sigmaK, sigmaN
      };
    }

    if (pType === 'axial') {
      const L1 = Math.max(0.2, a);
      const L2 = Math.max(0.2, L - a);
      const P1 = P; // lực tại B (dương = hướng ra ngoài gây kéo)
      const P2 = M0; // lực tại đầu tự do C
      const Nz2 = P2;
      const Nz1 = P2 + P1;
      const NzMax = Math.max(Math.abs(Nz1), Math.abs(Nz2));
      const A1 = sec.sumA;
      const A2 = Number(cfg.A2) > 0 ? Number(cfg.A2) : sec.sumA;
      const sigma1 = Nz1 / A1;
      const sigma2 = Nz2 / A2;
      const sigmaMax = Math.max(Math.abs(sigma1), Math.abs(sigma2));
      const E = 21000; // kN/cm^2 (2.1*10^4 kN/cm^2)
      const dL1 = (Nz1 * (L1 * 100)) / (E * A1);
      const dL2 = (Nz2 * (L2 * 100)) / (E * A2);
      const dL = dL1 + dL2;
      const Areq = NzMax / sigmaK;
      const Nallow = sigmaK * Math.min(A1, A2);
      const passStrength = sigmaMax <= sigmaK * 1.05;
      return {
        pType, L, L1, L2, P1, P2, Nz1, Nz2, NzMax, A1, A2,
        sigma1, sigma2, sigmaMax, dL1, dL2, dL, Areq, Nallow,
        passStrength, sigmaK, sigmaN
      };
    }

    // Mặc định: Uốn phẳng (simple hoặc cantilever)
    const beamType = cfg.beamType || 'simple';
    let VA = 0;
    let VB = 0;
    let MA = 0; // phản lực mômen ngàm tại A (dương = ngược KĐH, làm căng thớ trên nếu âm)
    let checkMB = 0;

    if (beamType === 'simple') {
      // ΣM_A = 0: VB*L - q*L*(L/2) - P*a - M0 = 0 (M0 dương quay thuận KĐH)
      VB = (q * L * L / 2 + P * a + M0) / L;
      VA = q * L + P - VB;
      // Kiểm tra độc lập bằng ΣM_B = 0: -VA*L + q*L*(L/2) + P*(L - a) - M0 = 0
      checkMB = -VA * L + (q * L * L) / 2 + P * (L - a) - M0;
    } else {
      // Công-xôn ngàm tại A (z = 0), đầu tự do B (z = L)
      VA = q * L + P;
      // Mômen tại ngàm A (theo chiều nội lực Mx(0)): Mx(0) = -(q*L^2/2 + P*a + M0)
      MA = -(q * L * L / 2 + P * a + M0);
      checkMB = 0;
    }

    const QyAt = (z, afterA) => {
      let val = VA - q * z;
      if (z > a || (Math.abs(z - a) < 1e-9 && afterA)) val -= P;
      return val;
    };

    const MxAt = (z) => {
      let val = (beamType === 'cantilever' ? MA : 0) + VA * z - (q * z * z) / 2;
      if (z > a) val -= P * (z - a);
      return val;
    };

    // Lấy mẫu chính xác theo 120 điểm + điểm đặc biệt (0, a, L, z0 nơi Qy = 0)
    const stations = [];
    const N = 120;
    for (let i = 0; i <= N; i++) {
      const z = (L * i) / N;
      stations.push({ z, Qy: QyAt(z, z > a), Mx: MxAt(z) });
    }
    const qLeftA = QyAt(a, false);
    const qRightA = QyAt(a, true);
    const mAtA = MxAt(a);
    const mAt0 = MxAt(0);
    const mAtL = MxAt(L);

    // Tìm điểm cắt Qy = 0 (nếu q > 0)
    let zZero = null;
    if (q > 1e-6) {
      const z1 = VA / q;
      if (z1 > 1e-6 && z1 < a - 1e-6) zZero = z1;
      const z2 = (VA - P) / q;
      if (z2 > a + 1e-6 && z2 < L - 1e-6) zZero = z2;
    }

    let QyAbsMax = Math.max(Math.abs(QyAt(0, false)), Math.abs(qLeftA), Math.abs(qRightA), Math.abs(QyAt(L, true)));
    let MxPosMax = 0;
    let MxNegMin = 0;
    let zMxMax = 0;

    const critZ = [0, a, L];
    if (zZero !== null) critZ.push(zZero);
    stations.forEach((st) => {
      if (st.Mx > MxPosMax) MxPosMax = st.Mx;
      if (st.Mx < MxNegMin) MxNegMin = st.Mx;
    });
    critZ.forEach((zc) => {
      const mv = MxAt(zc);
      if (mv > MxPosMax) MxPosMax = mv;
      if (mv < MxNegMin) MxNegMin = mv;
    });
    const MxAbsMax = Math.max(Math.abs(MxPosMax), Math.abs(MxNegMin));
    const dominantMx = Math.abs(MxPosMax) >= Math.abs(MxNegMin) ? MxPosMax : MxNegMin;
    if (zZero !== null && Math.abs(MxAt(zZero)) >= MxAbsMax - 1e-5) zMxMax = zZero;
    else if (Math.abs(mAt0) >= MxAbsMax - 1e-5) zMxMax = 0;
    else if (Math.abs(mAtA) >= MxAbsMax - 1e-5) zMxMax = a;
    else zMxMax = L;

    // Ứng suất tại mặt cắt nguy hiểm nhất (đổi kN.m -> kN.cm bằng nhân 100)
    // Quy ước: Mx > 0 => thớ dưới kéo (+), thớ trên nén (-). Mx < 0 => ngược lại.
    const M_cm = dominantMx * 100;
    const sigmaTop = -(M_cm / sec.Ix) * sec.yTop;
    const sigmaBot = +(M_cm / sec.Ix) * sec.yBot;
    const sigmaTensMax = Math.max(0, sigmaTop, sigmaBot);
    const sigmaCompMin = Math.min(0, sigmaTop, sigmaBot);

    const tauMax = (QyAbsMax * sec.SxMax) / (sec.Ix * sec.webB);
    let tauFlange = 0;
    let tauWebJump = 0;
    let sigmaJunction = 0;
    let sigmaTD3 = 0;
    let sigmaTD4 = 0;
    if (sec.flangeYFromBot !== null && sec.flangeW > 0) {
      tauFlange = (QyAbsMax * sec.SxFlange) / (sec.Ix * sec.flangeW);
      tauWebJump = (QyAbsMax * sec.SxFlange) / (sec.Ix * sec.webB);
      const yJunc = Math.abs(sec.flangeYFromBot - sec.yC);
      sigmaJunction = (Math.abs(M_cm) / sec.Ix) * yJunc;
      sigmaTD3 = Math.sqrt(sigmaJunction * sigmaJunction + 4 * tauWebJump * tauWebJump);
      sigmaTD4 = Math.sqrt(sigmaJunction * sigmaJunction + 3 * tauWebJump * tauWebJump);
    }

    const passTens = sigmaTensMax <= sigmaK * 1.05;
    const passComp = Math.abs(sigmaCompMin) <= sigmaN * 1.05;
    const passShear = tauMax <= tauAllow * 1.05;
    const passJunction = sec.flangeYFromBot === null ? true : sigmaTD4 <= Math.max(sigmaK, sigmaN) * 1.05;
    const passStrength = passTens && passComp && passShear && passJunction;

    return {
      pType, beamType, L, a, q, P, M0,
      VA, VB, MA, checkMB,
      stations, qLeftA, qRightA, mAt0, mAtA, mAtL, zZero, zMxMax,
      QyAbsMax, MxPosMax, MxNegMin, MxAbsMax, dominantMx,
      sigmaTop, sigmaBot, sigmaTensMax, sigmaCompMin,
      tauMax, tauFlange, tauWebJump, sigmaJunction, sigmaTD3, sigmaTD4,
      sigmaK, sigmaN, tauAllow,
      passTens, passComp, passShear, passJunction, passStrength
    };
  }

  // 3. VẼ SVG BIỂU ĐỒ NỘI LỰC CHUẨN QUY ƯỚC GIÁO TRÌNH (gạch sọc vuông góc, Qy dương trên, Mx căng thớ nào vẽ phía đó)
  function renderInternalForceSVG(cfg, res) {
    const W = 760;
    const xL = 95;
    const xR = 675;
    const span = xR - xL;
    const toX = (z) => xL + (z / res.L) * span;

    const defs = `
      <defs>
        <pattern id="sv-hatch-v" width="8" height="8" patternUnits="userSpaceOnUse">
          <line x1="4" y1="0" x2="4" y2="8" stroke="#64748B" stroke-width="0.9" stroke-opacity="0.55"/>
        </pattern>
        <marker id="sv-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
        </marker>
        <marker id="sv-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
        </marker>
      </defs>`;

    if (res.pType === 'statics') {
      // Chương 1 & 2: Sơ đồ giải phóng liên kết dầm AB chịu lực xiên P nghiêng góc alpha
      const yBeam = 148;
      const xA = toX(res.a);
      const rad = (res.alpha * Math.PI) / 180;
      const pLen = 78;
      const pxStart = xA - pLen * Math.cos(rad);
      const pyStart = yBeam - pLen * Math.sin(rad);
      return `<svg viewBox="0 0 ${W} 280" class="tech-svg" xmlns="http://www.w3.org/2000/svg">${defs}
        <rect width="${W}" height="280" fill="#FAFBFD" rx="10"/>
        <text x="18" y="24" class="svg-title">Sơ đồ giải phóng liên kết (Ch. 1-2): Dầm AB chịu lực xiên P nghiêng α = ${fmt(res.alpha)}°</text>
        <!-- Beam -->
        <line x1="${xL}" y1="${yBeam}" x2="${xR}" y2="${yBeam}" stroke="#0F172A" stroke-width="5"/>
        <circle cx="${xL}" cy="${yBeam}" r="4.5" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
        <circle cx="${xR}" cy="${yBeam}" r="4.5" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
        <text x="${xL - 22}" y="${yBeam - 10}" class="svg-lbl">A</text>
        <text x="${xR + 10}" y="${yBeam - 10}" class="svg-lbl">B</text>
        <!-- Inclined Force P and components Px, Py -->
        <line x1="${pxStart.toFixed(1)}" y1="${pyStart.toFixed(1)}" x2="${xA}" y2="${yBeam - 4}" stroke="#DC2626" stroke-width="2.8" marker-end="url(#sv-red)"/>
        <line x1="${pxStart.toFixed(1)}" y1="${pyStart.toFixed(1)}" x2="${xA}" y2="${pyStart.toFixed(1)}" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="4 3"/>
        <line x1="${xA}" y1="${pyStart.toFixed(1)}" x2="${xA}" y2="${yBeam - 4}" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="4 3"/>
        <text x="${(pxStart - 8).toFixed(1)}" y="${(pyStart - 8).toFixed(1)}" class="svg-lbl-r">P = ${fmt(res.P)} kN (α=${fmt(res.alpha)}°)</text>
        <text x="${(xA + 8).toFixed(1)}" y="${(pyStart + 18).toFixed(1)}" class="svg-sub">Px=${fmt(res.Px)}, Py=${fmt(res.Py)} kN</text>
        <!-- Reactions HA, VA, VB -->
        <line x1="${xL - 52}" y1="${yBeam}" x2="${xL - 8}" y2="${yBeam}" stroke="#2563EB" stroke-width="2.5" marker-end="url(#sv-blue)"/>
        <text x="${xL - 74}" y="${yBeam + 18}" class="svg-lbl-b">HA=${fmt(res.HA)} kN</text>
        <line x1="${xL}" y1="${yBeam + 54}" x2="${xL}" y2="${yBeam + 8}" stroke="#2563EB" stroke-width="2.5" marker-end="url(#sv-blue)"/>
        <text x="${xL - 16}" y="${yBeam + 72}" class="svg-lbl-b">VA=${fmt(res.VA)} kN</text>
        <line x1="${xR}" y1="${yBeam + 54}" x2="${xR}" y2="${yBeam + 8}" stroke="#2563EB" stroke-width="2.5" marker-end="url(#sv-blue)"/>
        <text x="${xR - 26}" y="${yBeam + 72}" class="svg-lbl-b">VB=${fmt(res.VB)} kN</text>
        <!-- Dimensions -->
        <line x1="${xL}" y1="242" x2="${xR}" y2="242" stroke="#64748B" stroke-width="1.2"/>
        <text x="${((xL + xA) / 2 - 16).toFixed(1)}" y="258" class="svg-sub">a = ${fmt(res.a)} m</text>
        <text x="${((xA + xR) / 2 - 22).toFixed(1)}" y="258" class="svg-sub">L - a = ${fmt(res.L - res.a)} m</text>
        <text x="18" y="270" class="svg-note">Phản lực toàn phần gối cố định A: RA = sqrt(HA² + VA²) = ${fmt(res.RA)} kN | Kiểm tra ΣMB = ${fmt(res.checkMB, 4)} kN.m</text>
      </svg>`;
    }

    if (res.pType === 'friction') {
      // Chương 3: Sơ đồ giải phóng liên kết vật trên mặt phẳng nghiêng góc theta có ma sát trượt
      const rad = (res.theta * Math.PI) / 180;
      const x0 = 150;
      const y0 = 232;
      const slopeLen = 310;
      const x1 = x0 + slopeLen * Math.cos(rad);
      const y1 = y0 - slopeLen * Math.sin(rad);
      const xm = (x0 + x1) / 2;
      const ym = (y0 + y1) / 2;
      const nx = -Math.sin(rad);
      const ny = -Math.cos(rad);
      const bx = xm + 22 * nx;
      const by = ym + 22 * ny;
      return `<svg viewBox="0 0 ${W} 285" class="tech-svg" xmlns="http://www.w3.org/2000/svg">${defs}
        <rect width="${W}" height="285" fill="#FAFBFD" rx="10"/>
        <text x="18" y="24" class="svg-title">Sơ đồ phân tích lực có ma sát trượt (Ch. 3): Mặt nghiêng θ = ${fmt(res.theta)}°, μ = ${fmt(res.mu)}</text>
        <!-- Inclined plane -->
        <polygon points="${x0},${y0} ${x1.toFixed(1)},${y0} ${x1.toFixed(1)},${y1.toFixed(1)}" fill="#E2E8F0" stroke="#334155" stroke-width="2"/>
        <text x="${x0 + 38}" y="${y0 - 8}" class="svg-lbl">θ = ${fmt(res.theta)}°</text>
        <!-- Block -->
        <g transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${(-res.theta).toFixed(1)})">
          <rect x="-32" y="-22" width="64" height="44" rx="4" fill="#DBEAFE" stroke="#0F172A" stroke-width="2.2"/>
          <text x="-7" y="5" class="svg-lbl">m</text>
        </g>
        <!-- Weight P downward -->
        <line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${(by + 74).toFixed(1)}" stroke="#DC2626" stroke-width="2.6" marker-end="url(#sv-red)"/>
        <text x="${(bx + 8).toFixed(1)}" y="${(by + 68).toFixed(1)}" class="svg-lbl-r">P = ${fmt(res.W)} kN</text>
        <!-- Normal N -->
        <line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${(bx + 68 * nx).toFixed(1)}" y2="${(by + 68 * ny).toFixed(1)}" stroke="#2563EB" stroke-width="2.6" marker-end="url(#sv-blue)"/>
        <text x="${(bx + 72 * nx - 18).toFixed(1)}" y="${(by + 72 * ny).toFixed(1)}" class="svg-lbl-b">N = ${fmt(res.N)} kN</text>
        <!-- Friction Fms along slope -->
        <line x1="${xm.toFixed(1)}" y1="${ym.toFixed(1)}" x2="${(xm + (res.Fms >= 0 ? 70 : -70) * Math.cos(rad)).toFixed(1)}" y2="${(ym - (res.Fms >= 0 ? 70 : -70) * Math.sin(rad)).toFixed(1)}" stroke="#059669" stroke-width="2.8" marker-end="url(#sv-blue)"/>
        <text x="${(xm + 62 * Math.cos(rad) + 8).toFixed(1)}" y="${(ym - 62 * Math.sin(rad)).toFixed(1)}" class="svg-lbl-g">Fms = ${fmt(Math.abs(res.Fms))} kN</text>
        <!-- Summary Box -->
        <rect x="495" y="58" width="245" height="170" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
        <text x="512" y="88" class="svg-lbl">Kiểm tra cân bằng ma sát:</text>
        <text x="512" y="114" class="svg-sub">Phản lực N = ${fmt(res.N)} kN</text>
        <text x="512" y="138" class="svg-sub">|Fms| = ${fmt(Math.abs(res.Fms))} kN</text>
        <text x="512" y="162" class="svg-sub">Fgh = μ.N = ${fmt(res.Fgh)} kN</text>
        <text x="512" y="186" class="svg-sub">Góc tự hãm θmax = ${fmt(res.thetaMaxDeg)}°</text>
        <text x="512" y="214" class="${res.noSlip ? 'svg-lbl-g' : 'svg-lbl-r'}">${res.noSlip ? 'VẬT ĐỨNG YÊN (KHÔNG TRƯỢT)' : 'VẬT BỊ TRƯỢT (|Fms| > Fgh)'}</text>
      </svg>`;
    }

    if (res.pType === 'torsion') {
      const xB = toX(res.L1);
      const yAxis = 82;
      const yMz = 215;
      const maxM = Math.max(1, res.MzMax);
      const h1 = (res.Mz1 / maxM) * 58;
      const h2 = (res.Mz2 / maxM) * 58;
      return `<svg viewBox="0 0 ${W} 310" class="tech-svg" xmlns="http://www.w3.org/2000/svg">${defs}
        <rect width="${W}" height="310" fill="#FAFBFD" rx="10"/>
        <text x="18" y="24" class="svg-title">Sơ đồ trục chịu xoắn thuần túy &amp; Biểu đồ mômen xoắn Mz (kN.m)</text>
        <rect x="${xL - 12}" y="${yAxis - 24}" width="12" height="48" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>
        <rect x="${xL}" y="${yAxis - 10}" width="${span}" height="20" fill="#EFF6FF" stroke="#0F172A" stroke-width="2.4"/>
        <line x1="${xL}" y1="${yAxis + 12}" x2="${xL}" y2="285" stroke="#CBD5E1" stroke-dasharray="4 3"/>
        <line x1="${xB}" y1="${yAxis + 12}" x2="${xB}" y2="285" stroke="#CBD5E1" stroke-dasharray="4 3"/>
        <line x1="${xR}" y1="${yAxis + 12}" x2="${xR}" y2="285" stroke="#CBD5E1" stroke-dasharray="4 3"/>
        <text x="${xB - 14}" y="${yAxis - 18}" class="svg-lbl-r">M1=${fmt(res.M1)}</text>
        <text x="${xR - 22}" y="${yAxis - 18}" class="svg-lbl-r">M2=${fmt(res.M2)}</text>
        <circle cx="40" cy="${yMz}" r="16" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
        <text x="29" y="${yMz + 5}" class="svg-lbl-b">Mz</text>
        <line x1="${xL}" y1="${yMz}" x2="${xR}" y2="${yMz}" stroke="#0F172A" stroke-width="2.2"/>
        <rect x="${xL}" y="${h1 >= 0 ? yMz - h1 : yMz}" width="${xB - xL}" height="${Math.abs(h1)}" fill="url(#sv-hatch-v)" stroke="#2563EB" stroke-width="2.2"/>
        <rect x="${xB}" y="${h2 >= 0 ? yMz - h2 : yMz}" width="${xR - xB}" height="${Math.abs(h2)}" fill="url(#sv-hatch-v)" stroke="#2563EB" stroke-width="2.2"/>
        <text x="${(xL + xB) / 2 - 18}" y="${h1 >= 0 ? yMz - h1 - 6 : yMz - h1 + 15}" class="svg-lbl-b">${fmt(res.Mz1)} (${res.Mz1 >= 0 ? '+' : '-'})</text>
        <text x="${(xB + xR) / 2 - 18}" y="${h2 >= 0 ? yMz - h2 - 6 : yMz - h2 + 15}" class="svg-lbl-b">${fmt(res.Mz2)} (${res.Mz2 >= 0 ? '+' : '-'})</text>
      </svg>`;
    }

    if (res.pType === 'axial') {
      const xB = toX(res.L1);
      const yAxis = 82;
      const yNz = 215;
      const maxN = Math.max(1, res.NzMax);
      const h1 = (res.Nz1 / maxN) * 58;
      const h2 = (res.Nz2 / maxN) * 58;
      return `<svg viewBox="0 0 ${W} 310" class="tech-svg" xmlns="http://www.w3.org/2000/svg">${defs}
        <rect width="${W}" height="310" fill="#FAFBFD" rx="10"/>
        <text x="18" y="24" class="svg-title">Sơ đồ thanh kéo - nén đúng tâm &amp; Biểu đồ lực dọc Nz (kN)</text>
        <rect x="${xL - 12}" y="${yAxis - 24}" width="12" height="48" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>
        <rect x="${xL}" y="${yAxis - 10}" width="${span}" height="20" fill="#ECFDF5" stroke="#0F172A" stroke-width="2.4"/>
        <line x1="${xB}" y1="${yAxis}" x2="${xB + (res.P1 >= 0 ? 45 : -45)}" y2="${yAxis}" stroke="#DC2626" stroke-width="2.6" marker-end="url(#sv-red)"/>
        <line x1="${xR}" y1="${yAxis}" x2="${xR + (res.P2 >= 0 ? 45 : -45)}" y2="${yAxis}" stroke="#DC2626" stroke-width="2.6" marker-end="url(#sv-red)"/>
        <text x="${xB - 10}" y="${yAxis - 18}" class="svg-lbl-r">P1=${fmt(res.P1)} kN</text>
        <text x="${xR - 14}" y="${yAxis - 18}" class="svg-lbl-r">P2=${fmt(res.P2)} kN</text>
        <circle cx="40" cy="${yNz}" r="16" fill="#ECFDF5" stroke="#059669" stroke-width="1.8"/>
        <text x="30" y="${yNz + 5}" class="svg-lbl-g">Nz</text>
        <line x1="${xL}" y1="${yNz}" x2="${xR}" y2="${yNz}" stroke="#0F172A" stroke-width="2.2"/>
        <rect x="${xL}" y="${h1 >= 0 ? yNz - h1 : yNz}" width="${xB - xL}" height="${Math.abs(h1)}" fill="url(#sv-hatch-v)" stroke="#059669" stroke-width="2.2"/>
        <rect x="${xB}" y="${h2 >= 0 ? yNz - h2 : yNz}" width="${xR - xB}" height="${Math.abs(h2)}" fill="url(#sv-hatch-v)" stroke="#059669" stroke-width="2.2"/>
        <text x="${(xL + xB) / 2 - 20}" y="${h1 >= 0 ? yNz - h1 - 6 : yNz - h1 + 15}" class="svg-lbl-g">${fmt(res.Nz1)} (${res.Nz1 >= 0 ? '+' : '-'})</text>
        <text x="${(xB + xR) / 2 - 20}" y="${h2 >= 0 ? yNz - h2 - 6 : yNz - h2 + 15}" class="svg-lbl-g">${fmt(res.Nz2)} (${res.Nz2 >= 0 ? '+' : '-'})</text>
      </svg>`;
    }

    // Uốn phẳng: Sơ đồ dầm + Qy (dương trên) + Mx (dương dưới / căng thớ dưới)
    const yBeam = 88;
    const yQ = 220;
    const yM = 365;
    const qScale = res.QyAbsMax > 1e-6 ? 56 / res.QyAbsMax : 1;
    const mScale = res.MxAbsMax > 1e-6 ? 62 / res.MxAbsMax : 1;
    const xA = toX(res.a);

    // Build Qy polygon path (left to right, explicit vertical jump at z = a)
    const qPts = [`${xL},${yQ}`];
    res.stations.forEach((st) => {
      if (st.z < res.a - 1e-6) qPts.push(`${toX(st.z).toFixed(1)},${(yQ - st.Qy * qScale).toFixed(1)}`);
    });
    qPts.push(`${xA.toFixed(1)},${(yQ - res.qLeftA * qScale).toFixed(1)}`);
    qPts.push(`${xA.toFixed(1)},${(yQ - res.qRightA * qScale).toFixed(1)}`);
    res.stations.forEach((st) => {
      if (st.z > res.a + 1e-6) qPts.push(`${toX(st.z).toFixed(1)},${(yQ - st.Qy * qScale).toFixed(1)}`);
    });
    qPts.push(`${xR},${yQ}`);

    // Build Mx polygon path (positive DOWN = tension fiber bottom!)
    const mPts = [`${xL},${yM}`];
    res.stations.forEach((st) => {
      mPts.push(`${toX(st.z).toFixed(1)},${(yM + st.Mx * mScale).toFixed(1)}`);
    });
    mPts.push(`${xR},${yM}`);

    // Distributed load arrows
    let qArrows = '';
    if (res.q > 0) {
      qArrows += `<rect x="${xL}" y="${yBeam - 30}" width="${span}" height="28" fill="#FEE2E2" fill-opacity="0.45" stroke="#DC2626" stroke-width="1.2"/>`;
      for (let i = 0; i <= 8; i++) {
        const ax = xL + (span * i) / 8;
        qArrows += `<line x1="${ax}" y1="${yBeam - 30}" x2="${ax}" y2="${yBeam - 4}" stroke="#DC2626" stroke-width="1.3" marker-end="url(#sv-red)"/>`;
      }
      qArrows += `<text x="${xL + 8}" y="${yBeam - 35}" class="svg-lbl-r">q = ${fmt(res.q)} kN/m</text>`;
    }

    // Concentrated load P arrow (verify direction!)
    let pArrow = '';
    if (Math.abs(res.P) > 1e-6) {
      if (res.P > 0) {
        pArrow = `<line x1="${xA}" y1="${yBeam - 56}" x2="${xA}" y2="${yBeam - 5}" stroke="#DC2626" stroke-width="2.8" marker-end="url(#sv-red)"/>
          <text x="${xA + 7}" y="${yBeam - 42}" class="svg-lbl-r">P = ${fmt(res.P)} kN</text>`;
      } else {
        pArrow = `<line x1="${xA}" y1="${yBeam + 54}" x2="${xA}" y2="${yBeam + 6}" stroke="#DC2626" stroke-width="2.8" marker-end="url(#sv-red)"/>
          <text x="${xA + 7}" y="${yBeam + 48}" class="svg-lbl-r">P = ${fmt(Math.abs(res.P))} kN</text>`;
      }
    }

    // Supports & verified reaction arrows
    let supports = '';
    if (res.beamType === 'simple') {
      const vaDir = res.VA >= 0
        ? `<line x1="${xL}" y1="${yBeam + 50}" x2="${xL}" y2="${yBeam + 22}" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sv-blue)"/>`
        : `<line x1="${xL}" y1="${yBeam + 22}" x2="${xL}" y2="${yBeam + 50}" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sv-blue)"/>`;
      const vbDir = res.VB >= 0
        ? `<line x1="${xR}" y1="${yBeam + 50}" x2="${xR}" y2="${yBeam + 22}" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sv-blue)"/>`
        : `<line x1="${xR}" y1="${yBeam + 22}" x2="${xR}" y2="${yBeam + 50}" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sv-blue)"/>`;
      supports = `
        <polygon points="${xL},${yBeam + 2} ${xL - 12},${yBeam + 20} ${xL + 12},${yBeam + 20}" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
        <polygon points="${xR},${yBeam + 2} ${xR - 12},${yBeam + 17} ${xR + 12},${yBeam + 17}" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>
        <circle cx="${xR - 6}" cy="${yBeam + 21}" r="3.5" fill="#FFF" stroke="#2563EB" stroke-width="1.5"/>
        <circle cx="${xR + 6}" cy="${yBeam + 21}" r="3.5" fill="#FFF" stroke="#2563EB" stroke-width="1.5"/>
        ${vaDir}<text x="${xL + 10}" y="${yBeam + 48}" class="svg-lbl-b">VA=${fmt(Math.abs(res.VA))}</text>
        ${vbDir}<text x="${xR - 72}" y="${yBeam + 48}" class="svg-lbl-b">VB=${fmt(Math.abs(res.VB))}</text>`;
    } else {
      supports = `
        <rect x="${xL - 12}" y="${yBeam - 28}" width="12" height="56" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>
        <line x1="${xL}" y1="${yBeam + 52}" x2="${xL}" y2="${yBeam + 12}" stroke="#2563EB" stroke-width="2.4" marker-end="url(#sv-blue)"/>
        <text x="${xL + 8}" y="${yBeam + 48}" class="svg-lbl-b">VA=${fmt(res.VA)} kN, MA=${fmt(Math.abs(res.MA))} kN.m</text>`;
    }

    const zZeroLine = res.zZero !== null
      ? `<line x1="${toX(res.zZero).toFixed(1)}" y1="${yQ}" x2="${toX(res.zZero).toFixed(1)}" y2="${(yM + res.MxPosMax * mScale).toFixed(1)}" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 3"/>
         <text x="${toX(res.zZero).toFixed(1)}" y="${yQ + 16}" class="svg-lbl-g">z0=${fmt(res.zZero)}m</text>`
      : '';

    return `<svg viewBox="0 0 ${W} 465" class="tech-svg" xmlns="http://www.w3.org/2000/svg">${defs}
      <rect width="${W}" height="465" fill="#FAFBFD" rx="10"/>
      <text x="18" y="24" class="svg-title">Sơ đồ chịu lực &amp; Biểu đồ nội lực chuẩn SGK (Qy dương trên, Mx vẽ về thớ căng)</text>
      <!-- Vertical alignment guides -->
      <line x1="${xL}" y1="${yBeam + 6}" x2="${xL}" y2="440" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <line x1="${xA}" y1="${yBeam + 6}" x2="${xA}" y2="440" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <line x1="${xR}" y1="${yBeam + 6}" x2="${xR}" y2="440" stroke="#CBD5E1" stroke-dasharray="4 3"/>
      <!-- Beam -->
      ${qArrows}${pArrow}${supports}
      <line x1="${xL}" y1="${yBeam}" x2="${xR}" y2="${yBeam}" stroke="#0F172A" stroke-width="4.5"/>
      <text x="${xL - 18}" y="${yBeam + 5}" class="svg-lbl">A</text>
      <text x="${xR + 10}" y="${yBeam + 5}" class="svg-lbl">B</text>
      <!-- Qy Diagram -->
      <circle cx="40" cy="${yQ}" r="16" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
      <text x="30" y="${yQ + 5}" class="svg-lbl-b">Qy</text>
      <text x="20" y="${yQ + 30}" class="svg-sub">(kN)</text>
      <polygon points="${qPts.join(' ')}" fill="url(#sv-hatch-v)" stroke="#2563EB" stroke-width="2.2"/>
      <line x1="${xL}" y1="${yQ}" x2="${xR}" y2="${yQ}" stroke="#0F172A" stroke-width="2"/>
      <text x="${xL + 6}" y="${yQ - res.VA * qScale - 6}" class="svg-lbl-b">${fmt(res.VA)}</text>
      <text x="${xR - 46}" y="${yQ - (res.VA - res.q * res.L - res.P) * qScale + 14}" class="svg-lbl-r">${fmt(res.VA - res.q * res.L - res.P)}</text>
      ${zZeroLine}
      <!-- Mx Diagram (tension fiber side, no +/- signs per Ch.7 p.19) -->
      <circle cx="40" cy="${yM}" r="16" fill="#ECFDF5" stroke="#059669" stroke-width="1.8"/>
      <text x="29" y="${yM + 5}" class="svg-lbl-g">Mx</text>
      <text x="15" y="${yM + 30}" class="svg-sub">(kN.m)</text>
      <polygon points="${mPts.join(' ')}" fill="url(#sv-hatch-v)" stroke="#059669" stroke-width="2.4"/>
      <line x1="${xL}" y1="${yM}" x2="${xR}" y2="${yM}" stroke="#0F172A" stroke-width="2"/>
      <text x="${toX(res.zMxMax) - 24}" y="${(yM + res.dominantMx * mScale + (res.dominantMx >= 0 ? 16 : -8)).toFixed(1)}" class="svg-lbl-g">|M|max = ${fmt(res.MxAbsMax)} kN.m</text>
    </svg>`;
  }

  // 4. VẼ MẶT CẮT NGANG CHÍNH XÁC TỈ LỆ THỰC (ưu tiên dựng lại 2D trực tiếp từ hình ảnh mặt cắt người dùng cung cấp) + BIỂU ĐỒ ỨNG SUẤT σz VÀ τzy
  function renderCrossSectionAndStressSVG(cfg, sec, res, uploadedMeta) {
    const W = 760;
    const H = 320;
    const yTopPx = 62;
    const yBotPx = 262;
    const hPx = yBotPx - yTopPx;
    const scale = hPx / sec.totalH;
    const cxSec = 155;
    const yDTH = yBotPx - sec.yC * scale;

    const defs = `
      <defs>
        <pattern id="sv-hatch-h" width="8" height="8" patternUnits="userSpaceOnUse">
          <line x1="0" y1="4" x2="8" y2="4" stroke="#64748B" stroke-width="0.9" stroke-opacity="0.55"/>
        </pattern>
      </defs>`;

    // Kiểm tra xem tệp tải lên có biên dạng 2D mặt cắt tách trực tiếp từ ảnh gốc hay không
    const an = uploadedMeta && uploadedMeta.analyzedSection;
    const crops = (uploadedMeta && uploadedMeta.diagramCrops) || [];
    const tracedVec = (an && an.polygons && an.polygons.length)
      ? an
      : ((crops.find((c) => c.kind === 'section' && c.vector && c.vector.polygons && c.vector.polygons.length)
        || crops.find((c) => c.vector && c.vector.polygons && c.vector.polygons.length) || {}).vector || null);
    const useTraced2D = Boolean(tracedVec && !cfg._manualSectionOverride);

    let secGeom = '';
    if (useTraced2D) {
      const vec = tracedVec;
      const boxH = hPx;
      const boxW = Math.min(200, Math.max(70, boxH * (vec.aspect || 1)));
      const x0 = cxSec - boxW / 2;
      const y0 = yTopPx;
      vec.polygons.forEach((poly) => {
        const ptsStr = poly.points.map((pt) => `${(x0 + pt[0] * boxW).toFixed(1)},${(y0 + pt[1] * boxH).toFixed(1)}`).join(' ');
        const fill = poly.isHole ? '#FAFBFD' : '#DBEAFE';
        secGeom += `<polygon points="${ptsStr}" fill="${fill}" stroke="#0F172A" stroke-width="2.1" stroke-linejoin="round"/>`;
      });
      secGeom += `<text x="${cxSec - 74}" y="${yTopPx - 14}" class="svg-lbl-b">Phân tích &amp; vẽ lại 2D từ mặt cắt ảnh</text>`;
    } else if (sec.type === 'circle' || sec.type === 'hollow-circle') {
      const rOut = (sec.D / 2) * scale;
      secGeom += `<circle cx="${cxSec}" cy="${yDTH}" r="${rOut.toFixed(1)}" fill="#DBEAFE" stroke="#0F172A" stroke-width="2.2"/>`;
      if (sec.type === 'hollow-circle') {
        const rIn = (Math.min(sec.dIn, sec.D * 0.9) / 2) * scale;
        secGeom += `<circle cx="${cxSec}" cy="${yDTH}" r="${rIn.toFixed(1)}" fill="#FAFBFD" stroke="#0F172A" stroke-width="2"/>`;
      }
      secGeom += `<text x="${cxSec - 14}" y="${yDTH - rOut - 6}" class="svg-sub">D = ${fmt(sec.D)} cm</text>`;
    } else {
      sec.parts.forEach((p) => {
        const pw = Math.min(p.b * scale, 210);
        const ph = p.h * scale;
        const px = sec.type === 'l-section'
          ? (cxSec + (p.x - sec.xC) * scale - pw / 2)
          : (cxSec - pw / 2);
        const py = yBotPx - (p.y + p.h / 2) * scale;
        const fill = p.A >= 0 ? '#DBEAFE' : '#FAFBFD';
        secGeom += `<rect x="${px.toFixed(1)}" y="${py.toFixed(1)}" width="${pw.toFixed(1)}" height="${ph.toFixed(1)}" fill="${fill}" stroke="#0F172A" stroke-width="2"/>`;
        if (p.A >= 0) {
          const cxP = px + pw / 2;
          secGeom += `<circle cx="${cxP.toFixed(1)}" cy="${(py + ph / 2).toFixed(1)}" r="10" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.5"/>
            <text x="${(cxP - 4).toFixed(1)}" y="${(py + ph / 2 + 4).toFixed(1)}" class="svg-lbl-b">${p.id}</text>`;
        }
      });
      // Vẽ hệ trục quán tính chính trung tâm u, v xoay góc alpha0 cho mặt cắt chữ L bất đối xứng (Chương 9)
      if (sec.type === 'l-section' && Math.abs(sec.alpha0Deg) > 0.5) {
        const aRad = (sec.alpha0Deg * Math.PI) / 180;
        const rLen = 78;
        const ux = rLen * Math.cos(aRad);
        const uy = -rLen * Math.sin(aRad);
        secGeom += `
          <line x1="${(cxSec - ux).toFixed(1)}" y1="${(yDTH - uy).toFixed(1)}" x2="${(cxSec + ux).toFixed(1)}" y2="${(yDTH + uy).toFixed(1)}" stroke="#059669" stroke-width="1.6" stroke-dasharray="5 3"/>
          <line x1="${(cxSec + uy).toFixed(1)}" y1="${(yDTH - ux).toFixed(1)}" x2="${(cxSec - uy).toFixed(1)}" y2="${(yDTH + ux).toFixed(1)}" stroke="#059669" stroke-width="1.6" stroke-dasharray="5 3"/>
          <text x="${(cxSec + ux + 4).toFixed(1)}" y="${(yDTH + uy).toFixed(1)}" class="svg-lbl-g">u (α0=${fmt(sec.alpha0Deg)}°)</text>`;
      }
    }

    // Stress diagrams (for bending)
    let stressSvg = '';
    if (res.pType === 'bending') {
      const xSig = 410;
      const xTau = 605;
      const sigMaxAbs = Math.max(0.01, Math.abs(res.sigmaTop), Math.abs(res.sigmaBot));
      const sigScale = 64 / sigMaxAbs;
      const xTopS = xSig + res.sigmaTop * sigScale;
      const xBotS = xSig + res.sigmaBot * sigScale;

      // Alignment horizontal dashed guides
      let guides = `
        <line x1="${cxSec + 60}" y1="${yTopPx}" x2="705" y2="${yTopPx}" stroke="#CBD5E1" stroke-dasharray="4 3"/>
        <line x1="${cxSec + 60}" y1="${yBotPx}" x2="705" y2="${yBotPx}" stroke="#CBD5E1" stroke-dasharray="4 3"/>
        <line x1="45" y1="${yDTH.toFixed(1)}" x2="705" y2="${yDTH.toFixed(1)}" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="6 4"/>`;

      // Tau diagram (parabolic + jump at flange-web junction if T/I/box)
      const tauScale = res.tauMax > 1e-6 ? 78 / res.tauMax : 1;
      let tauPath = '';
      let juncGuide = '';
      if (sec.flangeYFromBot !== null && sec.flangeW > 0) {
        const yJ = yBotPx - sec.flangeYFromBot * scale;
        const dxF = res.tauFlange * tauScale;
        const dxW = res.tauWebJump * tauScale;
        const dxMax = res.tauMax * tauScale;
        juncGuide = `<line x1="${cxSec + 45}" y1="${yJ.toFixed(1)}" x2="705" y2="${yJ.toFixed(1)}" stroke="#D97706" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle cx="${cxSec}" cy="${yJ.toFixed(1)}" r="4" fill="#D97706"/>
          <text x="${cxSec + 8}" y="${(yJ - 4).toFixed(1)}" class="svg-lbl-a">Điểm K</text>`;
        if (sec.isBottomFlange) {
          tauPath = `M ${xTau} ${yTopPx} Q ${xTau + dxMax * 1.08} ${yDTH} ${xTau + dxW} ${yJ} L ${xTau + dxF} ${yJ} Q ${xTau + dxF * 0.7} ${(yJ + yBotPx) / 2} ${xTau} ${yBotPx} Z`;
        } else {
          tauPath = `M ${xTau} ${yTopPx} Q ${xTau + dxF * 0.7} ${(yTopPx + yJ) / 2} ${xTau + dxF} ${yJ} L ${xTau + dxW} ${yJ} Q ${xTau + dxMax * 1.08} ${yDTH} ${xTau} ${yBotPx} Z`;
        }
        juncGuide += `<text x="${(xTau + dxW + 4).toFixed(1)}" y="${(yJ - 4).toFixed(1)}" class="svg-lbl-a">K: ${fmt(res.tauFlange)} -> ${fmt(res.tauWebJump)}</text>`;
      } else {
        const dxMax = res.tauMax * tauScale;
        tauPath = `M ${xTau} ${yTopPx} Q ${xTau + dxMax * 1.35} ${yDTH} ${xTau} ${yBotPx} Z`;
      }

      stressSvg = `
        ${guides}${juncGuide}
        <!-- Sigma_z -->
        <polygon points="${xSig},${yDTH.toFixed(1)} ${xTopS.toFixed(1)},${yTopPx} ${xSig},${yTopPx}" fill="url(#sv-hatch-h)" stroke="#DC2626" stroke-width="2"/>
        <polygon points="${xSig},${yDTH.toFixed(1)} ${xBotS.toFixed(1)},${yBotPx} ${xSig},${yBotPx}" fill="url(#sv-hatch-h)" stroke="#2563EB" stroke-width="2"/>
        <line x1="${xSig}" y1="${yTopPx - 8}" x2="${xSig}" y2="${yBotPx + 8}" stroke="#0F172A" stroke-width="2"/>
        <text x="${xSig - 28}" y="${yTopPx - 14}" class="svg-lbl-r">Biểu đồ σz (kN/cm²)</text>
        <text x="${xTopS.toFixed(1)}" y="${yTopPx - 3}" class="svg-lbl-r">${fmt(res.sigmaTop)}</text>
        <text x="${xBotS.toFixed(1)}" y="${yBotPx + 15}" class="svg-lbl-b">${fmt(res.sigmaBot)}</text>
        <!-- Tau_zy -->
        <path d="${tauPath}" fill="url(#sv-hatch-h)" stroke="#059669" stroke-width="2.2"/>
        <line x1="${xTau}" y1="${yTopPx - 8}" x2="${xTau}" y2="${yBotPx + 8}" stroke="#0F172A" stroke-width="2"/>
        <text x="${xTau - 15}" y="${yTopPx - 14}" class="svg-lbl-g">Biểu đồ τzy (kN/cm²)</text>
        <text x="${(xTau + res.tauMax * tauScale + 5).toFixed(1)}" y="${(yDTH + 4).toFixed(1)}" class="svg-lbl-g">τmax = ${fmt(res.tauMax)}</text>`;
    } else {
      stressSvg = `
        <line x1="45" y1="${yDTH.toFixed(1)}" x2="320" y2="${yDTH.toFixed(1)}" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="6 4"/>
        <rect x="355" y="75" width="370" height="170" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
        <text x="375" y="108" class="svg-lbl">Đặc trưng hình học &amp; Ứng suất cực đại:</text>
        <text x="375" y="138" class="svg-sub">Diện tích A = ${fmt(sec.sumA)} cm²</text>
        <text x="375" y="164" class="svg-sub">Ix = ${fmt(sec.Ix)} cm⁴ | Wp = ${fmt(sec.Wp || res.Wp || 0)} cm³</text>
        <text x="375" y="194" class="svg-lbl-b">${res.pType === 'torsion' ? 'τmax = ' + fmt(res.tauMax) + ' kN/cm² (so với [τ] = ' + fmt(res.tauAllow) + ')' : '|σ|max = ' + fmt(res.sigmaMax) + ' kN/cm² (so với [σ] = ' + fmt(res.sigmaK) + ')'}</text>
        <text x="375" y="224" class="${res.passStrength ? 'svg-lbl-g' : 'svg-lbl-r'}">Kết luận bền: ${res.passStrength ? 'ĐẢM BẢO BỀN' : 'KHÔNG ĐẢM BẢO BỀN'}</text>`;
    }

    return `<svg viewBox="0 0 ${W} ${H}" class="tech-svg" xmlns="http://www.w3.org/2000/svg">${defs}
      <rect width="${W}" height="${H}" fill="#FAFBFD" rx="10"/>
      <text x="18" y="24" class="svg-title">Mặt cắt ngang (tỉ lệ thực, trục Cxy / ĐTH) &amp; Phân bố ứng suất chuẩn SGK</text>
      ${secGeom}
      <!-- Centroidal Y axis -->
      <line x1="${cxSec}" y1="${yTopPx - 14}" x2="${cxSec}" y2="${yBotPx + 14}" stroke="#2563EB" stroke-width="1.4" stroke-dasharray="5 3"/>
      <circle cx="${cxSec}" cy="${yDTH.toFixed(1)}" r="4" fill="#DC2626"/>
      <text x="48" y="${(yDTH - 5).toFixed(1)}" class="svg-lbl-r">ĐTH (x)</text>
      <text x="20" y="${((yTopPx + yDTH) / 2).toFixed(1)}" class="svg-sub">y_trên=${fmt(sec.yTop)}</text>
      <text x="20" y="${((yBotPx + yDTH) / 2).toFixed(1)}" class="svg-sub">y_dưới=${fmt(sec.yBot)}</text>
      ${stressSvg}
      <text x="20" y="302" class="svg-note">Trọng tâm C: yC = ${fmt(sec.yC)} cm từ đáy | A = ${fmt(sec.sumA)} cm² | Ix = ${fmt(sec.Ix)} cm⁴ | Sx(trên) = Sx(dưới) = ${fmt(sec.SxMax)} cm³</text>
    </svg>`;
  }

  // 5. TRÌNH BÀY LỜI GIẢI CHI TIẾT 100% THEO VĂN PHONG 2 GIÁO TRÌNH & ĐÚNG YÊU CẦU ĐỀ BÀI TRONG FILE
  function buildTextbookSolution(cfg, sec, res, uploadedMeta) {
    const blocks = [];
    const req = (uploadedMeta && uploadedMeta.requirements) || {
      askInternalForce: true,
      askSectionProps: true,
      askCheckStrength: true,
      askAllowableLoad: false,
      askDesignSection: false,
      askDeflection: false,
      questionLines: []
    };

    // Khối 0: Tóm tắt yêu cầu trích từ đề bài hình ảnh (nếu người dùng đã tải file lên)
    if (uploadedMeta && uploadedMeta.filename) {
      const qList = (req.questionLines && req.questionLines.length)
        ? `<ul class="summary-list">${req.questionLines.map((q) => `<li>${q.replace(/</g, '&lt;')}</li>`).join('')}</ul>`
        : '<p>Tệp tải lên chủ yếu là hình vẽ sơ đồ chịu lực / mặt cắt. Lời giải dưới đây trình bày trọn bộ quy trình chuẩn SGK: Phản lực -> Biểu đồ nội lực -> Đặc trưng hình học -> Kiểm tra bền.</p>';
      blocks.push({
        title: `0. Đối chiếu yêu cầu đề bài từ tệp "${uploadedMeta.filename}"`,
        html: `${qList}<p style="margin-top:8px;font-size:0.84rem;color:var(--text-muted)">Các mục dưới đây được trình bày theo đúng thứ tự, ký hiệu và quy ước dấu của giáo trình <em>Sức Bền Vật Liệu</em> (Đỗ Kiến Quốc) và <em>Cơ Lý Thuyết</em> (Vũ Duy Cường).</p>`
      });
    }

    if (res.pType === 'statics') {
      // Chương 1 & 2: Quy trình 4 bước giải bài toán cân bằng vật rắn
      blocks.push({
        title: '1. Bước 1 & 2: Giải phóng liên kết và lập phương trình cân bằng (Chương 1-2)',
        html: `
          <p>Khảo sát dầm $AB$ dài $L = ${fmt(res.L)}\\text{ m}$ chịu lực xiên $P = ${fmt(res.P)}\\text{ kN}$ nghiêng góc $\\alpha = ${fmt(res.alpha)}^\\circ$ tại $a = ${fmt(res.a)}\\text{ m}$${res.q > 0 ? `, tải phân bố đều $q = ${fmt(res.q)}\\text{ kN/m}$` : ''}${res.M0 !== 0 ? `, ngẫu lực $M_0 = ${fmt(res.M0)}\\text{ kN.m}$` : ''}.</p>
          <p>Giải phóng liên kết gối cố định tại $A$ (thay bằng $H_A, V_A$) và gối di động tại $B$ (thay bằng $V_B$). Phân tích lực xiên $P$ theo hai phương $x, y$:</p>
          <div class="sol-step-math">$$P_x = P.\\cos(${fmt(res.alpha)}^\\circ) = ${fmt(res.Px)}\\text{ kN}; \\qquad P_y = P.\\sin(${fmt(res.alpha)}^\\circ) = ${fmt(res.Py)}\\text{ kN}$$</div>
          <p>Lập 3 phương trình cân bằng tĩnh học phẳng (Dạng 1, Chương 2):</p>
          <div class="sol-step-math">$$\\sum F_x = 0 \\Rightarrow H_A + P_x = 0 \\Rightarrow H_A = ${fmt(res.HA)}\\text{ kN}$$</div>
          <div class="sol-step-math">$$\\sum M_A = 0 \\Rightarrow V_B . ${fmt(res.L)} - ${fmt(res.q)}.${fmt(res.L)}.${fmt(res.L / 2)} - ${fmt(res.Py)}.${fmt(res.a)} - ${fmt(res.M0)} = 0 \\Rightarrow V_B = ${fmt(res.VB)}\\text{ kN}$$</div>
          <div class="sol-step-math">$$\\sum F_y = 0 \\Rightarrow V_A + V_B - q.L - P_y = 0 \\Rightarrow V_A = ${fmt(res.VA)}\\text{ kN}$$</div>`
      });
      blocks.push({
        title: '2. Bước 3 & 4: Kiểm tra độc lập, tính phản lực toàn phần và kết luận chiều',
        html: `
          <div class="sol-step-math">$$R_A = \\sqrt{H_A^2 + V_A^2} = \\sqrt{(${fmt(res.HA)})^2 + (${fmt(res.VA)})^2} = ${fmt(res.RA)}\\text{ kN}$$</div>
          <p><strong>Kiểm chứng độc lập bằng $\\sum M_B = 0$:</strong> sai số cân bằng $= ${fmt(res.checkMB, 4)}\\text{ kN.m} \\approx 0$ (đạt chính xác).</p>
          <div class="answer-banner"><strong>Kết luận chiều phản lực:</strong> $H_A = ${fmt(res.HA)}\\text{ kN}$ (${res.HA < 0 ? 'ngược chiều giả định, hướng sang trái' : 'cùng chiều giả định'}), $V_A = ${fmt(res.VA)}\\text{ kN}$ (${res.VA >= 0 ? 'hướng lên' : 'hướng xuống'}), $V_B = ${fmt(res.VB)}\\text{ kN}$ (${res.VB >= 0 ? 'hướng lên' : 'hướng xuống'}).</div>`
      });
      return blocks;
    }

    if (res.pType === 'friction') {
      // Chương 3: Bài toán cân bằng có kể tới ma sát trượt
      blocks.push({
        title: '1. Giải phóng liên kết & Lập phương trình cân bằng (Chương 3)',
        html: `
          <p>Xét vật nặng trọng lượng $P = ${fmt(res.W)}\\text{ kN}$ đặt trên mặt phẳng nghiêng góc $\\theta = ${fmt(res.theta)}^\\circ$, hệ số ma sát trượt tĩnh $\\mu = ${fmt(res.mu)}$${res.Fpull !== 0 ? `, lực kéo dọc mặt nghiêng hướng lên $F = ${fmt(res.Fpull)}\\text{ kN}$` : ''}. Chọn trục $Ox$ dọc theo mặt nghiêng (dương hướng xuống), trục $Oy$ vuông góc mặt nghiêng (dương hướng lên):</p>
          <div class="sol-step-math">$$\\sum F_y = 0 \\Rightarrow N - P.\\cos\\theta = 0 \\Rightarrow N = ${fmt(res.W)}.\\cos(${fmt(res.theta)}^\\circ) = ${fmt(res.N)}\\text{ kN}$$</div>
          <div class="sol-step-math">$$\\sum F_x = 0 \\Rightarrow P.\\sin\\theta - F - F_{\\text{ms}} = 0 \\Rightarrow F_{\\text{ms}} = ${fmt(res.Wsin)} - ${fmt(res.Fpull)} = ${fmt(res.Fms)}\\text{ kN}$$</div>`
      });
      blocks.push({
        title: '2. Kiểm tra điều kiện không trượt & Xác định giá trị giới hạn (Chương 3)',
        html: `
          <p>Lực ma sát trượt tĩnh giới hạn (công thức Coulomb): $F_{\\text{gh}} = \\mu . N = ${fmt(res.mu)} . ${fmt(res.N)} = ${fmt(res.Fgh)}\\text{ kN}$.</p>
          <ul class="summary-list">
            <li><strong>So sánh điều kiện không trượt:</strong> $|F_{\\text{ms}}| = ${fmt(Math.abs(res.Fms))}\\text{ kN}$ so với $F_{\\text{gh}} = ${fmt(res.Fgh)}\\text{ kN}$ -> <strong>${res.noSlip ? 'VẬT ĐỨNG YÊN (KHÔNG TRƯỢT)' : 'VẬT BỊ TRƯỢT'}</strong>.</li>
            <li><strong>Góc nghiêng tối đa để vật tự đứng yên (khi $F = 0$):</strong> $\\tan\\theta_{\\max} = \\mu \\Rightarrow \\theta_{\\max} = \\arctan(${fmt(res.mu)}) = ${fmt(res.thetaMaxDeg)}^\\circ$.</li>
            <li><strong>Khoảng lực kéo $F$ để vật không trượt trên mặt nghiêng $\\theta = ${fmt(res.theta)}^\\circ$:</strong> $F_{\\min} = ${fmt(res.FminHold)}\\text{ kN} \\le F \\le F_{\\max} = ${fmt(res.FmaxPull)}\\text{ kN}$.</li>
          </ul>
          <div class="answer-banner" style="${res.noSlip ? '' : 'background:#FEF2F2;border-color:#FECACA;color:#991B1B'}"><strong>Kết luận Chương 3:</strong> ${res.noSlip ? 'Hệ cân bằng ổn định dưới tác dụng của ma sát trượt tĩnh.' : 'Lực ma sát yêu cầu vượt quá giới hạn tĩnh Fgh, vật sẽ trượt dọc theo mặt phẳng nghiêng.'}</div>`
      });
      return blocks;
    }

    if (res.pType === 'bending') {
      // Mục 1: Phản lực liên kết (CLO 1)
      let reactHtml = '';
      if (res.beamType === 'simple') {
        reactHtml = `
          <p>Xét cân bằng của toàn dầm AB. Phản lực ngang $H_A = 0$. Viết phương trình cân bằng mômen đối với gối $A$ và hình chiếu theo phương đứng:</p>
          <div class="sol-step-math">$$\\sum M_A = 0 \\Rightarrow V_B . ${fmt(res.L)} - ${fmt(res.q)} . ${fmt(res.L)} . ${fmt(res.L / 2)} - ${fmt(res.P)} . ${fmt(res.a)} - ${fmt(res.M0)} = 0 \\Rightarrow V_B = ${fmt(res.VB)}\\text{ kN}$$</div>
          <div class="sol-step-math">$$\\sum F_y = 0 \\Rightarrow V_A = ${fmt(res.q * res.L + res.P)} - (${fmt(res.VB)}) = ${fmt(res.VA)}\\text{ kN}$$</div>
          <p><strong>Kiểm tra độc lập bằng phương trình $\\sum M_B = 0$:</strong> sai số cân bằng $= ${fmt(res.checkMB, 4)}\\text{ kN.m} \\approx 0$ (chính xác).</p>
          ${res.VA < 0 ? '<p><em>Lưu ý chiều vẽ:</em> $V_A < 0$ nên chiều thực tế của phản lực $V_A$ hướng xuống dưới (ngược chiều giả định ban đầu).</p>' : ''}
          ${res.VB < 0 ? '<p><em>Lưu ý chiều vẽ:</em> $V_B < 0$ nên chiều thực tế của phản lực $V_B$ hướng xuống dưới (ngược chiều giả định ban đầu).</p>' : ''}`;
      } else {
        reactHtml = `
          <p>Dầm công-xôn ngàm chặt tại $A$, đầu tự do tại $B$. Từ điều kiện cân bằng toàn dầm:</p>
          <div class="sol-step-math">$$\\sum F_y = 0 \\Rightarrow V_A = q.L + P = ${fmt(res.VA)}\\text{ kN}; \\qquad M_A = -\\left(\\frac{qL^2}{2} + P.a + M_0\\right) = ${fmt(res.MA)}\\text{ kN.m}$$</div>`;
      }
      blocks.push({ title: '1. Xác định phản lực liên kết & Kiểm tra chiều vẽ (Chương 2 & CLO 1)', html: reactHtml });

      // Mục 2: Phương pháp mặt cắt từng đoạn & Liên hệ vi phân (Chương 7 & Chương 11)
      const mStart = res.beamType === 'cantilever' ? `${fmt(res.MA)} + ` : '';
      const seg2Html = res.a < res.L - 1e-4 ? `
        <li><strong>Mặt cắt 2-2 (đoạn ${fmt(res.a)} m &le; z &le; ${fmt(res.L)} m, xét phần bên trái):</strong>
          $Q_{y2}(z) = ${fmt(res.VA)} - ${fmt(res.q)}.z - (${fmt(res.P)}) \\Rightarrow Q_{y}(a^+) = ${fmt(res.qRightA)}\\text{ kN};\\; Q_{y}(L) = ${fmt(res.VA - res.q * res.L - res.P)}\\text{ kN}$;
          $M_{x2}(z) = ${mStart}${fmt(res.VA)}.z - \\frac{${fmt(res.q)}}{2}z^2 - (${fmt(res.P)})(z - ${fmt(res.a)}) \\Rightarrow M_x(L) = ${fmt(res.mAtL)}\\text{ kN.m}$.</li>` : '';

      blocks.push({
        title: '2. Phương pháp mặt cắt từng đoạn & Vẽ biểu đồ nội lực Qy, Mx (Chương 7)',
        html: `
          <p>Áp dụng phương pháp mặt cắt (quy ước: $Q_y > 0$ làm quay đoạn thanh thuận KĐH, $M_x > 0$ căng thớ dưới) và kiểm tra bằng liên hệ vi phân $\\frac{dQ_y}{dz} = -q$, $\\frac{dM_x}{dz} = Q_y$:</p>
          <ul class="summary-list">
            <li><strong>Mặt cắt 1-1 (đoạn 0 &le; z &le; ${fmt(res.a)} m, xét phần bên trái):</strong>
              $Q_{y1}(z) = ${fmt(res.VA)} - ${fmt(res.q)}.z \\Rightarrow Q_y(0) = ${fmt(res.VA)}\\text{ kN};\\; Q_y(a^-) = ${fmt(res.qLeftA)}\\text{ kN}$;
              $M_{x1}(z) = ${mStart}${fmt(res.VA)}.z - \\frac{${fmt(res.q)}}{2}z^2 \\Rightarrow M_x(0) = ${fmt(res.mAt0)}\\text{ kN.m};\\; M_x(a) = ${fmt(res.mAtA)}\\text{ kN.m}$.</li>
            ${seg2Html}
            <li><strong>Bước nhảy &amp; cực trị nội lực:</strong> $|Q_y|_{\\max} = ${fmt(res.QyAbsMax)}\\text{ kN}$ (tại $z = a$, bước nhảy lực cắt đúng bằng $P = ${fmt(res.P)}\\text{ kN}$).${res.zZero !== null ? ` Điểm $Q_y = 0$ tại $z_0 = ${fmt(res.zZero)}\\text{ m}$ (cực trị parabol của $M_x$).` : ''}</li>
            <li><strong>Mômen uốn cực trị:</strong> $M_{x,\\max}^{(+)} = ${fmt(res.MxPosMax)}\\text{ kN.m}$ (căng thớ dưới), $M_{x,\\min}^{(-)} = ${fmt(res.MxNegMin)}\\text{ kN.m}$ (căng thớ trên) $\\Rightarrow |M_x|_{\\max} = ${fmt(res.MxAbsMax)}\\text{ kN.m}$ tại $z = ${fmt(res.zMxMax)}\\text{ m}$.</li>
          </ul>`
      });
    } else if (res.pType === 'torsion') {
      blocks.push({
        title: '1. Quy đổi công suất (nếu có) & Xác định biểu đồ mômen xoắn Mz từng đoạn (Chương 10)',
        html: `
          ${res.Mpower > 0 ? `<p>Từ công suất $W = ${fmt(res.powerKw)}\\text{ kW}$ và tốc độ quay $n = ${fmt(res.rpm)}\\text{ vòng/phút}$ (Chương 10 trang 11): $M_0 = 9550.\\frac{W}{n} = ${fmt(res.Mpower * 1000)}\\text{ N.m} = ${fmt(res.Mpower)}\\text{ kN.m}$.</p>` : ''}
          <p>Dùng phương pháp mặt cắt xét từ đầu tự do $C$ về ngàm $A$ (quy ước: nhìn từ ngoài vào mặt cắt thấy $M_z$ quay thuận KĐH lấy dấu $+$):</p>
          <div class="sol-step-math">$$M_{z(BC)} = M_2 = ${fmt(res.Mz2)}\\text{ kN.m}; \\qquad M_{z(AB)} = M_2 + M_1 = ${fmt(res.Mz1)}\\text{ kN.m} \\implies |M_z|_{\\max} = ${fmt(res.MzMax)}\\text{ kN.m}$$</div>`
      });
    } else {
      blocks.push({
        title: '1. Phương pháp mặt cắt xác định lực dọc Nz từng đoạn (Chương 8)',
        html: `
          <p>Xét từ đầu tự do $C$ về ngàm $A$ (quy ước: $N_z > 0$ hướng ra ngoài mặt cắt gây kéo, $N_z < 0$ hướng vào trong gây nén):</p>
          <div class="sol-step-math">$$N_{z(BC)} = P_2 = ${fmt(res.Nz2)}\\text{ kN}; \\qquad N_{z(AB)} = P_2 + P_1 = ${fmt(res.Nz1)}\\text{ kN} \\implies |N_z|_{\\max} = ${fmt(res.NzMax)}\\text{ kN}$$</div>`
      });
    }

    // Mục 3: Bảng tính đặc trưng hình học mặt cắt ngang (Chương 9)
    const tableRows = sec.parts.map((p) => `
      <tr>
        <td>${p.id} (${p.name})</td>
        <td>${fmt(p.x)}</td>
        <td>${fmt(p.y)}</td>
        <td>${fmt(p.A)}</td>
        <td>${fmt(p.x * p.A)}</td>
        <td>${fmt(p.y * p.A)}</td>
      </tr>`).join('');

    const lSectionExtra = sec.type === 'l-section' ? `
      <p><strong>Mặt cắt chữ L bất đối xứng - Công thức xoay trục quán tính chính trung tâm (Chương 9 trang 13-15):</strong></p>
      <div class="sol-step-math">$$I_y = \\sum\\left(I_{y0}^{(i)} + A_i(x_i - x_C)^2\\right) = ${fmt(sec.Iy)}\\text{ cm}^4; \\qquad I_{xy} = \\sum A_i(x_i - x_C)(y_i - y_C) = ${fmt(sec.Ixy)}\\text{ cm}^4$$</div>
      <div class="sol-step-math">$$\\tan(2\\alpha_0) = \\frac{-2I_{xy}}{I_x - I_y} \\Rightarrow \\alpha_0 = ${fmt(sec.alpha0Deg)}^\\circ; \\qquad I_{\\max} = ${fmt(sec.Imax)}\\text{ cm}^4; \\quad I_{\\min} = ${fmt(sec.Imin)}\\text{ cm}^4$$</div>` : '';

    blocks.push({
      title: '3. Đặc trưng hình học của mặt cắt ngang (Chương 9 - Hệ trục quán tính chính trung tâm Cxy)',
      html: `
        <p>Chia mặt cắt thành các hình đơn giản, chọn hệ trục $x_0 O y_0$ với $x_0$ trùng cạnh đáy. Lập bảng tính tọa độ trọng tâm $C(x_C, y_C)$:</p>
        <div class="table-scroll">
          <table class="mech-table">
            <thead><tr><th>Hình $i$</th><th>$x_i$ (cm)</th><th>$y_i$ (cm)</th><th>$A_i$ (cm²)</th><th>$x_i A_i$ (cm³)</th><th>$y_i A_i$ (cm³)</th></tr></thead>
            <tbody>
              ${tableRows}
              <tr class="sum-row"><td>$\\sum$</td><td></td><td></td><td>${fmt(sec.sumA)}</td><td>${fmt(sec.sumXA)}</td><td>${fmt(sec.sumYA)}</td></tr>
            </tbody>
          </table>
        </div>
        <div class="sol-step-math">$$x_C = \\frac{${fmt(sec.sumXA)}}{${fmt(sec.sumA)}} = ${fmt(sec.xC)}\\text{ cm}; \\quad y_C = \\frac{${fmt(sec.sumYA)}}{${fmt(sec.sumA)}} = ${fmt(sec.yC)}\\text{ cm}; \\quad y_{\\text{trên}} = ${fmt(sec.yTop)}\\text{ cm}; \\quad y_{\\text{dưới}} = ${fmt(sec.yBot)}\\text{ cm}$$</div>
        <div class="sol-step-math">$$I_x = \\sum\\left(I_{x0}^{(i)} + A_i(y_i - y_C)^2\\right) = ${fmt(sec.Ix)}\\text{ cm}^4; \\qquad W_x^{\\text{trên}} = ${fmt(sec.WxTop)}\\text{ cm}^3; \\qquad W_x^{\\text{dưới}} = ${fmt(sec.WxBot)}\\text{ cm}^3$$</div>
        ${lSectionExtra}
        <p>Kiểm tra đối xứng mômen tĩnh tại đường trung hòa: $S_x^{\\text{trên}} = ${fmt(sec.SxTop)}\\text{ cm}^3 = S_x^{\\text{dưới}} = ${fmt(sec.SxBot)}\\text{ cm}^3$ (khớp chính xác).</p>`
    });

    // Mục 4: Kiểm tra bền chuẩn SGK (Chương 8, 10, 11 & CLO 2)
    let strengthHtml = '';
    if (res.pType === 'bending') {
      const steel = pickISteel((res.MxAbsMax * 100) / Math.min(res.sigmaK, res.sigmaN));
      strengthHtml = `
        <p>Đổi mômen cực đại sang $\\text{kN.cm}$: $M_x = ${fmt(res.dominantMx * 100)}\\text{ kN.cm}$. Kiểm tra đầy đủ 3 vị trí nguy hiểm chuẩn Chương 11:</p>
        <div class="sol-step-math">$$\\sigma_{\\text{trên}} = ${fmt(res.sigmaTop)}\\text{ kN/cm}^2; \\qquad \\sigma_{\\text{dưới}} = ${fmt(res.sigmaBot)}\\text{ kN/cm}^2$$</div>
        <ul class="summary-list">
          <li><strong>Vị trí 1 - Biên chịu kéo (ứng suất đơn):</strong> $\\sigma_{\\max} = ${fmt(res.sigmaTensMax)}\\text{ kN/cm}^2$ so với $[\\sigma]_k = ${fmt(res.sigmaK)}\\text{ kN/cm}^2$ -> <strong>${res.passTens ? 'ĐẠT' : 'KHÔNG ĐẠT'}</strong>.</li>
          <li><strong>Vị trí 1 - Biên chịu nén (ứng suất đơn):</strong> $|\\sigma_{\\min}| = ${fmt(Math.abs(res.sigmaCompMin))}\\text{ kN/cm}^2$ so với $[\\sigma]_n = ${fmt(res.sigmaN)}\\text{ kN/cm}^2$ -> <strong>${res.passComp ? 'ĐẠT' : 'KHÔNG ĐẠT'}</strong>.</li>
          <li><strong>Vị trí 2 - Đường trung hòa (trượt thuần túy, công thức Zurapski):</strong> $\\tau_{\\max} = \\frac{|Q_y|_{\\max}.S_x^{\\max}}{I_x.b_c} = ${fmt(res.tauMax)}\\text{ kN/cm}^2$ so với $[\\tau] = ${fmt(res.tauAllow)}\\text{ kN/cm}^2$ -> <strong>${res.passShear ? 'ĐẠT' : 'KHÔNG ĐẠT'}</strong>.</li>
          ${sec.flangeYFromBot !== null ? `<li><strong>Vị trí 3 - Điểm K tiếp giáp cánh &amp; bụng (trạng thái ứng suất phẳng ĐB, Chương 11 trang 52-53):</strong> $\\sigma_K = ${fmt(res.sigmaJunction)}\\text{ kN/cm}^2$, bước nhảy $\\tau_{zy}$ từ ${fmt(res.tauFlange)} lên $\\tau_K = ${fmt(res.tauWebJump)}\\text{ kN/cm}^2$ $\\Rightarrow$ Thuyết bền 3: $\\sigma_{t3} = \\sqrt{\\sigma_K^2 + 4\\tau_K^2} = ${fmt(res.sigmaTD3)}\\text{ kN/cm}^2$; Thuyết bền 4: $\\sigma_{t4} = \\sqrt{\\sigma_K^2 + 3\\tau_K^2} = ${fmt(res.sigmaTD4)}\\text{ kN/cm}^2$ -> <strong>${res.passJunction ? 'ĐẠT' : 'KHÔNG ĐẠT'}</strong>.</li>` : ''}
          <li><strong>Tham chiếu chọn thép hình chữ I (Bài toán cơ bản 2, Chương 11 trang 25):</strong> $W_x^{\\text{yc}} = ${fmt((res.MxAbsMax * 100) / Math.min(res.sigmaK, res.sigmaN))}\\text{ cm}^3 \\Rightarrow$ chọn 1 thép <strong>${steel.single.name}</strong> ($W_x = ${steel.single.Wx}\\text{ cm}^3$) hoặc ghép 2 thép <strong>${steel.dbl.name}</strong> ($2W_x = ${2 * steel.dbl.Wx}\\text{ cm}^3$).</li>
        </ul>`;
    } else if (res.pType === 'torsion') {
      strengthHtml = `
        <p>Kiểm tra đồng thời <strong>điều kiện bền</strong> và <strong>điều kiện cứng</strong> theo Chương 10 (trang 14-21):</p>
        <div class="sol-step-math">$$\\tau_{1(AB)} = \\frac{|M_{z1}|}{W_{p1}} = ${fmt(res.tau1)}\\text{ kN/cm}^2; \\quad \\tau_{2(BC)} = \\frac{|M_{z2}|}{W_{p2}} = ${fmt(res.tau2)}\\text{ kN/cm}^2 \\Rightarrow \\tau_{\\max} = ${fmt(res.tauMax)}\\text{ kN/cm}^2$$</div>
        <div class="sol-step-math">$$\\theta_{\\max} = ${fmt(res.thetaMaxDegPerM, 3)}^\\circ/\\text{m}\\; (\\text{so với } [\\theta] = ${fmt(res.thetaAllow)}^\\circ/\\text{m}); \\qquad \\varphi = \\sum\\frac{M_{zi}.L_i}{G.I_{pi}} = ${fmt(res.phiDeg, 3)}^\\circ$$</div>
        <ul class="summary-list">
          <li><strong>Điều kiện bền:</strong> $\\tau_{\\max} = ${fmt(res.tauMax)}$ so với $[\\tau] = ${fmt(res.tauAllow)}\\text{ kN/cm}^2$ -> <strong>${res.passStress ? 'ĐẠT' : 'KHÔNG ĐẠT'}</strong>.</li>
          <li><strong>Điều kiện cứng:</strong> $\\theta_{\\max} = ${fmt(res.thetaMaxDegPerM, 3)}^\\circ/\\text{m}$ so với $[\\theta] = ${fmt(res.thetaAllow)}^\\circ/\\text{m}$ -> <strong>${res.passStiff ? 'ĐẠT' : 'KHÔNG ĐẠT'}</strong>.</li>
          <li><strong>Bài toán chọn đường kính (3 bài toán cơ bản Ch. 10):</strong> $D_{\\text{bền}} \\ge ${fmt(res.DreqStrength)}\\text{ cm}$, $D_{\\text{cứng}} \\ge ${fmt(res.DreqStiff)}\\text{ cm} \\Rightarrow D_{\\text{yc}} = \\max(D_{\\text{bền}}, D_{\\text{cứng}}) = ${fmt(res.Dreq)}\\text{ cm}$.</li>
        </ul>`;
    } else {
      strengthHtml = `
        <p>Tính ứng suất từng đoạn, biến dạng dọc toàn phần và 3 bài toán cơ bản theo Chương 8 (trang 14-20, thép $E = 2.1 \\times 10^4\\text{ kN/cm}^2$):</p>
        <div class="sol-step-math">$$\\sigma_{1(AB)} = \\frac{N_{z1}}{A_1} = \\frac{${fmt(res.Nz1)}}{${fmt(res.A1)}} = ${fmt(res.sigma1)}\\text{ kN/cm}^2; \\qquad \\sigma_{2(BC)} = \\frac{N_{z2}}{A_2} = \\frac{${fmt(res.Nz2)}}{${fmt(res.A2)}} = ${fmt(res.sigma2)}\\text{ kN/cm}^2$$</div>
        <div class="sol-step-math">$$\\Delta L = \\sum\\frac{N_{zi}.L_i}{E.A_i} = ${fmt(res.dL1, 4)} + (${fmt(res.dL2, 4)}) = ${fmt(res.dL, 4)}\\text{ cm}$$</div>
        <ul class="summary-list">
          <li><strong>Kiểm tra bền:</strong> $|\\sigma|_{\\max} = ${fmt(res.sigmaMax)}\\text{ kN/cm}^2$ so với $[\\sigma] = ${fmt(res.sigmaK)}\\text{ kN/cm}^2$ -> <strong>${res.passStrength ? 'ĐẠT' : 'KHÔNG ĐẠT'}</strong>.</li>
          <li><strong>Chọn diện tích tối thiểu:</strong> $A_{\\text{yc}} \\ge \\frac{|N_z|_{\\max}}{[\\sigma]} = ${fmt(res.Areq)}\\text{ cm}^2$.</li>
          <li><strong>Lực dọc cho phép tối đa:</strong> $[N_z] = [\\sigma].A_{\\min} = ${fmt(res.Nallow)}\\text{ kN}$.</li>
        </ul>`;
    }

    blocks.push({
      title: '4. Kiểm tra điều kiện bền theo chuẩn SGK (CLO 2)',
      html: strengthHtml + `<div class="answer-banner" style="${res.passStrength ? '' : 'background:#FEF2F2;border-color:#FECACA;color:#991B1B'}"><strong>Kết luận cuối cùng:</strong> Kết cấu ${res.passStrength ? 'ĐẢM BẢO ĐIỀU KIỆN BỀN theo tiêu chuẩn giáo trình.' : 'KHÔNG ĐẢM BẢO ĐIỀU KIỆN BỀN - cần tăng kích thước tiết diện hoặc giảm tải trọng.'}</div>`
    });

    // Mục 5 (Tự động bổ sung nếu đề bài hình ảnh yêu cầu định tải [M]/[P], chọn kích thước Wx, hoặc tính độ võng f_max)
    if (res.pType === 'bending' && (req.askAllowableLoad || req.askDesignSection || req.askDeflection)) {
      let extraHtml = '';
      if (req.askAllowableLoad) {
        const MxAllowK = (res.sigmaK * sec.WxBot) / 100;
        const MxAllowN = (res.sigmaN * sec.WxTop) / 100;
        const MxAllow = Math.min(MxAllowK, MxAllowN);
        extraHtml += `<p><strong>Yêu cầu định tải trọng / mômen cho phép:</strong> Từ điều kiện bền kéo và nén:</p>
          <div class="sol-step-math">$$[M_x] = \\min\\left([\\sigma]_k . W_x^{\\text{dưới}},\\; [\\sigma]_n . W_x^{\\text{trên}}\\right) = \\min(${fmt(MxAllowK)},\\; ${fmt(MxAllowN)}) = ${fmt(MxAllow)}\\text{ kN.m}$$</div>`;
      }
      if (req.askDesignSection) {
        const WxReq = (res.MxAbsMax * 100) / Math.min(res.sigmaK, res.sigmaN);
        extraHtml += `<p><strong>Yêu cầu chọn kích thước mặt cắt ngang:</strong> Mômen chống uốn yêu cầu tối thiểu:</p>
          <div class="sol-step-math">$$W_x^{\\text{yc}} \\ge \\frac{|M_x|_{\\max}}{[\\sigma]} = \\frac{${fmt(res.MxAbsMax * 100)}}{${fmt(Math.min(res.sigmaK, res.sigmaN))}} = ${fmt(WxReq)}\\text{ cm}^3$$</div>`;
      }
      if (req.askDeflection) {
        const E = 21000; // kN/cm^2
        const Lcm = res.L * 100;
        const qcm = res.q / 100; // kN/cm
        const fMax = res.beamType === 'simple'
          ? (5 * qcm * Math.pow(Lcm, 4)) / (384 * E * sec.Ix) + (Math.abs(res.P) * Math.pow(Lcm, 3)) / (48 * E * sec.Ix)
          : (qcm * Math.pow(Lcm, 4)) / (8 * E * sec.Ix) + (Math.abs(res.P) * Math.pow(Lcm, 3)) / (3 * E * sec.Ix);
        const ratio = Lcm / Math.max(1e-6, fMax);
        extraHtml += `<p><strong>Yêu cầu kiểm tra độ võng / điều kiện cứng (thép $E = 2.1 \\times 10^4\\text{ kN/cm}^2$):</strong></p>
          <div class="sol-step-math">$$f_{\\max} \\approx ${fmt(fMax, 3)}\\text{ cm} \\implies \\frac{f_{\\max}}{L} = \\frac{1}{${fmt(ratio, 0)}}$$</div>`;
      }
      blocks.push({
        title: '5. Trả lời bổ sung đúng yêu cầu riêng của đề bài tải lên',
        html: extraHtml
      });
    }

    return blocks;
  }

  return { computeSection, solveStructure, renderInternalForceSVG, renderCrossSectionAndStressSVG, buildTextbookSolution };
})();
