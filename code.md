# Tài liệu triển khai mã nguồn (Giai đoạn 4)

Tài liệu này mô tả cấu trúc mã nguồn đã xây dựng từ `Prompt.md`, `idea.md` và `plan.md`, áp dụng hệ thống thiết kế giáo dục tối giản (UI/UX Pro Max) không lạm dụng hiệu ứng phô trương, ưu tiên khả năng đọc lâu cho sinh viên.

## 1. Cấu trúc tệp triển khai

- [index.html](index.html): Khung giao diện 2 tầng tab độc lập (tầng 1 chọn `Cơ Lý Thuyết` / `Sức Bền Vật Liệu`; tầng 2 chọn 5 tab con `Lý thuyết` / `Tóm tắt lý thuyết` / `Bài tập mẫu` / `Bài tập tự giải` / `Giải bài tập (Tải file)`), mục lục chương bên trái, ngăn kéo trên màn hình di động và hộp phóng to ảnh Lightbox.
- [css/styles.css](css/styles.css): Hệ thống token màu sắc giáo dục tối giản nền giấy sáng (`#F8FAFC`), chữ độ tương phản cao (`#0F172A`), phân tách nhận diện hai giáo trình qua thuộc tính `html[data-book="clt"]` (xanh Cobalt `#2563EB`) và `html[data-book="sbvl"]` (xanh ngọc `#059669`), hỗ trợ responsive từ `375px` đến `1440px` và `prefers-reduced-motion`.
- [js/store.js](js/store.js): Quản lý trạng thái tách biệt hoàn toàn giữa hai giáo trình qua hai khóa `localStorage` độc lập (`mech_state_clt_v1` và `mech_state_sbvl_v1`), tự động lưu và khôi phục tab con đang mở, chương đang đọc, vị trí cuộn, từ khóa tìm kiếm, bộ lọc bài tập và danh sách chương đã đánh dấu ôn xong.
- [js/app.js](js/app.js): Logic hiển thị 3 tab con (`Lý thuyết`, `Tóm tắt lý thuyết`, `Bài tập nhỏ`), nạp công thức bằng KaTeX, nạp sơ đồ SVG thực tế, dải ảnh gốc theo từng chương và điều khiển Lightbox bằng chuột hoặc bàn phím (`Esc`, mũi tên trái/phải).
- [data/clt-data.js](data/clt-data.js) và [data/sbvl-data.js](data/sbvl-data.js): Toàn bộ nội dung trọng tâm, công thức đã đối chiếu ảnh gốc, lỗi hay sai và lưu ý đính chính bản in cho đủ 30 chương.
- [js/svg-clt.js](js/svg-clt.js) và [js/svg-sbvl.js](js/svg-sbvl.js): 30 hình minh họa vector SVG kết hợp bối cảnh thực tế và sơ đồ kỹ thuật chuẩn ký hiệu tác giả.
- [js/solver.js](js/solver.js): Bộ giải cơ học tính chính xác đặc trưng hình học mặt cắt ngang (6 loại mặt cắt: chữ T, chữ I, hộp, chữ nhật, tròn, vành khăn, kèm kiểm chứng đối xứng `SxTop == SxBot`), giải phản lực liên kết có kiểm tra độc lập, vẽ SVG biểu đồ nội lực (`Qy`, `Mx`, `Mz`, `Nz`) và biểu đồ ứng suất (`σz`, `τzy` có bước nhảy cánh - bụng) theo chuẩn SGK và CLO 1-2.
- [server.py](server.py): Máy chủ cục bộ cổng `8765` phục vụ trang web và cung cấp API `POST /api/extract-problem` đọc mọi định dạng tệp đề bài tải lên (`PDF` chữ/scan OCR, `Word .docx` kèm ảnh nhúng, `JPG/PNG/WEBP/BMP` OCR, `TXT`).
- [data/clt-examples.js](data/clt-examples.js) và [data/sbvl-examples.js](data/sbvl-examples.js): 28 bài tập mẫu có lời giải chi tiết 100% theo giáo trình gốc (14 bài *Cơ Lý Thuyết* + 14 bài *Sức Bền Vật Liệu*), gắn trực tiếp ảnh hình vẽ gốc đã làm nét và hiển thị công thức bằng KaTeX.
- [data/exercises-manifest.js](data/exercises-manifest.js): Chỉ mục 87 trang `Bài tập tự giải` đã khử bóng và làm nét (50 trang Phần IV *Cơ Lý Thuyết* + 37 trang Bài tập cuối chương *Sức Bền Vật Liệu*), giữ trọn đề bài, hình vẽ chi tiết và đáp số gốc.
- [data/figures-manifest.js](data/figures-manifest.js): Chỉ mục 1.069 hình vẽ gốc đã lọc sạch khung chữ lạc và khử bóng xuyên trang (`422` hình CLT + `647` hình SBVL), chạy trực tiếp qua `file://` không lỗi CORS.

## 2. Cách mở và sử dụng

- **Mở trực tiếp (không cần cài đặt):** Bấm đúp vào tệp `index.html` trong thư mục `f:\Bài Tập\Tạo web\`.
- **Chạy qua máy chủ tĩnh cục bộ (tùy chọn):**
  ```powershell
  python -m http.server 8080
  ```
  Sau đó mở trình duyệt tại `http://localhost:8080`.

## 3. Hạng mục kiểm thử nghiệm thu

1. **Cô lập 2 giáo trình:** Chọn Chương 9 + tab con `Lý thuyết` ở `Cơ Lý Thuyết` và cuộn xuống giữa trang; chuyển sang `Sức Bền Vật Liệu` mở tab `Bài tập nhỏ` lọc Chương 7; quay lại `Cơ Lý Thuyết` phải giữ nguyên Chương 9, tab `Lý thuyết` và vị trí cuộn cũ.
2. **Hiển thị toán học và SVG:** Công thức KaTeX hiển thị sắc nét trên cả 30 chương, không lộ mã LaTeX thô; hình SVG hiển thị đủ nhãn và đúng chiều mũi tên lực.
3. **Thư viện Bài tập nhỏ:** Ảnh tải lười mượt mà, bấm vào ảnh mở Lightbox phóng to rõ nét và chuyển qua lại bằng phím mũi tên.
4. **Đáp ứng đa màn hình:** Hiển thị gọn gàng không tràn ngang ở cả desktop (`1440px`) và di động (`375px`).
