---
title: Ẩn số CCCD, số tài khoản trong văn bản: làm tay hay dùng công cụ?
description: Một hai đoạn ngắn thì làm tay bằng Find and Replace là đủ. Văn bản dài, nhiều file hay làm hằng ngày thì nên dùng công cụ, rồi vẫn đọc lại trước khi gửi.
date: 2026-12-04
checked: 2026-12-04
---

Nếu chỉ là một tin nhắn hay một đoạn văn có vài con số, **làm tay là đủ**: tìm từng số CCCD, số tài khoản và thay bằng mã như `[CCCD_1]`, `[STK_1]`. Khi văn bản dài vài trang, có bảng, có nhiều người, hoặc bạn phải làm việc này hằng ngày, **nên dùng công cụ**, vì làm tay rất dễ sót đúng một số, và sót một số là đủ lộ. Dù chọn cách nào, bạn vẫn phải đọc lại trước khi gửi. Mọi tên và số trong bài đều là hư cấu.

## Che, xóa hay thay bằng mã?

Mỗi kiểu ẩn hợp một việc:

- **Xóa hẳn hoặc thay bằng "xxx".** Hợp khi người đọc không cần biết gì về con số đó. Nhưng nếu văn bản có hai người, cả hai đều thành "xxx" và AI không phân biệt được ai với ai.
- **Thay bằng mã có số thứ tự**, như `[CCCD_1]`, `[CCCD_2]`. Hợp khi gửi cho AI: AI vẫn biết đây là hai người khác nhau, viết đúng mã vào câu trả lời, và bạn đổi lại được nhờ bảng đối chiếu giữ trên máy.
- **Tô đen hay vẽ ô đen lên chữ.** Chỉ che phần nhìn thấy. Trong Word hay PDF, chữ bên dưới thường vẫn còn: chọn, sao chép hay dán vào AI là hiện ra nguyên vẹn. Đừng dùng cách này cho file gửi đi.

## Làm tay: các bước cho một văn bản ngắn

Giả sử bạn cần AI soạn thư xác nhận cho đoạn sau:

> Ông Trần Văn Bình, CCCD 079085001122, đã chuyển 15.000.000 đồng từ tài khoản 0071 0004 56789 vào tài khoản công ty. Người làm chứng là bà Lê Thị Thu, CCCD 001185067890.

1. **Làm trên bản sao**, không sửa file gốc.
2. **Mở một file ghi chú riêng làm bảng đối chiếu**: `[CCCD_1]` = 079085001122, `[CCCD_2]` = 001185067890, `[STK_1]` = 0071 0004 56789, `[TEN_1]` = Trần Văn Bình, `[TEN_2]` = Lê Thị Thu. Không dán bảng này vào AI.
3. **Thay từng thông tin bằng mã**, đúng mã đó ở mọi chỗ nó xuất hiện.
4. **Đọc lại từ đầu đến cuối** một lần nữa, chỉ để tìm số.

Kết quả:

> Ông [TEN_1], CCCD [CCCD_1], đã chuyển 15.000.000 đồng từ tài khoản [STK_1] vào tài khoản công ty. Người làm chứng là bà [TEN_2], CCCD [CCCD_2].

Số tiền giữ nguyên: nó không cho biết ai là ai, và AI cần nó để viết đúng thư. Khi nhận câu trả lời, bạn dùng bảng đối chiếu để đổi mã về số thật. Cách dặn AI giữ nguyên mã có trong bài [viết câu lệnh cho AI khi đã thay tên bằng mã](./viet-cau-lenh-cho-ai-khi-thay-ten-bang-ma).

## Tìm số nhanh hơn trong Word và Excel

Với văn bản vài trang, dò bằng mắt rất mệt. Word và Excel có sẵn cách tìm theo dạng số.

### Word: tìm bằng ký tự đại diện

Trong Word, mở **Find and Replace** (Ctrl+H), bấm **More**, đánh dấu **Use wildcards**. Ô Find nhận các mẫu như:

- `<[0-9]{12}>`: một dãy đúng 12 chữ số đứng riêng, dạng của số CCCD.
- `<[0-9]{9}>`: dãy 9 chữ số, dạng của số CMND cũ, vẫn còn trong nhiều giấy tờ.
- `[0-9]{8,}`: mọi dãy từ 8 chữ số trở lên, hay là số tài khoản, số thẻ, mã số thuế.

