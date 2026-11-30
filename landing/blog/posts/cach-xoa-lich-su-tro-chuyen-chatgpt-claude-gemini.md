---
title: Cách xóa lịch sử trò chuyện trong ChatGPT, Claude và Gemini
description: Mỗi AI có nút xóa từng cuộc và xóa tất cả. Cuộc trò chuyện biến mất khỏi tài khoản ngay, nhưng máy chủ còn giữ một thời gian, và có thứ không bị xóa theo.
date: 2026-11-09
updated: 2026-11-30
checked: 2026-11-30
---

Cả ba đều cho bạn xóa từng cuộc trò chuyện ngay trong danh sách bên trái: bấm vào dấu ba chấm cạnh cuộc trò chuyện rồi chọn **Delete** (Xóa). Muốn xóa tất cả: với ChatGPT vào **Settings > Data controls > Delete all**, với Claude chọn nhiều cuộc trong **Chats and tasks** rồi bấm **Select all**, với Gemini xóa ở trang **Gemini History** và chọn **All time**. Cuộc trò chuyện biến mất khỏi tài khoản ngay, nhưng chưa biến mất khỏi máy chủ ngay, và có vài thứ không bị xóa theo.

## Vì sao nên xóa lịch sử trò chuyện?

Lịch sử là nơi thông tin bạn từng dán nằm lâu nhất. Nếu hôm trước bạn dán bảng công nợ, danh sách khách hàng hay một bản hợp đồng, thì ai mở được tài khoản của bạn (người mượn máy, trình duyệt dùng chung ở nhà, điện thoại cho con mượn) cũng đọc được. Xóa đi là giảm bớt những gì có thể bị lộ.

Lưu ý: OpenAI nói rõ cuộc trò chuyện đã xóa không khôi phục được. Nếu cần giữ nội dung, hãy chép ra trước.

## Xóa lịch sử trong ChatGPT

