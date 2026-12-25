---
title: Gửi file PDF scan cho AI đọc: rủi ro và cách che thông tin trước
description: Đừng tải nguyên file PDF scan lên AI. Hãy lấy chữ ra trên máy, chỉ giữ trang cần, thay tên và số giấy tờ bằng mã, rồi mới nhờ AI đọc.
date: 2026-12-25
checked: 2026-12-25
---

**Đừng tải nguyên file PDF scan lên ChatGPT, Claude hay Gemini.** Một file scan là ảnh chụp từng trang giấy, nên AI nhận được mọi thứ trên trang: họ tên, số CCCD, chữ ký, con dấu, chữ viết tay bên lề, có khi cả bản photo giấy tờ kẹp ở cuối. Cách an toàn hơn: chỉ giữ những trang việc cần, lấy phần chữ ra ngay trên máy mình, thay tên và các con số nhận ra người bằng mã như `[TEN_1]`, `[CCCD_1]`, rồi mới gửi phần chữ đó cho AI. Bài này giải thích vì sao và chỉ cách làm từng bước. Mọi tên và số trong bài đều là hư cấu.

## PDF scan khác gì một file Word?

Với file Word, bạn thấy được từng chữ, tìm được bằng Ctrl+F và xóa được từng dòng. Với PDF scan, mỗi trang là một tấm ảnh. Điều đó tạo ra ba khó khăn:

- **Có nhiều thứ hơn bạn nghĩ.** Một bộ hồ sơ scan thường có chữ ký, con dấu, số điện thoại ghi tay, ghi chú bên lề, và những trang phụ lục như bản photo CCCD hay sổ hộ khẩu mà người scan kẹp chung cho tiện.
- **Không tìm được bằng mắt nhanh.** File 20 trang thì khó rà hết từng góc, và Ctrl+F không tìm thấy chữ trong ảnh.
- **Có thể có lớp chữ ẩn.** Nhiều máy scan và phần mềm tự nhận dạng chữ rồi gắn một lớp chữ vô hình lên trang để bạn tìm kiếm được. Bạn không thấy lớp này, nhưng phần mềm khác thì đọc được.

## AI đọc file PDF scan đến mức nào?

Đủ để thấy gần như mọi thứ trên trang:

- OpenAI cho biết trong [trang hỏi đáp về tải tệp lên ChatGPT](https://help.openai.com/en/articles/8555545-file-uploads-faq) rằng ChatGPT phân tích được **cả chữ lẫn hình ảnh trong PDF**. Nội dung của tệp có thể ở lại trong cuộc trò chuyện, và việc nó có được dùng để cải thiện mô hình hay không tùy dịch vụ bạn dùng và cài đặt dữ liệu của bạn. Cách tắt có trong bài [ChatGPT có dùng dữ liệu của tôi để huấn luyện không](./chatgpt-co-dung-du-lieu-de-huan-luyen-khong).
- Anthropic viết trong [trang trợ giúp về tải tệp lên Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude) rằng với PDF từ 100 trang trở xuống, Claude phân tích **cả chữ và các thành phần hình ảnh**.
- Google cho biết trong [trung tâm quyền riêng tư của Gemini](https://support.google.com/gemini/answer/13594961?hl=en) rằng Gemini dùng công nghệ Google Lens để hiểu ảnh và đọc chữ trong ảnh. Một phần cuộc trò chuyện được người thật xem xét, được giữ tới ba năm kể cả khi bạn xóa. Google khuyên đừng nhập thông tin bí mật mà bạn không muốn người xem xét nhìn thấy.

Nói cách khác, chữ ký hay con dấu không "an toàn hơn" chỉ vì chúng là hình. AI nhìn thấy chúng như bạn nhìn thấy.

## Tô đen trong PDF rồi gửi có được không?

Chưa chắc. Có hai kiểu tô đen rất khác nhau:

- **Vẽ một ô đen lên trang** bằng công cụ chú thích hay hình chữ nhật. Ô đen chỉ nằm đè lên trên. Phần bên dưới, kể cả lớp chữ ẩn nói ở trên, vẫn có thể còn trong file.
- **Xóa hẳn bằng công cụ chuyên dụng (redact).** Adobe hướng dẫn trong [bài về xóa thông tin nhạy cảm](https://experienceleague.adobe.com/en/docs/document-cloud-learn/acrobat-learning/advanced-tasks/redact) rằng các vùng đánh dấu chỉ bị xóa vĩnh viễn khi bạn áp dụng và lưu ra file mới, kèm bước làm sạch (sanitize) để bỏ phần ẩn như bình luận, siêu dữ liệu (metadata), lớp ẩn. Tính năng này chỉ có ở Acrobat Pro, Premium hoặc Studio.

Ngay cả khi tô đen đúng cách, bạn vẫn gửi đi cả trang với những gì bạn quên tô. Và AI nhận một trang đầy ô đen thì thường trả lời kém hơn, vì nó không biết ô nào là người nào. Thay bằng mã thì AI vẫn hiểu "bên A", "bên B" là hai người khác nhau.

## Cách làm an toàn hơn, từng bước

Giả sử chị Thu, nhân viên hành chính, có file `HĐLĐ_scan.pdf` 6 trang: 4 trang hợp đồng lao động, 1 trang phụ lục lương, và 1 trang photo CCCD của người lao động. Chị muốn AI tóm tắt các điều khoản về thời gian thử việc và chấm dứt hợp đồng.

1. **Hỏi xem AI cần trang nào.** Việc này chỉ cần các điều khoản trong 4 trang hợp đồng. Trang phụ lục lương và trang photo CCCD không liên quan, đừng đưa vào.
2. **Lấy chữ ra trên máy bạn**, không tải file lên dịch vụ đọc chữ trực tuyến nào. Đoạn chị Thu cần trông như thế này:

   > Bên B: Bà Lê Thu Hà, sinh ngày 12/03/1995, CCCD 079195004521, thường trú 45 Nguyễn Trãi, phường Bến Thành, TP.HCM, điện thoại 0912 345 678.
   > Điều 3. Thời gian thử việc 60 ngày, lương thử việc bằng 85% lương chính thức.
   > Điều 9. Mỗi bên được đơn phương chấm dứt hợp đồng khi báo trước 30 ngày.

3. **Bỏ những gì việc không cần**: ngày sinh, nơi thường trú, chữ ký, số điện thoại. AI tóm tắt điều khoản không cần biết bà Hà ở đâu.
4. **Thay phần còn lại nhận ra người bằng mã**, mỗi thông tin một mã, và ghi bảng đối chiếu vào một file riêng trên máy:

   > Bên B: [TEN_1], CCCD [CCCD_1].
   > Điều 3. Thời gian thử việc 60 ngày, lương thử việc bằng 85% lương chính thức.
   > Điều 9. Mỗi bên được đơn phương chấm dứt hợp đồng khi báo trước 30 ngày.
   >
   > Tóm tắt các điều khoản về thử việc và chấm dứt hợp đồng, chỉ ra điểm người lao động cần lưu ý. Các mã trong ngoặc vuông là thông tin đã được thay, giữ nguyên, không đoán.

5. **Đọc lại bản đã ẩn một lượt** trước khi gửi. Chữ đọc từ ảnh có thể sai vài ký tự, nhất là chỗ mờ hay có dấu đóng đè lên. Số liệu như 60 ngày, 85%, 30 ngày phải đúng, vì đó là phần AI cần.
6. **Gửi cho AI**, rồi **đổi mã về thông tin thật trên máy bạn** khi có câu trả lời. Với văn bản pháp lý, hãy so lại kết luận của AI với bản gốc.

Cách dặn AI giữ nguyên mã có thêm ví dụ trong bài [cách viết câu lệnh cho AI khi đã thay tên bằng mã](./viet-cau-lenh-cho-ai-khi-thay-ten-bang-ma). Nếu file chỉ là ảnh chụp thẻ CCCD, xem bài [gửi ảnh chụp CCCD cho AI đọc thông tin có an toàn không](./gui-anh-chup-cccd-cho-ai-doc-thong-tin).

## Lỡ tải file PDF scan lên AI rồi thì sao?

- **Xóa cuộc trò chuyện đó.** Cách làm trong từng AI có ở bài [cách xóa lịch sử trò chuyện trong ChatGPT, Claude và Gemini](./cach-xoa-lich-su-tro-chuyen-chatgpt-claude-gemini).
- **Xóa cả tệp nếu bạn đã lưu nó.** Theo [OpenAI](https://help.openai.com/en/articles/8555545-file-uploads-faq), tệp đã lưu (ví dụ trong một dự án hay thư viện tệp) được giữ riêng với cuộc trò chuyện, và xóa tệp với xóa cuộc trò chuyện là hai việc riêng.
- **Nhớ rằng xóa không thu lại được mọi thứ.** Phần Gemini đã đưa cho người xem xét thì không bị xóa theo lịch sử.
- **Nếu hồ sơ là của khách hay đồng nghiệp**, hãy báo người phụ trách theo quy định của công ty.

## OfflineMask giúp ở bước nào?

[OfflineMask](../) là ứng dụng miễn phí, chạy trên máy tính, không cần mạng. Nó làm thay bạn bước 2 và bước 4 ở trên:

1. **Ẩn.** Mở file PDF scan, hoặc ảnh PNG, JPG. Chữ trong ảnh được đọc ngay trên máy, không tải thêm gì và không gửi đi đâu; ảnh không được lưu lại, và bản đã ẩn là văn bản Markdown, không có chữ ký hay con dấu. Có sẵn, ứng dụng tự tìm số CCCD, hộ chiếu, số điện thoại, số tài khoản, mã số thuế, email; cài thêm gói tiếng Việt (tải một lần, khoảng 1,2 GB) thì tìm cả họ tên, địa chỉ, tổ chức. Bạn xem lại, bôi đen để ẩn thêm chỗ còn sót, xóa đoạn không cần. Có nhiều file thì ẩn cả thư mục một lần.
2. **Hỏi AI.** Dán bản đã ẩn vào AI bạn hay dùng, kèm yêu cầu.
3. **Khôi phục.** Dán câu trả lời vào lại OfflineMask, mã còn nguyên tự đổi về thông tin thật. Mã bị AI sửa thì được giữ nguyên để bạn tự xem. Bảng đối chiếu không rời khỏi máy bạn.

Cần nói rõ giới hạn: đọc chữ từ bản scan có thể nhầm vài ký tự, và OfflineMask tìm được phần lớn thông tin riêng chứ không phải tất cả. Hãy luôn đọc bản đã ẩn trước khi gửi. Cách ứng dụng xử lý tệp và ảnh có ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- PDF scan là ảnh của từng trang: AI thấy cả chữ ký, con dấu, chữ viết tay và những trang photo giấy tờ kẹp kèm.
- ChatGPT, Claude và Gemini đều đọc được cả chữ lẫn hình trong file bạn tải lên.
- Vẽ ô đen lên PDF chưa chắc đã xóa được chữ bên dưới; công cụ redact thật sự phải áp dụng và lưu ra file mới.
- Chỉ giữ trang cần, lấy chữ ra trên máy, bỏ thông tin thừa, thay tên và số giấy tờ bằng mã, rồi mới gửi.
- Lỡ gửi rồi: xóa cuộc trò chuyện và tệp đã lưu, và báo người phụ trách nếu đó là hồ sơ của người khác.
