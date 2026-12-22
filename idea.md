# Ý tưởng nội dung, minh họa và trải nghiệm học tập (Giai đoạn 2)

Tài liệu này cụ thể hóa `Prompt.md` sau khi đã trích xuất và đọc toàn bộ 30 chương của hai cuốn giáo trình gốc (*Cơ Lý Thuyết* của Vũ Duy Cường, 15 chương lý thuyết trang 9 đến 252; *Sức Bền Vật Liệu* do Đỗ Kiến Quốc chủ biên, 15 chương trang 9 đến 301). Đây là đầu vào trực tiếp để lập kế hoạch kiến trúc ở Giai đoạn 3 (`plan.md`).

## 1. Ý tưởng sản phẩm và trải nghiệm hai tab độc lập

Ứng dụng là một sổ tay học nhanh chạy thẳng trên trình duyệt (không cần máy chủ, không cần đăng nhập), tổ chức thành hai không gian học hoàn toàn tách biệt nằm trên thanh chuyển tab cố định ở đầu trang:

- **Tab 1: Cơ Lý Thuyết** (15 chương, chia 3 phần: Tĩnh học, Động học, Động lực học).
- **Tab 2: Sức Bền Vật Liệu** (15 chương, từ Khái niệm cơ bản đến Độ bền mỏi).

### Quy tắc cô lập trạng thái giữa hai tab
- Khi sinh viên đang đọc Chương 9 ở tab Cơ Lý Thuyết (cuộn xuống giữa trang, đang lọc từ khóa "tâm vận tốc") rồi bấm sang tab Sức Bền Vật Liệu để tra Chương 7, sau đó quay lại tab Cơ Lý Thuyết, toàn bộ chương đang mở, vị trí cuộn, từ khóa tìm kiếm và danh sách chương đã đánh dấu hoàn thành của Cơ Lý Thuyết phải còn nguyên vẹn.
- Hai tab dùng hai kho dữ liệu riêng (`clt` và `sbvl`) và hai khóa lưu trạng thái độc lập trong trình duyệt. Việc thao tác ở môn này không bao giờ làm thay đổi giao diện hay trạng thái của môn kia.

### Cấu trúc thống nhất của mỗi chương
Mỗi chương được trình bày theo đúng 4 khối để sinh viên đọc nhanh trước giờ học hoặc ôn thi trong 5 phút:
1. **Trọng tâm cần nhớ**: 3 đến 5 ý cốt lõi nhất của chương, viết bằng câu ngắn dễ hiểu, dẫn chiếu đúng số trang sách gốc.
2. **Công thức và quy ước dấu**: Các công thức dùng để giải bài tập và đi thi, giữ nguyên ký hiệu của tác giả (hiển thị bằng KaTeX).
3. **Hình minh họa thực tế gắn sơ đồ kỹ thuật**: 1 đến 2 hình minh họa cho mỗi chương, đặt vật thể ngoài đời thực ngay cạnh hoặc chồng lớp với sơ đồ phân tích lực, vận tốc, nội lực hoặc ứng suất.
4. **Lỗi hay sai khi làm bài**: 3 đến 4 điểm sinh viên thường nhầm dấu, nhầm điều kiện áp dụng hoặc quên đổi đơn vị.

## 2. Chiến lược hình ảnh minh họa thực tế chuẩn kỹ thuật

Để vừa trực quan như vật thể ngoài đời vừa chính xác tuyệt đối về kỹ thuật, toàn bộ hình minh họa sẽ được thiết kế dạng **vector SVG kỹ thuật kết hợp bối cảnh thực tế** (không dùng ảnh AI sinh ngẫu nhiên dễ sai chiều lực, sai quy ước dấu hoặc sai chữ tiếng Việt):

- **Lớp bối cảnh thực tế**: Vẽ rõ kết cấu/máy móc quen thuộc (cần cẩu, dầm cầu, cầu giàn mái xưởng, thang tựa tường, cánh cửa bản lề, ô tô qua cầu cong, hộp giảm tốc bánh răng, búa đóng cọc, trục truyền động lắp puli, cột móng chịu gió, lò xo giảm chấn, trục tàu hỏa).
- **Lớp kỹ thuật chuẩn giáo trình**: Vẽ chính xác hệ trục tọa độ, chiều mũi tên lực/phản lực/vectơ vận tốc/gia tốc, chiều dương mômen, bề lõm parabol của biểu đồ $M_x$ (căng thớ dưới vẽ xuống dưới), vòng tròn Mohr (trục $\tau$ hướng xuống cho ứng suất, trục $I_{uv}$ hướng lên cho quán tính), đường trung hòa và lõi tiết diện.
- **Ưu điểm**: Phóng to trên màn hình điện thoại hay máy tính đều sắc nét, tải tức thì, chạy offline hoàn toàn và kiểm định được từng mũi tên, từng ký hiệu theo đúng hai cuốn sách.

---

## 3. Bản đồ trọng tâm và minh họa: Giáo trình 1 - Cơ Lý Thuyết (Vũ Duy Cường)

Ký hiệu thống nhất theo sách gốc: hệ lực $\Phi(F_k)$, mômen tâm $\vec{m}_O(\vec{F})$, vectơ chính $\vec{R}'$, mômen chính $\vec{M}_O$, vận tốc $\vec{V}$, gia tốc $\vec{W}$, vận tốc góc $\omega$, gia tốc góc $\varepsilon$, momen quán tính $J$, lực quán tính $\vec{F}^{qt}$, động lượng $\vec{Q}$, lực suy rộng $Q_i$, xung lực va chạm $\vec{S}$.

### Phần I: Tĩnh học vật rắn (tr. 9-82)

1. **Chương 1: Các khái niệm cơ bản và hệ tiên đề tĩnh học (tr. 10-18)**
   - Trọng tâm: Vật rắn tuyệt đối, mômen lực đối với tâm và trục, 6 tiên đề tĩnh học (tập trung Tiên đề 4 tương tác, Tiên đề 5 hóa rắn, Tiên đề 6 giải phóng liên kết), và bảng nhận diện 8 loại phản lực liên kết thường gặp.
   - Công thức chính: $\vec{m}_O(\vec{F}) = \vec{r} \times \vec{F}$ (1.1), $m_\Delta(\vec{F}) = \pm d F_\perp$ (1.3), $\text{hc}_\Delta[\vec{m}_{O \in \Delta}(\vec{F})] = m_\Delta(\vec{F})$ (1.4).
   - Lỗi hay sai: Quên chiều xác định của liên kết tựa và dây; đặt thiếu mômen ngẫu $M_A$ ở ngàm phẳng; nhầm thanh bất kỳ với liên kết thanh.
   - Hình minh họa: (a) Mái hiên gắn tường có thanh chống chéo kèm sơ đồ giải phóng liên kết ngàm/bản lề/dây; (b) Cánh cửa bản lề chịu lực đẩy xiên minh họa $m_\Delta(\vec{F})$ và cánh tay đòn $d$.

