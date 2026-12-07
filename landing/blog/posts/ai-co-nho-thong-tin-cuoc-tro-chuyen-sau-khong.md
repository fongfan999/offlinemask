---
title: AI có nhớ thông tin tôi đã gửi trong các cuộc trò chuyện sau không?
description: Có, nếu tính năng bộ nhớ đang bật: ChatGPT, Claude và Gemini đều có thể ghi nhớ và dùng lại điều bạn từng gửi. Bài này chỉ cách xem, xóa và tắt.
date: 2026-12-07
checked: 2026-12-07
---

Có thể có. ChatGPT, Claude và Gemini đều có tính năng bộ nhớ (memory): AI ghi lại vài điều về bạn, hoặc đọc lại các cuộc trò chuyện cũ, để trả lời những lần sau cho hợp ý hơn. Với tài khoản cá nhân, tính năng này thường bật sẵn. Điều quan trọng nhất cần biết: **xóa một cuộc trò chuyện không có nghĩa là AI quên những gì đã ghi nhớ từ cuộc đó**. Bài này giải thích AI nhớ những gì, chỉ chỗ xem, xóa và tắt trong từng ứng dụng, và cách để ngay từ đầu AI không có gì riêng tư để nhớ.

## AI "nhớ" theo cách nào?

Bản thân mô hình AI không tự nhớ bạn từ cuộc này sang cuộc khác. Việc "nhớ" là một tính năng của ứng dụng, thường có hai kiểu:

- **Ghi nhớ có chọn lọc.** AI lưu một vài điều ngắn gọn, ví dụ "làm kế toán ở công ty may", "thích trả lời ngắn". Có khi bạn bảo nó nhớ, có khi nó tự thấy hữu ích rồi lưu.
- **Đọc lại cuộc trò chuyện cũ.** AI tìm trong lịch sử của bạn những đoạn liên quan đến câu hỏi mới và dùng chúng để trả lời.

Phần ghi nhớ được lưu tách khỏi lịch sử trò chuyện. Vì vậy, lỡ dán tên và số điện thoại của khách vào một cuộc trò chuyện, rồi xóa cuộc đó, vẫn có thể còn một mẩu ghi nhớ nhắc tới khách ở chỗ khác.

## ChatGPT nhớ những gì, và tắt ở đâu?

