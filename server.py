"""
Local web server + universal problem file extractor (PDF, DOCX, JPG, PNG, WEBP, TXT, ...)
Upgraded with 2-pass upscaled diagram OCR and automatic unit-aware parameter extraction.
"""
import base64
import io
import json
import os
import re
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

import cv2
import numpy as np
import pymupdf
from PIL import Image

try:
    import docx as python_docx
except Exception:
    python_docx = None

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
_OCR_ENGINE = None


def get_ocr():
    global _OCR_ENGINE
    if _OCR_ENGINE is None:
        from rapidocr_onnxruntime import RapidOCR
        _OCR_ENGINE = RapidOCR(intra_op_num_threads=2, inter_op_num_threads=1)
    return _OCR_ENGINE


def clean_preview_image(img_bgr):
    if img_bgr is None or img_bgr.size == 0:
        return None
    h, w = img_bgr.shape[:2]
    max_w = 1100
    if w > max_w:
        scale = max_w / float(w)
        img_bgr = cv2.resize(img_bgr, (int(w * scale), int(h * scale)), interpolation=cv2.INTER_AREA)
    ok, buf = cv2.imencode('.png', img_bgr)
    if not ok:
        return None
    return 'data:image/png;base64,' + base64.b64encode(buf.tobytes()).decode('ascii')


