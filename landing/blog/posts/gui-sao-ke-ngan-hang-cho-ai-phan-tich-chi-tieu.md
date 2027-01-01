---
title: Gửi sao kê ngân hàng cho AI phân tích chi tiêu: nên che những gì?
description: Che họ tên, số tài khoản, số thẻ, địa chỉ của bạn và tên, số tài khoản của người chuyển nhận; giữ ngày, số tiền, nơi chi tiêu để AI phân loại.
date: 2027-01-01
checked: 2027-01-01
---

Muốn nhờ ChatGPT, Claude hay Gemini phân tích chi tiêu từ sao kê ngân hàng, hãy **che mọi thứ cho biết bạn là ai và bạn giao dịch với ai**: họ tên, số tài khoản, số thẻ, mã khách hàng, địa chỉ, số dư, cùng tên, số tài khoản và số điện thoại của người chuyển hay nhận tiền nằm trong cột nội dung. **Giữ lại ngày, số tiền và tên nơi chi tiêu** (siêu thị, ứng dụng gọi xe, tiền điện), vì đó là tất cả những gì AI cần để phân loại và cộng tổng. Bài này chỉ cách làm từng bước với một sao kê mẫu. Mọi tên và số trong bài đều là hư cấu.

## Vì sao không nên tải nguyên file sao kê lên AI?

Một tờ sao kê kể về bạn nhiều hơn bạn tưởng:

- **Nhận ra bạn ngay**: họ tên, số tài khoản, địa chỉ in ở đầu trang, có khi cả mã khách hàng (CIF) và chi nhánh mở tài khoản.
- **Cho biết thói quen**: bạn ăn ở đâu, khám bệnh ở đâu, gửi tiền cho ai mỗi tháng.
- **Chứa thông tin của người khác**: cột nội dung chuyển khoản thường có dạng "TRAN VAN BINH 0912345678 CK TIEN NHA". Người đó chưa hề đồng ý để bạn gửi tên và số điện thoại của họ cho một dịch vụ AI.

