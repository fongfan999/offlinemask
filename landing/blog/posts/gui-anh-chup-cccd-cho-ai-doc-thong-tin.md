---
title: Gửi ảnh chụp CCCD cho AI đọc thông tin có an toàn không?
description: Không nên. Ảnh CCCD là dữ liệu cá nhân nhạy cảm, lộ cả ảnh mặt lẫn vân tay. Hãy lấy chữ ra trên máy, thay số và tên bằng mã, rồi mới nhờ AI.
date: 2026-12-14
checked: 2026-12-14
---

**Không nên.** Ảnh chụp thẻ căn cước, CCCD là dữ liệu cá nhân nhạy cảm theo luật Việt Nam, và một tấm ảnh chứa nhiều hơn hẳn những gì AI cần: ảnh chân dung, ngày sinh, nơi cư trú, có khi cả vân tay. Gửi lên ChatGPT, Claude hay Gemini rồi thì bạn không thu lại được nữa. Cách an toàn hơn: lấy phần chữ cần dùng ra ngay trên máy mình, thay số CCCD, họ tên, địa chỉ bằng mã như `[CCCD_1]`, `[TEN_1]`, rồi mới nhờ AI soạn hay kiểm tra. Bài này giải thích vì sao và chỉ cách làm từng bước. Mọi tên và số trong bài đều là hư cấu.

## Trong một tấm ảnh CCCD có những gì?

Khi ai đó chụp hai mặt thẻ gửi qua Zalo, tấm ảnh thường cho thấy cùng lúc:

