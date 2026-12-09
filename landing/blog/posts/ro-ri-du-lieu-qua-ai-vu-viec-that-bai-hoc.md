---
title: Rò rỉ dữ liệu qua AI: 4 vụ việc thật và bài học cho dân văn phòng
description: Dữ liệu gửi cho AI từng bị lộ vì lỗi phần mềm, đối tác, cấu hình sai và cả do người dùng tự chia sẻ. Bài học chung: thứ không gửi đi thì không thể lộ.
date: 2026-12-09
checked: 2026-12-09
---

Có, dữ liệu gửi cho công cụ AI đã từng bị lộ thật, và không phải lúc nào cũng do tin tặc. Bốn vụ việc dưới đây đều có nguồn chính thức: một lỗi phần mềm làm người dùng ChatGPT thấy lịch sử trò chuyện của người khác, một đối tác của OpenAI bị tấn công, một cơ sở dữ liệu của DeepSeek để mở trên mạng, và những đoạn chat do chính người dùng chia sẻ công khai. Bài học chung rất đơn giản: **bạn không kiểm soát được máy chủ của ai khác, chỉ kiểm soát được thứ mình gửi đi.** Bài này kể lại từng vụ, rút ra điều dân văn phòng nên làm, và chỉ cách chuẩn bị một đoạn văn trước khi dán vào AI.

## Vụ 1: Lỗi phần mềm làm lộ lịch sử trò chuyện (ChatGPT, 2023)