Theo [trang trợ giúp của OpenAI về xóa và lưu trữ trò chuyện](https://help.openai.com/en/articles/8809935-deleting-and-archiving-chats-in-chatgpt):

### Xóa một cuộc trò chuyện

1. Mở danh sách trò chuyện (thanh bên trái trên máy tính, menu trên điện thoại).
2. Bấm vào dấu ba chấm cạnh cuộc trò chuyện cần xóa.
3. Chọn **Delete** và xác nhận. Trên trang web, nếu thấy ô **Also delete files uploaded or created in this chat**, giữ ô này để xóa luôn tệp trong cuộc đó.

### Xóa tất cả

1. Mở **Settings** (Cài đặt).
2. Chọn **Data controls**.
3. Chọn **Delete all** (trên iPhone là **Delete all chats**, trên Android là **Clear chat history**) và xác nhận.

### Lưu trữ (Archive) không phải là xóa

Nút **Archive** chỉ cất cuộc trò chuyện khỏi thanh bên. Nó vẫn nằm trong tài khoản, vẫn tìm thấy được, và thời gian lưu không thay đổi.

### Sau khi xóa thì sao?

Cuộc trò chuyện biến mất khỏi tài khoản ngay, và được lên lịch xóa hẳn khỏi hệ thống của OpenAI trong vòng 30 ngày, trừ khi dữ liệu đã được tách khỏi tài khoản của bạn hoặc OpenAI phải giữ lại vì lý do bảo mật, pháp lý. Tệp đã nằm trong thư viện tệp (Library) từ cuộc trò chuyện khác không bị xóa theo; hãy xóa riêng ở đó.

Một điểm dễ bỏ sót là **bộ nhớ (Memory)**. Theo [trang trợ giúp về Memory](https://help.openai.com/en/articles/8590148-memory-in-chatgpt), những điều ChatGPT đã "ghi nhớ" được lưu tách khỏi lịch sử trò chuyện. Xóa cuộc trò chuyện không hẳn xóa điều đã ghi nhớ từ đó. Muốn xóa hẳn, mở **Settings > Personalization > Memory** và xóa cả điều đã ghi nhớ đó.

## Xóa lịch sử trong Claude

Theo [trang trợ giúp của Claude](https://support.claude.com/en/articles/8230524), áp dụng cho các gói cá nhân như Free, Pro:

### Trên trang web claude.ai

- **Một cuộc:** di chuột lên cuộc trò chuyện ở thanh bên trái, bấm dấu ba chấm, chọn **Delete**, rồi bấm **Delete** lần nữa để xác nhận.
- **Nhiều cuộc hoặc tất cả:** bấm **Chats and tasks** ở thanh bên, bấm dấu ba chấm ở một cuộc, chọn **Select**, đánh dấu thêm các cuộc khác hoặc bấm **Select all**, rồi bấm **Delete** và xác nhận.

### Trên điện thoại

- **iPhone:** trong danh sách trò chuyện, nhấn giữ cuộc cần xóa, chọn **Delete**, xác nhận.
- **Android:** mở cuộc trò chuyện, bấm menu ba chấm ở góc trên bên phải, chọn **Delete**, xác nhận. Muốn xóa nhiều cuộc, bấm biểu tượng danh sách ở góc trên của danh sách trò chuyện, đánh dấu từng cuộc rồi bấm biểu tượng thùng rác.

### Sau khi xóa thì sao?

Anthropic cho biết cuộc trò chuyện bị gỡ khỏi lịch sử ngay và được xóa khỏi hệ thống của họ trong vòng 30 ngày. Theo [trang quyền riêng tư của Anthropic](https://privacy.claude.com/en/articles/7996878-can-you-delete-data-sent-via-claude), ngoại lệ là khi họ cần giữ để xử lý vi phạm chính sách hoặc theo yêu cầu của pháp luật. Dự án (Projects) và thông tin tài khoản không bị xóa theo; muốn xóa toàn bộ thì phải xóa tài khoản.

## Xóa lịch sử trong Gemini

Theo [trang trợ giúp của Google về quản lý trò chuyện](https://support.google.com/gemini/answer/13666746?hl=en):

### Xóa một cuộc trò chuyện

1. Mở gemini.google.com. Nếu không thấy danh sách, bấm **Menu** ở trên cùng.
2. Ở thanh bên, di chuột lên cuộc trò chuyện cần xóa.
3. Bấm **More** (ba chấm), rồi **Delete**.

Trên điện thoại, xem thẻ Android hoặc iPhone của cùng trang. Xóa ở đây cũng xóa cuộc trò chuyện khỏi lịch sử Gemini (Gemini History), kể cả nội dung tạo trong đó như tài liệu Canvas.

### Xóa tất cả hoặc theo khoảng thời gian

Theo [trang trợ giúp về Gemini History](https://support.google.com/gemini/answer/13278892?hl=en):

1. Trên gemini.google.com, bấm **Settings** ở dưới cùng > **Gemini History**, hoặc mở thẳng [myactivity.google.com/product/gemini](https://myactivity.google.com/product/gemini).
2. Bấm **Delete** phía trên danh sách.
3. Chọn **Last hour**, **Last day**, **All time** hoặc **Custom range**.

Ở cùng trang, bạn có thể đặt tự xóa: mặc định Google xóa lịch sử cũ hơn 18 tháng, bạn đổi được thành 3 hoặc 36 tháng, hoặc tắt tự xóa. Nếu tắt **History**, các cuộc trò chuyện mới không hiện trong lịch sử nhưng vẫn được giữ với tài khoản khoảng hai tháng.

### Điều cần biết với Gemini

[Thông báo quyền riêng tư của Gemini](https://support.google.com/gemini/answer/13594961?hl=en) nói những cuộc trò chuyện đã được người đánh giá của Google đọc **không bị xóa khi bạn xóa lịch sử**, và được giữ tới ba năm. Bạn không biết cuộc nào đã được đọc.

Nếu bạn dùng Gemini bằng tài khoản công ty hay trường học, quản trị viên quyết định chuyện lưu, và bạn có thể không tự xóa được.

## Xóa có đủ không? Một ví dụ

Anh Đỗ Quang Huy làm chăm sóc khách hàng (thông tin hư cấu). Sáng nay anh dán vào ChatGPT:

> Soạn tin nhắn xin lỗi chị Lý Thanh Mai, số 0938 765 432, đơn hàng DH-20419 giao trễ 3 ngày, tặng mã giảm 50.000 đồng.

Xong việc, anh xóa cuộc trò chuyện. Người mượn máy anh không còn thấy tên và số điện thoại của chị Mai nữa. Nhưng trong tối đa 30 ngày, nội dung vẫn còn trên máy chủ của OpenAI, và nếu ChatGPT đã ghi nhớ điều gì từ cuộc đó, phần ghi nhớ vẫn còn.

Xóa là dọn dẹp sau khi thông tin đã đi. Cách chắc hơn là đừng để nó đi ngay từ đầu:

> Soạn tin nhắn xin lỗi chị [TEN_1], số [SDT_1], đơn hàng DH-20419 giao trễ 3 ngày, tặng mã giảm 50.000 đồng. Các mã trong ngoặc vuông là thông tin đã được thay, giữ nguyên, không đoán.

AI vẫn viết được tin nhắn đầy đủ. Anh Huy đổi mã về tên và số thật trên máy mình rồi mới gửi khách. Lúc đó, xóa hay không xóa lịch sử thì trong đó cũng chỉ còn mã. Bài [Dùng AI trả lời khiếu nại khách hàng mà không lộ số điện thoại](./dung-ai-tra-loi-khieu-nai-khach-hang) đi kỹ hơn qua cách làm này.

## Thay mã nhanh hơn với OfflineMask

Với email dài hay bảng tính, thay tay dễ sót. [OfflineMask](../) là ứng dụng miễn phí làm việc này ngay trên máy tính của bạn, không cần mạng:

1. **Ẩn.** Dán văn bản hoặc mở tệp Excel, Word. Ứng dụng tự tìm số điện thoại, email, số tài khoản, CCCD, mã số thuế, và cả họ tên, địa chỉ khi bạn cài gói tiếng Việt. Bạn xem lại, ẩn thêm chỗ còn sót.
2. **Hỏi AI.** Dán bản đã ẩn vào ChatGPT, Claude hay Gemini như mọi khi.
3. **Khôi phục.** Dán câu trả lời vào lại OfflineMask, các mã tự đổi về thông tin thật. Bảng đối chiếu không rời khỏi máy bạn.

OfflineMask không kết nối với AI nào và tìm được phần lớn chứ không phải mọi thông tin riêng, nên hãy luôn đọc lại trước khi gửi. Nó không thay cho việc xóa lịch sử, mà làm cho lịch sử ít thứ để lộ hơn. Xem thêm ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- **ChatGPT:** ba chấm > **Delete** cho một cuộc; **Settings > Data controls > Delete all** cho tất cả. Xóa riêng cả phần **Memory** nếu cần. Archive không phải là xóa.
- **Claude:** ba chấm > **Delete**; xóa nhiều cuộc trong **Chats and tasks** > **Select all**.
- **Gemini:** **More** > **Delete** cho một cuộc; **Settings > Gemini History** (hoặc myactivity.google.com/product/gemini) > **Delete** > **All time** cho tất cả.
- Cuộc trò chuyện biến mất khỏi tài khoản ngay, nhưng ChatGPT và Claude còn giữ trên máy chủ tới 30 ngày; Gemini giữ những cuộc đã được người đọc tới ba năm.
- Xóa là dọn dẹp sau. Thay thông tin riêng bằng mã trước khi dán thì lịch sử chỉ còn mã.
