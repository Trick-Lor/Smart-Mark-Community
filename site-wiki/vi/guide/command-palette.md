---
title: "Tìm mọi lệnh bằng Alt+Y"
description: "Quên phím thì gõ tên lệnh, Smart Mark làm ngay. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Tìm lệnh

Quên phím thì gõ tên lệnh, Smart Mark làm ngay.

<div class="sm-media">
<video class="sm-demo" src="/media/command-palette.vi.mp4" poster="/media/command-palette-before.vi.jpg" width="1280" height="720" aria-label="Tìm lệnh" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=q6xBF7BEt8I&amp;t=1256s" data-video="q6xBF7BEt8I?start=1256&amp;end=1279">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Y`. Ô tìm lệnh hiện ra.
2. Gõ tên lệnh, chỉ cần một phần. Ví dụ gõ "Free Draw".
3. Bấm `Enter` để chạy. Với Free Draw thì giờ kéo chuột để vẽ khung, xong bấm `Esc`.

**Kết quả:** Lệnh chạy ngay, không cần nhớ phím.

**Dùng để:** vẽ khung khi quên phím `Alt + X`.

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + Y` | mở hoặc đóng bảng lệnh |
| `Enter` | chạy lệnh đang chọn |
| `Esc` | đóng bảng lệnh mà không chạy |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Mở một trang web bình thường.

### Từng bước

1. Nhấn `Alt + Y`. Một ô tìm kiếm mở ra gần đầu trang.
2. Gõ một phần tên hoặc nhóm của lệnh, hoặc một tổ hợp phím như `alt+z`. Tên lệnh hiện theo ngôn ngữ Smart Mark của bạn.
3. Di chuyển bằng phím mũi tên và nhấn `Enter` để chạy lệnh, hoặc click vào một hàng. Hộp tự đóng.
4. `Esc`, click ra ngoài hộp, hoặc `Alt + Y` lần nữa sẽ đóng hộp mà không chạy gì. Khi không có gì khớp, hộp báo không có lệnh nào khớp.

### Danh sách hiện gì

- Mọi lệnh dùng được trên trang, kèm nhóm và phím hiện tại của nó. Lệnh không có phím cũng nằm trong danh sách; đây là cách dễ nhất để chạy Lưu thành quy tắc tự đánh dấu, Quên marker đã lưu và Bỏ các bước đã ghi.
- Khi ô tìm còn trống, năm lệnh bạn chạy gần nhất từ bảng lệnh hiện trước, dưới `Vừa dùng` (Recently used); phần còn lại nằm dưới `Lệnh khác` (Other commands). Lệnh mới nhất được chọn sẵn, nên `Alt + Y` rồi `Enter` là chạy lại nó. Lệnh bạn chạy bằng phím tắt không được thêm vào.
- Lệnh chưa chạy được lúc này bị làm xám kèm lý do (chưa có gì để hoàn tác, trang chưa có marker, chưa ghi bước nào, và tương tự). Phím mũi tên bỏ qua nó.
- 20 hàng của ô lưu chỉ hiện khi chữ bạn gõ khớp với chúng.
- Không có trong danh sách: phím mở popup (của Chrome), `Esc`, chính bảng lệnh, và những lệnh cần vị trí con trỏ để nhắm, như đánh dấu phần tử đang rê chuột.

### Cần biết

- Khi hộp đang mở, nó nhận mọi phím và click: trang không thấy phím nào bạn gõ, và click vào một hàng, hay cú click thứ hai của một lần double click lên hàng đó, không bao giờ đánh dấu hay ẩn thứ nằm bên dưới. Chế độ hiện tại vẫn bật.
- Một lệnh chạy từ bảng lệnh đi qua cùng các bước kiểm tra như phím của nó. Site bạn đã tắt vẫn tắt, nhưng phím tắt bạn đã tắt trong Options vẫn chạy được từ bảng lệnh.
- Nhãn, ghi chú, chép locator và ảnh chuẩn dùng vị trí con trỏ từ trước khi hộp mở.
- Bảng lệnh lấy màu theo theme Smart Mark của bạn. Danh sách lệnh vừa dùng chỉ lưu trên máy này: chỉ tên lệnh, không có gì về trang web. Cửa sổ ẩn danh không thêm gì vào danh sách.

:::