Theo [bài giải thích của OpenAI](https://openai.com/index/march-20-chatgpt-outage/), ngày 20/3/2023, một lỗi trong thư viện mã nguồn mở redis-py khiến một số người dùng ChatGPT **thấy được tiêu đề các cuộc trò chuyện của người khác**, và có thể cả tin nhắn đầu tiên của một cuộc trò chuyện mới. Trong khoảng chín tiếng, với 1,2% người dùng ChatGPT Plus đang hoạt động, một người khác có thể đã thấy họ tên, email, địa chỉ thanh toán, loại thẻ, bốn số cuối và ngày hết hạn của thẻ. OpenAI cho biết số thẻ đầy đủ không bị lộ.

**Bài học:** đây không phải tấn công, chỉ là một lỗi. Nhà cung cấp lớn đến đâu cũng có lỗi. Nếu tiêu đề cuộc trò chuyện của bạn là "Hồ sơ nghỉ việc của chị Lê Thu Hà", thì chính dòng tiêu đề đó đã là thông tin riêng.

## Vụ 2: Đối tác bị tấn công, lộ tên và email (OpenAI, 2025)

Theo [thông báo của OpenAI](https://openai.com/index/mixpanel-incident/), tháng 11/2025, Mixpanel, một công ty cung cấp dịch vụ phân tích web cho OpenAI, bị kẻ xấu xâm nhập. Dữ liệu bị lấy gồm tên, email, vị trí gần đúng, trình duyệt và mã định danh tài khoản của người dùng nền tảng API, cùng một số ít người dùng ChatGPT từng gửi yêu cầu hỗ trợ. OpenAI nói rõ cuộc trò chuyện, câu lệnh, mật khẩu và thông tin thanh toán không bị lộ, và đây không phải lỗ hổng trong hệ thống của họ.

**Bài học:** dữ liệu của bạn không chỉ nằm ở một công ty, mà còn đi qua các đối tác của họ. Rủi ro trước mắt sau những vụ như vậy là thư lừa đảo: kẻ xấu biết tên và email của bạn, rồi giả danh để xin mật khẩu. OpenAI khuyên bật xác thực hai lớp và cảnh giác với thư, tin nhắn bất ngờ có đường dẫn.

## Vụ 3: Cơ sở dữ liệu để mở, lộ cả nội dung chat (DeepSeek, 2025)

Tháng 1/2025, nhóm nghiên cứu bảo mật Wiz [công bố](https://www.wiz.io/blog/wiz-research-uncovers-exposed-deepseek-database-leak) đã tìm thấy một cơ sở dữ liệu của DeepSeek **truy cập được từ Internet mà không cần đăng nhập**. Trong đó có hơn một triệu dòng nhật ký, gồm lịch sử trò chuyện dưới dạng chữ thường (không mã hóa), khóa API và thông tin hệ thống. Wiz báo cho DeepSeek, và DeepSeek đã khóa lại nhanh chóng.

**Bài học:** đây là lỗi cấu hình, loại lỗi rất đời thường. Không ai biết trước một dịch vụ AI, nhất là dịch vụ mới nổi, có cấu hình chặt chẽ hay không. Những gì bạn dán vào có thể nằm trong nhật ký hệ thống, ngoài lịch sử bạn thấy trên màn hình.

## Vụ 4: Người dùng tự chia sẻ mà không biết (đường dẫn công khai)

Nhiều ứng dụng AI cho phép tạo đường dẫn để chia sẻ một cuộc trò chuyện. Năm 2025, [nhiều cuộc trò chuyện ChatGPT được chia sẻ công khai đã hiện trên kết quả tìm kiếm của Google](https://techcrunch.com/2025/07/31/your-public-chatgpt-queries-are-getting-indexed-by-google-and-other-search-engines), và OpenAI sau đó đã gỡ tùy chọn cho phép công cụ tìm kiếm thấy chúng. Hiện nay, [trang trợ giúp của OpenAI về đường dẫn chia sẻ](https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq) nói rõ: với tài khoản cá nhân, **ai có đường dẫn cũng xem được cuộc trò chuyện**, và trang chia sẻ không dành cho công cụ tìm kiếm nhưng như vậy không có nghĩa là riêng tư. Ai có đường dẫn cũng có thể chuyển tiếp cho người khác.

**Bài học:** rò rỉ không cần tin tặc, chỉ cần một cú bấm "Chia sẻ" để gửi cho đồng nghiệp. Bạn có thể xem và xóa các đường dẫn đã tạo trong ChatGPT ở **Settings > Data controls > Shared links > Manage**.

## Điểm chung của bốn vụ là gì?

Trong cả bốn vụ, người dùng không làm gì sai khi gõ câu hỏi. Họ chỉ không thể biết trước chuyện gì xảy ra với dữ liệu sau khi gửi đi. Vì vậy, câu hỏi hữu ích không phải "AI nào an toàn tuyệt đối", mà là: **nếu ngày mai đoạn chat này bị lộ, ai bị ảnh hưởng?**

Nếu câu trả lời là "khách hàng, đồng nghiệp hay công ty", thì thông tin đó không nên nằm trong đoạn chat ở dạng thật.

## Dân văn phòng nên làm gì?

1. **Chỉ gửi điều AI cần.** Để soạn thư trả lời khiếu nại, AI cần nội dung khiếu nại, không cần số điện thoại hay số tài khoản của khách.
2. **Thay thông tin riêng bằng mã.** Tên, số điện thoại, số CCCD, số tài khoản thay bằng mã như [TEN_1], [SDT_1]. AI vẫn hiểu đủ ý để làm việc.
3. **Đặt tiêu đề trung tính.** Đổi tên cuộc trò chuyện nếu tiêu đề tự tạo có tên người.
4. **Hạn chế chia sẻ đường dẫn.** Muốn gửi kết quả cho đồng nghiệp, hãy chép phần trả lời thay vì gửi cả cuộc trò chuyện.
5. **Bật xác thực hai lớp** cho tài khoản AI, và cảnh giác với thư tự nhận là từ nhà cung cấp AI.
6. **Dọn định kỳ.** Xem bài [Cách xóa lịch sử trò chuyện trong ChatGPT, Claude và Gemini](./cach-xoa-lich-su-tro-chuyen-chatgpt-claude-gemini).

## Ví dụ: cùng một yêu cầu, hai cách gửi

Anh Võ Quốc Bảo làm chăm sóc khách hàng (thông tin hư cấu). Anh định dán vào AI:

> Khách Nguyễn Minh Anh, số 0901 234 567, tài khoản 001234567890, phàn nàn bị trừ tiền hai lần cho đơn hàng ngày 02/12. Viết giúp tôi thư xin lỗi và hẹn hoàn tiền trong 3 ngày.

Nếu đoạn chat này rơi vào bất kỳ vụ nào ở trên, khách Minh Anh bị lộ tên, số điện thoại và số tài khoản. Bản an toàn hơn:

> Khách [TEN_1] phàn nàn bị trừ tiền hai lần cho đơn hàng ngày 02/12. Viết giúp tôi thư xin lỗi và hẹn hoàn tiền trong 3 ngày. Các mã trong ngoặc vuông là thông tin đã được thay, giữ nguyên, không đoán.

Số điện thoại và số tài khoản bị bỏ hẳn vì AI không cần. Tên được thay bằng mã để câu văn vẫn tự nhiên. Khi nhận thư từ AI, anh Bảo chỉ cần đổi [TEN_1] về tên thật. Bị lộ thì người ngoài cũng chỉ thấy một cái mã.

## Làm nhanh hơn với OfflineMask

Thay tay thì dễ sót, nhất là với tệp dài. [OfflineMask](../) là ứng dụng miễn phí làm việc này ngay trên máy tính của bạn, không cần mạng:

1. **Ẩn.** Dán văn bản hoặc mở tệp Excel, Word, PDF. Ứng dụng tự tìm email, số điện thoại, số tài khoản, CCCD, hộ chiếu, mã số thuế, và cả họ tên, địa chỉ khi bạn cài gói tiếng Việt. Bạn xem lại, ẩn thêm chỗ còn sót.
2. **Hỏi AI.** Dán bản đã ẩn vào ChatGPT, Claude, Gemini hay bất kỳ AI nào.
3. **Khôi phục.** Dán câu trả lời vào lại OfflineMask, các mã tự đổi về thông tin thật. Bảng đối chiếu không rời khỏi máy bạn.

OfflineMask không kết nối với AI nào và tìm được phần lớn chứ không phải mọi thông tin riêng, nên hãy luôn đọc lại trước khi gửi. Ứng dụng không ngăn được sự cố ở phía nhà cung cấp AI, nhưng giúp những gì nằm trên máy chủ của họ chỉ còn là mã. Xem thêm ở trang [Quyền riêng tư](../privacy) và bài [Có nên dán thông tin khách hàng vào ChatGPT không?](./co-nen-dan-thong-tin-khach-hang-vao-chatgpt).

## Tóm lại

- Dữ liệu gửi cho AI đã từng bị lộ vì lỗi phần mềm (ChatGPT 2023), đối tác bị tấn công (Mixpanel 2025), cấu hình sai (DeepSeek 2025) và đường dẫn chia sẻ công khai.
- Người dùng không kiểm soát được máy chủ của nhà cung cấp, chỉ kiểm soát được thứ mình gửi đi.
- Hãy tự hỏi: nếu đoạn chat này bị lộ, ai bị ảnh hưởng?
- Chỉ gửi điều AI cần, thay tên và số bằng mã, đặt tiêu đề trung tính, hạn chế chia sẻ đường dẫn, bật xác thực hai lớp.
- Thứ không gửi đi thì không thể bị lộ.
