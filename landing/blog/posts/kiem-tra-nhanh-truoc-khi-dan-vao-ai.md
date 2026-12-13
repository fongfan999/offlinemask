---
title: Kiểm tra nhanh trước khi dán bất cứ thứ gì vào AI: 7 câu hỏi
description: Trước khi bấm gửi cho ChatGPT, Claude hay Gemini, hãy tự hỏi 7 câu: AI có cần đoạn này không, có gì nhận ra được ai, đã thay mã chưa, đọc lại chưa.
date: 2026-12-13
checked: 2026-12-13
---

Trước khi dán bất cứ thứ gì vào ChatGPT, Claude hay Gemini, hãy dừng lại một phút và tự hỏi **7 câu**: AI có thật sự cần đoạn này không? Trong đó có gì nhận ra được một người? Có thông tin nhạy cảm hay bí mật không? Những chỗ khuất như chữ ký, đoạn thư cũ, tên file đã soát chưa? Đã thay tên, số bằng mã chưa? Đang dùng tài khoản nào, cài đặt ra sao? Và đã đọc lại lần cuối chưa? Bài này đi qua từng câu, kèm một ví dụ làm thử. Mọi tên và số trong bài đều là hư cấu.

## Vì sao cần một bộ kiểm tra?

Phần lớn chuyện lộ thông tin qua AI không đến từ tin tặc mà từ thói quen: sao chép cả email, cả bảng, cả đoạn chat rồi dán vào cho nhanh. Lúc bấm gửi, nội dung đã rời máy bạn và được xử lý trên máy chủ của nhà cung cấp AI, theo chính sách của họ. Bạn không lấy lại được.

Một danh sách ngắn giúp bạn dừng đúng lúc. Bảy câu dưới đây, làm quen tay thì mất chưa tới một phút.

## 7 câu hỏi trước khi bấm gửi

### 1. AI có thật sự cần đoạn này không?

Viết ra việc bạn muốn AI làm, rồi chỉ giữ phần phục vụ việc đó. Muốn AI sửa giọng văn một đoạn thư thì dán đoạn đó, không dán cả chuỗi email. Muốn AI viết công thức Excel thì đưa tên cột và hai ba dòng giả, không cần tải cả file khách hàng.

Bớt được bao nhiêu thì bớt: phần không gửi đi là phần không bao giờ lộ.

### 2. Trong đó có gì nhận ra được một người?

Đọc lướt và đánh dấu mọi thứ chỉ ra một người cụ thể:

- Họ tên, số điện thoại, email, địa chỉ.
- Số CCCD, hộ chiếu, mã số thuế, số tài khoản, số thẻ.
- Mã khách hàng, mã nhân viên, mã đơn hàng, biển số xe, tên tài khoản Zalo hay Facebook.

Đừng quên những thứ gộp lại thì đoán được người: "trưởng phòng kế toán chi nhánh Đà Nẵng, nghỉ thai sản từ tháng 9" không có tên nhưng đồng nghiệp đọc là biết ai.

### 3. Có thông tin nhạy cảm hay bí mật không?

Có những thứ thay bằng mã vẫn chưa đủ, nên bỏ hẳn: tình trạng sức khỏe, chuyện gia đình, tôn giáo, tiền án, mật khẩu, mã OTP, mã bảo mật thẻ. Bí mật kinh doanh như giá vốn, hợp đồng chưa ký, kế hoạch chưa công bố cũng vậy, nếu công ty bạn chưa cho phép. Nếu chưa chắc thông tin nào được coi là nhạy cảm, xem bài [Thông tin nào được coi là dữ liệu cá nhân nhạy cảm?](./thong-tin-nao-la-du-lieu-ca-nhan-nhay-cam).

### 4. Những chỗ khuất đã soát chưa?

Thông tin riêng hay nằm ở chỗ mắt không để ý:

- **Chữ ký email** của khách hoặc của chính bạn, có số điện thoại và chức danh.
- **Đoạn thư cũ được trích** ở cuối email, bắt đầu bằng "Vào ngày... đã viết:".
- **Tên file**, như "Bang luong T11 - Nguyen Van An.xlsx".
- **Đầu trang, chân trang, ghi chú, sheet ẩn, cột bị thu nhỏ** trong Word và Excel. Cách dọn có ở bài [Gửi file Word cho AI tóm tắt: cần xóa gì](./gui-file-word-cho-ai-tom-tat-can-xoa-gi).
- **Ảnh chụp màn hình**: tên người gửi, số điện thoại trên thanh thông báo, ảnh đại diện.