Theo [trang trợ giúp của OpenAI về Memory](https://help.openai.com/en/articles/8590148-memory-in-chatgpt), ChatGPT có cả hai kiểu trên: **saved memories** (điều đã ghi nhớ) và **reference chat history** (dùng lại lịch sử trò chuyện). Tính năng có hay không tùy gói, khu vực và cài đặt của công ty.

Để xem và xóa:

1. Mở **Settings > Personalization > Memory**.
2. Xem danh sách điều đã ghi nhớ, xóa từng điều không muốn giữ. Bạn cũng có thể bảo ChatGPT "quên điều này".
3. Muốn tắt hẳn, tắt **Reference saved memories**. Tắt mục này cũng tắt luôn **Reference chat history**.

Một vài điểm OpenAI nói rõ:

- Điều đã ghi nhớ từ một cuộc trò chuyện **vẫn còn sau khi bạn xóa cuộc đó**. Muốn xóa hẳn, phải xóa cả điều đã ghi nhớ lẫn cuộc trò chuyện gốc.
- Điều đã ghi nhớ bị xóa có thể còn trong nhật ký hệ thống tới 30 ngày.
- Tắt Reference chat history thì thông tin rút ra từ các cuộc cũ được lên lịch xóa trong vòng 30 ngày, nhưng bản thân các cuộc trò chuyện vẫn nằm trong lịch sử.
- Với tài khoản cá nhân, cả cuộc trò chuyện và điều đã ghi nhớ có thể được dùng để cải thiện mô hình nếu mục "Improve the model for everyone" đang bật. Xem cách tắt ở bài [ChatGPT có dùng dữ liệu của tôi để huấn luyện không?](./chatgpt-co-dung-du-lieu-de-huan-luyen-khong).

## Claude nhớ những gì, và tắt ở đâu?

Theo [trang trợ giúp của Claude về tìm kiếm trò chuyện và bộ nhớ](https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context), Claude cũng có hai tính năng:

- **Memory** (bộ nhớ): bật sẵn cho các gói cá nhân Free, Pro, Max. Với gói Team và Enterprise, quản trị viên quyết định.
- **Tìm và dùng lại cuộc trò chuyện cũ**: có ở các gói trả phí, bật sẵn khi tính năng tới tài khoản của bạn.

Để xem và xóa:

1. Mở **Settings > Your Claude** (giao diện cũ là **Settings > Memory**).
2. Bấm **Manage** cạnh **Your memory** để đọc, sửa hoặc xóa từng chủ đề Claude đã ghi nhớ.
3. Muốn tắt, tắt **Generate memory from chats** và **Search and reference chats**.

Anthropic phân biệt hai cách tắt: **tạm dừng** thì giữ ký ức cũ nhưng không dùng và không ghi thêm, còn **đặt lại** (reset) thì xóa vĩnh viễn mọi ký ức. Mỗi dự án (Projects) có bộ nhớ riêng. Cũng như ChatGPT, **xóa một cuộc trò chuyện không xóa các ký ức được tạo từ cuộc đó**, và dữ liệu đã xóa có thể còn trong bản sao thêm tới 30 ngày.

## Gemini nhớ những gì, và tắt ở đâu?

Google có hai thứ liên quan, theo trang trợ giúp của Google:

- **Thông tin bạn bảo Gemini lưu.** Bạn tự thêm, hoặc bảo Gemini nhớ trong lúc trò chuyện. Xem, sửa, xóa ở [gemini.google.com/saved-info](https://gemini.google.com/saved-info) ([hướng dẫn của Google](https://support.google.com/gemini/answer/16413516?hl=en)).
- **Ghi nhớ từ các cuộc trò chuyện cũ.** Gemini dựa vào những cuộc trước để cá nhân hóa câu trả lời. Theo [trang trợ giúp về tính năng này](https://support.google.com/gemini/answer/16598469?hl=en), nó dành cho tài khoản Google cá nhân từ 18 tuổi, khi **Keep Activity** đang bật; tài khoản công ty, trường học không dùng được. Để tắt, vào **Settings > Personal Intelligence** và tắt **Memory**. Tên mục có thể khác đôi chút tùy phiên bản ứng dụng.

Điểm khác ở Gemini: muốn Gemini thôi dùng một điều đã nhớ từ cuộc trò chuyện cũ, Google hướng dẫn **xóa mọi cuộc trò chuyện có thông tin đó** trong Gemini Apps Activity, và Gemini có thể vẫn dùng chúng thêm một thời gian ngắn sau khi xóa. Cách xóa có ở bài [Cách xóa lịch sử trò chuyện trong ChatGPT, Claude và Gemini](./cach-xoa-lich-su-tro-chuyen-chatgpt-claude-gemini).

## Chế độ trò chuyện tạm thời có giúp được không?

Có, ở phần ghi nhớ. Trò chuyện tạm thời của ChatGPT không tạo hay cập nhật ký ức, Incognito chat của Claude không vào bộ nhớ, Temporary chat của Gemini không dùng để cá nhân hóa. Nhưng nội dung vẫn được gửi lên máy chủ và vẫn được giữ một thời gian. Bài [Chế độ trò chuyện tạm thời của ChatGPT có thật sự không lưu lại?](./che-do-tro-chuyen-tam-thoi-chatgpt-co-luu-khong) giải thích chi tiết.

## Một ví dụ: một câu hỏi, nhớ cả tháng

Chị Trần Ngọc Lan làm nhân sự (thông tin hư cấu). Đầu tháng, chị hỏi ChatGPT:

> Anh Phạm Văn Đức, số 0912 345 678, đang nghỉ ốm dài ngày vì phẫu thuật tim. Viết giúp tôi thông báo cho phòng ban về việc phân công lại công việc.

Ba tuần sau, chị nhờ ChatGPT gợi ý danh sách người đi công tác, và câu trả lời có câu "nên cân nhắc sức khỏe của anh Đức". Chị không nhắc lại chuyện đó, nhưng ChatGPT đã ghi nhớ. Chị xóa cuộc trò chuyện đầu tháng, nhưng điều đã ghi nhớ vẫn nằm trong Memory cho tới khi chị vào xóa riêng. Thông tin sức khỏe là dữ liệu cá nhân nhạy cảm (xem bài [Thông tin nào được coi là dữ liệu cá nhân nhạy cảm?](./thong-tin-nao-la-du-lieu-ca-nhan-nhay-cam)), và anh Đức chưa từng biết nó đã đi tới đó.

AI không cần biết anh Đức là ai, cũng không cần số điện thoại hay bệnh của anh, để viết thông báo phân công. Bản dán an toàn hơn:

> Anh [TEN_1] đang nghỉ dài ngày. Viết giúp tôi thông báo cho phòng ban về việc phân công lại công việc. Các mã trong ngoặc vuông là thông tin đã được thay, giữ nguyên, không đoán.

Thông tin nào AI không cần (số điện thoại, lý do nghỉ) thì bỏ hẳn. Thông tin nào cần để câu văn đúng thì thay bằng mã. Lúc đó, dù AI có ghi nhớ gì, nó cũng chỉ nhớ một cái mã.

## Thay mã nhanh hơn với OfflineMask

Thay tay dễ sót, nhất là với văn bản dài hay bảng tính. [OfflineMask](../) là ứng dụng miễn phí làm việc này ngay trên máy tính của bạn, không cần mạng:

1. **Ẩn.** Dán văn bản hoặc mở tệp Excel, Word, PDF. Ứng dụng tự tìm email, số điện thoại, số tài khoản, CCCD, mã số thuế, và cả họ tên, địa chỉ khi bạn cài gói tiếng Việt. Bạn xem lại, ẩn thêm chỗ còn sót.
2. **Hỏi AI.** Dán bản đã ẩn vào ChatGPT, Claude hay Gemini như mọi khi.
3. **Khôi phục.** Dán câu trả lời vào lại OfflineMask, các mã tự đổi về thông tin thật. Bảng đối chiếu không rời khỏi máy bạn.

OfflineMask không kết nối với AI nào và tìm được phần lớn chứ không phải mọi thông tin riêng, nên hãy luôn đọc lại trước khi gửi. Nó không thay cho việc dọn bộ nhớ của AI, mà làm cho bộ nhớ đó ít thứ để lộ hơn. Xem thêm ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- ChatGPT, Claude và Gemini đều có thể ghi nhớ điều bạn đã gửi và dùng lại ở những cuộc sau; với tài khoản cá nhân, tính năng này thường bật sẵn.
- **ChatGPT:** Settings > Personalization > Memory. **Claude:** Settings > Your Claude > Manage. **Gemini:** gemini.google.com/saved-info và Settings > Personal Intelligence > Memory.
- Xóa cuộc trò chuyện không xóa điều đã ghi nhớ ở ChatGPT và Claude; hãy xóa riêng trong phần bộ nhớ.
- Trò chuyện tạm thời không tạo ký ức, nhưng nội dung vẫn lên máy chủ.
- Cách chắc nhất: bỏ hoặc thay thông tin riêng bằng mã trước khi dán, để AI không có gì riêng tư để nhớ.
