---
title: Nhờ AI viết báo cáo công nợ khách hàng mà không lộ tên khách
description: AI chỉ cần số tiền, hạn thanh toán và số ngày quá hạn. Thay mỗi khách bằng một mã cố định, tự tính tổng trong Excel, rồi nhờ AI viết phần nhận xét.
date: 2026-12-27
checked: 2026-12-27
---

Được, và AI vẫn viết tốt như thường. Để viết báo cáo công nợ, AI chỉ cần **số tiền còn nợ, hạn thanh toán, số ngày quá hạn và lịch sử trả tiền**, không cần biết khách tên gì, số điện thoại hay mã số thuế bao nhiêu. Hãy thay mỗi khách bằng một mã cố định như `KH_01`, giữ nguyên các con số, tự tính tổng trong Excel, rồi nhờ AI viết phần nhận xét và đề xuất. Bảng đối chiếu mã ở lại trên máy bạn; khi có bản nháp, bạn đổi mã về tên thật rồi mới gửi sếp. Bài này đi qua từng bước với một ví dụ hư cấu.

## Báo cáo công nợ có những thông tin gì cần ẩn?

Một bảng công nợ phải thu thường có hai loại khách, và cả hai đều nên ẩn, vì hai lý do khác nhau:

- **Khách là cá nhân hoặc hộ kinh doanh.** Họ tên, số điện thoại, địa chỉ, số tài khoản là dữ liệu cá nhân của họ. Riêng mã số thuế: từ ngày 01/07/2025, cá nhân và hộ kinh doanh dùng số định danh cá nhân (số CCCD) thay cho mã số thuế, theo [hướng dẫn trên Báo Điện tử Chính phủ](https://baochinhphu.vn/huong-dan-trien-khai-so-dinh-danh-ca-nhan-chinh-thuc-thay-ma-so-thue-tu-1-7-102250625180154013.htm). Dán "mã số thuế" của một hộ kinh doanh bây giờ thường chính là dán số CCCD của chủ hộ.
- **Khách là công ty.** Tên công ty và mã số thuế doanh nghiệp không phải dữ liệu cá nhân, nhưng một danh sách "ai đang nợ mình bao nhiêu" là thông tin kinh doanh nhạy cảm, nhất là khi hợp đồng có điều khoản bảo mật. Còn tên, số điện thoại, email của người liên hệ bên công ty đó thì vẫn là dữ liệu cá nhân.

Ngoài các cột chính, hãy để ý cột **ghi chú**: những câu như "anh Hùng hứa trả trước Tết, gọi 0903 456 789" chứa đủ cả tên lẫn số điện thoại. Về chuyện công ty có được đưa dữ liệu cá nhân lên AI hay không, xem thêm bài [Luật Bảo vệ dữ liệu cá nhân nói gì về việc dùng AI ở công ty?](./luat-bao-ve-du-lieu-ca-nhan-dung-ai-cong-ty).

## AI thật sự cần gì để viết báo cáo?

Hãy viết ra câu định hỏi trước. Một yêu cầu điển hình: "Viết báo cáo công nợ cuối tháng 12 cho giám đốc: tình hình chung, khách nào đáng lo, đề xuất xử lý." Để trả lời, AI cần:

- Số tiền còn nợ của từng khách và tổng cộng.
- Số ngày quá hạn, hoặc nhóm tuổi nợ (trong hạn, 1-30 ngày, 31-60 ngày, trên 60 ngày).
- Biết **dòng nào là cùng một khách**, để không tính một khách thành hai.
- Một chút bối cảnh: khách mới hay lâu năm, ngành hàng, đã nhắc mấy lần, đã hứa trả ngày nào.

Không mục nào trong đó cần tên thật. Mã khách hàng đủ để AI phân biệt người này với người kia.

## Cách làm từng bước, với một ví dụ

### Bước 1: Lập bảng tuổi nợ và tự tính tổng

Giả sử đây là bảng công nợ cuối tháng của một công ty phân phối nhỏ (mọi tên và số đều hư cấu):

| Khách hàng | Liên hệ | Còn nợ | Quá hạn | Ghi chú |
|---|---|---|---|---|
| Cửa hàng Minh Anh | 0901 234 567 | 18.500.000 | 12 ngày | Khách lâu năm |
| Công ty TNHH Phát Đạt | chị Lê Thu, 0912 345 678 | 64.000.000 | 75 ngày | Đã nhắc 3 lần, hứa trả 15/01 |
| Hộ KD Trần Văn Bình | 0987 654 321 | 9.200.000 | Trong hạn | |
| Công ty CP Hòa Bình | anh Quốc, 0934 567 890 | 41.300.000 | 38 ngày | Đang đối chiếu hóa đơn 0215 |

Hãy tính tổng nợ và tổng theo từng nhóm tuổi nợ ngay trong Excel (SUM, SUMIF hoặc PivotTable). Đưa những con số đã tính cho AI và nhờ nó **viết**, đừng nhờ nó **cộng**: AI có thể tính nhầm mà vẫn trình bày rất tự tin, còn Excel thì không.

### Bước 2: Thay tên khách bằng mã, xóa cột liên hệ

Làm trên bản sao. Thay mỗi khách bằng một mã, ghi bảng đối chiếu (`KH_01` = Cửa hàng Minh Anh...) ra file riêng trên máy. Cột liên hệ xóa hẳn, vì AI không cần. Ghi chú thì viết lại cho gọn, bỏ tên và số điện thoại nhưng giữ ý:

| Khách | Loại | Còn nợ | Quá hạn | Ghi chú |
|---|---|---|---|---|
| KH_01 | Cửa hàng, lâu năm | 18.500.000 | 12 ngày | |
| KH_02 | Công ty | 64.000.000 | 75 ngày | Đã nhắc 3 lần, hứa trả 15/01 |
| KH_03 | Hộ kinh doanh | 9.200.000 | Trong hạn | |
| KH_04 | Công ty | 41.300.000 | 38 ngày | Đang đối chiếu một hóa đơn |

Cột "Loại" thay cho thông tin mà cái tên vô tình mang theo. Nếu báo cáo cần nói về ngành hàng hay khu vực, thêm một cột như vậy, AI sẽ nhận xét sát hơn mà vẫn không biết khách là ai. Nếu nhiều bảng cùng nhắc tới một khách (công nợ, doanh số, lịch sử thanh toán), khách đó phải mang **cùng một mã** ở mọi bảng.

### Bước 3: Viết câu lệnh

> Dưới đây là bảng công nợ phải thu cuối tháng 12. Các mã KH_01, KH_02... là tên khách đã được thay, hãy giữ nguyên, không đoán tên. Tổng nợ 133.000.000 đồng, trong đó trong hạn 9.200.000, quá hạn 1-30 ngày 18.500.000, 31-60 ngày 41.300.000, trên 60 ngày 64.000.000. Viết báo cáo khoảng nửa trang cho giám đốc: tình hình chung, khách cần ưu tiên thu, đề xuất cách xử lý từng nhóm. Giọng ngắn gọn, khách quan.

Câu "giữ nguyên, không đoán tên" quan trọng: thiếu nó, AI đôi khi tự đặt tên cho câu văn tự nhiên. Bài [Cách viết câu lệnh cho AI khi đã thay tên bằng mã](./viet-cau-lenh-cho-ai-khi-thay-ten-bang-ma) có thêm vài mẹo.

### Bước 4: Đọc bản nháp, đổi mã về tên thật

AI sẽ trả về một đoạn kiểu: "Khoản nợ của KH_02 đã quá hạn 75 ngày và chiếm gần một nửa tổng nợ; đề nghị gửi thư nhắc chính thức và tạm dừng giao hàng cho tới khi có lịch thanh toán." Bạn kiểm tra lại mọi con số AI nhắc tới với bảng của mình, rồi đổi `KH_02` về "Công ty TNHH Phát Đạt" trước khi gửi.

## Những chỗ hay sót

- **Tiêu đề và tên file**, ví dụ "Cong_no_Phat_Dat_T12.xlsx", hoặc tiêu đề trang tính.
- **Tên viết tắt, tên thương hiệu**: "PĐ", "bên Hòa Bình". Người trong ngành đọc là biết ngay.
- **Số hóa đơn kèm tên người ký**, chữ ký email cuối đoạn bạn dán.
- **Số tài khoản công ty mình** trong đoạn đề nghị thanh toán: không phải bí mật lớn, nhưng AI cũng không cần.

Nếu bạn còn nhờ AI soạn email nhắc nợ hay đối chiếu sao kê, bài [Kế toán dùng ChatGPT an toàn với số tài khoản, mã số thuế](./ke-toan-dung-chatgpt-an-toan-so-tai-khoan-ma-so-thue) chỉ cách làm từng việc.

## Làm nhanh hơn với OfflineMask

Với bảng vài chục khách, đổi tay từng tên không khó. Với bảng vài trăm dòng, có cột ghi chú dài, rất dễ sót. [OfflineMask](../) là ứng dụng miễn phí làm việc này ngay trên máy bạn, không cần mạng:

1. **Ẩn.** Mở file XLSX, XLS, ODS hoặc CSV. Ứng dụng tự tìm số điện thoại, email, số tài khoản, CCCD, mã số thuế, và cả họ tên, địa chỉ, tên tổ chức khi bạn cài gói tiếng Việt. Bạn có thể ẩn cả cột trong một lần bấm, xem lại, ẩn thêm chỗ còn sót, rồi xuất bản đã ẩn với định dạng giữ nguyên. Cùng một khách luôn mang cùng một mã.
2. **Hỏi AI.** Gửi bản đã ẩn cho AI bạn hay dùng, kèm câu lệnh như trên.
3. **Khôi phục.** Dán bản nháp của AI vào lại OfflineMask, các mã tự đổi về thông tin thật. Bảng đối chiếu không rời khỏi máy bạn. Nếu AI lỡ sửa một mã, mã đó được giữ nguyên để bạn tự xem lại.

OfflineMask tìm được phần lớn thông tin riêng chứ không phải tất cả, và tên viết tắt hay biệt danh trong ghi chú là chỗ dễ lọt nhất, nên hãy luôn đọc lại bản đã ẩn trước khi gửi. Cách ứng dụng xử lý dữ liệu có ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- AI cần số tiền, hạn thanh toán, số ngày quá hạn và chút bối cảnh; không cần tên khách, số điện thoại hay mã số thuế.
- Mã số thuế của cá nhân, hộ kinh doanh giờ là số CCCD: ẩn nó như ẩn CCCD.
- Tự tính tổng và nhóm tuổi nợ trong Excel; nhờ AI viết nhận xét, không nhờ nó cộng.
- Mỗi khách một mã cố định ở mọi bảng, thêm cột "Loại" nếu cần bối cảnh, giữ bảng đối chiếu trên máy.
- Soát tên file, tên viết tắt, ghi chú; kiểm tra lại số liệu trong bản nháp trước khi đổi mã và gửi đi.