### 5. Đã thay bằng mã nhất quán chưa?

Xóa trắng làm AI mất ngữ cảnh. Cách tốt hơn là thay bằng mã có nghĩa và đánh số: `[TEN_1]`, `[SDT_1]`, `[STK_1]`. Cùng một người thì luôn cùng một mã, để AI không tưởng là hai người. Bảng đối chiếu mã nào là ai thì giữ trên máy bạn, không dán vào AI.

Thêm một câu dặn AI giữ nguyên các mã trong câu trả lời. Mẫu câu có ở bài [Cách viết câu lệnh cho AI khi đã thay tên bằng mã](./viet-cau-lenh-cho-ai-khi-thay-ten-bang-ma).

### 6. Đang dùng tài khoản nào, cài đặt ra sao?

Nếu công ty có quy định về AI hoặc đã cấp tài khoản AI cho tổ chức, hãy làm theo và dùng tài khoản đó cho việc công ty. Nếu dùng tài khoản cá nhân, ít nhất hãy kiểm tra một lần xem nội dung trò chuyện có đang được dùng để huấn luyện mô hình không:

- **ChatGPT:** Settings > Data controls, tắt **Improve the model for everyone** ([hướng dẫn của OpenAI](https://help.openai.com/en/articles/7730893-data-controls-faq)).
- **Claude:** trong phần cài đặt quyền riêng tư, xem mục **Model Improvement** ([trang quyền riêng tư của Anthropic](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)).
- **Gemini:** trong **Gemini History**, xem mục **Chat content** ([Trung tâm quyền riêng tư của Gemini](https://support.google.com/gemini/answer/13594961?hl=en)).

Tắt huấn luyện không có nghĩa là nội dung không được gửi đi hay không được lưu. Chính Google cũng khuyên trên trang đó: đừng nhập thông tin bí mật mà bạn không muốn người đánh giá đọc. Vì vậy câu này đi sau câu 2 đến 5, không thay thế chúng. Chi tiết hơn có ở bài [Có nên dùng tài khoản ChatGPT cá nhân cho việc công ty không?](./tai-khoan-chatgpt-ca-nhan-cho-viec-cong-ty).

### 7. Đã đọc lại lần cuối chưa?

Đọc bản sắp gửi như thể bạn là một người lạ không biết gì về công việc này. Nếu người lạ đó đoán được đây là ai, công ty nào, hồ sơ nào, thì còn sót. Lần này chỉ cần tìm hai thứ: tên riêng và dãy số.

## Ví dụ: chạy bộ kiểm tra cho một email

Chị Phạm Thu Trang, nhân viên chăm sóc khách hàng, muốn nhờ AI soạn thư trả lời. Thứ chị định sao chép là cả email của khách:

> Chào chị Trang, tôi là Lê Hoàng Nam, mã khách hàng KH20481. Tôi đã chuyển 3.200.000 đồng từ tài khoản 0451 0003 87654 ngày 02/12 để gia hạn gói dịch vụ nhưng đến nay vẫn báo hết hạn. Vợ tôi đang nằm viện nên tôi cần dùng gấp. Gọi tôi số 0938 456 789.
> Lê Hoàng Nam - Giám đốc, Công ty TNHH Hoàng Nam Phát

Chạy qua bảy câu:

1. **AI cần gì?** Khách đã chuyển tiền, gói vẫn báo hết hạn, khách cần gấp. Chị muốn một thư xin lỗi và hẹn xử lý.
2. **Nhận ra ai?** Họ tên, mã khách hàng, số tài khoản, số điện thoại, tên công ty.
3. **Nhạy cảm?** "Vợ tôi đang nằm viện" là chuyện sức khỏe của người thứ ba. AI chỉ cần biết khách cần gấp, nên bỏ chi tiết này.
4. **Chỗ khuất?** Dòng chữ ký có chức danh và tên công ty.
5. **Thay mã.** Tên thành `[TEN_1]`, số tài khoản thành `[STK_1]`, mã khách hàng thành `[MAKH_1]`. Số điện thoại và tên công ty không cần cho thư trả lời, bỏ luôn.
6. **Tài khoản.** Chị dùng tài khoản AI công ty cấp.
7. **Đọc lại.** Số tiền và ngày chuyển được giữ vì AI cần để viết đúng, và một mình chúng không cho biết ai là ai.

Bản gửi đi:

> Khách [TEN_1], mã khách hàng [MAKH_1], đã chuyển 3.200.000 đồng từ tài khoản [STK_1] ngày 02/12 để gia hạn gói dịch vụ nhưng gói vẫn báo hết hạn. Khách cần dùng gấp. Soạn giúp thư xin lỗi ngắn, hẹn kiểm tra và phản hồi trong ngày. Giữ nguyên các mã trong ngoặc vuông.

AI vẫn viết được đúng thư, mà không biết khách là ai hay nhà khách có chuyện gì.

## Sau khi AI trả lời thì kiểm tra gì?

- **Mã còn nguyên không?** Đổi mã về thông tin thật trên máy, rồi đọc lại xem có mã nào bị AI sửa, gộp hay bỏ sót.
- **Nội dung có đúng không?** AI có thể tự thêm cam kết hay con số bạn chưa đưa. Đối chiếu trước khi gửi khách.
- **Đừng bấm "Chia sẻ"** cuộc trò chuyện cho đồng nghiệp nếu không cần; đường dẫn chia sẻ có thể đến tay người khác. Xem các vụ việc thật ở bài [Rò rỉ dữ liệu qua AI: 4 vụ việc thật](./ro-ri-du-lieu-qua-ai-vu-viec-that-bai-hoc).
- **Dọn khi xong việc** nếu cuộc trò chuyện không cần giữ: [Cách xóa lịch sử trò chuyện trong ChatGPT, Claude và Gemini](./cach-xoa-lich-su-tro-chuyen-chatgpt-claude-gemini).

## Làm nhanh hơn với OfflineMask

Câu 2, 5 và phần đổi mã sau khi AI trả lời là những bước tốn công nhất. [OfflineMask](../) là ứng dụng miễn phí làm các bước đó ngay trên máy bạn, không cần mạng:

1. **Ẩn.** Dán văn bản, hoặc mở tệp XLSX, XLS, ODS, CSV, DOCX, ODT, PDF, PNG, JPG, hoặc cả một thư mục. Có sẵn, ứng dụng tự tìm email, số điện thoại, số tài khoản, CCCD, hộ chiếu, mã số thuế; cài thêm gói tiếng Việt (tải một lần, khoảng 1,2 GB) thì tìm cả họ tên, địa chỉ, tên tổ chức, số thẻ, mật khẩu. Bạn xem lại, bôi đen để ẩn thêm chỗ còn sót.
2. **Hỏi AI.** Dán bản đã ẩn vào AI bạn hay dùng. Cùng một thông tin luôn mang cùng một mã.
3. **Khôi phục.** Dán câu trả lời vào lại OfflineMask, các mã còn nguyên tự đổi về thông tin thật. Mã bị AI sửa thì được để nguyên để bạn tự xem. Bảng đối chiếu không rời khỏi máy bạn.

Trên macOS và Windows còn có Ẩn nhanh: bôi đen chữ ngay trong trang AI rồi bấm nút hoặc ⌘⇧M để ẩn tại chỗ. Công cụ không thay được câu 1, 3, 6 và 7: chọn gửi gì, bỏ gì và đọc lại vẫn là việc của bạn, vì OfflineMask tìm được phần lớn chứ không phải tất cả thông tin riêng. Cách ứng dụng xử lý dữ liệu có ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- AI có cần đoạn này không? Chỉ gửi phần phục vụ đúng việc.
- Có gì nhận ra được ai? Tên, số, mã, và cả những chi tiết gộp lại thì đoán được người.
- Thông tin nhạy cảm, mật khẩu, bí mật kinh doanh: bỏ hẳn.
- Soát chữ ký, đoạn thư cũ, tên file, đầu chân trang, sheet ẩn, ảnh chụp màn hình.
- Thay bằng mã nhất quán, giữ bảng đối chiếu trên máy, dặn AI giữ nguyên mã.
- Dùng tài khoản công ty cho phép, kiểm tra cài đặt huấn luyện, và đọc lại lần cuối như một người lạ.
