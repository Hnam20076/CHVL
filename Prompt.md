# Prompt chuẩn hóa dự án tóm tắt lý thuyết hai giáo trình Cơ học

Tài liệu này là đầu vào gốc cho toàn bộ quy trình 4 giai đoạn: `Prompt.md` -> `idea.md` -> `plan.md` -> `code.md`. Mọi quyết định về nội dung, hình ảnh minh họa và kiến trúc ứng dụng ở các giai đoạn sau phải bám sát các ràng buộc dưới đây.

## 1. Mục tiêu dự án

Xây dựng một ứng dụng web học tập tĩnh (chạy trực tiếp trên trình duyệt, không cần backend hay đăng nhập) giúp sinh viên kỹ thuật ôn tập nhanh và hiểu bản chất lý thuyết của hai môn học nền tảng từ hai giáo trình gốc trong thư mục làm việc:

1. Giáo trình 1: `F:\Bài Tập\Tạo web\Vũ Duy Cường, cơ lý thuyết, NXB Đại học Quốc gia TP. HCM, 2018.pdf` (303 trang, bản scan, 3 phần lý thuyết gồm 15 chương từ trang 9 đến trang 252, kèm Phần IV Bài toán tự giải từ trang 253 đến trang 302).
2. Giáo trình 2: `F:\Bài Tập\Tạo web\Đỗ Kiến Quốc, Nguyễn Thị Hiền Lương, Bùi Công Thành, Hoàng Lê Tuấn, Trần Tấn Quốc, Giáo trình sức bền vật liệu, NXB Đại học Quốc gia TP. HCM, 2019..pdf` (307 trang, bản scan 196.84 MB, 15 chương từ trang 9 đến trang 301, kèm Phụ lục bảng tra thép hình cán nóng trang 302 đến trang 305).

## 2. Ràng buộc cốt lõi (bắt buộc tuân thủ)

1. Nguồn dữ liệu duy nhất: Toàn bộ định nghĩa, định lý, công thức, quy ước dấu, hệ tọa độ và bảng tra BẮT BUỘC trích xuất từ hai tệp PDF trên. KHÔNG ĐƯỢC tự suy diễn hoặc lấy quy ước từ giáo trình khác làm sai lệch ký hiệu của tác giả. Nếu trang scan bị mờ hoặc công thức khó đọc, phải ghi chú rõ `[cần kiểm tra lại trang N]` thay vì đoán.
2. Đọc kỹ cả hai cuốn PDF scan: Cả hai tệp đều không có lớp văn bản (text layer = 0). Khi đọc nội dung ở giai đoạn 2, BẮT BUỘC kết hợp trích xuất OCR theo từng cụm trang bằng `Read-PDF-Tool.exe` và đối chiếu hình ảnh trang gốc đối với mọi công thức toán học, hình vẽ cơ hệ và biểu đồ nội lực.
3. Chọn lọc trọng tâm, viết dễ hiểu: Với mỗi chương, phải đọc hết nội dung chương đó rồi lọc ra phần quan trọng nhất (khái niệm cốt lõi, công thức dùng để giải bài tập/thi, điều kiện áp dụng, lỗi sinh viên hay mắc). Viết lại bằng tiếng Việt rõ ràng, câu ngắn gọn, tránh văn phong khuôn mẫu kiểu AI; giữ nguyên thuật ngữ chuyên ngành của giáo trình.
4. Hình ảnh minh họa thực tế và chính xác: Mỗi mục lý thuyết trọng tâm BẮT BUỘC đi kèm hình minh họa trực quan giúp sinh viên liên hệ ngay với vật thể hoặc kết cấu ngoài đời thực (cần cẩu, cầu giàn, trục truyền động, dầm cầu, cột nhà, bánh răng, lò xo va chạm...) kết hợp với sơ đồ lực/ứng suất/biến dạng chuẩn kỹ thuật. Hình vẽ phải đúng chiều mũi tên lực, phản lực liên kết, trục tọa độ và dạng biểu đồ (đường bậc 0, bậc 1, parabol bậc 2).
5. Tách biệt tuyệt đối hai giáo trình theo tab: Giao diện phải có hai tab độc lập (`Cơ Lý Thuyết` và `Sức Bền Vật Liệu`). Khi người dùng chuyển qua lại giữa hai tab:
   - Tab này KHÔNG ĐƯỢC làm thay đổi trạng thái của tab kia (chương đang đọc, vị trí cuộn, từ khóa tìm kiếm, bộ lọc hoặc ghi chú ôn tập nếu có đều lưu riêng theo từng giáo trình).
   - Dữ liệu nội dung, hình ảnh, chỉ mục chương và trạng thái UI của hai giáo trình phải tổ chức thành hai nhánh tách biệt hoàn toàn, không dùng chung biến trạng thái toàn cục.