2. **Chương 2: Thu gọn hệ lực. Phương trình cân bằng của hệ lực (tr. 19-45)**
   - Trọng tâm: Hai bất biến $\vec{R}'$ và $\vec{M}_O$, định lý tương đương cơ bản, tính chất ngẫu lực, thu gọn lực phân bố phẳng, 3 dạng phương trình cân bằng phẳng độc lập và phương pháp tách vật/hóa rắn cho hệ vật.
   - Công thức chính: $\vec{R}' = \sum \vec{F}_k$ (2.1), $\vec{M}_O = \sum \vec{m}_O(\vec{F}_k)$ (2.3), lực phân bố đều $R = q_0 l$ đặt tại $l/2$ (2.6), điều kiện cân bằng $\vec{R}' = 0, \vec{M}_O = 0$ (2.8), hệ PT phẳng 3 dạng (2.13-2.15).
   - Lỗi hay sai: Đưa ngẫu lực vào PT hình chiếu lực; chọn 3 tâm mômen thẳng hàng ở dạng 3; quên đổi chiều cặp nội lực trực đối khi tách vật.
   - Hình minh họa: (a) Dầm cầu có đoạn hẫng chịu xe, tải gió phân bố $q$ và ngẫu $M$ kèm sơ đồ thay $Q = q_0 l$; (b) Hệ 2 dầm nối khớp bản lề tách rời thể hiện cặp phản lực trực đối tại khớp.

3. **Chương 3: Các bài toán đặc biệt (tr. 46-57)**
   - Trọng tâm: Cân bằng đòn phẳng bằng 1 PT mômen quanh trục quay; điều kiện giàn phẳng tĩnh định $k = 2n - 3$; 3 phương pháp tính nội lực giàn (tách nút, mặt cắt Ritter, tĩnh đồ Maxwell-Cremona).
   - Công thức chính: $\sum m_O(\vec{F}_k) = 0$; $k = 2n - 3$; quy ước mũi tên ứng lực thanh hướng ra khỏi nút (dương là kéo, âm là nén).
   - Lỗi hay sai: Cắt Ritter quá 3 thanh ẩn; đổi dấu sai khi chuyển ứng lực thanh từ nút này sang nút kế tiếp.
   - Hình minh họa: Khung giàn mái nhà xưởng thép gắn sơ đồ phóng đại tách nút $A$ và mặt cắt Ritter $m\text{-}m$ cắt qua 3 thanh kèm tâm mômen $C, E$.

4. **Chương 4: Ma sát (tr. 58-71)**
   - Trọng tâm: Mô hình phản lực tiếp xúc có ma sát ($N, F_{ms}, M_x, M_l$), định luật Coulomb tĩnh (bất đẳng thức tạo miền cân bằng) và động, góc và nón ma sát, bài toán dây ôm trụ và con lăn kết hợp ma sát trượt + lăn.
   - Công thức chính: $F_{ms} \le fN$, $M_l \le k_2 N$ (4.1-4.2), $\text{tg}\varphi = f$, $\alpha \le \varphi$; dây ôm trụ $P/Q = e^{f\alpha}$; khởi động con lăn $RQ + kP < M \le (Rf + k)P$.
   - Lỗi hay sai: Luôn gán $F_{ms} = fN$ ở trạng thái tĩnh; cho trượt và lăn cùng đạt tới hạn một lúc; chỉ xét một chiều xu hướng chuyển động.
   - Hình minh họa: (a) Thang tựa tường có người leo kèm nón ma sát góc $2\varphi$; (b) Bánh xe chủ động trên mặt đường ngang thể hiện đồng thời $\vec{F}_{ms}$ và ngẫu ma sát lăn $M_l$.

5. **Chương 5: Trọng tâm (tr. 72-82)**
   - Trọng tâm: Trọng tâm vật đồng chất quy về thể tích/diện tích/chiều dài; 5 phương pháp tìm trọng tâm (đối xứng, phân chia, bù trừ lỗ khuyết, tích phân, thực nghiệm cân); trọng tâm các hình cơ bản.
   - Công thức chính: $x_C = \frac{\sum S_k x_k}{\sum S_k}$ (5.7), cung tròn $x_C = R\frac{\sin\alpha}{\alpha}$ (5.13), hình quạt tròn $x_C = \frac{2}{3}R\frac{\sin\alpha}{\alpha}$, chóp/nón cách đáy $\frac{1}{4}$ chiều cao (5.15).
   - Lỗi hay sai: Quên dấu trừ cho lỗ khuyết ở cả tử số và mẫu số; thế góc $\alpha$ bằng độ thay vì radian.
   - Hình minh họa: (a) Đĩa mặt bích tròn khoét lỗ lệch tâm minh họa phương pháp bù trừ; (b) Máy bay đặt bánh lên hai bàn cân minh họa phương pháp thực nghiệm.

### Phần II: Động học (tr. 83-143)

6. **Chương 6: Động học điểm (tr. 84-91)**
   - Trọng tâm: Mô tả chuyển động theo 3 hệ (Descartes, tọa độ cực, tọa độ tự nhiên gắn tam diện Frenet $M\tau nb$); ý nghĩa vật lý của $W_\tau$ và $W_n$; đánh giá thẳng/cong và nhanh dần/chậm dần.
   - Công thức chính: $\vec{V} = \dot{\vec{r}}, \vec{W} = \ddot{\vec{r}}$ (6.3-6.4); tọa độ cực (6.9-6.10); tự nhiên $\vec{V} = \dot{s}\vec{\tau}$, $W_\tau = \ddot{s}$, $W_n = V^2/\rho$ (6.12-6.15); Xycloit (6.17-6.18).
   - Lỗi hay sai: Nhầm $W_\tau$ với $W$; tưởng chuyển động cong đều có $W_n = 0$.
   - Hình minh họa: (a) Ô tô tăng tốc khi vào cua cong kèm tam diện Frenet và $\vec{V}, \vec{W}_\tau, \vec{W}_n, \vec{W}$; (b) Đinh trên vành bánh xe lăn vẽ quỹ đạo Xycloit.

7. **Chương 7: Chuyển động cơ bản của vật rắn (tr. 92-100)**
   - Trọng tâm: Bản chất tịnh tiến (kể cả tịnh tiến tròn); chuyển động quay quanh trục cố định và quy luật phân bố tuyến tính của $V, W$ theo bán kính; tỉ số truyền bánh răng, đai, xích và cơ cấu cam.
   - Công thức chính: $\vec{V}_B = \vec{V}_A, \vec{W}_B = \vec{W}_A$ (7.2-7.3); $V = r\omega$, $W_\tau = r\varepsilon$, $W_n = r\omega^2$, $\text{tg}\alpha = \varepsilon/\omega^2$; tỉ số truyền $\frac{\omega_2}{\omega_1} = \pm \frac{R_1}{R_2} = \pm \frac{Z_1}{Z_2}$ (7.11).
   - Lỗi hay sai: Đánh đồng tịnh tiến với chuyển động thẳng; quên đổi $n$ (vòng/phút) sang rad/s; nhầm chiều quay ăn khớp ngoài và ăn khớp trong.
   - Hình minh họa: (a) Đu quay công viên (cabin tịnh tiến tròn + vành bánh quay quanh trục cố định) kèm phân bố tam giác $V, W$; (b) Hộp giảm tốc bánh răng kéo tời nâng vật.

