# Kế hoạch kiến trúc kỹ thuật và triển khai (Giai đoạn 3)

Tài liệu này chuyển hóa `Prompt.md` và `idea.md` thành thiết kế kỹ thuật cụ thể cho Giai đoạn 4 (`code.md` và mã nguồn), đồng thời ghi nhận kết quả đã trích xuất xong toàn bộ kho hình ảnh ví dụ và bài tập nhỏ từ hai cuốn giáo trình gốc.

## 1. Kho hình ảnh ví dụ và bài tập đã trích xuất

Toàn bộ hình vẽ trong hai tệp PDF scan đã được cắt tự động (150 DPI, lưu định dạng PNG tối ưu dung lượng) vào thư mục `assets/figures/` kèm mục lục `assets/figures/manifest.json`:

- **Cơ Lý Thuyết (`assets/figures/clt/`):** 437 hình PNG (287 hình lý thuyết và ví dụ từ Chương 1 đến Chương 15; 150 hình bài tập tự giải ở Phần IV gồm Tĩnh học, Động học, Động lực học).
- **Sức Bền Vật Liệu (`assets/figures/sbvl/`):** 812 hình PNG (645 hình lý thuyết và ví dụ; 167 hình thuộc mục Bài tập cuối các chương 2 đến 15).
- **Bước làm sạch nhẹ đầu Giai đoạn 4:** Qua kiểm tra mẫu, tập `clt` sạch 100%, còn tập `sbvl` có một tỉ lệ nhỏ khối cắt nhầm đoạn chữ đậm do nền giấy scan tối. Trước khi sinh tệp chỉ mục JS cho web, chạy một bộ lọc hậu xử lý nhanh loại bỏ các khung chỉ chứa chữ (không có nét thẳng/cong kỹ thuật dài) để thư viện ảnh bài tập sạch hoàn toàn.

## 2. Kiến trúc hệ thống tối giản

Ứng dụng được xây dựng theo hướng web tĩnh thuần (**HTML5 + CSS3 + Vanilla JavaScript**, không dùng build tool, không cần máy chủ backend, không đăng nhập) để sinh viên có thể bấm đúp mở trực tiếp tệp `index.html` trên máy tính hoặc đưa lên GitHub Pages / Hosting tĩnh bất kỳ.

### Cấu trúc thư mục dự án

```text
f:\Bài Tập\Tạo web\
├── index.html                  # Giao diện 2 tab giáo trình + 3 tab con độc lập
├── css/
│   └── styles.css              # Bố cục học thuật sạch, hỗ trợ 375px đến 1440px
├── js/
│   ├── store.js                # Kho trạng thái tách biệt tuyệt đối cho 2 giáo trình
│   ├── svg-clt.js              # 15+ hình minh họa SVG thực tế + sơ đồ kỹ thuật Cơ Lý Thuyết
│   ├── svg-sbvl.js             # 15+ hình minh họa SVG thực tế + sơ đồ kỹ thuật Sức Bền Vật Liệu
│   └── app.js                  # Điều khiển giao diện, chuyển tab 2 tầng, tìm kiếm, lightbox ảnh
├── data/
│   ├── clt-data.js             # Dữ liệu 15 chương Cơ Lý Thuyết (Lý thuyết + Tóm tắt)
│   ├── sbvl-data.js            # Dữ liệu 15 chương Sức Bền Vật Liệu (Lý thuyết + Tóm tắt)
│   └── figures-manifest.js     # Bản JS của manifest.json (chạy được cả qua file:// không lỗi CORS)
└── assets/
    └── figures/
        ├── manifest.json       # Mục lục JSON gốc
        ├── clt/                # 437 ảnh PNG trích xuất từ Cơ Lý Thuyết
        └── sbvl/               # Ảnh PNG trích xuất từ Sức Bền Vật Liệu
```

### Công nghệ phụ trợ duy nhất
- **KaTeX** (nạp qua CDN chính thức với fallback rõ ràng nếu mất mạng): hiển thị công thức toán học (vectơ, đạo hàm, tích phân, phân số, ma trận, ứng suất, mômen quán tính) nhanh và sắc nét.

## 3. Thiết kế điều hướng 2 tầng và cô lập trạng thái

### Phân cấp tab
1. **Tab cấp 1 (chọn giáo trình, cố định trên thanh điều hướng đầu trang):**
   - `Cơ Lý Thuyết` (Vũ Duy Cường, 15 chương + Bài tập Phần IV)
   - `Sức Bền Vật Liệu` (Đỗ Kiến Quốc chủ biên, 15 chương + Bài tập cuối chương)