6. Thiết kế tối giản, không phình tính năng: Không thêm đăng nhập, cơ sở dữ liệu, backend API, chế độ tối/sáng phức tạp hay thư viện nặng không cần thiết. Ưu tiên giải pháp nhẹ, tải nhanh, đọc rõ trên cả màn hình máy tính (1440px) và điện thoại (375px).
7. Ràng buộc ký hiệu công thức và văn bản (áp dụng vĩnh viễn cho mọi tệp): KHÔNG ĐƯỢC dùng ký tự trừ Unicode (U+2212) và dấu chấm giữa (U+00B7 hoặc lệnh LaTeX `\cdot`). BẮT BUỘC dùng dấu trừ chuẩn `-` và dấu chấm `.` trên toàn bộ công thức, hình vẽ SVG và tài liệu.

## 3. Phạm vi nội dung cần bao phủ

### Giáo trình 1: Cơ Lý Thuyết (Vũ Duy Cường, 15 chương)

- Phần I. Tĩnh học vật rắn (tr. 9-82):
  - Chương 1: Các khái niệm cơ bản và hệ tiên đề tĩnh học (tr. 10)
  - Chương 2: Thu gọn hệ lực. Phương trình cân bằng của hệ lực (tr. 19)
  - Chương 3: Các bài toán đặc biệt (Bài toán đòn phẳng, bài toán giàn) (tr. 46)
  - Chương 4: Ma sát (Ma sát trượt, ma sát lăn) (tr. 58)
  - Chương 5: Trọng tâm (tr. 72)
- Phần II. Động học (tr. 83-143):
  - Chương 6: Động học điểm (tr. 84)
  - Chương 7: Chuyển động cơ bản của vật rắn (tr. 92)
  - Chương 8: Chuyển động phức hợp của điểm (tr. 101)
  - Chương 9: Chuyển động song phẳng của vật rắn (tr. 115)
- Phần III. Động lực học (tr. 144-252):
  - Chương 10: Mở đầu động lực học. Phương trình vi phân chuyển động của chất điểm và hệ chất điểm (tr. 145)
  - Chương 11: Nguyên lý D'Alembert (tr. 155)
  - Chương 12: Các định lý tổng quát động lực học (tr. 176)
  - Chương 13: Nguyên lý di chuyển khả dĩ (tr. 206)
  - Chương 14: Phương trình tổng quát động lực học và phương trình Lagrange II (tr. 222)
  - Chương 15: Lý thuyết va chạm (tr. 238)

### Giáo trình 2: Sức Bền Vật Liệu (Đỗ Kiến Quốc chủ biên, 15 chương)

