---
title: Gemini có đọc được Gmail và Google Drive của tôi không?
description: Có, nếu bạn kết nối Google Workspace với Gemini. Khi đó trích đoạn email, tệp có thể được người thật đọc và dùng huấn luyện. Đây là cách kiểm tra và ngắt.
date: 2026-11-30
checked: 2026-11-30
---

**Có, nhưng chỉ khi bạn cho phép.** Ứng dụng Gemini (gemini.google.com và ứng dụng trên điện thoại, máy tính) chỉ đọc được Gmail, Google Drive, Docs của bạn khi bạn đã kết nối ứng dụng Google Workspace trong phần ứng dụng được kết nối (Connected Apps). Khi đã kết nối, mỗi lần bạn hỏi, Gemini tìm những email, tệp liên quan để trả lời. Với tài khoản Google cá nhân, Google nói không huấn luyện AI trực tiếp trên cả hộp thư hay cả Drive của bạn, nhưng **bản tóm tắt, trích đoạn email và tệp được dùng trong câu trả lời có thể được người thật đọc và dùng để huấn luyện**, và với email ngắn thì "bản tóm tắt" có khi chính là cả email. Bài này giải thích từng trường hợp, chỉ cách kiểm tra và ngắt kết nối.

## Có mấy loại "Gemini đọc Gmail"?

Nhiều người lẫn hai thứ khác nhau, với hai bộ cam kết khác nhau:

- **Ứng dụng Gemini kết nối với Workspace.** Bạn mở Gemini rồi hỏi "tóm tắt email chị Hoa gửi tuần trước" hay "tìm hợp đồng thuê nhà trong Drive". Gemini tự tìm trong Gmail, Drive của bạn. Đây là phần bài này chủ yếu nói tới.
- **Gemini nằm ngay trong Gmail, Docs, Drive.** Nút Gemini ở cạnh bên phải khi bạn đang đọc email hay soạn tài liệu, dành cho người có gói Google AI. Theo [trang trợ giúp của Gmail](https://support.google.com/mail/answer/14615114?hl=en), Gemini ở đây dùng nội dung Workspace của bạn để trả lời, **không dùng nội dung đó để huấn luyện** Gemini hay mô hình AI khác, và không lưu câu lệnh, câu trả lời khi chưa được bạn cho phép.

Cùng trang đó nói rõ: nếu bạn chia sẻ dữ liệu Workspace với ứng dụng Gemini (qua kết nối, hay qua chụp màn hình), dữ liệu đó theo chính sách của ứng dụng Gemini và **có thể được dùng để huấn luyện**.

## Khi đã kết nối, Gemini thấy những gì?

Theo [trang hướng dẫn kết nối Google Workspace với Gemini](https://support.google.com/gemini/answer/15229592?hl=en), Gemini tìm và tóm tắt được nội dung trong Gmail, Docs, Drive (văn bản, bảng tính, trình chiếu, PDF), đọc và tạo được việc trong Tasks, ghi chú trong Keep, sự kiện trong Calendar. Nó **không** đọc được bình luận và hình ảnh trong Docs, Gmail, cũng không đọc ảnh, video trong Drive.

Có ba điều nên biết từ [trang về cá nhân hóa với ứng dụng được kết nối](https://support.google.com/gemini/answer/16836988?hl=en):

- Khi kết nối, email và tệp **được thêm vào sau này** Gemini cũng đọc được.
- Dữ liệu có thể gồm thông tin về những người trong danh bạ của bạn: số điện thoại, địa chỉ, ngày sinh.
- Ngắt kết nối hay xóa email **không xóa** những gì đã nằm trong lịch sử Gemini. Phải xóa riêng lịch sử Gemini.

## Google có dùng email, tệp của tôi để huấn luyện không?

Với tài khoản cá nhân, câu trả lời là "không trực tiếp, nhưng có một phần". Cũng trang trên viết rằng Gemini không huấn luyện trực tiếp trên hộp thư Gmail, Drive, Danh bạ, Lịch của bạn. Nhưng khi bạn hỏi, bản tóm tắt, trích đoạn và suy luận từ email, tệp liên quan được dùng để trả lời, và Google **huấn luyện mô hình trên chính những tóm tắt, trích đoạn đó**. Google nói họ giảm bớt thông tin cá nhân trước khi huấn luyện, trừ khi để xử lý lạm dụng.

Về người thật đọc, trang này nói một phần dữ liệu từ ứng dụng được kết nối được người đánh giá xem (kể cả nhà cung cấp dịch vụ của Google), sau khi tách khỏi tài khoản của bạn. Lời khuyên của chính Google: **đừng kết nối nếu ứng dụng có thông tin bí mật mà bạn không muốn người đánh giá nhìn thấy**.

Theo [Thông báo quyền riêng tư của Gemini](https://support.google.com/gemini/answer/13594961?hl=en), những cuộc trò chuyện đã được người đánh giá xem được giữ tới ba năm, kể cả khi bạn xóa lịch sử sau đó.

### Còn tài khoản công ty, trường học thì sao?

Nếu bạn dùng Gemini bằng tài khoản Google Workspace do công ty cấp (phiên bản đủ điều kiện), [Trung tâm quyền riêng tư của Workspace](https://knowledge.workspace.google.com/admin/gemini/generative-ai-in-google-workspace-privacy-hub) cam kết nội dung **không được người thật đọc và không dùng để huấn luyện** ngoài phạm vi tổ chức khi chưa được phép, và Gemini chỉ thấy những gì bạn có quyền xem. Việc có cho kết nối hay không do quản trị viên quyết định. Nghĩa là: email công ty trên tài khoản công ty được bảo vệ tốt hơn nhiều so với email công ty chuyển tiếp về Gmail cá nhân rồi cho Gemini cá nhân đọc.

## Kiểm tra và ngắt kết nối thế nào?

### Trong Gemini

1. Mở [gemini.google.com/personalization-settings](https://gemini.google.com/personalization-settings) (phần Personal Intelligence), hoặc [gemini.google.com/apps](https://gemini.google.com/apps) (phần Connected Apps).
2. Xem Google Workspace có đang được kết nối không. Nếu không muốn, tắt nó đi.
3. Muốn xóa những gì đã có, vào lịch sử Gemini tại [myactivity.google.com/product/gemini](https://myactivity.google.com/product/gemini). Cách làm chi tiết có trong bài [Cách xóa lịch sử trò chuyện trong ChatGPT, Claude và Gemini](./cach-xoa-lich-su-tro-chuyen-chatgpt-claude-gemini).

Lưu ý: tên các mục này Google đổi khá thường xuyên, và không phải tài khoản nào cũng thấy Personal Intelligence. Nếu không thấy, hãy mở các trang trợ giúp được dẫn ở trên để xem hướng dẫn hiện hành.

### Trong Gmail

Theo [trang trợ giúp về tính năng thông minh](https://support.google.com/mail/answer/10079371?hl=en), ứng dụng Gemini chỉ kết nối được với Workspace khi Gmail bật **Smart features in other Google products** (tính năng thông minh trong các sản phẩm khác của Google). Để xem hoặc tắt trên máy tính:

1. Mở Gmail, bấm biểu tượng bánh răng > **See all settings**.
2. Ở thẻ **General**, kéo xuống **Google Workspace smart features**, bấm **Manage Workspace smart feature settings**.
3. Bỏ chọn **Smart features in other Google products**, bấm **Save**.

Tắt mục này cũng tắt vài tiện ích khác, như gợi ý vé, thẻ trong Google Wallet. Mục **Smart features in Google Workspace** ngay trên là phần dùng cho Gemini nằm trong Gmail, Docs.

## Muốn nhờ Gemini xử lý một email có thông tin khách thì làm sao?

Không cần cho Gemini đọc cả hộp thư. Hãy chỉ đưa đúng email cần, và che phần nhận ra người trước. Ví dụ một email (hư cấu) bạn muốn nhờ trả lời:

> Chào shop, tôi là Trần Thu Hà, đặt đơn 2 bộ chăn ga ngày 20/11, giao tới 15 Lê Lợi, Quận 1, mà tới giờ chưa nhận. Số tôi là 0901 234 567, chuyển khoản từ tài khoản 0123456789. Nhờ shop kiểm tra giúp.

Bản dán vào Gemini:

> Chào shop, tôi là [TEN_1], đặt đơn 2 bộ chăn ga ngày 20/11, giao tới [DIACHI_1], mà tới giờ chưa nhận. Số tôi là [SDT_1], chuyển khoản từ tài khoản [STK_1]. Nhờ shop kiểm tra giúp.

Rồi gõ: "Soạn thư trả lời lịch sự, xin lỗi vì giao chậm, hẹn kiểm tra trong 24 giờ. Giữ nguyên các mã trong ngoặc vuông." Gemini vẫn viết được thư "Chào chị [TEN_1]...", bạn đổi mã về tên thật trên máy mình rồi gửi. Gemini không biết khách là ai, và nếu đoạn này có được người đánh giá đọc thì họ cũng chỉ thấy mã. Thêm mẫu câu lệnh có trong bài [Nhờ AI viết email cho khách mà vẫn giữ kín thông tin](./nho-ai-viet-email-cho-khach-giu-kin-thong-tin).

## Thay mã nhanh hơn với OfflineMask

Làm tay vài email thì được, nhiều email hay tệp đính kèm dài thì dễ sót. [OfflineMask](../) là ứng dụng miễn phí làm việc thay mã ngay trên máy tính của bạn, không cần mạng:

1. **Ẩn.** Dán nội dung email, hoặc mở tệp Word, Excel, PDF tải từ Drive. Ứng dụng tự tìm email, số điện thoại, số tài khoản, CCCD, mã số thuế, và cả họ tên, địa chỉ khi bạn cài gói tiếng Việt. Bạn xem lại rồi ẩn.
2. **Hỏi Gemini.** Dán bản đã ẩn vào Gemini như mọi khi, không cần kết nối Gmail hay Drive. Trên macOS và Windows có Ẩn nhanh: bôi đen đoạn chữ ngay trong trình duyệt rồi bấm nút OfflineMask hoặc phím tắt để ẩn tại chỗ.
3. **Khôi phục.** Dán câu trả lời của Gemini vào OfflineMask, các mã tự đổi về thông tin thật. Bảng đối chiếu không rời khỏi máy bạn.

OfflineMask không kết nối với Gemini hay AI nào, và tìm được phần lớn chứ không phải mọi thông tin riêng, nên hãy luôn xem lại trước khi gửi. Xem thêm ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- Ứng dụng Gemini chỉ đọc Gmail, Drive khi bạn kết nối Google Workspace, và khi đó đọc cả email, tệp mới sau này.
- Với tài khoản cá nhân, trích đoạn và tóm tắt email, tệp dùng trong câu trả lời có thể được người thật đọc và dùng để huấn luyện; cuộc đã được đọc giữ tới ba năm.
- Gemini nằm trong Gmail, Docs (gói Google AI) và Gemini với tài khoản công ty có cam kết không dùng nội dung của bạn để huấn luyện khi chưa được phép.
- Kiểm tra kết nối ở gemini.google.com/apps, và mục Smart features in other Google products trong cài đặt Gmail.
- Muốn nhờ Gemini xử lý email có thông tin khách, chỉ dán đúng email đó sau khi đã thay thông tin riêng bằng mã.
