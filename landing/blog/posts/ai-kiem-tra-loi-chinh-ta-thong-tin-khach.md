---
title: Nhờ AI kiểm tra lỗi chính tả văn bản có thông tin khách có an toàn?
description: An toàn nếu AI chỉ thấy câu chữ cần soát. Lỗi chính tả không nằm ở số điện thoại hay số tài khoản, nên hãy thay chúng bằng mã và dặn AI chỉ sửa lỗi.
date: 2026-12-30
checked: 2026-12-30
---

Nhờ AI kiểm tra lỗi chính tả thì được, nhưng **đừng dán nguyên văn bản còn tên, số điện thoại, số tài khoản của khách**. Lỗi chính tả nằm ở câu chữ, không nằm ở dãy số hay họ tên. Hãy thay những thông tin đó bằng mã như `[TEN_1]`, `[SDT_1]`, dặn AI chỉ sửa lỗi và giữ nguyên mã, rồi đổi mã về thông tin thật trên máy bạn. Phần tên riêng thì bạn tự soát với hồ sơ gốc, vì đó là chỗ AI không thể kiểm tra giúp bạn. Bài này chỉ cách làm từng bước, với ví dụ hư cấu.

## Sửa chính tả thì có gì mà phải lo?

Sửa chính tả nghe vô hại nên người ta hay dán cả văn bản: thư trả lời khách, biên bản giao hàng, thông báo gửi cư dân. Nhưng với AI, đoạn văn để sửa lỗi cũng như mọi đoạn văn khác:

- **Nội dung rời khỏi máy bạn** và nằm trên máy chủ của nhà cung cấp AI, theo chính sách của họ. Với tài khoản cá nhân, cuộc trò chuyện còn có thể được dùng để huấn luyện mô hình nếu bạn chưa tắt; bài [ChatGPT có dùng dữ liệu của tôi để huấn luyện không?](./chatgpt-co-dung-du-lieu-de-huan-luyen-khong) chỉ chỗ tắt.
- **Thông tin đó không phải của bạn.** Khách đưa số điện thoại, số tài khoản cho công ty để làm việc với công ty, không phải để chuyển sang một dịch vụ khác. Luật Bảo vệ dữ liệu cá nhân có hiệu lực từ ngày 01/01/2026 coi việc này là xử lý dữ liệu cá nhân; bài [Luật Bảo vệ dữ liệu cá nhân nói gì về việc dùng AI ở công ty?](./luat-bao-ve-du-lieu-ca-nhan-dung-ai-cong-ty) giải thích kỹ hơn.
- **Công ty bạn có thể có quy định riêng** về việc dán dữ liệu khách vào công cụ bên ngoài. Khi phân vân, hỏi bộ phận IT hoặc pháp chế.

Tin tốt là sửa chính tả lại là việc dễ ẩn thông tin nhất: AI không cần biết khách là ai mới sửa được "chúng tôi đã nhận đươc".

## AI cần gì, không cần gì để sửa lỗi?

**Cần giữ nguyên:**

- Câu chữ, dấu câu, cách xưng hô.
- Ngày tháng, số tiền, tên sản phẩm. Những thứ này nên để lại, vì AI có thể bắt được lỗi như số tiền viết bằng số và bằng chữ không khớp nhau.

**Thay bằng mã hoặc bỏ đi:**

- Họ tên khách, người liên hệ.
- Số điện thoại, email, địa chỉ.
- Số tài khoản, số CCCD, mã số thuế cá nhân.
- Chữ ký email cuối văn bản, có thông tin của chính bạn.

## Làm từng bước, với một ví dụ

Mọi tên và số dưới đây là hư cấu.

### Bước 1: Làm trên bản sao

Chép văn bản sang chỗ khác, giữ bản gốc nguyên vẹn. Ví dụ một thư trả lời khách còn lỗi:

> Kính gửi chị Nguyễn Minh Anh,
> Chúng tôi đã nhận đươc yêu cầu hoàn tiền của chị cho đơn hàng ngày 12/12. Số tiền 2.500.000 đồng (hai triệu năm trăm ngàn đồng) se được chuyển vào tài khoản 0071 000 123 456 trong vòng 3 ngày làm việc. Nếu cần hổ trợ thêm, chị vui long gọi số 0901 234 567 hoặc trả lời thư này.

### Bước 2: Thay thông tin riêng bằng mã

> Kính gửi chị [TEN_1],
> Chúng tôi đã nhận đươc yêu cầu hoàn tiền của chị cho đơn hàng ngày 12/12. Số tiền 2.500.000 đồng (hai triệu năm trăm ngàn đồng) se được chuyển vào tài khoản [STK_1] trong vòng 3 ngày làm việc. Nếu cần hổ trợ thêm, chị vui long gọi số [SDT_1] hoặc trả lời thư này.

Nếu cùng một người xuất hiện nhiều lần, luôn dùng cùng một mã. Hai người khác nhau thì hai mã khác nhau.

### Bước 3: Viết câu lệnh "chỉ sửa lỗi"