- Chương 1: Các khái niệm cơ bản (tr. 9)
- Chương 2: Lý thuyết nội lực (tr. 17)
- Chương 3: Kéo - nén đúng tâm (tr. 37)
- Chương 4: Trạng thái ứng suất (tr. 57)
- Chương 5: Lý thuyết bền (tr. 84)
- Chương 6: Đặc trưng hình học của mặt cắt ngang (tr. 93)
- Chương 7: Uốn phẳng thanh thẳng (tr. 109)
- Chương 8: Chuyển vị của dầm chịu uốn (tr. 136)
- Chương 9: Xoắn thuần túy (tr. 161)
- Chương 10: Thanh chịu lực phức tạp (tr. 187)
- Chương 11: Ổn định của thanh thẳng chịu nén (tr. 215)
- Chương 12: Uốn ngang và uốn dọc đồng thời (tr. 232)
- Chương 13: Tải trọng động (tr. 241)
- Chương 14: Tính độ bền theo trạng thái giới hạn (tr. 272)
- Chương 15: Tính độ bền khi ứng suất thay đổi theo thời gian (tr. 284)

## 4. Quy trình 4 giai đoạn bổ trợ nhau

Mỗi giai đoạn xuất ra đúng một tệp Markdown làm đầu vào trực tiếp cho giai đoạn kế tiếp. Dừng lại xác nhận với người dùng sau mỗi giai đoạn trước khi bước sang giai đoạn tiếp theo.

1. Giai đoạn 1 (`Prompt.md`): Khóa mục tiêu, phạm vi 30 chương của hai giáo trình, ràng buộc đọc PDF scan, tiêu chuẩn hình ảnh minh họa, quy tắc tách biệt 2 tab và tiêu chí nghiệm thu.
2. Giai đoạn 2 (`idea.md`): Dựa trên `Prompt.md`, đọc toàn bộ hai cuốn giáo trình theo từng chương để phân tích phần trọng tâm, viết bản thiết kế nội dung tóm tắt dễ hiểu, lập danh sách hình minh họa thực tế cho từng lý thuyết và chốt trải nghiệm học tập.
3. Giai đoạn 3 (`plan.md`): Dựa trên `Prompt.md` và `idea.md`, thiết kế cấu trúc thư mục, mô hình dữ liệu tách biệt cho hai giáo trình, cơ chế chuyển tab bảo toàn trạng thái, cách tạo và kiểm định hình ảnh (SVG kỹ thuật / ảnh minh họa thực tế), cùng danh sách kiểm thử trước khi viết code.
4. Giai đoạn 4 (`code.md` và mã nguồn): Dựa trên ba tệp trước, ghi tài liệu triển khai vào `code.md`, lập trình hoàn chỉnh ứng dụng web, chạy kiểm tra thực tế trên trình duyệt và rà soát mã nguồn để loại bỏ lỗi và code thừa.

## 5. Tiêu chí nghiệm thu cuối cùng (Đạt / Không đạt)

- Nội dung: Đủ 15 chương Cơ Lý Thuyết và 15 chương Sức Bền Vật Liệu, có dẫn chiếu số trang theo từng giáo trình, không sai lệch công thức hay ký hiệu.
- Minh họa: 100% chương và mục lý thuyết trọng tâm đều có hình minh họa gắn với ví dụ thực tế kèm chú thích dễ hiểu, hiển thị sắc nét và không vỡ bố cục.
- Cô lập tab: Đang đọc Chương X ở tab `Cơ Lý Thuyết`, chuyển sang `Sức Bền Vật Liệu` mở Chương Y rồi quay lại tab `Cơ Lý Thuyết` thì vẫn giữ nguyên Chương X, vị trí cuộn và bộ lọc của `Cơ Lý Thuyết` (và ngược lại).
- Công thức toán: Mọi công thức toán học (vectơ, đạo hàm, tích phân, ứng suất, mômen quán tính) hiển thị đúng chuẩn toán học (KaTeX/MathJax hoặc tương đương), không lộ mã thô.
- Chất lượng mã nguồn: Không lỗi console, không rò rỉ trạng thái giữa hai giáo trình, cấu trúc gọn nhẹ và dễ bổ sung chương mới.
