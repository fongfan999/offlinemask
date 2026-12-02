---
title: Cách viết câu lệnh cho AI khi đã thay tên bằng mã
description: Nói cho AI biết các mã trong ngoặc vuông là gì, bổ sung xưng hô và vai trò mà mã đã che, dặn giữ nguyên mã, rồi soát lại từng mã trong câu trả lời.
date: 2026-12-02
---

Khi đã thay họ tên, số điện thoại... bằng mã như `[TEN_1]`, câu lệnh cần thêm ba thứ: **một câu giải thích các mã là gì và dặn giữ nguyên**, **những thông tin mà mã đã che nhưng AI vẫn cần** (xưng hô anh hay chị, ai là khách, ai là nhân viên), và **yêu cầu rõ về cách trình bày mã trong câu trả lời**. Thiếu những thứ đó, AI vẫn trả lời, nhưng hay gọi nhầm "anh" thành "chị", lẫn hai người với nhau, hoặc bịa ra một cái tên cho câu văn tự nhiên. Bài này chỉ cách viết từng phần, kèm ví dụ trước và sau. Mọi tên và số trong bài đều là hư cấu.

## Vì sao câu lệnh bình thường không còn đủ?

Một cái tên thật mang theo nhiều thông tin hơn ta nghĩ. Đọc "Nguyễn Thị Lan", AI đoán được đó là phụ nữ và sẽ viết "chị Lan". Đọc `[TEN_1]`, nó không biết gì cả, nên phải đoán. Trong tiếng Việt, đoán sai xưng hô là lỗi lộ ngay khi khách đọc thư.

Ngoài ra, AI gặp mã lần đầu thường xử lý theo một trong mấy cách không mong muốn:

- **Coi mã là chỗ trống cần điền**, rồi hỏi lại "Bạn cho tôi biết tên khách hàng nhé" hoặc tự điền một tên mẫu.
- **Viết lại mã** cho gọn: `[TEN 1]`, `TEN_1`, `(TEN_1)`. Mã bị đổi thì không còn khớp với bảng đối chiếu của bạn.
- **Lẫn các mã với nhau** khi trong đoạn có nhiều người: việc của `[TEN_2]` lại gán cho `[TEN_1]`.
- **Dịch mã** khi bạn nhờ dịch sang tiếng Anh: `[TEN_1]` thành `[NAME_1]`.

Cả bốn lỗi đều tránh được bằng vài câu trong câu lệnh.

## Bước 1: Giải thích mã và dặn giữ nguyên

Đặt đoạn này ở cuối mọi câu lệnh có mã. Bạn có thể lưu lại và dán mỗi lần:

> Các đoạn trong ngoặc vuông như [TEN_1], [SDT_1] là thông tin đã được thay thế để bảo mật: TEN là họ tên, SDT là số điện thoại, STK là số tài khoản, DIACHI là địa chỉ. Hãy coi mỗi mã là một thông tin có thật. Giữ nguyên từng mã, đúng từng ký tự, kể cả dấu ngoặc. Không đoán, không hỏi lại, không tự thêm tên, số điện thoại hay địa chỉ nào khác.

Chỉ liệt kê những loại mã có trong đoạn bạn gửi. Câu "coi mỗi mã là một thông tin có thật" giúp AI dùng mã như dùng tên, thay vì dừng lại hỏi.

## Bước 2: Bổ sung những gì mã đã che mà AI vẫn cần

Hỏi mình một câu: **để làm đúng việc này, AI cần biết gì về người đó?** Thường là một trong mấy thứ sau, và chúng đều nói được mà không cần lộ danh tính:

| AI cần biết | Viết thế nào |
|---|---|
| Xưng hô | "[TEN_1] là nữ, khoảng 40 tuổi, gọi là chị" |
| Vai trò | "[TEN_1] là khách hàng, [TEN_2] là nhân viên giao hàng" |
| Quan hệ | "[TEN_3] là quản lý trực tiếp của [TEN_2]" |
| Mức độ thân | "Khách quen, đã mua 3 lần" |
| Khu vực, nếu ảnh hưởng tới nội dung | "Khách ở Hà Nội" (không cần quận, số nhà) |

Chỉ thêm những gì việc đó thật sự cần. Viết thư xin lỗi thì cần xưng hô; tóm tắt biên bản thì cần vai trò; còn tuổi, quê quán, nghề nghiệp thì thường không cần. Mỗi chi tiết thêm vào là một manh mối để đoán ra người, như bài [ẩn danh và mã hóa giả danh khác nhau thế nào](./an-danh-du-lieu-va-ma-hoa-gia-danh-khac-nhau) đã lưu ý.

## Bước 3: Nói rõ mã phải nằm ở đâu trong câu trả lời

AI sẽ giữ mã tốt hơn nếu bạn nói trước nó cần xuất hiện ở đâu:

- Viết thư: "Mở đầu bằng 'Chào chị [TEN_1]'."
- Làm bảng: "Giữ cột Mã khách hàng ở đầu bảng, mỗi dòng một mã như bản gốc."
- Tóm tắt nhiều người: "Mỗi ý ghi rõ ai nói, dùng đúng mã của người đó."
- Dịch: "Dịch sang tiếng Anh, giữ nguyên các mã trong ngoặc vuông, không dịch chúng."

Với tóm tắt, AI bỏ bớt một vài mã là chuyện bình thường, vì bản tóm tắt vốn ngắn hơn bản gốc. Không phải mã nào biến mất cũng là lỗi.

## Ví dụ: trước và sau

Câu lệnh chưa sửa, chỉ thay tên bằng mã:

> Viết tin nhắn xin lỗi [TEN_1] vì đơn hàng giao chậm 3 ngày, hẹn [TEN_2] gọi lại số [SDT_1] trong chiều nay.

AI có thể trả lời "Chào anh/chị [TEN_1]..." hoặc "Chào anh Minh...", và không rõ `[TEN_2]` là ai nên viết thành "bạn [TEN_2] sẽ gọi".

Câu lệnh đã sửa:

> Bạn là nhân viên chăm sóc khách hàng của một cửa hàng đồ gia dụng. Viết tin nhắn Zalo xin lỗi khách vì đơn hàng giao chậm 3 ngày, lịch sự, dưới 80 chữ, xưng "shop".
>
> [TEN_1] là khách hàng, nữ, gọi là chị. [TEN_2] là nhân viên phụ trách đơn, nam. Trong tin nhắn, hẹn anh [TEN_2] sẽ gọi lại chị theo số [SDT_1] trước 17 giờ hôm nay. Mở đầu bằng "Chào chị [TEN_1]".
>
> Các đoạn trong ngoặc vuông là thông tin đã được thay thế: TEN là họ tên, SDT là số điện thoại. Coi mỗi mã là thông tin có thật, giữ nguyên đúng từng ký tự, không đoán, không tự thêm tên hay số nào khác.

Câu trả lời lúc này thường là:

> Chào chị [TEN_1], shop thành thật xin lỗi vì đơn hàng của chị đến chậm 3 ngày. Anh [TEN_2] phụ trách đơn sẽ gọi lại chị theo số [SDT_1] trước 17 giờ hôm nay để hỗ trợ. Mong chị thông cảm cho shop.

Đổi mã về thông tin thật trên máy bạn là gửi được.

## Những việc không nên giao cho AI khi đã thay mã

Có những việc cần chính thông tin thật, nên AI không làm được với mã. Đừng nhờ, vì nó sẽ trả lời rất tự tin mà sai:

- **Sắp xếp theo tên** (A đến Z): thứ tự mã không theo thứ tự tên thật.
- **Đoán giới tính, vùng miền từ tên**: mã không chứa gì để đoán.
- **Kiểm tra số điện thoại, số CCCD có đúng định dạng không**: AI chỉ thấy mã.
- **Gộp các dòng trùng người**: nếu cùng một người mang hai mã khác nhau, AI không biết đó là một.

Những việc này làm trên máy bạn, bằng Excel hay bằng mắt, trước hoặc sau khi hỏi AI.

## Nhận câu trả lời rồi thì soát gì?

1. **Tìm ký tự `[`** bằng Ctrl+F (⌘F trên Mac) để thấy hết các mã còn trong câu trả lời.
2. **Xem có mã nào bị sửa** như `[TEN 1]`, `TEN_1`, `[Ten_1]`. Sửa lại cho đúng trước khi đổi về thông tin thật.
3. **Xem có mã lạ không**, như `[TEN_5]` khi bạn chỉ gửi tới `[TEN_3]`. Đó là AI tự thêm.
4. **Tìm tên thật bị bịa**: một cái tên, số điện thoại hay địa chỉ không có trong bảng đối chiếu của bạn là AI tự nghĩ ra, phải xóa.
5. **Đọc lại xưng hô và vai trò** sau khi đã đổi mã về tên thật.

Bài [nhờ AI viết email cho khách mà vẫn giữ kín thông tin](./nho-ai-viet-email-cho-khach-giu-kin-thong-tin) có thêm năm mẫu câu lệnh viết email theo cách này.

## Làm nhanh hơn với OfflineMask

Thay mã bằng tay vài chỗ thì ổn; một biên bản dài nhiều người thì dễ sót. [OfflineMask](../) là ứng dụng miễn phí thay thông tin riêng bằng mã ngay trên máy bạn, không cần mạng. Ứng dụng tự tìm email, số điện thoại, số tài khoản, CCCD, hộ chiếu, mã số thuế, và cả họ tên, địa chỉ, tên tổ chức khi bạn cài gói tiếng Việt (tải một lần, khoảng 1,2 GB). Bạn xem lại, bôi đen để ẩn thêm chỗ còn sót, rồi dán bản đã ẩn cùng câu lệnh vào AI bạn hay dùng.

Mã của OfflineMask có thêm một đuôi ngắn, kiểu `[TEN_1_4e8c]`, nên trong câu giải thích ở bước 1, bạn chỉ cần viết "các đoạn trong ngoặc vuông như [TEN_1_4e8c]". Khi dán câu trả lời của AI vào lại, các mã còn nguyên được đổi về thông tin thật; mã bị AI sửa thì được để nguyên để bạn tự xem, ứng dụng không đoán thay bạn. Bảng đối chiếu không rời khỏi máy bạn.

OfflineMask tìm được phần lớn thông tin riêng chứ không phải tất cả, và không viết câu lệnh thay bạn: xưng hô, vai trò ở bước 2 vẫn do bạn thêm. Hãy luôn đọc lại trước khi gửi. Xem cách ứng dụng xử lý dữ liệu ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- Kết thúc mọi câu lệnh có mã bằng một câu giải thích mã là gì và dặn giữ nguyên từng ký tự.
- Bổ sung đúng những gì mã đã che mà việc đó cần: xưng hô, vai trò, quan hệ. Không thêm chi tiết thừa.
- Nói trước mã phải nằm ở đâu trong câu trả lời, nhất là khi làm bảng, tóm tắt nhiều người hay dịch.
- Không nhờ AI sắp xếp theo tên, đoán giới tính hay kiểm tra số khi nó chỉ thấy mã.
- Soát câu trả lời: mã bị sửa, mã lạ, tên bị bịa, rồi mới đổi về thông tin thật.