- Họ tên, số định danh cá nhân 12 số, ngày sinh, giới tính, quốc tịch.
- Quê quán, nơi thường trú hoặc nơi cư trú, ngày cấp, ngày hết hạn.
- Ảnh chân dung của người đó.
- Mã QR, chip và dòng ký tự dành cho máy đọc.
- Với thẻ CCCD gắn chip mẫu cũ: đặc điểm nhân dạng và **hai ô vân tay ngón trỏ** ở mặt sau, theo mẫu thẻ quy định trong [Thông tư 06/2021/TT-BCA](https://luatvietnam.vn/tu-phap/thong-tu-06-2021-tt-bca-quy-dinh-mau-the-can-cuoc-cong-dan-197737-d1.html).

Trong khi đó, việc bạn nhờ AI thường chỉ cần một hai dòng: tên để điền vào hợp đồng, số CCCD để ghi vào biểu mẫu. Gửi cả ảnh là gửi thừa mọi thứ còn lại.

## Vì sao gửi ảnh CCCD cho AI là rủi ro?

### Luật xếp ảnh CCCD vào nhóm nhạy cảm

[Nghị định 356/2025/NĐ-CP](https://hcc.nghean.gov.vn/laws/detail/Nghi-dinh-so-356-2025-ND-CP-cua-Chinh-phu-Quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-Luat-Bao-ve-du-lieu-ca-nhan-2058/), hướng dẫn [Luật Bảo vệ dữ liệu cá nhân](https://congbao.chinhphu.vn/van-ban/luat-so-91-2025-qh15-45578.htm), xếp **hình ảnh thẻ căn cước, CCCD, CMND** vào danh mục dữ liệu cá nhân nhạy cảm (Điều 4), cùng nhóm với dữ liệu sinh trắc học. Còn số định danh cá nhân, họ tên, nơi ở là dữ liệu cá nhân cơ bản (Điều 3). Nghĩa là tấm ảnh được bảo vệ chặt hơn cả con số in trên nó. Chi tiết từng nhóm có trong bài [thông tin nào được coi là dữ liệu cá nhân nhạy cảm](./thong-tin-nao-la-du-lieu-ca-nhan-nhay-cam).

Bài viết chỉ để tham khảo, không phải tư vấn pháp lý.

### Ảnh gửi cho AI được xử lý như mọi nội dung khác

Ảnh không được đối xử nhẹ nhàng hơn chữ:

- OpenAI nói trong [trang hỏi đáp về ảnh tải lên ChatGPT](https://help.openai.com/en/articles/8400551) rằng cách họ dùng nội dung, **kể cả hình ảnh**, giống như với mọi nội dung khác của từng sản phẩm. Với tài khoản cá nhân, nội dung có thể được dùng để huấn luyện mô hình cho tới khi bạn tắt **Improve the model for everyone** trong Settings > Data controls; và nếu bạn bấm thích hay không thích một câu trả lời, cả cuộc trò chuyện đó vẫn có thể được dùng, theo [trang hỏi đáp về Data controls](https://help.openai.com/en/articles/7730893-data-controls-faq).
- Google cho biết trong [trung tâm quyền riêng tư của Gemini](https://support.google.com/gemini/answer/13594961?hl=en) rằng Gemini đọc chữ trong ảnh và xử lý ảnh như mọi câu lệnh khác. Một phần cuộc trò chuyện được người thật xem xét, được giữ tới ba năm và không bị xóa khi bạn xóa lịch sử. Google khuyên đừng nhập thông tin bí mật mà bạn không muốn người xem xét nhìn thấy.

### Gửi rồi thì không cắt bớt được

Với văn bản, bạn còn chọn được dòng nào dán, dòng nào bỏ. Với ảnh, AI nhận đủ mọi chi tiết trên thẻ, kể cả những thứ bạn không để ý như vân tay hay mã QR. Ảnh nằm trong lịch sử trò chuyện cho tới khi bạn xóa, và nếu tài khoản dùng chung hay bị đăng nhập trộm thì người khác cũng thấy.

## Người ta hay nhờ AI làm gì với ảnh CCCD?

Những việc hay gặp ở văn phòng:

- Điền thông tin các bên vào hợp đồng thuê nhà, hợp đồng lao động.
- Nhập hồ sơ nhân viên mới, hồ sơ khách hàng vào bảng tính.
- Kiểm tra thông tin trên giấy tờ có khớp với đơn đăng ký không.
- Dịch thông tin giấy tờ sang tiếng Anh.

Điểm chung: AI cần **cấu trúc** của việc (điều khoản nào, cột nào, câu nào), không cần biết người đó là ai. Phần thông tin thật bạn tự điền lại trên máy mình là đủ.

## Cách làm an toàn hơn, từng bước

Giả sử chị Ngọc, chủ một dãy nhà trọ, nhận ảnh CCCD của khách thuê mới và muốn AI soạn hợp đồng thuê phòng.

1. **Tự hỏi AI có cần ảnh không.** Hầu như không. Nếu chỉ có một hai tấm, gõ tay vài dòng còn nhanh hơn.
2. **Lấy chữ ra trên máy bạn**, không tải ảnh lên đâu cả. Chỉ chép những dòng việc cần:

   > Bên thuê: Trần Quốc Bảo, CCCD 079085001122, cấp ngày 10/05/2021, thường trú 12 Lê Lợi, phường Bến Nghé, TP.HCM. Điện thoại 0987 654 321.

3. **Bỏ những gì hợp đồng không cần**: ngày sinh, quê quán, đặc điểm nhân dạng, ảnh chân dung, vân tay. Chúng không bao giờ nên rời khỏi máy.
4. **Thay phần nhận ra người bằng mã**, mỗi thông tin một mã, và ghi bảng đối chiếu vào một file riêng trên máy:

   > Bên thuê: [TEN_1], CCCD [CCCD_1], cấp ngày [NGAY_1], thường trú [DIACHI_1]. Điện thoại [SDT_1]. Soạn hợp đồng thuê phòng trọ 12 tháng, giá 3.500.000 đồng/tháng, đặt cọc 1 tháng, điện nước tính theo đồng hồ. Các mã trong ngoặc vuông là thông tin đã được thay thế, giữ nguyên, không đoán.

5. **Gửi bản này cho AI.** Giá thuê, thời hạn, tiền cọc giữ nguyên, vì đó là phần AI cần để soạn đúng.
6. **Đổi mã về thông tin thật trên máy bạn**, rồi đọc lại hợp đồng một lượt, so từng số với thẻ gốc.

Với chục hồ sơ một lúc, bước 2 và bước 4 mới là phần mất công. Cách dặn AI giữ mã có trong bài [viết câu lệnh cho AI khi đã thay tên bằng mã](./viet-cau-lenh-cho-ai-khi-thay-ten-bang-ma), còn chuyện soạn hợp đồng có thêm ví dụ trong bài [nhờ AI soạn hợp đồng mà không lộ tên, CCCD](./nho-ai-soan-hop-dong-khong-lo-ten-cccd).

## Lỡ gửi ảnh CCCD cho AI rồi thì làm gì?

- **Xóa cuộc trò chuyện đó** ngay. Cách xóa trong từng AI có trong bài [cách xóa lịch sử trò chuyện trong ChatGPT, Claude và Gemini](./cach-xoa-lich-su-tro-chuyen-chatgpt-claude-gemini). Lưu ý: xóa khỏi tài khoản không có nghĩa là nhà cung cấp xóa ngay mọi bản sao, và phần Gemini đã đưa cho người xem xét thì không bị xóa theo.
- **Tắt chế độ dùng dữ liệu để huấn luyện** cho những lần sau. Việc này không rút lại được thứ đã gửi.
- **Nếu là thẻ của khách hay đồng nghiệp**, hãy báo người phụ trách theo quy định của công ty. Đó là dữ liệu nhạy cảm của người khác, không phải của bạn.

## OfflineMask giúp ở bước nào?

[OfflineMask](../) là ứng dụng miễn phí, chạy trên máy tính, không cần mạng. Nó làm thay bạn bước 2 và bước 4 ở trên:

1. **Ẩn.** Mở ảnh PNG, JPG hay PDF scan. Chữ trong ảnh được đọc ngay trên máy, không tải thêm gì và không gửi đi đâu; ảnh không được lưu lại, và bản đã ẩn chỉ là văn bản Markdown, không có ảnh chân dung hay vân tay. Có sẵn, ứng dụng tự tìm số CCCD, hộ chiếu, số điện thoại, số tài khoản, mã số thuế, email; cài thêm gói tiếng Việt (tải một lần, khoảng 1,2 GB) thì tìm cả họ tên, địa chỉ. Bạn xem lại, bôi đen để ẩn thêm chỗ còn sót, xóa dòng không cần.
2. **Hỏi AI.** Dán bản đã ẩn vào AI bạn hay dùng, kèm yêu cầu.
3. **Khôi phục.** Dán câu trả lời vào lại OfflineMask, mã còn nguyên tự đổi về thông tin thật. Mã bị AI sửa thì được giữ nguyên để bạn tự xem. Bảng đối chiếu không rời khỏi máy bạn.

Cần nói rõ giới hạn: đọc chữ từ ảnh có thể nhầm vài ký tự, nhất là ảnh mờ, chói hay chụp nghiêng, và OfflineMask tìm được phần lớn thông tin riêng chứ không phải tất cả. Hãy luôn so lại với thẻ gốc và đọc bản đã ẩn trước khi gửi. Cách ứng dụng xử lý dữ liệu có ở trang [Quyền riêng tư](../privacy).

## Tóm lại

- Đừng gửi ảnh CCCD cho AI: đó là dữ liệu cá nhân nhạy cảm theo Nghị định 356/2025/NĐ-CP, và ảnh chứa nhiều hơn hẳn thứ AI cần.
- ChatGPT và Gemini xử lý ảnh như mọi nội dung khác; tài khoản cá nhân có thể bị dùng để huấn luyện, và một phần cuộc trò chuyện có thể được người thật đọc.
- Lấy chữ ra trên máy, bỏ ngày sinh, quê quán, ảnh mặt, vân tay, chỉ giữ dòng việc cần.
- Thay số CCCD, họ tên, địa chỉ, số điện thoại bằng mã, gửi AI, rồi đổi lại trên máy.
- Lỡ gửi rồi: xóa cuộc trò chuyện, tắt huấn luyện, và báo người phụ trách nếu đó là thẻ của người khác.