AI rất hay "tiện tay" viết lại cả đoạn cho hay hơn. Muốn nó chỉ sửa lỗi, hãy nói rõ:

> Sửa lỗi chính tả, dấu thanh và dấu câu trong đoạn dưới đây. Không đổi ý, không viết lại câu, không thêm bớt nội dung. Các mã trong ngoặc vuông như [TEN_1] là thông tin đã được thay, hãy giữ nguyên từng ký tự. Sau đoạn đã sửa, liệt kê từng chỗ bạn sửa theo dạng "cũ > mới".

Danh sách "cũ > mới" giúp bạn soát nhanh: ví dụ này sẽ có "đươc > được", "se > sẽ", "hổ trợ > hỗ trợ", "vui long > vui lòng".

### Bước 4: Đổi mã về thông tin thật và đọc lại

Dán bản đã sửa vào lại chỗ của bạn, đổi `[TEN_1]`, `[STK_1]`, `[SDT_1]` về thông tin thật. Kiểm tra xem các mã còn đúng nguyên dạng không: thỉnh thoảng AI đổi `[TEN_1]` thành `[Tên_1]` hay bỏ mất ngoặc vuông.

## Những chỗ AI không soát được thay bạn

- **Tên riêng.** Vì tên đã thành mã, AI không thấy "Nguyễn Minh Ánh" bị gõ nhầm thành "Nguyễn Minh Anh". Đây cũng là lỗi khách dễ phật ý nhất. Hãy tự so tên, số tài khoản, số điện thoại với hồ sơ gốc hoặc phần mềm quản lý khách hàng.
- **Lỗi về nội dung.** AI sửa được "se" thành "sẽ", nhưng không biết "3 ngày làm việc" có đúng quy định của công ty bạn không.
- **Quy ước riêng của công ty**, như tên sản phẩm hay cách xưng "quý khách": nói trước cho AI.

## Không dùng AI thì sao?

Với lỗi gõ phím đơn giản, công cụ kiểm tra chính tả sẵn có trong trình soạn thảo đôi khi là đủ. Một lưu ý với Word: theo [tài liệu của Microsoft](https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/connected-experiences), Editor (phần kiểm tra chính tả và ngữ pháp) thuộc nhóm "trải nghiệm kết nối có phân tích nội dung", tức là có phần xử lý trên máy chủ Microsoft. Cũng theo tài liệu đó, chức năng cơ bản của Editor vẫn chạy khi không có mạng hoặc khi bạn tắt nhóm trải nghiệm này, và khi đó không có nội dung nào gửi về Microsoft. Với tài khoản Microsoft cá nhân, bạn chọn ở File > Account > Account Privacy > Manage Settings; với tài khoản công ty, quản trị viên quyết định.

Các tiện ích kiểm tra ngữ pháp cài trên trình duyệt cũng thường cần gửi chữ đi để xử lý. Trước khi cài, hãy đọc chính sách quyền riêng tư của tiện ích đó, và hỏi IT nếu là máy công ty.

## Làm nhanh hơn với OfflineMask

Thay tay ba thông tin thì dễ. Với văn bản dài, nhiều khách, hay soát thư mỗi ngày, rất dễ sót một số điện thoại ở cuối trang. [OfflineMask](../) là ứng dụng miễn phí làm bước thay mã ngay trên máy bạn, không cần mạng:

1. **Ẩn.** Dán văn bản hoặc mở file DOCX. Ứng dụng tự tìm số điện thoại, email, số tài khoản, CCCD, và cả họ tên, địa chỉ khi bạn cài gói tiếng Việt. Bạn xem lại, bôi đen để ẩn thêm chỗ còn sót.
2. **Hỏi AI.** Dán bản đã ẩn vào AI bạn hay dùng, kèm câu lệnh "chỉ sửa lỗi" ở trên. Trên macOS và Windows, bạn cũng có thể bôi đen ngay trong khung chat rồi dùng Ẩn nhanh.
3. **Khôi phục.** Dán bản đã sửa vào lại OfflineMask, các mã tự đổi về thông tin thật. Bảng đối chiếu không rời khỏi máy bạn. Nếu AI lỡ sửa một mã, mã đó được giữ nguyên để bạn tự xem lại.

OfflineMask tìm được phần lớn thông tin riêng chứ không phải tất cả, nên hãy đọc lại bản đã ẩn trước khi gửi. Cách ứng dụng xử lý dữ liệu có ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- Nhờ AI sửa chính tả được, miễn là AI chỉ thấy câu chữ, không thấy thông tin của khách.
- Thay họ tên, số điện thoại, số tài khoản, địa chỉ bằng mã; giữ ngày tháng, số tiền, tên sản phẩm.
- Dặn AI chỉ sửa lỗi, giữ nguyên mã, và liệt kê từng chỗ đã sửa.
- Tự soát tên riêng và các con số với hồ sơ gốc, vì AI không nhìn thấy chúng.
- Trong Word, phần kiểm tra chính tả cơ bản vẫn chạy khi đã tắt trải nghiệm kết nối.