8. **Chương 8: Chuyển động phức hợp của điểm (tr. 101-114)**
   - Trọng tâm: Phân biệt chuyển động tuyệt đối, tương đối và theo; định lý hợp vận tốc và hợp gia tốc; bản chất và quy tắc dựng gia tốc Coriolis $\vec{W}_C$; cách chọn hệ động cho bài toán cơ cấu.
   - Công thức chính: $\vec{V}_a = \vec{V}_r + \vec{V}_e$ (8.7); $\vec{W}_a = \vec{W}_r + \vec{W}_e + \vec{W}_C$ (8.8); $\vec{W}_C = 2\vec{\omega}_e \times \vec{V}_r$, độ lớn $2\omega_e V_{r\perp}$ quay $90^\circ$ theo chiều $\vec{\omega}_e$ (8.9).
   - Lỗi hay sai: Quên $\vec{W}_C$ khi hệ động quay; quay ngược chiều $90^\circ$ khi dựng $\vec{W}_C$; dùng $\omega_a$ thay vì $\omega_e$.
   - Hình minh họa: (a) Viên bi trượt dọc rãnh trên đĩa quay minh họa cách dựng $\vec{W}_C$; (b) Cơ cấu cần gạt / Culit gắn hệ động lên thanh trượt cùng sơ đồ vectơ vận tốc và gia tốc tại con chạy.

9. **Chương 9: Chuyển động song phẳng của vật rắn (tr. 115-143)**
   - Trọng tâm: Phân tích chuyển động song phẳng theo cực $A$; quan hệ vận tốc hai điểm và phương pháp Tâm vận tốc tức thời (TVTTT) $P$; quan hệ gia tốc hai điểm; công thức Willis cho cơ cấu hành tinh/vi sai và ròng rọc động.
   - Công thức chính: $\vec{V}_M = \vec{V}_N + \vec{\omega} \times \overrightarrow{NM}$ (9.8); $V_M = PM.\omega$; $\vec{W}_M = \vec{W}_N + \vec{W}_{MN}^\tau + \vec{W}_{MN}^n$ (9.10-9.11); Willis $\frac{\omega_1 - \omega_0}{\omega_2 - \omega_0} = \pm \frac{R_2}{R_1}$ (9.15-9.18).
   - Lỗi hay sai: Dùng TVTTT $P$ để tính gia tốc (thực tế $\vec{W}_P \ne 0$); vẽ ngược chiều $\vec{W}_{MN}^n$ (phải hướng từ $M$ về $N$).
   - Hình minh họa: (a) Cơ cấu trục khuỷu - thanh truyền - piston trong động cơ đốt trong kèm cách dựng TVTTT $P$ và phân tích gia tốc; (b) Bộ truyền bánh răng hành tinh hộp số tự động minh họa công thức Willis.

### Phần III: Động lực học (tr. 144-252)

10. **Chương 10: Mở đầu động lực học. PTVP chuyển động chất điểm và hệ chất điểm (tr. 145-154)**
    - Trọng tâm: Hệ quy chiếu quán tính, lập PTVP chất điểm trong Descartes (chưa biết quỹ đạo) và tự nhiên $M\tau nb$ (đã biết quỹ đạo), phân biệt bài toán thuận và bài toán nghịch.
    - Công thức chính: $m\ddot{\vec{r}} = \vec{F}$ (10.1), dạng Descartes (10.2), dạng tự nhiên $m\ddot{s} = F_\tau, mV^2/\rho = F_n, 0 = F_b$ (10.3), hệ chất điểm (10.4-10.5).
    - Lỗi hay sai: Viết PTVP tại vị trí đặc biệt thay vì vị trí bất kỳ; quên kiểm tra điều kiện áp lực $R > 0$; quên khử độ giãn tĩnh lò xo.
    - Hình minh họa: (a) Xe tải chạy qua cầu cong gắn hệ trục $M\tau n$ và lực $\vec{P}, \vec{R}, \vec{F}$; (b) Hệ thống treo 2 bậc tự do của xe tải (thùng xe, nhíp, bánh xe, lốp).

11. **Chương 11: Nguyên lý D'Alembert (tr. 155-175)**
    - Trọng tâm: Momen quán tính trục $J_\Delta$, tích quán tính $J_{xy}$, định lý dời trục song song; nguyên lý D'Alembert đưa bài toán động lực về cân bằng tĩnh; thu gọn lực quán tính và điều kiện cân bằng động ổ trục quay.
    - Công thức chính: $J_\Delta = J_{\Delta C} + Md^2$ (11.12); $\vec{F}^{qt} = -m\vec{W}$ (11.14); $\vec{R}^{qt} = -M\vec{W}_C$ (11.19); $\vec{M}_C^{qt} = -\varepsilon J_{Cz}\vec{k}$ (11.22); cân bằng động: $x_C = y_C = 0$ và $J_{zx} = J_{zy} = 0$ (11.25).
    - Lỗi hay sai: Vẽ cùng chiều thay vì ngược chiều gia tốc cho $\vec{R}^{qt}, M_C^{qt}$; bỏ quên tích quán tính khi đĩa quay lắp lệch góc; quên kiểm tra điều kiện lăn không trượt $|F_{ms}| \le fN$.
    - Hình minh họa: (a) Đĩa tuabin lắp nghiêng góc $\alpha$ trên trục quay gây cặp phản lực động tại 2 ổ bi; (b) Bánh xe chủ động ô tô lăn không trượt có đủ lực thực và hệ lực quán tính.

12. **Chương 12: Các định lý tổng quát động lực học (tr. 176-205)**
    - Trọng tâm: 3 định lý khử nội lực (chuyển động khối tâm, động lượng, momen động lượng) và các định luật bảo toàn; Định lý động năng (công cụ chủ lực cho cơ hệ 1 bậc tự do nhiều vật); công của các lực kỹ thuật và bảo toàn cơ năng.
    - Công thức chính: $M\vec{W}_C = \sum \vec{F}_k^e$ (12.6); $\frac{d\vec{Q}}{dt} = \sum \vec{F}_k^e$ (12.8); $\frac{dL_\Delta}{dt} = \sum m_\Delta(\vec{F}_k^e)$ (12.12); song phẳng $T = \frac{1}{2}J_C\omega^2 + \frac{1}{2}MV_C^2$ (12.37); $\Delta T = \sum A_k^e + \sum A_k^i$ (12.41); $dA(F_{ms}) = 0$ khi lăn không trượt (12.30).
    - Lỗi hay sai: Tính công ma sát trượt khi lăn không trượt khác 0; quên 1 trong 2 số hạng động năng song phẳng; không kiểm tra điều kiện dây căng hay không nhảy khỏi nền.
    - Hình minh họa: (a) Dòng nước chảy qua cút ống cong công nghiệp tìm phản lực ống bằng định lý động lượng; (b) Băng chuyền nghiêng kéo kiện hàng qua 2 trống quay gom động năng cơ hệ.

