---
title: Nhờ AI dịch tài liệu có thông tin cá nhân sang tiếng Anh cho an toàn
description: AI cần câu chữ để dịch, không cần biết tài liệu nói về ai. Thay tên, CCCD, số điện thoại, địa chỉ bằng mã, dặn AI giữ nguyên mã, dịch xong mới điền lại.
date: 2026-12-21
checked: 2026-12-21
---

Bạn có thể nhờ ChatGPT, Claude hay Gemini dịch một lá thư, hợp đồng hay giấy xác nhận sang tiếng Anh mà không đưa thông tin riêng của ai. Để dịch, AI chỉ cần **câu chữ, chức danh, số tiền và ngày tháng của nội dung**. Họ tên, ngày sinh, số CCCD, số hộ chiếu, địa chỉ, số điện thoại, email, số tài khoản thì thay bằng mã như `[TEN_1]`, `[CCCD_1]` trước khi gửi, dặn AI giữ nguyên các mã đó trong bản dịch, rồi đổi lại thành thông tin thật trên máy bạn. Bài này đi từng bước với một giấy xác nhận công tác mẫu; mọi tên và số trong bài đều là hư cấu.

## Vì sao tài liệu cần dịch thường nhiều thông tin riêng?

Những thứ người ta hay phải dịch lại chính là những giấy tờ riêng tư nhất: giấy xác nhận công tác và sao kê lương để làm hồ sơ xin thị thực (visa), thư giới thiệu đi du học, hợp đồng với đối tác nước ngoài, email khách hàng gửi bằng tiếng Việt cần chuyển cho sếp người nước ngoài, hồ sơ khám bệnh mang ra nước ngoài điều trị.

Khác với khi nhờ tóm tắt, lúc dịch người ta thường dán **nguyên văn cả tài liệu**, từ dòng đầu đến chữ ký, vì sợ bỏ sót câu nào. Thế là mọi số CCCD, số tài khoản, địa chỉ nhà trong đó đi theo sang dịch vụ AI.

Các trang dịch trực tuyến cũng vậy: văn bản bạn dán vào được gửi lên máy chủ của dịch vụ để dịch. Cách làm trong bài này dùng được cho cả chúng.

## Cái gì thay bằng mã, cái gì giữ lại?

| Thông tin | Làm gì | Vì sao |
|---|---|---|
| Họ tên, ngày sinh, CCCD, số hộ chiếu | Thay bằng mã | Nhận ra đúng một người, và không cần dịch |
| Địa chỉ, số điện thoại, email | Thay bằng mã | Như trên |
| Số tài khoản, mã số thuế, mã nhân viên | Thay bằng mã | Như trên |
| "Ông", "bà", "anh", "chị" | Giữ, để ngoài mã | AI dùng để chọn Mr. hay Ms., he hay she |
| "Công ty TNHH", "Bệnh viện", "Trường" | Giữ, chỉ thay phần tên riêng | AI cần biết đó là loại tổ chức gì để dịch đúng |
| Chức danh, số tiền, thời hạn, nội dung công việc | Giữ nguyên | Đây chính là phần cần dịch |

Dòng thứ tư và thứ năm là mẹo riêng của việc dịch. Nếu bạn thay cả "bà Nguyễn Minh Anh" thành `[TEN_1]`, AI không biết người này là nam hay nữ và có thể viết "he" ở câu sau. Viết "bà [TEN_1]" thì bản dịch ra "Ms. [TEN_1]" và "she" đúng chỗ.

## Ví dụ: dịch giấy xác nhận công tác để làm hồ sơ visa

### Bước 1: Thay thông tin riêng trên một bản sao

Bản gốc (thông tin hư cấu):

> Công ty TNHH Thương mại Minh Phát xác nhận bà Nguyễn Minh Anh, sinh ngày 14/03/1990, CCCD số 079190012345, hiện đang làm việc tại công ty với chức vụ Trưởng phòng Kế toán từ tháng 06/2019 đến nay, mức lương 25.000.000 đồng/tháng. Công ty đồng ý cho bà Anh nghỉ phép từ 05/01/2027 đến 15/01/2027 để đi du lịch Nhật Bản. Mọi thắc mắc xin liên hệ bà Trần Thu Hà, phòng Nhân sự, điện thoại 0912 345 678.