2. **Tab cấp 2 (3 tab con nằm độc lập trong từng giáo trình):**
   - **Lý thuyết:** Mục lục chương bên trái (hoặc ngăn kéo trên di động), nội dung lý thuyết trọng tâm bên phải gồm bản chất vật lý, hệ công thức KaTeX kèm quy ước dấu của tác giả, hình minh họa SVG thực tế chuẩn kỹ thuật, và dải hình gốc trích từ sách để đối chiếu trực tiếp.
   - **Tóm tắt lý thuyết:** Chế độ ôn thi cấp tốc dạng thẻ gọn cho từng chương gồm 3 đến 5 ý cốt lõi, bộ công thức bỏ túi, cảnh báo lỗi hay sai khi làm bài và ghi chú đính chính 2 lỗi in của sách gốc.
   - **Bài tập nhỏ:** Lưới thẻ hình ảnh ví dụ và bài tập trích xuất từ giáo trình, có bộ lọc theo từng chương và lọc riêng `Bài tập` / `Ví dụ lý thuyết`, dùng `loading="lazy"` để tải nhẹ, hỗ trợ bấm vào bất kỳ hình nào để mở chế độ phóng to (Lightbox) kèm chuyển hình trước/sau và ghi rõ số trang sách gốc.

### Cơ chế tách biệt trạng thái (`js/store.js`)
Hai giáo trình không dùng chung bất kỳ biến trạng thái hiển thị nào. Dữ liệu trạng thái lưu thành hai nhánh độc lập trong bộ nhớ và trong `localStorage` (`mech_state_clt_v1` và `mech_state_sbvl_v1`):

```javascript
{
  activeSubTab: 'ly-thuyet', // 'ly-thuyet' | 'tom-tat' | 'bai-tap'
  activeChapterId: 'ch01',
  scrollY: {
    'ly-thuyet': 0,
    'tom-tat': 0,
    'bai-tap': 0
  },
  searchQuery: '',
  exerciseChapter: 'all',    // 'all' hoặc 'ch01'..'ch15' / 'bt-tinh'..
  exerciseKind: 'bai-tap',   // 'bai-tap' | 'ly-thuyet' | 'all'
  completedChapters: []      // Danh sách chương sinh viên tự đánh dấu đã ôn
}
```

Khi người dùng chuyển từ Tab A sang Tab B:
1. Lưu ngay vị trí cuộn hiện tại (`window.scrollY`) vào nhánh `state[A].scrollY[activeSubTab]`.
2. Đổi giáo trình hiển thị sang nhánh `state[B]` và render lại giao diện từ dữ liệu riêng của B.
3. Khôi phục đúng tab con, chương đang mở, từ khóa tìm kiếm, bộ lọc bài tập và cuộn về đúng vị trí `scrollY` trước đó của B.

## 4. Quy chuẩn nội dung và hình minh họa SVG

- **Dữ liệu 30 chương (`clt-data.js` và `sbvl-data.js`):** Mỗi chương chứa đầy đủ các trường `id`, `part` (nếu có), `number`, `title`, `pages`, `coreSummary` (3-5 ý dễ hiểu), `theorySections` (giải thích chi tiết dễ tiếp thu), `formulas` (mảng `{ label, latex, note }`), `commonMistakes` (lỗi hay sai), `svgId` (khóa gọi hình SVG thực tế), và `realWorldContext` (mô tả vật thể thực tế đi kèm).
- **Hệ thống hình SVG (`svg-clt.js` và `svg-sbvl.js`):** Mỗi chương có ít nhất 1 sơ đồ SVG độ phân giải độc lập (`viewBox` chuẩn 720x340), phối màu nhất quán:
  - Kết cấu/vật thể thực tế: xám đậm và xanh thép.
  - Ngoại lực / tải trọng: đỏ cam đậm.
  - Phản lực liên kết / nội lực / ứng suất: xanh dương và xanh lục.
  - Trục tọa độ, đường trung hòa, tâm vận tốc tức thời: nét đứt mảnh kèm nhãn ký hiệu đúng bản gốc giáo trình.

## 5. Trình tự triển khai và kiểm thử ở Giai đoạn 4

1. **Làm sạch và đóng gói chỉ mục ảnh:** Lọc các khung chữ lạc trong `assets/figures/sbvl/`, sinh tệp `data/figures-manifest.js` cho toàn bộ ảnh hợp lệ của hai giáo trình.
2. **Xây dựng dữ liệu 30 chương:** Viết đầy đủ `data/clt-data.js` (15 chương) và `data/sbvl-data.js` (15 chương) bám sát 100% nội dung và công thức đã đối chiếu ảnh gốc ở `idea.md`.
3. **Vẽ bộ 30 hình minh họa SVG thực tế:** Triển khai `js/svg-clt.js` (15 hình) và `js/svg-sbvl.js` (15 hình) đúng ký hiệu và quy ước dấu của từng tác giả.
4. **Hoàn thiện giao diện và logic 2 tầng tab:** Viết `index.html`, `css/styles.css`, `js/store.js`, `js/app.js` và tài liệu triển khai `code.md`.
5. **Kiểm thử nghiệm thu trên trình duyệt (1440px và 375px):**
   - Kiểm tra cô lập trạng thái giữa `Cơ Lý Thuyết` và `Sức Bền Vật Liệu` (chuyển qua lại giữ nguyên chương, tab con, từ khóa lọc và vị trí cuộn).
   - Kiểm tra hiển thị KaTeX trên cả 30 chương không có lỗi cú pháp hay lộ mã thô.
   - Kiểm tra hiển thị SVG kỹ thuật và tải ảnh trong tab `Bài tập nhỏ` (không ảnh gãy, lightbox phóng to hoạt động mượt).
   - Rà soát mã nguồn đảm bảo không lỗi console và không có code thừa.