13. **Chương 13: Nguyên lý di chuyển khả dĩ (tr. 206-221)**
    - Trọng tâm: Phân biệt di chuyển khả dĩ và di chuyển thực; xác định số bậc tự do và hệ tọa độ suy rộng đủ; 3 cách tính lực suy rộng $Q_i$; tìm nhanh điều kiện cân bằng và phản lực liên kết không cần tách vật.
    - Công thức chính: $\sum \vec{F}_k . \delta\vec{r}_k = \sum Q_i \delta q_i$ (13.9-13.10); $Q_i = -\frac{\partial \Pi}{\partial q_i} + Q_i^{\text{không thế}}$; cân bằng $\sum \delta A_k = 0 \Leftrightarrow Q_i = 0$ (13.13-13.14).
    - Lỗi hay sai: Quên khử biến phân phụ thuộc nhau; sai dấu $\delta(\cos\beta) = -\sin\beta\,\delta\beta$; giải phóng thừa liên kết khi tìm phản lực.
    - Hình minh họa: (a) Máy ép đòn khuỷu đối xứng thể hiện khuếch đại lực nén qua các di chuyển khả dĩ; (b) Hệ dầm ghép bản lề Gerber bỏ 1 gối tựa thay bằng phản lực $R_C$ kèm tâm vận tốc tức thời.

14. **Chương 14: Phương trình tổng quát động lực học và phương trình Lagrange II (tr. 222-237)**
    - Trọng tâm: Phương trình tổng quát động lực học (loại phản lực liên kết lý tưởng); quy trình 5 bước lập phương trình Lagrange loại II từ đại lượng vô hướng; tích phân năng lượng và tích phân Xycolic.
    - Công thức chính: $\sum (\vec{F}_k - m_k\vec{W}_k). \delta\vec{r}_k = 0$ (14.3); $\frac{d}{dt}(\frac{\partial T}{\partial \dot{q}_i}) - \frac{\partial T}{\partial q_i} = Q_i$ (14.12); hệ bảo toàn với $L = T - \Pi$ (14.13); Xycolic $\frac{\partial T}{\partial \dot{q}_i} = \text{const}$ (14.15).
    - Lỗi hay sai: Cố định bớt tọa độ suy rộng khi tính $T$; đạo hàm thiếu thành phần hàm hợp trong $\frac{d}{dt}(\frac{\partial T}{\partial \dot{q}_i})$; nhầm ma sát lăn không trượt là liên kết không lý tưởng.
    - Hình minh họa: (a) Bộ điều tốc ly tâm Watt 2 bậc tự do $(\theta, \varphi)$ trên tuabin; (b) Xe con cầu trục mang tải con lắc 2 bậc tự do $(y, \varphi)$ minh họa tọa độ Xycolic $y$.

15. **Chương 15: Lý thuyết va chạm (tr. 238-252)**
    - Trọng tâm: 3 giả thiết va chạm và hệ số khôi phục Newton $k$; áp dụng định lý động lượng và momen động lượng (không bảo toàn cơ năng); va chạm thẳng xuyên tâm (so sánh hiệu suất rèn dập vs đóng cọc); va chạm vật quay và tâm va chạm $I$.
    - Công thức chính: $k = S_2/S_1 = \frac{u_2 - u_1}{v_1 - v_2}$ (15.3, 15.18); $M(\vec{u}_C - \vec{v}_C) = \sum \vec{S}_k^e$ (15.4); $J(\omega_2 - \omega_1) = \sum m_\Delta(\vec{S}_k^e)$ (15.7); $\Delta T = \frac{1}{2}\frac{m_1 m_2}{m_1+m_2}(1-k^2)(v_1-v_2)^2$ (15.21); tâm va chạm $OI = \frac{J_O}{Ma}$ (15.38-15.39).
    - Lỗi hay sai: Dùng bảo toàn cơ năng xuyên qua thời điểm va chạm; đưa trọng lực vào phương trình va chạm; nhầm $J_C$ với $J_O$ khi tìm tâm va chạm; đảo ngược quy tắc chọn khối lượng búa khi rèn và khi đóng cọc.
    - Hình minh họa: (a) Máy đóng cọc búa rơi tự do tách rõ 3 giai đoạn (trước, trong, sau va chạm); (b) Búa cầm tay và búa quay máy nghiền đá chỉ rõ vị trí tâm va chạm $I$ cách trục quay $O$ đoạn $2l/3$ để không giật ổ trục.

---

## 4. Bản đồ trọng tâm và minh họa: Giáo trình 2 - Sức Bền Vật Liệu (Đỗ Kiến Quốc chủ biên)

Quy ước thống nhất theo sách gốc: trục thanh là $z$, mặt cắt ngang là $xy$; $N_z > 0$ kéo; $Q_y > 0$ làm quay đoạn thanh thuận chiều kim đồng hồ (vẽ trên); $M_x > 0$ căng thớ dưới (vẽ dưới); độ võng $y > 0$ hướng xuống dưới; góc xoay $\varphi > 0$ thuận chiều kim đồng hồ; $M_z > 0$ nhìn vào mặt cắt quay thuận chiều kim đồng hồ.

1. **Chương 1: Các khái niệm cơ bản (tr. 9-16)**
   - Trọng tâm: 3 yêu cầu làm việc (bền, cứng, ổn định); mô hình hóa thanh và 3 liên kết phẳng cơ bản; 4 dạng chịu lực cơ bản; phân biệt biến dạng ($\varepsilon, \gamma$) với chuyển vị; hệ giả thiết đàn hồi tuyến tính và nguyên lý cộng tác dụng.
   - Công thức chính: 3 dạng PT cân bằng phẳng; $\varepsilon_x = \frac{\Delta dx}{dx}$; $\Delta(P_1, P_2) = \Delta(P_1) + \Delta(P_2)$.
   - Lỗi hay sai: Nhầm biến dạng với chuyển vị; đặt thiếu phản lực ở gối cố định hoặc ngàm; dùng cộng tác dụng ngoài miền đàn hồi tuyến tính.
   - Hình minh họa: Cầu dầm giản đơn chịu xe ô tô chuyển đổi thành sơ đồ tính (trục thanh, gối cố định, gối di động, tải đều $q$, lực tập trung $P$).

2. **Chương 2: Lý thuyết nội lực (tr. 17-36)**
   - Trọng tâm: Phương pháp mặt cắt và 6 thành phần nội lực; quy ước dấu bài toán phẳng ($N_z, Q_y, M_x$); liên hệ vi phân và quy tắc bước nhảy; vẽ nhanh biểu đồ theo nhận xét và kiểm tra cân bằng nút khung phẳng.
   - Công thức chính: $p_v^2 = \sigma_v^2 + \tau_v^2$ (2.1); $\frac{dQ_y}{dz} = q(z)$ (2.14, quy ước $q > 0$ hướng lên), $\frac{dM_x}{dz} = Q_y$ (2.15), $\frac{d^2 M_x}{dz^2} = q(z)$ (2.16); thanh cong (2.20-2.22).
   - Lỗi hay sai: Xét phần bên phải nhưng đặt dấu như phần bên trái; vẽ $M_x$ dương hướng lên hoặc ngược bề lõm parabol; quên tách đoạn tại điểm có lực/mômen tập trung.
   - Hình minh họa: (a) Dầm ban công có đầu thừa chịu đồng thời $q, P, M_0$ xếp thẳng hàng với biểu đồ $Q_y$ và $M_x$; (b) Khung thép chữ L nhà xưởng kèm tách nút góc kiểm tra cân bằng.