Lịch sử giao dịch và thông tin tài khoản ngân hàng nằm trong nhóm dữ liệu cá nhân nhạy cảm theo Điều 4 [Nghị định 356/2025/NĐ-CP](https://hcc.nghean.gov.vn/laws/detail/Nghi-dinh-so-356-2025-ND-CP-cua-Chinh-phu-Quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-Luat-Bao-ve-du-lieu-ca-nhan-2058/). Các nhóm khác có trong bài [thông tin nào là dữ liệu cá nhân nhạy cảm](./thong-tin-nao-la-du-lieu-ca-nhan-nhay-cam).

Còn phía AI thì sao? OpenAI cho biết trong [trang hỏi đáp về tải tệp](https://help.openai.com/en/articles/8555545-file-uploads-faq) rằng ChatGPT đọc được bảng tính (XLSX, XLS, CSV, ODS) và cả chữ lẫn hình trong PDF, và nội dung tệp đã đưa vào có thể ở lại trong cuộc trò chuyện. Google viết trong [trung tâm quyền riêng tư của Gemini](https://support.google.com/gemini/answer/13594961?hl=en) rằng một phần cuộc trò chuyện được người thật xem xét, được giữ tới ba năm kể cả khi bạn xóa lịch sử, và khuyên đừng nhập thông tin bí mật mà bạn không muốn người xem xét nhìn thấy.

## Nên che gì, giữ gì?

| Trên sao kê | Làm gì | Vì sao |
|---|---|---|
| Họ tên, địa chỉ, mã khách hàng, chi nhánh ở đầu trang | Xóa hẳn | AI không cần biết chủ tài khoản là ai |
| Số tài khoản, số thẻ của bạn | Xóa hẳn | Không giúp gì cho việc phân loại |
| Số dư đầu kỳ, cuối kỳ, số dư sau từng giao dịch | Xóa, trừ khi bạn hỏi về số dư | Cho biết bạn có bao nhiêu tiền |
| Tên, số tài khoản, số điện thoại người chuyển nhận | Thay bằng mã như `[TEN_1]`, `[STK_1]` | Giữ được "cùng một người" mà không lộ họ là ai |
| Mã giao dịch, mã tham chiếu | Xóa | AI không dùng tới |
| Ngày, số tiền, ghi nợ hay ghi có | Giữ nguyên | Đây là dữ liệu để cộng tổng |
| Tên cửa hàng, ứng dụng, nhà cung cấp dịch vụ | Giữ | Để AI biết khoản chi thuộc nhóm nào |

Một nhóm **không bao giờ đưa cho AI**, kể cả đã che: tên đăng nhập, mật khẩu ngân hàng điện tử, mã OTP, mật khẩu mở file sao kê. Không phân tích nào cần những thứ này.

## Làm từng bước với một sao kê mẫu

Chị Nguyễn Minh Anh tải sao kê tháng 12 từ ứng dụng ngân hàng về dạng Excel và muốn biết tiền đã đi đâu. Vài dòng trong file (hư cấu):

| Ngày | Ghi nợ | Ghi có | Số dư | Nội dung |
|---|---|---|---|---|
| 02/12 | 6.000.000 | | 18.450.000 | NGUYEN MINH ANH CK TIEN NHA T12 CHO TRAN VAN BINH 0912345678 |
| 05/12 | 385.000 | | 18.065.000 | THANH TOAN BACH HOA AN PHU MA GD 8812034 |
| 09/12 | 2.000.000 | | 16.065.000 | CK LE THI THU TK 0071000456789 GUI ME |
| 10/12 | | 15.000.000 | 31.065.000 | CONG TY TNHH MINH KHOA TRA LUONG T11 |
| 14/12 | 92.000 | | 30.973.000 | THANH TOAN XE CONG NGHE |

### Bước 1: Xóa phần đầu trang và các cột không cần

Bỏ dòng tiêu đề có họ tên, số tài khoản, địa chỉ của chị Minh Anh. Xóa cột "Số dư" vì câu hỏi là tiền đi đâu, không phải còn bao nhiêu. Xóa các mã giao dịch trong nội dung.

### Bước 2: Thay tên và số của người khác bằng mã

Mỗi người một mã, và người đó xuất hiện ở dòng nào cũng dùng đúng mã ấy. Tên trên sao kê thường viết hoa không dấu, nên khi tự dò bằng Ctrl+F, hãy tìm cả dạng "TRAN VAN BINH". Tên chủ tài khoản ở đầu nội dung chuyển khoản ("NGUYEN MINH ANH CK...") cũng phải xóa.

| Ngày | Ghi nợ | Ghi có | Nội dung |
|---|---|---|---|
| 02/12 | 6.000.000 | | CK TIEN NHA T12 CHO [TEN_1] [SDT_1] |
| 05/12 | 385.000 | | THANH TOAN BACH HOA AN PHU |
| 09/12 | 2.000.000 | | CK [TEN_2] TK [STK_1] GUI ME |
| 10/12 | | 15.000.000 | [CTY_1] TRA LUONG T11 |
| 14/12 | 92.000 | | THANH TOAN XE CONG NGHE |

Tên công ty trả lương cũng nên thay: nó cho biết bạn làm ở đâu. Còn "BACH HOA AN PHU" là cửa hàng, giữ lại để AI biết đây là tiền chợ. Nếu một dòng tự nó nói lên chuyện riêng, như tên một phòng khám chuyên khoa, hãy viết lại chung chung thành "KHAM BENH".

### Bước 3: Tự cộng tổng để đối chiếu

Trước khi gửi, dùng hàm SUM trong Excel tính tổng ghi nợ và ghi có của cả tháng. AI có thể cộng sai, nhất là khi bảng dài, nên con số bạn tự tính là thứ để kiểm tra câu trả lời.

### Bước 4: Viết câu lệnh

> Đây là sao kê tháng 12 của tôi, đã bỏ thông tin cá nhân. Các mã trong ngoặc vuông là tên và số đã được thay, giữ nguyên, không đoán. Hãy xếp mỗi khoản chi vào một nhóm (nhà ở, ăn uống, đi lại, gia đình, khác), cộng tổng từng nhóm, cho biết nhóm nào chiếm nhiều nhất và gợi ý ba cách tiết kiệm. Tổng ghi nợ là 8.477.000 đồng để bạn đối chiếu.

AI sẽ trả lời kiểu "Khoản chuyển cho [TEN_2] mỗi tháng thuộc nhóm gia đình". Bạn biết `[TEN_2]` là mẹ mình, còn AI thì không cần biết.

### Bước 5: Đọc kết quả và so với con số của bạn

Nếu tổng AI đưa ra lệch với tổng bạn tự tính, hãy yêu cầu nó liệt kê từng khoản trong nhóm để tìm chỗ sai. Cách dặn AI giữ nguyên mã có thêm ví dụ trong bài [cách viết câu lệnh cho AI khi đã thay tên bằng mã](./viet-cau-lenh-cho-ai-khi-thay-ten-bang-ma).

## Có cách nào gửi ít hơn nữa không?

Có. Nếu chỉ cần lời khuyên, bạn không phải gửi từng giao dịch. Hãy tự lập một bảng tổng theo nhóm trong Excel, ví dụ "nhà ở 6.000.000, ăn uống 2.100.000, đi lại 650.000", rồi hỏi AI nên cắt giảm ở đâu. AI trả lời tốt như nhau, mà không thấy một cái tên nào.

Bạn cũng nên tắt việc dùng cuộc trò chuyện để huấn luyện mô hình. Trong ChatGPT, theo [trang hỏi đáp về kiểm soát dữ liệu](https://help.openai.com/en/articles/7730893-data-controls-faq), đó là công tắc Improve the model for everyone (Cải thiện mô hình cho mọi người) trong Settings > Data controls. Trang này cũng lưu ý rằng bấm thích hay không thích một câu trả lời có thể khiến cả cuộc trò chuyện đó được dùng để huấn luyện, kể cả khi bạn đã tắt. Chi tiết có trong bài [ChatGPT có dùng dữ liệu của tôi để huấn luyện không](./chatgpt-co-dung-du-lieu-de-huan-luyen-khong).

## OfflineMask giúp ở bước nào?

[OfflineMask](../) là ứng dụng miễn phí, chạy trên máy tính, không cần mạng. Nó làm thay bạn bước 2:

1. **Ẩn.** Mở file sao kê dạng XLSX, XLS, CSV hoặc PDF. Có sẵn, ứng dụng tự tìm số tài khoản, số điện thoại, email, CCCD, mã số thuế; cài thêm gói tiếng Việt (tải một lần, khoảng 1,2 GB) thì tìm cả họ tên, địa chỉ, tên tổ chức và số thẻ. Bảng tính giữ nguyên định dạng; PDF thì bản đã ẩn là văn bản Markdown. Bạn xem lại, bôi đen chỗ còn sót để ẩn thêm.
2. **Hỏi AI.** Gửi bản đã ẩn cho AI bạn hay dùng, kèm câu lệnh ở bước 4.
3. **Khôi phục.** Dán câu trả lời vào lại OfflineMask, các mã còn nguyên tự đổi về tên thật. Mã bị AI sửa thì được giữ nguyên để bạn tự xem. Bảng đối chiếu không rời khỏi máy bạn.

Số dư và số tiền không phải thông tin nhận ra người nên vẫn còn trong bản đã ẩn; muốn bỏ thì bạn tự xóa cột đó. OfflineMask cũng chỉ tìm được phần lớn thông tin riêng chứ không phải tất cả, nhất là tên viết tắt hay dính liền trong nội dung chuyển khoản. Hãy luôn đọc lại bản đã ẩn trước khi gửi. Cách ứng dụng xử lý tệp có ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- Sao kê chứa thông tin của bạn và của người chuyển nhận tiền với bạn; đừng tải nguyên file lên AI.
- Xóa họ tên, số tài khoản, số thẻ, địa chỉ, số dư và mã giao dịch; thay tên, số của người khác bằng mã nhất quán.
- Giữ ngày, số tiền và tên nơi chi tiêu: AI chỉ cần chừng đó để phân loại.
- Tự cộng tổng trước để kiểm tra câu trả lời của AI.
- Không bao giờ đưa mật khẩu, mã OTP hay mật khẩu mở file sao kê cho AI.
