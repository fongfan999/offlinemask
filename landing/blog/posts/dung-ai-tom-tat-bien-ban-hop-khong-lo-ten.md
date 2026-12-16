---
title: Dùng AI tóm tắt biên bản họp mà không lộ tên người phát biểu
description: Thay tên người nói bằng vai trò hoặc mã nhất quán, dò cả tên gọi tắt, bỏ đoạn chuyện riêng, rồi mới gửi biên bản hay bản ghi lời cuộc họp cho AI.
date: 2026-12-16
checked: 2026-12-16
---

Muốn nhờ AI tóm tắt biên bản hay bản ghi lời cuộc họp mà không lộ ai đã nói gì, hãy làm trên một bản sao: thay **tên người nói** bằng vai trò ("Trưởng phòng kinh doanh") hoặc bằng mã nhất quán (`[NGUOI_1]`), dò cả những **cách gọi tắt** như "anh Hùng", "Hùng ơi", "sếp", rồi **bỏ những đoạn chuyện riêng** mà bản tóm tắt không cần. Bảng đối chiếu mã giữ trên máy bạn; khi AI trả lời, bạn đổi mã về tên thật để giao việc. Bài này đi từng bước với một đoạn bản ghi mẫu; mọi tên và số trong bài đều là hư cấu.

## Vì sao tên người phát biểu cũng cần ẩn?

Một câu trong biên bản họp hiếm khi chỉ là thông tin công việc. "Chị Lan xin nghỉ hai tuần vì mổ ruột thừa", "anh Hùng không đồng ý mức thưởng của phòng kế toán", "khách Minh Phát chậm thanh toán ba tháng": mỗi câu gắn một người cụ thể với sức khỏe, quan điểm hay chuyện tiền bạc của họ.