3. **Chương 3: Kéo - nén đúng tâm (tr. 37-56)**
   - Trọng tâm: Ứng suất pháp phân bố đều, định luật Hooke và hệ số Poisson $\mu$; đặc trưng cơ học vật liệu dẻo vs giòn từ đồ thị $\sigma - \varepsilon$; thế năng biến dạng đàn hồi; 3 bài toán bền cơ bản và bài toán siêu tĩnh kéo-nén.
   - Công thức chính: $\sigma_z = N_z/A$ (3.1); $\Delta L = \sum \frac{N_{zi} L_i}{E_i A_i}$ (3.3'); $\varepsilon_x = \varepsilon_y = -\mu\varepsilon_z$ (3.4); $U = \sum \frac{N_{zi}^2 L_i}{2E_i A_i}$ (3.13'); $\frac{|N_z|}{A} \le [\sigma]$ (3.16).
   - Lỗi hay sai: Quên giữ dấu âm của $N_z$ khi cộng $\Delta L$; chiếu sai quan hệ hình học biến dạng nhỏ ở hệ thanh treo xiên; lấy $\max$ thay vì $\min$ khi định tải $[P]$.
   - Hình minh họa: (a) Hệ thanh treo cần cẩu kèm sơ đồ biến dạng nhỏ tìm vị trí nút $A'$ và biểu đồ $N_z$ bậc thang; (b) Mẫu thép trên máy kéo chuẩn kèm đồ thị $\sigma - \varepsilon$ so sánh vật liệu dẻo và giòn.

4. **Chương 4: Trạng thái ứng suất (tr. 57-83)**
   - Trọng tâm: Phân tố 6 thành phần ứng suất và định luật đối ứng; giải tích TTUS phẳng ($\sigma_u, \tau_{uv}, \alpha_0, \sigma_{\max/\min}, \tau_{\max}$); dựng vòng tròn Mohr ứng suất (trục $\tau$ hướng xuống, điểm cực $P$) và 3 vòng tròn Mohr khối; định luật Hooke tổng quát và tách thế năng $u = u_{tt} + u_{hd}$.
   - Công thức chính: (4.5a,b), $\tan 2\alpha_0 = \frac{2\tau_{xy}}{\sigma_x - \sigma_y}$ (4.8), $\sigma_{\max/\min}$ (4.10), TTUS phẳng đặc biệt (4.16), trượt thuần túy (4.17), Hooke tổng quát (4.27-4.32), $G = \frac{E}{2(1+\mu)}$, $u_{tt}, u_{hd}$ (4.39-4.42).
   - Lỗi hay sai: Nhầm góc $\alpha$ trên phân tố với $2\alpha$ trên vòng Mohr; không kiểm tra góc $\alpha_0$ nào ứng với $\sigma_{\max}$; quên thành phần ứng suất chính bằng 0 khi xếp $\sigma_1 \ge \sigma_2 \ge \sigma_3$.
   - Hình minh họa: Phân tố lấy từ bụng dầm thép chịu uốn-cắt đặt cạnh vòng tròn Mohr (có điểm cực $P$) và phân tố xoay sang phương chính $\alpha_0$.

5. **Chương 5: Lý thuyết bền (tr. 84-92)**
   - Trọng tâm: Quy đổi TTUS phức tạp thành $\sigma_{td}$ so với $[\sigma]_k$; 5 thuyết bền (thuyết 1-4 và thuyết 5 Mohr); công thức rút gọn cho TTUS phẳng đặc biệt và trượt thuần túy; quy tắc chọn thuyết bền theo vật liệu dẻo vs giòn.
   - Công thức chính: TB1 $\sigma_1 \le [\sigma]_k$ (5.1); TB2 $\sigma_1 - \mu(\sigma_2 + \sigma_3)$ (5.2); TB3 $\sigma_1 - \sigma_3$ (5.3) và $\sqrt{\sigma^2 + 4\tau^2}$ (5.5); TB4 (5.4) và $\sqrt{\sigma^2 + 3\tau^2}$ (5.6); TB5 Mohr $\sigma_1 - \alpha\sigma_3 \le [\sigma]_k$ (5.9).
   - Lỗi hay sai: Dùng TB3/TB4 cho gang, bê tông; quên dấu âm của $\sigma_3$; dùng công thức rút gọn $\sqrt{\sigma^2 + 3\tau^2}$ khi $\sigma_y \ne 0$.
   - Hình minh họa: (a) Trục thép chịu uốn-xoắn so sánh TB3 và TB4; (b) Chi tiết bằng gang kèm 2 vòng tròn Mohr giới hạn kéo/nén và đường bao tuyến tính thuyết Mohr.

6. **Chương 6: Đặc trưng hình học của mặt cắt ngang (tr. 93-108)**
   - Trọng tâm: Momen tĩnh $S_x, S_y$ và tìm trọng tâm mặt cắt ghép; momen quán tính các hình cơ bản; công thức chuyển trục song song; xoay trục, vòng tròn Mohr quán tính (trục $I_{uv}$ hướng lên) và quy trình 3 bước tìm hệ trục quán tính chính trung tâm (QTCTT).
   - Công thức chính: $x_C = S_y/A, y_C = S_x/A$ (6.5); chữ nhật $I_x = bh^3/12$ (6.14); tròn $I_x = \pi D^4/64$ (6.16); chuyển trục $I_X = I_x + b^2 A, I_{XY} = I_{xy} + abA$ (6.19); xoay trục (6.21-6.23); $\tan 2\alpha_0 = -\frac{2I_{xy}}{I_x - I_y}$ (6.25).
   - Lỗi hay sai: Nhầm $b^2 A$ với $a^2 A$; chuyển trục từ trục không đi qua trọng tâm hình thành phần; sai dấu tọa độ $a, b$ trong $I_{XY}$; nhầm dấu $I_{xy}$ trên vòng Mohr quán tính.
   - Hình minh họa: (a) Mặt cắt dầm thép tổ hợp (chữ I + chữ C + bản thép) ghi rõ trọng tâm thành phần và trục QTCTT; (b) Xà gồ thép chữ Z kèm hệ trục xoay góc $\alpha_0$ và vòng tròn Mohr quán tính.

7. **Chương 7: Uốn phẳng thanh thẳng (tr. 109-135)**
   - Trọng tâm: Phân biệt uốn thuần túy và uốn ngang phẳng; phân bố tuyến tính $\sigma_z$ và 3 bài toán bền cho vật liệu dẻo/giòn; phân bố parabol $\tau_{zy}$ (công thức Juravski, có bước nhảy tại chỗ nối cánh-thân chữ I); kiểm tra bền 3 loại phân tố (biên, trung hòa, tiếp giáp cánh-thân); quỹ đạo ứng suất chính.
   - Công thức chính: $\sigma_z = \pm \frac{|M_x|}{I_x}|y|$ (7.11); $W_x = I_x / y_{\max}$; $\tau_{zy} = \frac{Q_y S_x^c}{I_x b^c}$ (7.28); chữ nhật $\tau_{\max} = \frac{3}{2}\frac{Q_y}{A}$ (7.31); kiểm tra phân tố phẳng đặc biệt bằng TB3 (7.52) hoặc TB4 (7.54); thế năng uốn + cắt (7.64-7.65).
   - Lỗi hay sai: Nhầm $W_x^k$ và $W_x^n$ trên tiết diện chữ T; thay nhầm bề rộng cánh thay vì bề rộng thân $t$ khi tính $\tau$ ở chỗ nối chữ I; quên kiểm tra phân tố tiếp giáp cánh-thân.
   - Hình minh họa: (a) Dầm cầu trục thép chữ I uốn cong kèm mặt cắt ngang, biểu đồ $\sigma_z$, biểu đồ $\tau_{zy}$ có bước nhảy và khoanh 3 phân tố nguy hiểm; (b) Dầm bê tông cốt thép chồng quỹ đạo ứng suất chính cắt trục trung hòa $45^\circ$ giải thích cách đặt thép đai/thép xiên.

