---
title: Dùng AI phân tích khảo sát khách hàng mà không lộ người trả lời
description: Xóa cột email, số điện thoại, làm thô dấu thời gian, gộp nhóm quá nhỏ và rà từng câu góp ý tự do trước khi gửi file khảo sát cho AI.
date: 2026-12-11
checked: 2026-12-11
---

Muốn nhờ AI đọc và tổng hợp kết quả khảo sát khách hàng mà không lộ ai đã trả lời gì, hãy làm trên **một bản sao** của file câu trả lời: xóa các cột email, họ tên, số điện thoại; làm thô cột dấu thời gian; gộp các nhóm chỉ có vài người; và **rà từng câu trả lời tự do**, vì khách hay tự viết tên, số đơn hàng hay số điện thoại của mình vào đó. Chỉ những ai bạn cần liên hệ lại mới cần mã, và bảng đối chiếu mã giữ trên máy bạn. Bài này đi từng bước với một file khảo sát mẫu; mọi tên và số trong bài đều là hư cấu.

## Khảo sát "ẩn danh" vẫn lộ người ở đâu?

Không hỏi tên chưa phải là ẩn danh. Một file câu trả lời thường nhận ra được người trả lời qua bốn chỗ:

- **Cột định danh do biểu mẫu tự thêm.** Trong Google Biểu mẫu (Google Forms), nếu mục "Thu thập địa chỉ email" ở Cài đặt > Câu trả lời đang bật, bảng câu trả lời sẽ có cột email của từng người, theo [trang hỗ trợ của Google](https://support.google.com/docs/answer/139706?hl=vi). Nhiều biểu mẫu còn hỏi thêm số điện thoại "để nhận quà".
- **Dấu thời gian.** Cột ghi thời điểm gửi chính xác tới từng giây. Nếu khảo sát được gửi qua tin nhắn sau mỗi đơn hàng, nhân viên chỉ cần so với giờ giao hàng là biết ai.
- **Tổ hợp vài cột.** "Chi nhánh Đà Lạt, nữ, trên 60 tuổi, khách doanh nghiệp" có khi chỉ có một người.
- **Câu trả lời tự do.** Kiểu "Tôi là Minh Anh, đơn DH10293, giao trễ 3 ngày, gọi lại 0901 234 567 giúp tôi". Đây là chỗ hay sót nhất.

Theo [Luật Bảo vệ dữ liệu cá nhân](https://congbao.chinhphu.vn/van-ban/luat-so-91-2025-qh15-45578.htm) (Luật số 91/2025/QH15), dữ liệu cá nhân là thông tin "xác định hoặc giúp xác định một con người cụ thể". Câu góp ý nằm cạnh một địa chỉ email, hay một tổ hợp cột chỉ khớp với một người, đều thuộc loại đó. Bài [Luật Bảo vệ dữ liệu cá nhân nói gì về việc dùng AI ở công ty?](./luat-bao-ve-du-lieu-ca-nhan-dung-ai-cong-ty) giải thích kỹ hơn.

## Bước 1: Viết ra câu hỏi trước khi sửa file

Giả sử bạn có file câu trả lời khảo sát hài lòng của một chuỗi cửa hàng điện máy:

| Dấu thời gian | Email | Điện thoại | Chi nhánh | Nhóm tuổi | Điểm (1-5) | Góp ý |
|---|---|---|---|---|---|---|
| 03/12/2026 09:14:27 | minhanh.ng@example.com | 0901 234 567 | Quận 7 | 30-39 | 2 | Giao trễ 3 ngày, đơn DH10293, không ai báo trước. |
| 03/12/2026 10:02:51 | binh.tran@example.com | 0912 345 678 | Thủ Đức | 40-49 | 4 | Nhân viên lắp đặt anh Hùng rất nhiệt tình. |
| 04/12/2026 20:45:03 | lan.pham@example.com | 0987 654 321 | Đà Lạt | 60+ | 1 | Tôi là Phạm Thị Lan ở 18 Phan Đình Phùng, máy giặt kêu to, gọi mãi không ai nghe. |

Câu bạn định hỏi AI: "Khách không hài lòng vì những lý do gì, theo từng chi nhánh, và nên ưu tiên sửa gì trước?"

Để trả lời, AI cần cột Chi nhánh, Điểm và Góp ý. Nó không cần biết ai gửi, cũng không cần giờ gửi chính xác.

## Bước 2: Xóa cột định danh, làm thô dấu thời gian

1. Lưu một bản sao file câu trả lời. Từ đây chỉ làm trên bản sao.
2. **Xóa hẳn** cột Email và Điện thoại, đừng chỉ ẩn: cột ẩn vẫn nằm trong file.
3. Với cột dấu thời gian, nếu câu hỏi không liên quan tới thời gian thì xóa luôn. Nếu cần xem theo tuần hay theo tháng, thêm một cột chỉ còn ngày, ví dụ `=TEXT(A2;"mm/yyyy")` (máy dùng dấu phẩy thì thay `;` bằng `,`), dán giá trị (Paste Values) rồi xóa cột gốc.
4. Dọn trang tính ẩn, ghi chú và thông tin tác giả bằng Document Inspector, như bài [ẩn thông tin cá nhân trong file Excel](./an-thong-tin-ca-nhan-trong-file-excel-gui-ai) đã hướng dẫn.

## Bước 3: Gộp những nhóm quá nhỏ

Chọn cột Chi nhánh rồi tạo PivotTable (Insert > PivotTable) để đếm số câu trả lời theo từng nhóm. Nếu chi nhánh Đà Lạt chỉ có 2 người trả lời, và một người trong đó ở nhóm 60+, thì "Đà Lạt, 60+" gần như chỉ đích danh một khách quen.

Cách xử lý:

- Gộp chi nhánh ít người trả lời vào nhóm "Khác" hoặc theo vùng ("Tây Nguyên").
- Bỏ bớt cột nhân khẩu học không phục vụ câu hỏi. Ở ví dụ trên, Nhóm tuổi không giúp trả lời câu hỏi về lý do không hài lòng, nên xóa.

Bài [dán bảng lương vào AI để làm báo cáo](./dan-bang-luong-vao-ai-lam-bao-cao-an-toan) có thêm ví dụ về nhóm quá nhỏ.

## Bước 4: Rà từng câu trả lời tự do

Đây là bước tốn công nhất, nhưng không bỏ được. Đọc cột Góp ý và thay:

- **Tên khách** tự xưng: thay bằng `[TEN_1]`, hoặc bỏ hẳn nếu không cần.
- **Số điện thoại, email, số đơn hàng, địa chỉ**: thay bằng mã như `[SDT_1]`, `[DON_1]`, `[DIACHI_1]`.
- **Tên nhân viên** được khen hay bị chê: cũng là thông tin về một người. Thay bằng `[NV_1]`, hoặc bằng vai trò ("nhân viên lắp đặt") nếu bạn không cần biết là ai.
- **Chi tiết quá riêng**: bệnh tật, chuyện gia đình mà khách kể thêm. Thường AI không cần, nên bỏ.

Sau bước này, file gửi đi trông như sau:

| Tháng | Chi nhánh | Điểm (1-5) | Góp ý |
|---|---|---|---|
| 12/2026 | Quận 7 | 2 | Giao trễ 3 ngày, đơn [DON_1], không ai báo trước. |
| 12/2026 | Thủ Đức | 4 | Nhân viên lắp đặt [NV_1] rất nhiệt tình. |
| 12/2026 | Khác | 1 | Tôi là [TEN_1] ở [DIACHI_1], máy giặt kêu to, gọi mãi không ai nghe. |

Ý của khách vẫn còn nguyên: giao trễ, không báo trước, máy kêu to, gọi không ai nghe. AI vẫn phân loại được, mà không biết ai đã nói.

Mẹo cho file dài: dùng Ctrl+F tìm chữ số "09", "03", "@", "DH" hay chữ "tôi là", "em tên", "số của" để không bỏ sót.

## Bước 5: Câu lệnh cho AI, và tự đếm lại

Một câu lệnh mẫu:

> Đây là 240 câu trả lời khảo sát hài lòng của khách mua điện máy, tháng 12/2026. Hãy phân loại cột Góp ý thành tối đa 8 nhóm lý do, cho biết mỗi nhóm có bao nhiêu câu, chi nhánh nào gặp nhiều nhất, và trích 2 câu tiêu biểu cho mỗi nhóm. Các đoạn trong ngoặc vuông như [TEN_1], [DON_1] là thông tin đã được thay thế để bảo mật; giữ nguyên, không đoán.

Hai lưu ý khi đọc kết quả:

- **Đếm lại bằng Excel.** AI phân loại tốt, nhưng con số "bao nhiêu câu" có thể lệch. Thêm một cột "Nhóm lý do" theo phân loại AI đề xuất, rồi đếm bằng PivotTable hoặc COUNTIF trên máy bạn.
- **Đọc lại câu trích dẫn.** Nếu AI trích một câu, kiểm tra câu đó có thật trong file và không còn chi tiết nào nhận ra được người.

Bài [cách viết câu lệnh cho AI khi đã thay tên bằng mã](./viet-cau-lenh-cho-ai-khi-thay-ten-bang-ma) có thêm mẹo để AI giữ nguyên mã.

## Muốn liên hệ lại khách góp ý thì sao?

Có khi bạn muốn gọi lại những khách chấm 1 điểm. Lúc đó đừng giữ email trong file gửi AI. Thay vào đó, thêm cột "Mã phiếu" (`P001`, `P002`...) vào **cả file gốc lẫn bản sao** trước khi xóa cột định danh. AI chỉ cần trả lời "các phiếu P007, P031 cần gọi lại"; bạn tra file gốc trên máy để biết là ai.

Còn với khảo sát lần sau: nếu không thật sự cần liên hệ lại, hãy tắt mục thu thập email và đừng hỏi số điện thoại. Không thu thập thì không phải xóa.

## Làm nhanh hơn với OfflineMask

Bước 4 là chỗ dễ sót nhất khi file có hàng trăm câu góp ý. [OfflineMask](../) là ứng dụng miễn phí làm việc này ngay trên máy bạn, không cần mạng. Bạn mở file XLSX, XLS, ODS hoặc CSV, kể cả file CSV rất lớn; ứng dụng tự tìm email, số điện thoại, số tài khoản, CCCD, hộ chiếu, mã số thuế, và cả họ tên, địa chỉ khi cài gói tiếng Việt (tải một lần, khoảng 1,2 GB). Bạn có thể ẩn cả cột họ tên, số điện thoại trong một lần bấm, xem lại, rồi xuất một bản đã ẩn để gửi AI; định dạng bảng được giữ nguyên. Cùng một người luôn mang cùng một mã, kiểu `[TEN_1_4e8c]`.

OfflineMask không làm thô dấu thời gian hay gộp nhóm nhỏ thay bạn; bước 2 và bước 3 vẫn làm trong Excel. Ứng dụng cũng tìm được phần lớn thông tin riêng chứ không phải tất cả, chẳng hạn số đơn hàng theo kiểu riêng của cửa hàng bạn, nên hãy luôn đọc lại cột góp ý trong bản đã ẩn trước khi gửi. Khi AI trả lời, dán câu trả lời vào lại OfflineMask, các mã còn nguyên được đổi về thông tin thật. Bảng đối chiếu không rời khỏi máy bạn; xem thêm ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- Làm trên bản sao, và viết ra câu định hỏi trước khi sửa file.
- Xóa hẳn cột email, họ tên, số điện thoại; làm thô hoặc xóa cột dấu thời gian.
- Đếm số người trong từng nhóm, gộp nhóm quá nhỏ và bỏ cột nhân khẩu học không cần.
- Rà từng câu trả lời tự do: tên, số điện thoại, số đơn, địa chỉ, tên nhân viên.
- Cần liên hệ lại thì dùng mã phiếu, tra trên máy bạn; lần sau, đừng thu thập những gì không cần.