Cách viết các mẫu này có trong trang hướng dẫn [Find and replace text in Word](https://support.microsoft.com/en-us/office/find-and-replace-text-in-word-c6728c16-469e-43cd-afe4-7708c6c779b7) của Microsoft. Bấm **Find Next** để đi lần lượt từng số, rồi tự gõ mã cho số đó. Đừng bấm **Replace All** với một mã chung, vì như vậy mọi CCCD sẽ thành cùng một mã và AI tưởng chỉ có một người.

### Excel: hàm REGEXREPLACE

Nếu bạn dùng Excel trong Microsoft 365, hàm [REGEXREPLACE](https://support.microsoft.com/en-us/excel/functions/regexreplace-function) thay được mọi dãy số theo mẫu. Ví dụ `=REGEXREPLACE(A2,"\d{12}","[CCCD]")` thay mọi dãy 12 chữ số trong ô A2 bằng `[CCCD]`. Hàm này hợp để **xóa**, vì mọi số đều thành cùng một chữ. Muốn mỗi người một mã nhất quán qua nhiều cột, xem cách làm trong bài [ẩn thông tin cá nhân trong file Excel](./an-thong-tin-ca-nhan-trong-file-excel-gui-ai).

## Những chỗ làm tay hay sót

Mẫu tìm kiếm chỉ thấy đúng dạng bạn gõ, nên những chỗ sau hay lọt qua:

- **Số có dấu cách, dấu chấm hay gạch ngang ở giữa**: "0071 0004 56789", "079.085.001.122". Mẫu `[0-9]{12}` không bắt được chúng. Hãy tìm thêm với các dạng có dấu cách.
- **Số dính vào chữ**: "CCCD079085001122", "STK:0071000456789". Mẫu có `<` và `>` sẽ bỏ qua chúng; tìm lại bằng mẫu không có hai dấu này.
- **Cùng một số viết hai kiểu** trong cùng văn bản: có dấu cách ở trang 1, liền nhau ở trang 3. Bạn phải nhớ cả hai cùng là `[STK_1]`.
- **Chỗ không nằm trong thân văn bản**: đầu trang, chân trang, hộp văn bản, ghi chú bên lề, bảng phụ lục, tên file. Hãy mở và soát riêng từng chỗ.
- **Thông tin đi kèm con số**: đã thay số CCCD nhưng còn "cấp ngày 10/05/2021", ngày sinh, địa chỉ thường trú ngay bên cạnh. Một mình chúng có thể chưa đủ nhận ra ai, nhưng gộp lại thì có thể.

Mẫu tìm số cũng bắt cả mã đơn hàng, số hóa đơn; bạn xem từng chỗ rồi quyết định ẩn hay giữ.

## Khi nào nên chuyển sang công cụ?

Làm tay hợp khi văn bản ngắn, ít người, và thỉnh thoảng mới làm. Nên dùng công cụ khi gặp một trong các trường hợp sau:

- **Văn bản dài hoặc có bảng**: sao kê, danh sách khách, hợp đồng có phụ lục.
- **Nhiều file một lúc**: cả thư mục hồ sơ, nhiều tháng sao kê.
- **Nhiều người trong cùng văn bản**, cần mỗi người một mã thống nhất.
- **Làm hằng ngày**: chăm sóc khách hàng, kế toán, nhân sự. Làm tay mỗi ngày thì sớm muộn cũng sót.
- **Cần đổi lại sau khi AI trả lời**: thay ngược từng mã bằng tay cũng dễ nhầm như lúc thay xuôi.

## Làm nhanh hơn với OfflineMask

[OfflineMask](../) là ứng dụng miễn phí thay thông tin riêng bằng mã ngay trên máy bạn, không cần mạng:

1. **Ẩn.** Dán văn bản, mở tệp XLSX, XLS, ODS, CSV, DOCX, ODT, PDF, hoặc cả một thư mục. PDF scan và ảnh chụp (PNG, JPG) được đọc chữ ngay trên máy; bản đã ẩn khi đó là văn bản Markdown. Có sẵn, ứng dụng tự tìm số CCCD, hộ chiếu, số tài khoản, mã số thuế, số điện thoại, email; cài thêm gói tiếng Việt (tải một lần, khoảng 1,2 GB) thì tìm cả họ tên, địa chỉ, tên tổ chức, số thẻ, mật khẩu. Bạn xem lại, bôi đen để ẩn thêm chỗ còn sót, rồi xuất bản đã ẩn; bảng tính và tài liệu giữ nguyên định dạng.
2. **Hỏi AI.** Dán bản đã ẩn vào AI bạn hay dùng. Cùng một số luôn mang cùng một mã, kiểu `[CCCD_1_4e8c]`.
3. **Khôi phục.** Dán câu trả lời của AI vào lại OfflineMask, các mã còn nguyên tự đổi về số thật. Mã bị AI sửa thì được để nguyên để bạn tự xem. Bảng đối chiếu không rời khỏi máy bạn.

OfflineMask tìm được phần lớn thông tin riêng chứ không phải tất cả, nên hãy luôn đọc lại bản đã ẩn trước khi gửi, nhất là những số viết lạ hay dính vào chữ. Xem cách ứng dụng xử lý dữ liệu ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- Một hai đoạn ngắn: làm tay, trên bản sao, với bảng đối chiếu giữ riêng trên máy.
- Gửi cho AI thì thay bằng mã có số thứ tự, mỗi người một mã; đừng tô đen hay vẽ ô đen lên chữ.
- Dùng Find với ký tự đại diện trong Word, hoặc REGEXREPLACE trong Excel, để tìm số nhanh hơn, nhưng đừng thay tất cả bằng một mã chung.
- Soát kỹ số có dấu cách, số dính vào chữ, đầu trang, chân trang, phụ lục và tên file.
- Văn bản dài, nhiều file, nhiều người hay làm hằng ngày thì dùng công cụ, và vẫn đọc lại trước khi gửi.