8. **Chương 8: Chuyển vị của dầm chịu uốn (tr. 136-160)**
   - Trọng tâm: Đường đàn hồi, điều kiện cứng $f/L \le [f/L]$; 3 phương pháp tính chuyển vị (tích phân không định hạn, tải trọng giả tạo theo Bảng 8.1, diện tích mômen theo Bảng 8.2); giải dầm và khung siêu tĩnh.
   - Công thức chính: $y'' = -\frac{M_x}{EI_x}$ (8.1); các độ võng chuẩn công-xôn ($\frac{PL^3}{3EI}, \frac{qL^4}{8EI}$) và tựa đơn ($\frac{5qL^4}{384EI}, \frac{PL^3}{48EI}$); tải trọng giả tạo $q_{gt} = -M_x/(EI_x)$; diện tích mômen (8.4-8.5').
   - Lỗi hay sai: Thiếu dấu trừ trong (8.1); đổi sai liên kết dầm giả tạo (ngàm thành đầu tự do, gối trung gian thành khớp trung gian); quên chia cho độ cứng từng đoạn $2EI, 3EI$.
   - Hình minh họa: (a) Dầm ban công công-xôn và dầm sàn nhịp lớn vẽ phóng đại đường đàn hồi chỉ rõ $f = y_{\max}$ và góc xoay $\varphi$; (b) Chuỗi 4 tầng của phương pháp tải trọng giả tạo cho dầm bậc.

9. **Chương 9: Xoắn thuần túy (tr. 161-186)**
   - Trọng tâm: Đổi công suất động cơ sang mômen xoắn $M_o$; xoắn thanh tròn đặc/rỗng (kiểm tra đồng thời bền và cứng, 3 dạng phá hoại dẻo/giòn/gỗ); xoắn chữ nhật ($\tau_{\max}$ ở trung điểm cạnh dài); lò xo trụ bước ngắn; xoắn thành mỏng kín (Bredt) so với thành mỏng hở.
   - Công thức chính: $M_o = 9740 W(\text{kW})/n$ (9.2); $\tau_{\max} = M_z/W_p$ (9.4); $\theta = M_z/(GI_p) \le [\theta]$ (9.5, 9.10); chữ nhật (9.14-9.15); lò xo $\tau_{\max} = k\frac{8PD}{\pi d^3}, \lambda = \frac{8PD^3 n}{Gd^4}$ (9.16-9.18); thành mỏng kín $\tau = \frac{M_o}{2t\Omega}$ (9.20) vs hở $J = \sum \frac{b_i t_i^3}{3}$ (9.30).
   - Lỗi hay sai: Quên đổi $[\theta]$ từ độ/m sang rad/m; nhầm $W_p$ với $W_x$; tưởng $\tau_{\max}$ chữ nhật nằm ở 4 góc; nhầm diện tích bao $\Omega$ với diện tích vật liệu $A$.
   - Hình minh họa: (a) Trục truyền động động cơ - puli kèm biểu đồ $M_z$, phân bố $\tau_\rho$ và 3 dạng gãy của thép/gang/gỗ; (b) Đối chiếu ống hộp kín và thanh chữ C hở cùng trọng lượng kèm mặt cắt dây lò xo giảm chấn.

10. **Chương 10: Thanh chịu lực phức tạp (tr. 187-213)**
    - Trọng tâm: Uốn xiên (đường trung hòa qua trọng tâm); uốn cộng kéo/nén và nén lệch tâm (đường trung hòa không qua trọng tâm, lõi tiết diện cho kết cấu gạch đá/bê tông); uốn cộng xoắn và chịu lực tổng quát trên mặt cắt chữ nhật (3 vị trí kiểm tra) và tròn (quy về $M_u = \sqrt{M_x^2 + M_y^2}$).
    - Công thức chính: Uốn xiên (10.1-10.6); uốn + kéo/nén (10.9-10.11); đoạn chắn đường trung hòa $a = -i_y^2/x_K, b = -i_x^2/y_K$ (10.16-10.17); lõi chữ nhật (hình thoi $b/6, h/6$) và tròn (bán kính $D/8$); uốn + xoắn tròn (10.22) và tổng quát (10.27-10.28).
    - Lỗi hay sai: Sai dấu từng thành phần kéo/nén trên mặt cắt; cộng nhầm $\sigma_{\max}$ ở góc chữ nhật với $\tau_{\max}$ ở trung điểm cạnh dài; quên phân bố lại ứng suất tam giác khi móng không chịu kéo có lực nằm ngoài lõi.
    - Hình minh họa: (a) Cột nhà công nghiệp có đế móng chịu nén lệch tâm + gió ngang kèm lõi hình thoi $b/6 \times h/6$ và biểu đồ ứng suất; (b) Trục tròn lắp 2 puli vuông góc phương tải kèm biểu đồ $M_x, M_y, M_z$ và phân tố ứng suất tại điểm nguy hiểm $A$.

11. **Chương 11: Ổn định của thanh thẳng chịu nén (tr. 215-230)**
    - Trọng tâm: Bản chất mất ổn định đột ngột; công thức Euler miền đàn hồi ($\lambda \ge \lambda_0$) và hệ số chiều dài quy đổi $\mu$; ổn định ngoài miền đàn hồi (Iasinski, Engesser); phương pháp thực hành hệ số uốn dọc $\varphi$ (lặp chọn tiết diện); tiết diện hợp lý và phương pháp năng lượng.
    - Công thức chính: $P_{th} = \frac{\pi^2 EI}{(\mu l)^2}$ (11.9); $\sigma_{th} = \frac{\pi^2 E}{\lambda^2}$ với $\lambda = \frac{\mu l}{r} \ge \lambda_0 = \pi\sqrt{E/\sigma_{tl}}$ (11.11-11.14); Iasinski $\sigma_{th} = a - b\lambda$ (11.15); điều kiện ổn định $\frac{P}{\varphi A} \le [\sigma]_n$ (11.24); năng lượng (11.35).
    - Lỗi hay sai: Dùng Euler khi $\lambda < \lambda_0$; chỉ nhìn $r_{\min}$ mà quên tính $\lambda_{\max}$ khi hai mặt phẳng có liên kết khác nhau; dùng diện tích giảm yếu $A_g$ thay cho $A$ nguyên trong kiểm tra ổn định; nghĩ thép cường độ cao tăng được $P_{th}$ của cột mảnh.
    - Hình minh họa: (a) Cột thép chữ I và thanh chống giàn cầu kèm sơ đồ đủ 5 dạng liên kết của H.11.5 ($\mu = 2; 1; 0{,}7; 0{,}5$ và ngàm-ngàm trượt $\mu = 1$); (b) Đồ thị tổng hợp $\sigma_{th} - \lambda$ gồm 3 vùng (chảy, Iasinski, Euler) so sánh thép thường và thép hợp kim.

12. **Chương 12: Uốn ngang và uốn dọc đồng thời (tr. 232-240)**
    - Trọng tâm: Tính phi tuyến hình học (không áp dụng nguyên lý cộng tác dụng); hệ số khuếch đại $\frac{1}{1 - P/P_{th}}$ theo phương pháp gần đúng; kiểm tra bền theo tải trọng nhân hệ số an toàn $n$; thanh cong ban đầu và cột mảnh nén lệch tâm (công thức secant).
    - Công thức chính: $M(z) = M_R + Py(z)$ (12.1); $y(z) = \frac{y_0(z)}{1 - P/P_{th}}$ (12.6), $M(z) = \frac{M_0(z)}{1 - P/P_{th}}$ (12.7); điều kiện an toàn theo tải trọng $\frac{nP}{A} + \frac{nM_0}{W(1 - nP/P_{th})} \le \sigma_{ch}$ (12.10); secant (12.31).
    - Lỗi hay sai: Tính $P_{th}$ theo $I_{\min}$ thay vì $I$ trong mặt phẳng uốn; kiểm tra $\sigma_{\max} \le [\sigma]$ thay vì nhân $n$ vào tải trọng.
    - Hình minh họa: (a) Cột khung nhà xưởng chịu đồng thời tải mái $P$ và gió ngang $q$ thể hiện mômen phụ $P. y(z)$; (b) Đường cong phi tuyến $P - \delta$ của cột nén lệch tâm tiệm cận $P_{th}$.

13. **Chương 13: Tải trọng động (tr. 241-271)**
    - Trọng tâm: Quy bài toán động về tĩnh nhân hệ số động $K_d$; chuyển động gia tốc hằng và vô lăng quay đều; dao động hệ 1 bậc tự do, cộng hưởng (miền nguy hiểm $r/\omega \in [0{,}75; 1{,}5]$), tốc độ tới hạn trục quay và thu gọn khối lượng; hệ 2 bậc tự do và phương pháp Rayleigh; va chạm đứng và va chạm ngang.
    - Công thức chính: Gia tốc hằng $K_d = 1 + a/g$ (13.3); vô lăng $\sigma_d = \gamma \frac{D^2\omega^2}{4g}$ (13.6); tần số riêng $\omega = \sqrt{g/\Delta_t}$ (13.11); cộng hưởng không cản $K_d = \frac{1}{|1 - r^2/\omega^2|}$ (13.18); va chạm đứng $K_d = 1 + \sqrt{1 + \frac{2H}{y_t(1+P/Q)}}$ (13.28); va chạm ngang $K_d = \frac{V_0}{\sqrt{gy_t(1+P/Q)}}$ (13.34).
    - Lỗi hay sai: Nhân $K_d$ vào cả tải trọng tĩnh đặt sẵn; nhầm $\Delta_t$ (tổng khối lượng dao động) với $y_t$ (chỉ do vật rơi $Q$); quên cộng độ lún lò xo gối vào $y_t$; tưởng tăng độ cứng dầm luôn giảm ứng suất va chạm.
    - Hình minh họa: (a) Mô tơ công nghiệp đặt trên dầm thép có lò xo giảm chấn kèm đồ thị cộng hưởng $K_d(r/\omega)$; (b) Kiện hàng rơi từ độ cao $H$ xuống dầm có gối lò xo minh họa vai trò của $y_t$.

14. **Chương 14: Tính độ bền theo trạng thái giới hạn (tr. 272-283)**
    - Trọng tâm: Khai thác dự trữ dẻo toàn tiết diện và phân phối lại nội lực ở hệ siêu tĩnh theo giản đồ Prandtl; hệ thanh kéo-nén siêu tĩnh (xét mọi cơ cấu biến hình, lấy $P_{gh} = \min$); uốn dẻo hoàn toàn (trục trung hòa chia đôi diện tích $A_k = A_n$, khớp dẻo); xoắn dẻo hoàn toàn thanh tròn đặc.
    - Công thức chính: $P_{\max} \le P_{gh}/n$ (14.2); uốn dẻo $M_d = \sigma_{ch} W_d$ với $W_d = |S_x^{(k)}| + |S_x^{(n)}|$ và $A_k = A_n$ (chữ nhật $W_d = 1{,}5 W_x$, tròn $1{,}7 W_x$); xoắn dẻo $W_{p(pl)} = \frac{\pi d^3}{12}$, $M_{gh} = 1{,}333 M_{ch}$ (14.19-14.20).
    - Lỗi hay sai: Lấy trục qua trọng tâm làm trục trung hòa chảy dẻo cho tiết diện chữ T hoặc tam giác; chỉ xét một phương án chảy dẻo ở hệ thanh siêu tĩnh; áp dụng cho vật liệu giòn.
    - Hình minh họa: (a) Tiến hóa 3 bước phân bố ứng suất trên dầm thép (đàn hồi -> đàn dẻo -> dẻo hoàn toàn); (b) Dầm siêu tĩnh 1 đầu ngàm 1 đầu gối hình thành lần lượt 2 khớp dẻo tạo cơ cấu sụp đổ.

15. **Chương 15: Tính độ bền khi ứng suất thay đổi theo thời gian (tr. 284-299)**
    - Trọng tâm: Cơ chế phá hủy mỏi dưới giới hạn bền; tách chu trình ứng suất thành $p_{tb}$ và $p_{bđ}$; đường cong Wöhler và biểu đồ giới hạn mỏi tuyến tính hóa (miền mỏi $AOC$ và miền chảy $COE$); 3 yếu tố giảm mỏi ($K, \beta, \varepsilon$) chỉ tác động lên $p_{bđ}$; tính $n_m, n_{ch}$ và biện pháp nâng cao độ bền mỏi.
    - Công thức chính: $p_{tb} = \frac{p_{\max}+p_{\min}}{2}, p_{bđ} = \frac{p_{\max}-p_{\min}}{2}, r = \frac{p_{\min}}{p_{\max}}$ (15.1-15.3); $n_m = \frac{p_{-1}}{\frac{K}{\beta\varepsilon}p_{bđ} + \psi p_{tb}}$; $n_{ch} = \frac{p_{ch}}{p_{\max}}$; uốn + xoắn thép $n_m = \frac{n_\sigma n_\tau}{\sqrt{n_\sigma^2 + n_\tau^2}}$.
    - Lỗi hay sai: Nhân $K/(\beta\varepsilon)$ vào cả $p_{tb}$; quên kiểm tra $n_{ch}$; nhầm giữa $\sigma_{-1}$ uốn, kéo-nén và $\tau_{-1}$ xoắn.
    - Hình minh họa: (a) Trục bánh xe tàu hỏa và trục bậc có rãnh giảm tập trung ứng suất kèm đồ thị chu trình $\sigma(t)$; (b) Cụm 2 đồ thị Wöhler ($\sigma - N$) và biểu đồ giới hạn mỏi $(p_{tb}, p_{bđ})$ phân rõ miền mỏi và miền chảy.

---

## 5. Kết quả đối chiếu trực tiếp 64 trang hình vẽ và công thức gốc

Đã xuất 64 trang trọng tâm (32 trang Cơ Lý Thuyết và 32 trang Sức Bền Vật Liệu) sang ảnh PNG độ phân giải cao và kiểm chứng trực tiếp bằng thị giác. Toàn bộ các công thức bị OCR mờ ở lần đọc đầu đã được xác nhận chính xác theo bản in, đồng thời khóa đúng số hiệu hình gốc `H.x.y` để dựng SVG chuẩn xác ở Giai đoạn 4:

### Cơ Lý Thuyết (32 trang đã đối chiếu)
- **Chương 1 (tr. 11, 18):** Xác nhận (1.1)-(1.3), H.1.1-H.1.2 (mômen tâm, mômen trục $\Delta$) và trọn bộ bảng 8 liên kết phức tạp phẳng/không gian (tr. 18).
- **Chương 2 (tr. 24, 27):** Xác nhận H.2.4-H.2.7, lực phân bố đều ($R_1 = q_0 l, OI = l/2$) và tuyến tính tam giác ($R_1 = q_0 l/2, OI = 2l/3$), cùng hệ phương trình cân bằng phẳng dạng 1 và dạng 2.
- **Chương 3 (tr. 47, 50):** Xác nhận H.3.1-H.3.2, H.3.7-H.3.8 (giàn phẳng 7 thanh góc $60^\circ/30^\circ$, nút $A, B, C, D, E$, mặt cắt Ritter $m\text{-}m$ qua $S_1, S_4, S_6$).
- **Chương 4 (tr. 60, 64):** Xác nhận ký hiệu phân biệt ma sát tĩnh $(f, k_1, k_2)$ ở (4.1) và ma sát động $(f', k'_1, k'_2)$ ở (4.2); công thức dây ôm trụ $Q = Pe^{-f\alpha}$ và H.4.7.
- **Chương 5 (tr. 78, 82):** Xác nhận H.5.4 (bù trừ lỗ khuyết $x_C = -\frac{ar^2}{R^2 - r^2}$) và H.5.9 (khối chóp $CC_1 = \frac{1}{3}CE = \frac{1}{4}C_1E$, công thức 5.15).
- **Chương 6-7 (tr. 88, 96):** Xác nhận (6.13) $\vec{W} = \ddot{s}\vec{\tau} + \frac{\dot{s}^2}{\rho}\vec{n}$, H.6.4, H.7.5 (tam giác phân bố tuyến tính $V, W$ với góc $\text{tg}\alpha = \varepsilon/\omega^2$) và H.7.6.
- **Chương 8-9 (tr. 103, 107, 119, 124):** Xác nhận H.8.2, H.8.6 (bi trượt rãnh trên đĩa quay), H.9.5 (5 trường hợp dựng TVTTT $P$) và H.9.11 (cơ cấu vi sai Willis: tiếp xúc trong $\bar{\omega}_1 = \frac{R_1 - R_2}{R_1}\omega_o + \frac{R_2}{R_1}\bar{\omega}_2$, tiếp xúc ngoài $\bar{\omega}_1 = \frac{R_1 + R_2}{R_1}\omega_o - \frac{R_2}{R_1}\bar{\omega}_2$).
- **Chương 10-12 (tr. 147, 149, 160-163, 176, 189-190):** Xác nhận (10.1)-(10.3), H.10.2 (xe qua cầu cong $R = m(g\cos\varphi - V^2/r)$), H.11.5-H.11.8, (11.20)-(11.26), H.12.1, H.12.16 và (12.33)-(12.40).
- **Chương 13-15 (tr. 211, 218, 223, 228, 237, 245, 250, 252):** Xác nhận H.13.5, H.13.11 (máy ép đòn khuỷu), H.14.1, (14.12)-(14.15), (15.13)-(15.17), (15.36)-(15.37) và H.15.6 (tâm va chạm $I$ cách trục quay $O$ đoạn $2l/3$, phương trình 15.40). Lưu ý lỗi in nhỏ ở bản gốc: phương trình (15.9) tr. 245 in `-S_2` thay vì `+S_1`, cần ghi chú để sinh viên không nhầm.

### Sức Bền Vật Liệu (32 trang đã đối chiếu)
- **Chương 1-3 (tr. 12-13, 19, 26, 38, 42):** Xác nhận H.1.6-H.1.7, (2.4), H.2.12 (tải tam giác $q_0$), H.3.3, H.3.8-H.3.9 (đồ thị kéo vật liệu dẻo và giòn).
- **Chương 4-5 (tr. 62, 64, 67, 80, 88-89):** Xác nhận (4.5a,b), (4.8)-(4.10), H.4.14-H.4.15 (vòng tròn Mohr ứng suất có trục $\tau$ hướng xuống), (4.42), (5.5)-(5.8) và H.5.1-H.5.3 (đường bao thuyết Mohr).
- **Chương 6-8 (tr. 103-104, 114, 121, 127, 131, 138, 147):** Xác nhận (6.21)-(6.27) (đặc biệt dấu trừ ở $\text{tg}2\alpha_0 = -\frac{2I_{xy}}{I_x - I_y}$), H.6.13 (vòng tròn Mohr quán tính có trục $I_{uv}$ hướng lên), (7.10)-(7.14), (7.28)-(7.31), (7.51)-(7.52), H.7.24 (quỹ đạo ứng suất chính), H.8.3, (8.1) và Bảng 8.1 (chuyển đổi liên kết dầm giả tạo).
- **Chương 9-10 (tr. 163, 165, 173, 178, 198, 200):** Xác nhận (9.1)-(9.3), H.9.4, H.9.6, Bảng 9.1 ($\alpha, \beta, \gamma$), H.9.18 (lò xo), H.9.24 (dòng ứng suất tiếp Bredt), H.10.14 và H.10.15-H.10.16 (lõi tiết diện). Lưu ý lỗi in ở bản gốc tr. 200: công thức tính ra đúng bán kính $D/8$ (đường kính $D/4$) và hình H.10.16 ghi đúng $D/8$, nhưng dòng chữ kết luận bên dưới in nhầm "đường kính $D/10$".
- **Chương 11-15 (tr. 218-219, 234, 262, 276, 297):** Xác nhận đủ 5 trường hợp ổn định trong H.11.5 ($\mu = 2; 1; 0{,}7; 0{,}5$ và ngàm-ngàm trượt $\mu = 1$), (12.6)-(12.10) với vế phải $\le \sigma_{ch}$, (13.27)-(13.32), H.14.3 (tiến hóa 3 giai đoạn ứng suất uốn dẻo), H.15.15 (rãnh giảm tải và tăng bán kính góc lượn), và công thức hệ số an toàn mỏi cho gang dưới trạng thái ứng suất phẳng đặc biệt (tr. 297):
  $$\left(\frac{n^m}{n_\sigma}\right)^2\left(\frac{\sigma_{-1}}{\tau_{-1}} - 1\right) + \frac{n^m}{n_\sigma}\left(2 - \frac{\sigma_{-1}}{\tau_{-1}}\right) + \left(\frac{n^m}{n_\tau}\right)^2 = 1$$

### Tùy chọn hiển thị hình ở Giai đoạn 3-4
Nhờ đã xuất sẵn 64 trang ảnh gốc (lưu cục bộ để đối chiếu), ở Giai đoạn 3 (`plan.md`) và Giai đoạn 4 (`code.md`) mỗi chương sẽ có **sơ đồ SVG kỹ thuật lồng bối cảnh thực tế** bám sát 100% ký hiệu và tên điểm của hình gốc `H.x.y`, đảm bảo sắc nét và chuẩn kỹ thuật trên mọi kích thước màn hình.