def extract_diagram_crops(bgr):
    """Extract clean, enhanced diagram regions (load diagram / cross-section) from uploaded image/PDF."""
    if bgr is None or bgr.size == 0:
        return []
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY) if len(bgr.shape) == 3 else bgr
    H, W = gray.shape
    # Normalize background & enhance lines
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31))
    bg = cv2.morphologyEx(gray, cv2.MORPH_CLOSE, k)
    norm = cv2.divide(gray, bg, scale=255)
    f = norm.astype(np.float32)
    clean = np.clip((f - 75.0) / (175.0 - 75.0) * 255.0, 0, 255).astype(np.uint8)
    clean[clean > 238] = 255

    bw = (clean < 175).astype(np.uint8) * 255
    num, labels, stats, _ = cv2.connectedComponentsWithStats(bw, connectivity=8)
    seed = np.zeros_like(bw)
    for i in range(1, num):
        x, y, w, h, area = stats[i]
        if area < 35 or (w > W * 0.92 and h > H * 0.90):
            continue
        if (w >= 55 and h >= 14) or (h >= 36 and area >= 60):
            seed[labels == i] = 255

    if np.count_nonzero(seed) < 150:
        # Whole image itself is likely already a cropped diagram
        data_url = clean_preview_image(cv2.cvtColor(clean, cv2.COLOR_GRAY2BGR))
        return [{'label': 'Hình sơ đồ gốc từ tệp tải lên', 'dataUrl': data_url, 'aspect': round(W / float(max(1, H)), 2)}] if data_url else []

    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (42, 30))
    merged = cv2.dilate(seed, kernel, iterations=1)
    cnts, _ = cv2.findContours(merged, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    crops = []
    for cnt in cnts:
        x, y, w, h = cv2.boundingRect(cnt)
        if w < 120 or h < 80:
            continue
        x1, y1 = max(0, x - 20), max(0, y - 20)
        x2, y2 = min(W, x + w + 20), min(H, y + h + 28)
        sub = clean[y1:y2, x1:x2]
        # Verify genuine graphic ratio (avoid plain text paragraphs)
        sub_bw = (sub < 180).astype(np.uint8) * 255
        tot = int(np.count_nonzero(sub_bw))
        if tot < 120:
            continue
        n2, _, st2, _ = cv2.connectedComponentsWithStats(sub_bw, connectivity=8)
        g_ink = sum(st2[j][4] for j in range(1, n2) if ((st2[j][2] >= 65 and st2[j][3] >= 35) or (st2[j][3] >= 65 and st2[j][2] >= 35)) and st2[j][4] / float(max(1, st2[j][2] * st2[j][3])) < 0.42)
        if g_ink / float(tot) < 0.22:
            continue
        aspect = round((x2 - x1) / float(max(1, y2 - y1)), 2)
        crops.append((y1, x1, aspect, clean_preview_image(cv2.cvtColor(sub, cv2.COLOR_GRAY2BGR)), sub))

    crops.sort(key=lambda c: (c[0] // 80, c[1]))
    out = []
    for idx, (_, _, aspect, url, sub_gray) in enumerate(crops[:4]):
        if not url:
            continue
        is_sec = aspect < 1.35 or (len(crops) >= 2 and idx == 1 and aspect < 1.8)
        lbl = 'Hình mặt cắt ngang gốc từ file' if is_sec else ('Hình sơ đồ chịu lực gốc từ file' if idx == 0 else f'Hình kỹ thuật #{idx + 1} từ file')
        item = {'label': lbl, 'dataUrl': url, 'aspect': aspect, 'kind': 'section' if is_sec else 'load'}
        # Luôn phân tích đường bao 2D từ ảnh để không bao giờ rơi về hình tròn mặc định
        vec = trace_section_to_svg_vector(sub_gray)
        if vec:
            item['vector'] = vec
        out.append(item)
    if not out:
        url = clean_preview_image(cv2.cvtColor(clean, cv2.COLOR_GRAY2BGR))
        if url:
            aspect = round(W / float(max(1, H)), 2)
            item = {'label': 'Hình sơ đồ gốc từ tệp tải lên', 'dataUrl': url, 'aspect': aspect, 'kind': 'section' if aspect < 1.45 else 'load'}
            vec = trace_section_to_svg_vector(clean)
            if vec:
                item['vector'] = vec
            out.append(item)
    return out


def trace_section_to_svg_vector(gray_img):
    """
    Trace the actual 2D cross-section geometry from the uploaded image crop into
    clean normalized SVG polygon paths AND compute normalized 2D geometric moments
    (centroid, area, Ix, Iy, Ixy, Sx, web width, circularity) directly from the mask.
    """
    if gray_img is None or gray_img.size == 0:
        return None
    H, W = gray_img.shape[:2]
    if H < 30 or W < 30:
        return None
    bw = (gray_img < 175).astype(np.uint8) * 255
    closed = cv2.morphologyEx(bw, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_RECT, (3, 3)))
    cnts, hier = cv2.findContours(closed, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)
    if not cnts or hier is None:
        return None

    img_area = float(H * W)
    kept = []
    for idx, cnt in enumerate(cnts):
        area = cv2.contourArea(cnt)
        x, y, w, h = cv2.boundingRect(cnt)
        if area < img_area * 0.008 or (w > W * 0.96 and h > H * 0.96):
            continue
        if w < W * 0.14 and h < H * 0.14:
            continue
        peri = cv2.arcLength(cnt, True)
        if peri < 20:
            continue
        approx = cv2.approxPolyDP(cnt, max(1.5, 0.007 * peri), True)
        pts = [(float(pt[0][0]), float(pt[0][1])) for pt in approx]
        if len(pts) >= 3:
            is_hole = int(hier[0][idx][3]) >= 0
            circ = float(4.0 * np.pi * area / max(1.0, peri * peri))
            kept.append((area, is_hole, pts, (x, y, x + w, y + h), circ))

    if not kept:
        return None

    kept.sort(key=lambda item: item[0], reverse=True)
    kept = kept[:8]
    min_x = min(k[3][0] for k in kept)
    min_y = min(k[3][1] for k in kept)
    max_x = max(k[3][2] for k in kept)
    max_y = max(k[3][3] for k in kept)
    bw_u = max(1.0, float(max_x - min_x))
    bh_u = max(1.0, float(max_y - min_y))
    aspect = bw_u / bh_u

    polys = []
    # Rasterize filled 2D mask onto a 200px-tall grid for exact numerical integration of A, yC, Ix, Iy, Ixy, Sx
    mh = 200
    mw = max(24, min(320, int(round(mh * aspect))))
    mask = np.zeros((mh, mw), dtype=np.uint8)
    for _, is_hole, pts, _, _ in kept:
        norm_pts = [[round((px - min_x) / bw_u, 4), round((py - min_y) / bh_u, 4)] for px, py in pts]
        polys.append({'isHole': is_hole, 'points': norm_pts})
        grid_pts = np.array([[int(round(p[0] * (mw - 1))), int(round(p[1] * (mh - 1)))] for p in norm_pts], dtype=np.int32)
        cv2.fillPoly(mask, [grid_pts], 0 if is_hole else 255)

    ys, xs = np.nonzero(mask > 0)
    if len(xs) < 20:
        return {'aspect': round(aspect, 3), 'polygons': polys, 'isCircular': False}

    # Normalized coordinates where height H = 1.0, width = aspect, y_from_bot in [0..1]
    s = 1.0 / float(mh)
    x_n = xs.astype(np.float64) * s
    y_bot_n = (mh - 1 - ys).astype(np.float64) * s
    dA = s * s
    area_n = float(len(xs)) * dA
    xC_n = float(np.mean(x_n))
    yC_n = float(np.mean(y_bot_n))
    dx = x_n - xC_n
    dy = y_bot_n - yC_n
    Ix_n = float(np.sum(dy * dy) * dA)
    Iy_n = float(np.sum(dx * dx) * dA)
    Ixy_n = float(np.sum(dx * dy) * dA)
    SxTop_n = float(np.sum(dy[dy > 0]) * dA)
    SxBot_n = float(np.sum(-dy[dy < 0]) * dA)
    row_c = max(0, min(mh - 1, int(round((mh - 1) - yC_n / s))))
    web_n = max(0.05, float(np.count_nonzero(mask[row_c, :] > 0)) * s)
    top_circ = kept[0][4]
    is_circular = bool(top_circ >= 0.84 and 0.84 <= aspect <= 1.18)

    return {
        'aspect': round(aspect, 3),
        'polygons': polys,
        'isCircular': is_circular,
        'statsNorm': {
            'areaN': round(area_n, 5),
            'xCN': round(xC_n, 4),
            'yCN': round(yC_n, 4),
            'IxN': round(Ix_n, 6),
            'IyN': round(Iy_n, 6),
            'IxyN': round(Ixy_n, 6),
            'SxTopN': round(SxTop_n, 5),
            'SxBotN': round(SxBot_n, 5),
            'webN': round(web_n, 4)
        }
    }


def extract_problem_requirements(raw_text):
    """Detect the exact questions/requirements asked in the uploaded problem statement."""
    t = (raw_text or '').replace('\u2212', '-').replace('\u00b7', '.')
    tl = t.lower()
    req = {
        'askInternalForce': any(k in tl for k in ['biểu đồ nội lực', 'bieu do noi luc', 'vẽ biểu đồ', 've bieu do', 'qy', 'mx', 'mz', 'nz']),
        'askSectionProps': any(k in tl for k in ['đặc trưng hình học', 'dac trung hinh hoc', 'trọng tâm', 'trong tam', 'mômen quán tính', 'momen quan tinh', 'ix', 'wx']),
        'askCheckStrength': any(k in tl for k in ['kiểm tra bền', 'kiem tra ben', 'điều kiện bền', 'dieu kien ben', 'ứng suất cực đại', 'ung suat lon nhat', 'đảm bảo bền']),
        'askAllowableLoad': any(k in tl for k in ['tải trọng cho phép', 'tai trong cho phep', '[p]', '[q]', '[m]', 'xác định [p]', 'giá trị lớn nhất của p']),
        'askDesignSection': any(k in tl for k in ['chọn kích thước', 'chon kich thuoc', 'chọn tiết diện', 'chon tiet dien', 'chọn số hiệu', 'thiết kế mặt cắt', 'tìm đường kính', 'tính đường kính']),
        'askDeflection': any(k in tl for k in ['độ võng', 'do vong', 'chuyển vị', 'chuyen vi', 'góc xoay', 'goc xoay', 'điều kiện cứng', 'dieu kien cung'])
    }
    # If none explicitly matched (e.g., pure diagram image with no Vietnamese text), default to full textbook pipeline
    if not any(req.values()):
        req['askInternalForce'] = True
        req['askSectionProps'] = True
        req['askCheckStrength'] = True

    # Pull verbatim question sentences from the uploaded text
    q_lines = []
    for line in re.split(r'[\n\.?!]+', t):
        s = line.strip()
        if len(s) < 12 or len(s) > 220:
            continue
        sl = s.lower()
        if any(k in sl for k in ['vẽ ', 've ', 'tính ', 'tinh ', 'xác định', 'xac dinh', 'kiểm tra', 'kiem tra', 'chọn ', 'chon ', 'tìm ', 'tim ', 'hãy ', 'hay ', 'yêu cầu', 'yeu cau']):
            if s not in q_lines:
                q_lines.append(s)
        if len(q_lines) >= 6:
            break

    req['questionLines'] = q_lines
    return req


def ocr_two_pass(bgr):
    """Pass 1: native resolution; Pass 2: 2x upscaled contrast-enhanced for small diagram dimensions."""
    ocr = get_ocr()
    tokens = []
    lines = []

    res1, _ = ocr(bgr)
    if res1:
        for box, txt, score in res1:
            t = str(txt).replace('\u2212', '-').replace('\u00b7', '.').strip()
            if t:
                lines.append(t)
                xs = [p[0] for p in box]
                ys = [p[1] for p in box]
                tokens.append({'text': t, 'cx': sum(xs) / 4.0, 'cy': sum(ys) / 4.0, 'pass': 1})

    # Pass 2: upscale smaller/medium images 1.8x with mild unsharp mask to read tiny cm/m/kN labels in diagrams
    h, w = bgr.shape[:2]
    scale = 1.8 if max(h, w) < 1400 else 1.25
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY) if len(bgr.shape) == 3 else bgr
    up = cv2.resize(gray, (int(w * scale), int(h * scale)), interpolation=cv2.INTER_CUBIC)
    blur = cv2.GaussianBlur(up, (0, 0), 1.0)
    sharp = cv2.addWeighted(up, 1.35, blur, -0.35, 0)
    res2, _ = ocr(sharp)
    seen_lower = set(x.lower() for x in lines)
    if res2:
        for box, txt, score in res2:
            t = str(txt).replace('\u2212', '-').replace('\u00b7', '.').strip()
            if t and t.lower() not in seen_lower:
                seen_lower.add(t.lower())
                lines.append(t)
                xs = [p[0] / scale for p in box]
                ys = [p[1] / scale for p in box]
                tokens.append({'text': t, 'cx': sum(xs) / 4.0, 'cy': sum(ys) / 4.0, 'pass': 2})

    return '\n'.join(lines), tokens


def _to_float(s):
    try:
        return float(str(s).replace(',', '.').strip())
    except Exception:
        return None


def parse_problem_hints(raw_text, tokens=None):
    """
    Deep unit-aware parser: extracts loads (kN, kN/m, kN.m), spans (m),
    cross-section dimensions (cm, mm -> cm), and allowable stresses (kN/cm2, MPa -> kN/cm2)
    directly from both text and diagram OCR tokens.
    """
    t = (raw_text or '').replace('\u2212', '-').replace('\u00b7', '.')
    tl = t.lower()
    detected_details = []
    field_sources = {}  # field -> 'detected' | 'default'

    def record(field, val, note):
        field_sources[field] = 'detected'
        detected_details.append({'field': field, 'value': val, 'note': note})

    # 1. Problem type (Ch. 1, 2, 3, 7, 8, 9, 10, 11)
    if any(k in tl for k in ['ma sát', 'ma sat', 'mặt nghiêng', 'mat nghieng', 'không trượt', 'khong truot', 'chớm trượt', 'chom truot', 'hệ số ma sát', 'he so ma sat']):
        problem_type = 'friction'
        record('problemType', 'friction', 'Nhận diện bài toán Ma sát (Ch. 3)')
    elif any(k in tl for k in ['xoắn', 'xoan', 'mômen xoắn', 'momen xoan', 'góc xoắn', 'goc xoan', 'vòng/phút', 'vong/phut']) or re.search(r'\bm_?z\b', tl):
        problem_type = 'torsion'
        record('problemType', 'torsion', 'Nhận diện bài toán Xoắn thuần túy (Ch. 10)')
    elif any(k in tl for k in ['kéo nén', 'keo nen', 'kéo - nén', 'đúng tâm', 'dung tam', 'lực dọc', 'luc doc', 'n_z']):
        problem_type = 'axial'
        record('problemType', 'axial', 'Nhận diện bài toán Kéo - nén đúng tâm (Ch. 8)')
    elif any(k in tl for k in ['phản lực liên kết', 'phan luc lien ket', 'cân bằng vật rắn', 'can bang vat ran', 'hợp lực', 'hop luc']) and not any(k in tl for k in ['biểu đồ', 'bieu do', 'ứng suất', 'ung suat', 'kiểm tra bền', 'kiem tra ben']):
        problem_type = 'statics'
        record('problemType', 'statics', 'Nhận diện bài toán Tĩnh học phẳng / Phản lực liên kết (Ch. 1-2)')
    else:
        problem_type = 'bending'
        if any(k in tl for k in ['uốn', 'uon', 'dầm', 'dam', 'm_x', 'mx', 'q_y', 'qy', 'kn/m']):
            record('problemType', 'bending', 'Nhận diện bài toán Uốn phẳng thanh thẳng (Ch. 7 & 11)')

    # 2. Support type
    if any(k in tl for k in ['công xôn', 'cong xon', 'công-xôn', 'cong-xon', 'ngàm', 'ngam', 'đầu tự do', 'dau tu do']):
        beam_type = 'cantilever'
        record('beamType', 'cantilever', 'Nhận diện liên kết ngàm / công-xôn')
    else:
        beam_type = 'simple'
        if any(k in tl for k in ['gối', 'goi', 'đơn giản', 'don gian', 'tựa đơn', 'tua don']):
            record('beamType', 'simple', 'Nhận diện dầm đơn giản 2 gối tựa')

    # 3. Cross-section type
    if any(k in tl for k in ['chữ t ngược', 'chu t nguoc', 't ngược', 't nguoc']):
        section_type = 'inv-t-section'
        record('sectionType', 'inv-t-section', 'Nhận diện mặt cắt ngang chữ T ngược')
    elif any(k in tl for k in ['chữ t', 'chu t', 'tiết diện t', 'tiet dien t']):
        section_type = 't-section'
        record('sectionType', 't-section', 'Nhận diện mặt cắt ngang chữ T')
    elif any(k in tl for k in ['chữ l', 'chu l', 'thép góc', 'thep goc', 'tiết diện l', 'tiet dien l']):
        section_type = 'l-section'
        record('sectionType', 'l-section', 'Nhận diện mặt cắt ngang chữ L (bất đối xứng, Ch. 9)')
    elif any(k in tl for k in ['chữ i', 'chu i', 'tiết diện i', 'tiet dien i', 'i no', 'i n°']):
        section_type = 'i-section'
        record('sectionType', 'i-section', 'Nhận diện mặt cắt ngang chữ I')
    elif any(k in tl for k in ['vành khăn', 'vanh khan', 'tròn rỗng', 'tron rong', 'ống tròn', 'ong tron']):
        section_type = 'hollow-circle'
        record('sectionType', 'hollow-circle', 'Nhận diện mặt cắt hình vành khăn')
    elif any(k in tl for k in ['hộp', 'hop', 'chữ nhật rỗng', 'chu nhat rong']):
        section_type = 'box'
        record('sectionType', 'box', 'Nhận diện mặt cắt hộp chữ nhật rỗng')
    elif any(k in tl for k in ['mặt cắt tròn', 'mat cat tron', 'tiết diện tròn', 'tiet dien tron', 'hình tròn', 'hinh tron', 'thanh tròn', 'thanh tron', 'trục tròn', 'truc tron', 'đường kính', 'duong kinh']):
        section_type = 'circle'
        record('sectionType', 'circle', 'Nhận diện mặt cắt tròn đặc')
    elif any(k in tl for k in ['chữ nhật', 'chu nhat']):
        section_type = 'rect'
        record('sectionType', 'rect', 'Nhận diện mặt cắt chữ nhật')
    else:
        section_type = 't-section' if problem_type == 'bending' else ('circle' if problem_type == 'torsion' else 'rect')

    # Helper to search regex patterns
    def grab(patterns):
        for pat in patterns:
            m = re.search(pat, t, re.IGNORECASE)
            if m:
                v = _to_float(m.group(1))
                if v is not None:
                    return v, m.group(0).strip()
        return None, None

    # 4. Loads: q (kN/m), P (kN), M0 (kN.m)
    q_val, q_raw = grab([
        r'\bq\s*=\s*(\d+(?:[.,]\d+)?)\s*(?:kn\s*/\s*m)?',
        r'(\d+(?:[.,]\d+)?)\s*kn\s*/\s*m\b'
    ])
    if q_val is not None:
        record('q', q_val, f'Đọc trực tiếp từ hình/đề: "{q_raw}"')
    else:
        q_val = 10.0 if problem_type == 'bending' else 0.0

    p_val, p_raw = grab([
        r'\bP[_1]?\s*=\s*(-?\d+(?:[.,]\d+)?)\s*(?:kn)?',
        r'\bF[_1]?\s*=\s*(-?\d+(?:[.,]\d+)?)\s*kn',
        r'(\d+(?:[.,]\d+)?)\s*kn\b(?!\s*/)'
    ])
    if p_val is not None:
        record('P', p_val, f'Đọc trực tiếp từ hình/đề: "{p_raw}"')
    else:
        p_val = 20.0

    m_val, m_raw = grab([
        r'\bM[_0o12]?\s*=\s*(-?\d+(?:[.,]\d+)?)\s*(?:kn\s*\.?\s*m)?',
        r'(\d+(?:[.,]\d+)?)\s*kn\s*\.?\s*m\b'
    ])
    if m_val is not None:
        record('M0', m_val, f'Đọc trực tiếp từ hình/đề: "{m_raw}"')
    else:
        m_val = 0.0

    # 5. Beam spans in meters (from explicit L=, a=, or dimension labels like "2 m", "3 m" on diagram)
    L_val, L_raw = grab([
        r'\bL\s*=\s*(\d+(?:[.,]\d+)?)\s*m?',
        r'dài\s*L?\s*=?\s*(\d+(?:[.,]\d+)?)\s*m\b'
    ])
    a_val, a_raw = grab([
        r'\ba\s*=\s*(\d+(?:[.,]\d+)?)\s*m\b',
        r'\ba\s*=\s*(\d+(?:[.,]\d+)?)\b'
    ])

    # Scan all standalone "... m" dimension numbers on the diagram (e.g., "2 m", "3 m", "1,5 m")
    meter_dims = [_to_float(x) for x in re.findall(r'(?<![a-zA-Z0-9/])(\d+(?:[.,]\d+)?)\s*m\b(?!\s*[m23])', t)]
    meter_dims = [v for v in meter_dims if v is not None and 0.2 <= v <= 25.0]

    if L_val is not None:
        record('L', L_val, f'Đọc từ "{L_raw}"')
    elif len(meter_dims) >= 2:
        # Sum distinct span segments (cap at first 2 segments typical for simple/overhang beams)
        L_val = round(sum(meter_dims[:2]), 2)
        record('L', L_val, f'Tổng các đoạn kích thước trên hình: {meter_dims[:2]} m -> L = {L_val} m')
        if a_val is None:
            a_val = meter_dims[0]
            record('a', a_val, f'Đoạn đầu tiên trên hình: a = {a_val} m')
    elif len(meter_dims) == 1:
        L_val = meter_dims[0]
        record('L', L_val, f'Đọc kích thước nhịp trên hình: L = {L_val} m')
    else:
        L_val = 4.0

    if a_val is not None and 'a' not in field_sources:
        if a_val > L_val:
            a_val = round(L_val / 2.0, 2)
        else:
            record('a', a_val, f'Đọc từ "{a_raw}"')
    elif a_val is None:
        a_val = round(L_val / 2.0, 2)

    # 6. Cross-section dimensions (cm or mm -> auto convert mm/10 to cm)
    cm_dims = [_to_float(x) for x in re.findall(r'(\d+(?:[.,]\d+)?)\s*cm\b(?!\s*[234])', t, re.IGNORECASE)]
    cm_dims = [v for v in cm_dims if v is not None and 0.3 <= v <= 120.0]

    mm_dims = [_to_float(x) for x in re.findall(r'(\d+(?:[.,]\d+)?)\s*mm\b(?!\s*[234])', t, re.IGNORECASE)]
    mm_dims = [round(v / 10.0, 2) for v in mm_dims if v is not None and 3.0 <= v <= 1200.0]

    sec_dims = cm_dims if cm_dims else mm_dims
    unit_src = 'cm' if cm_dims else ('mm -> cm' if mm_dims else None)

    bf, tf, tw, hw, D_val, dIn_val = 14.0, 2.5, 2.5, 15.0, 8.0, 5.0

    # Explicit b=, h=, D=, d=
    b_ex, b_raw = grab([r'\bb[_f]?\s*=\s*(\d+(?:[.,]\d+)?)\s*(?:cm|mm)?'])
    h_ex, h_raw = grab([r'\bh[_w]?\s*=\s*(\d+(?:[.,]\d+)?)\s*(?:cm|mm)?'])
    D_ex, D_raw = grab([r'\bD\s*=\s*(\d+(?:[.,]\d+)?)\s*(?:cm|mm)?'])
    d_ex, d_raw = grab([r'\bd\s*=\s*(\d+(?:[.,]\d+)?)\s*(?:cm|mm)?'])

    if D_ex is not None:
        D_val = round(D_ex / 10.0, 2) if (D_ex > 40 or 'mm' in (D_raw or '').lower()) else D_ex
        record('D', D_val, f'Đọc đường kính từ "{D_raw}" -> {D_val} cm')
    if d_ex is not None:
        dIn_val = round(d_ex / 10.0, 2) if (d_ex > 35 or 'mm' in (d_raw or '').lower()) else d_ex
        record('dIn', dIn_val, f'Đọc đường kính trong từ "{d_raw}" -> {dIn_val} cm')

    if b_ex is not None:
        val_b = round(b_ex / 10.0, 2) if (b_ex > 50 or 'mm' in (b_raw or '').lower()) else b_ex
        bf = val_b
        tw = val_b if section_type == 'rect' else tw
        record('bf' if section_type != 'rect' else 'tw', val_b, f'Đọc bề rộng từ "{b_raw}" -> {val_b} cm')
    if h_ex is not None:
        val_h = round(h_ex / 10.0, 2) if (h_ex > 60 or 'mm' in (h_raw or '').lower()) else h_ex
        hw = val_h
        record('hw', val_h, f'Đọc chiều cao từ "{h_raw}" -> {val_h} cm')

    # If no explicit b=/h= but multiple cm/mm dimensions appeared on the section drawing
    if sec_dims and b_ex is None and h_ex is None and D_ex is None:
        uniq = sorted(set(sec_dims))
        if section_type in ('circle', 'hollow-circle'):
            D_val = uniq[-1]
            record('D', D_val, f'Đọc từ hình ({unit_src}): D = {D_val} cm')
            if section_type == 'hollow-circle' and len(uniq) >= 2:
                dIn_val = uniq[0]
                record('dIn', dIn_val, f'Đọc từ hình ({unit_src}): d = {dIn_val} cm')
        elif section_type == 'rect' and len(uniq) >= 2:
            tw, hw = uniq[0], uniq[-1]
            record('tw', tw, f'Đọc từ hình ({unit_src}): b = {tw} cm')
            record('hw', hw, f'Đọc từ hình ({unit_src}): h = {hw} cm')
        elif len(uniq) >= 3:
            # Typical T/I/box drawing: smallest = thickness tf/tw, mid = flange width bf, largest = height hw
            tf = uniq[0]
            tw = uniq[0]
            bf = uniq[-2]
            hw = uniq[-1]
            record('tf', tf, f'Đọc từ hình ({unit_src}): tf = {tf} cm')
            record('bf', bf, f'Đọc từ hình ({unit_src}): bf = {bf} cm')
            record('hw', hw, f'Đọc từ hình ({unit_src}): hw = {hw} cm')
        elif len(uniq) == 2:
            bf, hw = uniq[0], uniq[1]
            record('bf', bf, f'Đọc từ hình ({unit_src}): {bf} cm')
            record('hw', hw, f'Đọc từ hình ({unit_src}): {hw} cm')

    # 7. Allowable stresses (kN/cm2 or MPa -> auto convert MPa/10 to kN/cm2)
    sk_val, sk_raw = grab([
        r'\[\\?sigma\]_?k?\s*=\s*(\d+(?:[.,]\d+)?)\s*(?:kn/cm|mpa)?',
        r'\[o\]_?k?\s*=\s*(\d+(?:[.,]\d+)?)',
        r'(\d+(?:[.,]\d+)?)\s*kn\s*/\s*cm\s*2',
        r'(\d+(?:[.,]\d+)?)\s*mpa\b'
    ])
    if sk_val is not None:
        is_mpa = 'mpa' in (sk_raw or '').lower() or sk_val > 50
        sk_cm = round(sk_val / 10.0, 2) if is_mpa else sk_val
        record('sigmaK', sk_cm, f'Đọc từ "{sk_raw}"' + (f' (đổi MPa -> {sk_cm} kN/cm²)' if is_mpa else ' kN/cm²'))
    else:
        sk_cm = 16.0

    sn_val, sn_raw = grab([r'\[\\?sigma\]_?n\s*=\s*(\d+(?:[.,]\d+)?)\s*(?:kn/cm|mpa)?'])
    if sn_val is not None:
        is_mpa = 'mpa' in (sn_raw or '').lower() or sn_val > 50
        sn_cm = round(sn_val / 10.0, 2) if is_mpa else sn_val
        record('sigmaN', sn_cm, f'Đọc từ "{sn_raw}" -> {sn_cm} kN/cm²')
    else:
        sn_cm = sk_cm

    tau_val, tau_raw = grab([r'\[\\?tau\]\s*=\s*(\d+(?:[.,]\d+)?)\s*(?:kn/cm|mpa)?'])
    if tau_val is not None:
        is_mpa = 'mpa' in (tau_raw or '').lower() or tau_val > 40
        tau_cm = round(tau_val / 10.0, 2) if is_mpa else tau_val
        record('tauAllow', tau_cm, f'Đọc từ "{tau_raw}" -> {tau_cm} kN/cm²')
    else:
        tau_cm = round(sk_cm / 2.0, 2)

    # 8. Additional course parameters (Ch. 2 alpha, Ch. 3 mu & theta, Ch. 10 power kW, rpm, [theta])
    alpha_val, alpha_raw = grab([
        r'(?:alpha|α)\s*=\s*(\d+(?:[.,]\d+)?)\s*°?',
        r'nghiêng[^\n]{0,20}?(\d+(?:[.,]\d+)?)\s*(?:°|độ)'
    ])
    if alpha_val is not None and 0 < alpha_val <= 90:
        record('alpha', alpha_val, f'Đọc góc nghiêng lực từ "{alpha_raw}" -> {alpha_val}°')
    else:
        alpha_val = 30.0

    mu_val, mu_raw = grab([
        r'(?:μ|mu|f)\s*[_st]?\s*=\s*(0[.,]\d+)',
        r'hệ số ma sát[^\n]{0,20}?(0[.,]\d+)'
    ])
    if mu_val is not None and 0 < mu_val < 2:
        record('mu', mu_val, f'Đọc hệ số ma sát từ "{mu_raw}" -> {mu_val}')
    else:
        mu_val = 0.3

    theta_val, theta_raw = grab([
        r'(?:theta|θ|góc nghiêng|goc nghieng)\s*=?\s*(\d+(?:[.,]\d+)?)\s*(?:°|độ)?'
    ])
    if theta_val is not None and 0 < theta_val < 85:
        record('theta', theta_val, f'Đọc góc mặt nghiêng từ "{theta_raw}" -> {theta_val}°')
    else:
        theta_val = 20.0

    kw_val, kw_raw = grab([
        r'(?:W|N|P)\s*=\s*(\d+(?:[.,]\d+)?)\s*kw\b',
        r'(\d+(?:[.,]\d+)?)\s*kw\b'
    ])
    if kw_val is not None:
        record('powerKw', kw_val, f'Đọc công suất trục từ "{kw_raw}" -> {kw_val} kW')
    else:
        kw_val = 0.0

    rpm_val, rpm_raw = grab([
        r'\bn\s*=\s*(\d+(?:[.,]\d+)?)\s*(?:vòng/phút|vong/phut|vg/ph|rpm)',
        r'(\d+(?:[.,]\d+)?)\s*(?:vòng/phút|vong/phut|vg/ph|rpm)'
    ])
    if rpm_val is not None:
        record('rpm', rpm_val, f'Đọc số vòng quay trục từ "{rpm_raw}" -> {rpm_val} vòng/phút')
    else:
        rpm_val = 0.0

    th_allow, th_raw = grab([
        r'\[(?:θ|theta)\]\s*=\s*(\d+(?:[.,]\d+)?)\s*(?:°/m|độ/m)?'
    ])
    if th_allow is not None:
        record('thetaAllow', th_allow, f'Đọc góc xoắn tỷ đối cho phép từ "{th_raw}" -> {th_allow} độ/m')
    else:
        th_allow = 1.0

    return {
        'hints': {
            'problemType': problem_type,
            'beamType': beam_type,
            'sectionType': section_type,
            'L': L_val,
            'a': a_val,
            'q': q_val,
            'P': p_val,
            'M0': m_val,
            'bf': bf,
            'tf': tf,
            'tw': tw,
            'hw': hw,
            'D': D_val,
            'dIn': dIn_val,
            'sigmaK': sk_cm,
            'sigmaN': sn_cm,
            'tauAllow': tau_cm,
            'alpha': alpha_val,
            'mu': mu_val,
            'theta': theta_val,
            'powerKw': kw_val,
            'rpm': rpm_val,
            'thetaAllow': th_allow
        },
        'fieldSources': field_sources,
        'detectedDetails': detected_details
    }


def extract_uploaded_file(filename, data_bytes):
    ext = os.path.splitext(filename or '')[1].lower()
    text_parts = []
    previews = []
    diagram_crops = []
    all_tokens = []
    method = 'text'

    if ext == '.pdf':
        doc = pymupdf.open(stream=data_bytes, filetype='pdf')
        n_pages = min(len(doc), 4)
        for i in range(n_pages):
            page = doc[i]
            txt = page.get_text().strip()
            pix = page.get_pixmap(dpi=160)
            arr = np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.height, pix.width, pix.n)
            bgr = cv2.cvtColor(arr, cv2.COLOR_RGB2BGR) if pix.n == 3 else cv2.cvtColor(arr, cv2.COLOR_RGBA2BGR)
            prev = clean_preview_image(bgr)
            if prev:
                previews.append({'label': f'Trang {i + 1} PDF', 'dataUrl': prev})
            if len(diagram_crops) < 4:
                diagram_crops.extend(extract_diagram_crops(bgr))
            # Always run 2-pass OCR on the page image too so numbers drawn inside diagrams are captured!
            ocr_txt, toks = ocr_two_pass(bgr)
            all_tokens.extend(toks)
            if len(txt) < 30:
                method = 'pdf-ocr-2pass'
                text_parts.append(f'--- Trang {i + 1} ---\n{ocr_txt}')
            else:
                method = 'pdf-text+diagram-ocr'
                text_parts.append(f'--- Trang {i + 1} ---\n{txt}\n[Số liệu đọc thêm từ hình trang {i + 1}]:\n{ocr_txt}')
        doc.close()

    elif ext == '.docx' and python_docx is not None:
        method = 'docx+diagram-ocr'
        d = python_docx.Document(io.BytesIO(data_bytes))
        for p in d.paragraphs:
            if p.text.strip():
                text_parts.append(p.text.strip())
        for tbl in d.tables:
            for row in tbl.rows:
                row_txt = ' | '.join(c.text.strip() for c in row.cells)
                if row_txt.strip(' |'):
                    text_parts.append(row_txt)
        img_idx = 0
        for rel in d.part.rels.values():
            if 'image' in rel.target_ref:
                img_idx += 1
                if img_idx > 4:
                    break
                blob = rel.target_part.blob
                arr = np.frombuffer(blob, dtype=np.uint8)
                bgr = cv2.imdecode(arr, cv2.IMREAD_COLOR)
                if bgr is not None:
                    prev = clean_preview_image(bgr)
                    if prev:
                        previews.append({'label': f'Hình {img_idx} trong Word', 'dataUrl': prev})
                    diagram_crops.extend(extract_diagram_crops(bgr))
                    ocr_t, toks = ocr_two_pass(bgr)
                    all_tokens.extend(toks)
                    if ocr_t.strip():
                        text_parts.append(f'[Số liệu trong hình {img_idx}]:\n{ocr_t}')

    elif ext in ('.jpg', '.jpeg', '.png', '.webp', '.bmp', '.tif', '.tiff', '.gif'):
        method = 'image-ocr-2pass'
        arr = np.frombuffer(data_bytes, dtype=np.uint8)
        bgr = cv2.imdecode(arr, cv2.IMREAD_COLOR)
        if bgr is None:
            pil_im = Image.open(io.BytesIO(data_bytes)).convert('RGB')
            bgr = cv2.cvtColor(np.array(pil_im), cv2.COLOR_RGB2BGR)
        prev = clean_preview_image(bgr)
        if prev:
            previews.append({'label': f'Ảnh đề bài ({filename})', 'dataUrl': prev})
        diagram_crops.extend(extract_diagram_crops(bgr))
        ocr_t, toks = ocr_two_pass(bgr)
        all_tokens.extend(toks)
        text_parts.append(ocr_t)

    else:
        method = 'plain-text'
        text_parts.append(data_bytes.decode('utf-8', errors='replace'))

    full_text = '\n'.join(text_parts).strip()
    full_text = full_text.replace('\u2212', '-').replace('\u00b7', '.')
    parsed = parse_problem_hints(full_text, all_tokens)
    requirements = extract_problem_requirements(full_text)

    # Phân tích hình học mặt cắt 2D trực tiếp từ ảnh tải lên (chống nhận nhầm thành hình tròn)
    crops_top = diagram_crops[:4]
    sec_crop = next((c for c in crops_top if c.get('kind') == 'section' and c.get('vector', {}).get('statsNorm')), None)
    if sec_crop is None:
        sec_crop = next((c for c in crops_top if c.get('vector', {}).get('statsNorm')), None)

    analyzed_section = None
    if sec_crop:
        vec = sec_crop['vector']
        st = vec['statsNorm']
        hints = parsed['hints']
        if not vec.get('isCircular') and hints.get('sectionType') == 'circle' and 'sectionType' not in parsed['fieldSources']:
            hints['sectionType'] = 't-section'
        ref_h = max(4.0, float(hints.get('hw') or 15.0) + float(hints.get('tf') or 2.5))
        analyzed_section = {
            'sourceLabel': sec_crop.get('label', 'Mặt cắt ngang từ ảnh'),
            'aspect': vec.get('aspect', 1.0),
            'isCircular': vec.get('isCircular', False),
            'polygons': vec.get('polygons', []),
            'refH': round(ref_h, 2),
            'statsNorm': st
        }

    return {
        'ok': True,
        'filename': filename,
        'method': method,
        'extractedText': full_text,
        'previews': previews,
        'diagramCrops': crops_top,
        'analyzedSection': analyzed_section,
        'requirements': requirements,
        'hints': parsed['hints'],
        'fieldSources': parsed['fieldSources'],
        'detectedDetails': parsed['detectedDetails']
    }


class MechanicsHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def do_POST(self):
        if self.path != '/api/extract-problem':
            self.send_error(404, 'Not found')
            return
        try:
            length = int(self.headers.get('Content-Length', '0'))
            if length <= 0 or length > 40 * 1024 * 1024:
                self._send_json(400, {'ok': False, 'error': 'Tệp rỗng hoặc vượt quá giới hạn 40 MB.'})
                return
            body = self.rfile.read(length)
            payload = json.loads(body.decode('utf-8'))
            filename = payload.get('filename', 'upload.bin')
            b64 = payload.get('dataBase64', '')
            if ',' in b64:
                b64 = b64.split(',', 1)[1]
            raw_bytes = base64.b64decode(b64)
            result = extract_uploaded_file(filename, raw_bytes)
            self._send_json(200, result)
        except Exception as e:
            self._send_json(500, {'ok': False, 'error': f'Lỗi đọc tệp: {str(e)}'})

    def _send_json(self, status, obj):
        raw = json.dumps(obj, ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)


if __name__ == '__main__':
    port = 8765
    httpd = ThreadingHTTPServer(('127.0.0.1', port), MechanicsHandler)
    print(f'Mechanics Studio Server running at http://127.0.0.1:{port}', flush=True)
    httpd.serve_forever()