Bản gửi AI:

> Công ty TNHH [CONGTY_1] xác nhận bà [TEN_1], sinh ngày [NGAYSINH_1], CCCD số [CCCD_1], hiện đang làm việc tại công ty với chức vụ Trưởng phòng Kế toán từ tháng 06/2019 đến nay, mức lương 25.000.000 đồng/tháng. Công ty đồng ý cho bà [TEN_1] nghỉ phép từ 05/01/2027 đến 15/01/2027 để đi du lịch Nhật Bản. Mọi thắc mắc xin liên hệ bà [TEN_2], phòng Nhân sự, điện thoại [SDT_1].

Ba điều cần giữ:

1. **Cùng một người, cùng một mã.** "Bà Anh" ở câu sau là cùng người với "bà Nguyễn Minh Anh", nên vẫn là `[TEN_1]`. Tên gọi tắt là chỗ hay sót nhất khi dò bằng mắt.
2. **Giữ lại phần cần dịch.** Chức vụ, mức lương, ngày nghỉ phép không nhận ra được ai khi đã bỏ tên, và đó là nội dung nơi nhận hồ sơ cần đọc.
3. **Ghi bảng đối chiếu ra file riêng trên máy**, ví dụ `[TEN_1]` = Nguyễn Minh Anh, và không dán bảng này vào AI.

### Bước 2: Dặn AI giữ nguyên mã khi dịch

AI dịch rất "nhiệt tình": nó có thể dịch luôn cả mã, biến `[TEN_1]` thành `[NAME_1]`, hay `[SDT_1]` thành `[PHONE_1]`. Hãy nói trước:

> Dịch văn bản dưới đây sang tiếng Anh, văn phong trang trọng của một giấy xác nhận gửi đại sứ quán. Các đoạn trong ngoặc vuông như [TEN_1], [CCCD_1] là thông tin đã được thay thế: giữ nguyên từng ký tự, không dịch, không đổi định dạng, không đoán nội dung. Ngày tháng viết theo kiểu "January 5, 2027". Số tiền giữ đơn vị đồng (VND).

AI trả lời kiểu như:

> [CONGTY_1] Trading Company Limited hereby confirms that Ms. [TEN_1], born on [NGAYSINH_1], Citizen Identity Card No. [CCCD_1], has been employed by the company as Chief Accountant since June 2019, with a monthly salary of VND 25,000,000...

Ở đây AI tự chuyển "Trưởng phòng Kế toán" thành "Chief Accountant". Đó là một cách dịch, chưa chắc là cách công ty bạn muốn dùng. Hãy tự xem lại các chức danh và thuật ngữ.

### Bước 3: Đổi mã về thông tin thật, rồi sửa cho hợp tiếng Anh

Dán bản dịch vào Word, dùng **Find and Replace** (Ctrl+H) đổi từng mã theo bảng đối chiếu, rồi tìm ký tự `[` để chắc không còn mã nào sót. Để ý cả chỗ AI viết khác đi, như `[Ten_1]` hay `[NAME_1]`.

Sau khi điền lại, còn ba chỗ nên sửa tay, vì AI không thấy thông tin thật nên không thể làm giúp:

- **Họ tên.** Bản dịch lúc này có "Ms. Nguyễn Minh Anh", còn dấu. Với hồ sơ visa, hãy viết tên đúng như trên hộ chiếu, thường là chữ không dấu: "Ms. Nguyen Minh Anh".
- **Ngày sinh.** Mã `[NGAYSINH_1]` được đổi lại thành "14/03/1990", kiểu Việt Nam. Sửa thành "March 14, 1990" cho khớp các ngày khác trong bản dịch.
- **Địa chỉ, tên công ty.** Giữ đúng cách viết trong giấy tờ gốc hoặc trong tên giao dịch tiếng Anh đã đăng ký của công ty, nếu có. Đừng tự dịch tên riêng.