Theo [Luật Bảo vệ dữ liệu cá nhân](https://congbao.chinhphu.vn/van-ban/luat-so-91-2025-qh15-45578.htm) (Luật số 91/2025/QH15), dữ liệu cá nhân là thông tin "xác định hoặc giúp xác định một con người cụ thể". Tên người nói đi cùng ý kiến của họ thuộc loại đó. Thông tin sức khỏe còn có thể là dữ liệu cá nhân nhạy cảm, như bài [Thông tin nào được coi là dữ liệu cá nhân nhạy cảm?](./thong-tin-nao-la-du-lieu-ca-nhan-nhay-cam) đã giải thích.

Thêm một lý do thực tế: người dự họp nói thẳng vì nghĩ chỉ những người trong phòng nghe. Đưa nguyên văn kèm tên họ ra một dịch vụ bên ngoài là điều họ không được hỏi ý kiến.

## Bản ghi lời từ Teams, Google Meet có gì?

Nhiều người không gõ biên bản nữa mà tải bản ghi lời (transcript) do ứng dụng họp tạo ra. Loại file này có tên người ở **mọi dòng**:

- **Microsoft Teams**: bản ghi lời có tên từng người nói và dấu thời gian. Người tổ chức và đồng tổ chức tải được bản ghi dưới dạng .docx hoặc .vtt, từ Chat > cuộc họp đã qua > Recap > Transcript, theo [trang hỗ trợ của Microsoft](https://support.microsoft.com/en-us/teams/meetings/start-stop-and-download-live-transcripts-in-microsoft-teams-meetings).
- **Google Meet**: bản chép lời được lưu trong thư mục "Google Meet" trên Google Drive của người tổ chức, mỗi cuộc họp một thư mục con, theo [trang trợ giúp của Google](https://support.google.com/meet/answer/12849897?hl=vi).

Một bản ghi lời một giờ có thể dài vài chục trang, lặp đi lặp lại cùng vài cái tên. Đó là lý do bước dò tên dưới đây quan trọng hơn bạn nghĩ.

## Bước 1: Bản tóm tắt cần biết "ai" đến mức nào?

Trước khi sửa file, hãy viết ra bạn muốn AI làm gì. Mỗi mục đích cần một mức khác nhau:

1. **Chỉ cần nội dung chính** ("cuộc họp quyết định những gì?"): thay tên bằng vai trò, hoặc bỏ hẳn tên người nói.
2. **Cần phân biệt ai nói gì** ("ý kiến nào ủng hộ, ý kiến nào phản đối?"): thay mỗi người bằng một mã riêng, dùng nhất quán.
3. **Cần danh sách việc phải làm** ("ai làm gì, hạn khi nào?"): cũng dùng mã, để sau đó bạn đổi mã về tên thật và gửi cho đúng người.

Vai trò dễ đọc hơn mã, nhưng chỉ dùng được khi mỗi vai trò có một người. Nếu phòng có hai trưởng nhóm, dùng mã.

## Bước 2: Thay tên người nói và mọi cách gọi tên

Giả sử đây là một đoạn bản ghi lời đã tải về:

> **Trần Văn Hùng** 09:02  
> Tháng này mình chậm giao cho Minh Phát ba đơn. Lan, em gọi lại cho chị Thảo bên đó số 0912 345 678 nhé.  
> **Phạm Thị Lan** 09:03  
> Dạ, nhưng em xin nghỉ từ 20/12 vì đi mổ, anh Hùng cho Bình làm thay được không?  
> **Lê Quốc Bình** 09:04  
> Em nhận. Anh Hùng gửi em file công nợ nhé.

Sau khi xử lý:

> **[NGUOI_1]** 09:02  
> Tháng này mình chậm giao cho [CONGTY_1] ba đơn. [NGUOI_2], em gọi lại cho [KHACH_1] bên đó nhé.  
> **[NGUOI_2]** 09:03  
> Dạ, nhưng em xin nghỉ từ 20/12, [NGUOI_1] cho [NGUOI_3] làm thay được không?  
> **[NGUOI_3]** 09:04  
> Em nhận. [NGUOI_1] gửi em file công nợ nhé.

Cách làm:

1. **Lập bảng đối chiếu trước**, trên máy bạn: `[NGUOI_1]` = Trần Văn Hùng, `[NGUOI_2]` = Phạm Thị Lan... Mỗi người một mã, dùng suốt file.
2. **Thay nhãn người nói** bằng Find & Replace (Ctrl+H trong Word), ví dụ thay "Trần Văn Hùng" bằng `[NGUOI_1]`.
3. **Dò tiếp các cách gọi tắt.** Đây là chỗ hay sót nhất: "anh Hùng", "Hùng ơi", "chị Thảo", "sếp Tuấn", hay một biệt danh trong phòng. Tìm theo tên riêng ("Hùng", "Lan") chứ đừng chỉ tìm họ tên đầy đủ.
4. **Thay cả người được nhắc tới**, không chỉ người dự họp: khách hàng, đối tác, nhân viên phòng khác.
5. **Xóa số điện thoại, email** nếu AI không cần, như số của chị Thảo ở trên.
6. **Dọn phần đầu và cuối file**: danh sách người tham dự, người ghi biên bản, email trong lời mời họp.

Giữ nguyên ngày giờ, số đơn, hạn chót: đó là những gì AI cần để tóm tắt đúng.

## Bước 3: Bỏ những đoạn không cần gửi

Ẩn tên chưa đủ nếu nội dung tự nó đã nói lên là ai. "Người duy nhất trong phòng vừa sinh con" không cần tên vẫn nhận ra. Với những đoạn như vậy, hãy tự hỏi: bản tóm tắt có cần chi tiết này không?

Thường nên bỏ hoặc viết gọn lại:

- **Sức khỏe, chuyện gia đình**: "em xin nghỉ vì đi mổ" chỉ cần còn "em xin nghỉ từ 20/12", như ví dụ ở trên.
- **Lương, thưởng, kỷ luật của từng người**: nếu cuộc họp có phần này, cắt riêng ra, đừng gửi cùng.
- **Lời phàn nàn, nhận xét về đồng nghiệp**: giữ ý chính ("có ý kiến chưa đồng ý mức thưởng"), bỏ ai nói về ai.
- **Phần chào hỏi, chuyện bên lề** đầu và cuối cuộc họp: AI không cần, mà file ngắn hơn thì tóm tắt cũng tốt hơn.

## Bước 4: Câu lệnh mẫu và đổi mã về tên thật

Một câu lệnh mẫu:

> Đây là bản ghi lời cuộc họp giao ban phòng kinh doanh ngày 15/12/2026. Hãy tóm tắt trong 5 ý, sau đó lập bảng việc cần làm gồm: người phụ trách, việc, hạn chót. Các đoạn trong ngoặc vuông như [NGUOI_1], [CONGTY_1] là thông tin đã được thay thế để bảo mật; giữ nguyên, không đoán, không đổi cách viết.

Khi nhận bản tóm tắt:

- **Đổi mã về tên thật** bằng bảng đối chiếu, rồi mới gửi cho mọi người.
- **Đối chiếu lại với bản ghi gốc.** AI có thể gán nhầm một việc cho người khác, hoặc bỏ sót một quyết định. Người dự họp sẽ tin bản tóm tắt, nên hãy đọc lại trước khi gửi.

Bài [Cách viết câu lệnh cho AI khi đã thay tên bằng mã](./viet-cau-lenh-cho-ai-khi-thay-ten-bang-ma) có thêm mẹo để AI giữ nguyên mã.

## Làm nhanh hơn với OfflineMask

Với bản ghi lời dài, dò tay từng cái tên rất dễ sót. [OfflineMask](../) là ứng dụng miễn phí làm việc này ngay trên máy bạn, không cần mạng. Bạn dán văn bản, hoặc mở file DOCX, ODT hay PDF (với bản ghi Teams, chọn tải dạng .docx). Ứng dụng tự tìm email, số điện thoại, số tài khoản, CCCD, và cả họ tên, địa chỉ, tên tổ chức khi cài gói tiếng Việt (tải một lần, khoảng 1,2 GB). Bạn xem lại rồi ẩn; với file DOCX, bản đã ẩn giữ nguyên định dạng.

OfflineMask tìm được phần lớn thông tin riêng chứ không phải tất cả. Tên gọi tắt, biệt danh hay cách xưng hô riêng của phòng bạn có thể bị sót; chỗ nào sót, bôi đen là ẩn thêm. Ứng dụng cũng không quyết định thay bạn đoạn nào là chuyện riêng, nên bước 3 vẫn là việc của bạn. Khi AI trả lời, dán câu trả lời vào lại OfflineMask, các mã còn nguyên được đổi về thông tin thật; mã nào AI đã sửa thì được giữ nguyên để bạn tự xem lại. Bảng đối chiếu không rời khỏi máy bạn; xem thêm ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- Làm trên bản sao, và quyết định trước bản tóm tắt cần biết "ai" đến mức nào.
- Thay tên người nói bằng vai trò hoặc mã nhất quán; giữ bảng đối chiếu trên máy bạn.
- Dò cả tên gọi tắt, biệt danh, người được nhắc tới, và danh sách người dự họp.
- Bỏ chuyện sức khỏe, gia đình, lương thưởng, nhận xét cá nhân khi bản tóm tắt không cần.
- Đổi mã về tên thật rồi đối chiếu với bản ghi gốc trước khi gửi bản tóm tắt cho mọi người.