Vài phút sửa tay đổi lấy việc số CCCD và lương của đồng nghiệp không nằm trong lịch sử trò chuyện của một dịch vụ bên ngoài.

## Bản dịch của AI dùng nộp hồ sơ được không?

Bản dịch của AI là một bản nháp tốt, không phải bản dịch chính thức. Nhiều nơi như cơ quan nhà nước, đại sứ quán hay trường học yêu cầu bản dịch có chứng thực hoặc do người dịch đủ điều kiện thực hiện. Hãy hỏi đúng nơi nhận hồ sơ xem họ cần loại bản dịch nào.

Dù dùng vào việc gì, hãy đọc lại bản dịch với bản gốc đặt bên cạnh, nhất là **các con số, ngày tháng và điều khoản pháp lý**: AI có thể dịch trôi chảy mà vẫn sai một chữ số hay đổi nghĩa một điều khoản. Với hợp đồng quan trọng, nên nhờ người thạo cả hai thứ tiếng xem lại.

Nếu tài liệu dài và nhiều trang, cách viết câu lệnh khi đã thay tên bằng mã có trong bài [viết câu lệnh cho AI khi đã thay tên bằng mã](./viet-cau-lenh-cho-ai-khi-thay-ten-bang-ma). Nếu gửi cả file Word, đọc thêm [những gì cần xóa trước khi tải file Word lên AI](./gui-file-word-cho-ai-tom-tat-can-xoa-gi), vì ghi chú và thông tin tác giả trong file cũng đi theo.

## Làm nhanh hơn với OfflineMask

Với tài liệu nhiều trang, dò tay từng số CCCD, từng lần tên xuất hiện rất dễ sót. [OfflineMask](../) là ứng dụng miễn phí làm việc này ngay trên máy bạn, không cần mạng:

1. **Ẩn.** Dán văn bản, hoặc mở file DOCX, ODT, PDF. Ứng dụng tự tìm số điện thoại, email, số tài khoản, CCCD, hộ chiếu, mã số thuế, và cả họ tên, địa chỉ, tên tổ chức khi bạn cài gói tiếng Việt. Bạn xem lại, bôi đen để ẩn thêm chỗ còn sót như ngày sinh, rồi sao chép hoặc xuất bản đã ẩn. File Word giữ nguyên định dạng. Giấy tờ là bản scan hay ảnh chụp (PNG, JPG) cũng mở được: chữ được đọc ngay trên máy, không gửi đi đâu, và bản đã ẩn khi đó là văn bản Markdown.
2. **Hỏi AI.** Gửi bản đã ẩn cho AI bạn hay dùng, kèm câu dặn giữ nguyên mã. Cùng một người luôn mang cùng một mã, kiểu `[TEN_1_5102]`.
3. **Khôi phục.** Dán bản dịch của AI vào lại OfflineMask, các mã tự đổi về thông tin thật. Bảng đối chiếu không rời khỏi máy bạn.

OfflineMask tìm được phần lớn thông tin riêng chứ không phải tất cả, nên hãy luôn đọc lại bản đã ẩn trước khi gửi. Nếu AI dịch hay sửa mất một mã, mã đó được để nguyên để bạn tự kiểm tra. Ứng dụng cũng không chuyển tên sang chữ không dấu hay đổi kiểu ngày tháng giúp bạn: bước sửa tay ở trên vẫn cần làm. Xem cách ứng dụng xử lý dữ liệu ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- Để dịch, AI cần câu chữ, chức danh, số tiền và ngày tháng của nội dung, không cần biết tài liệu nói về ai.
- Thay họ tên, ngày sinh, CCCD, hộ chiếu, địa chỉ, số điện thoại, số tài khoản bằng mã nhất quán; giữ "ông", "bà" và loại tổ chức ở ngoài mã.
- Dặn AI giữ nguyên từng mã, không dịch mã; sau đó tìm ký tự `[` để chắc không còn mã nào sót.
- Điền lại xong, sửa tay họ tên theo hộ chiếu, ngày sinh và tên riêng cho hợp tiếng Anh.
- Bản dịch của AI là bản nháp: so với bản gốc, và hỏi nơi nhận hồ sơ có cần bản dịch chính thức không.
