---
title: "Nhãn, ghi chú và số bước"
description: "Viết một nhãn ngắn lên marker, gắn thêm ghi chú dài hơn, và đánh số marker 1, 2, 3 để trang đọc như một danh sách các bước."
---

# Nhãn, ghi chú và số bước

Viết một nhãn ngắn lên marker, gắn thêm ghi chú dài hơn, và đánh số marker 1, 2, 3 để trang đọc như một danh sách các bước. Rất tiện cho báo lỗi và bài hướng dẫn.

::: warning Phím tắt sẵn
1. Mở Options (`Ctrl + Alt + ,`) > `Phím tắt` (Keyboard Shortcuts).
2. Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. `Bật tất cả` (Turn all on) ở trên danh sách bật mọi phím cùng lúc.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/labels-notes-steps.vi.png)

Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`.

Cần Smart Mark 1.1.0 trở lên.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/labels-notes-steps-before.vi.jpg" alt="Nhãn, ghi chú và số bước - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/labels-notes-steps-after.vi.jpg" alt="Nhãn, ghi chú và số bước - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/labels-notes-steps.vi.mp4" poster="/media/labels-notes-steps-before.vi.jpg" width="1280" height="720" aria-label="Nhãn, ghi chú và số bước" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + L` | viết nhãn lên marker đang trỏ (hoặc marker mới nhất) |
| `Alt + M` | viết ghi chú lên marker đang trỏ (hoặc marker mới nhất) |
| `Alt + N` | bật / tắt đánh số bước |
| `Esc` | bỏ nhãn hoặc ghi chú đang sửa |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Trên trang có ít nhất một marker, ví dụ tạo bằng chế độ Element (`Alt + Z`).

### Viết nhãn

1. Rê chuột lên một marker rồi nhấn `Alt + L`. Nếu con trỏ không nằm trên marker nào, Smart Mark dùng marker mới nhất. Một ô nhập một dòng hiện ra ở chỗ nhãn sẽ nằm.
2. Gõ tối đa 80 ký tự.
3. Nhấn `Enter` hoặc click ra ngoài trang, kể cả khi một chế độ đánh dấu đang bật, để giữ chữ. `Esc` bỏ phần đang sửa. Giữ lại một nhãn rỗng thì nhãn bị xóa.
4. Khi ô nhập đang có focus, không phím tắt Smart Mark nào chạy và trang không nhận phím nào của bạn.
5. Khi trên trang chưa có marker nào, `Alt + L` vẫn dành cho trang như bình thường.

### Thêm ghi chú

1. Rê chuột lên một marker rồi nhấn `Alt + M`. Một ô văn bản mở ra dưới góc trên bên phải của marker.
2. Gõ tối đa 500 ký tự. `Enter` xuống dòng; `Ctrl + Enter` hoặc click ra ngoài để giữ ghi chú; `Esc` bỏ phần đang sửa. Giữ lại một ghi chú rỗng thì ghi chú bị xóa.
3. Marker có ghi chú hiện một huy hiệu tròn nhỏ ở góc trên bên phải. Rê chuột lên huy hiệu để đọc ghi chú, click để sửa.
4. Ghi chú không được vẽ vào ảnh chụp màn hình; nó đi vào bản xuất hướng dẫn (xem Xuất hướng dẫn từng bước).

### Đánh số marker thành các bước

1. Nhấn `Alt + N` để bật đánh số bước. Một toast báo đã bật. Việc này chỉ có hiệu lực trong lần tải trang này.
2. Đặt marker bằng bất kỳ chế độ nào. Mỗi marker mới nhận số kế tiếp trong một huy hiệu tròn ở góc trên bên trái.
3. Xóa một marker có số thì các số khép khoảng trống lại; hoàn tác thì mở khoảng trống ra.
4. Nhấn `Alt + N` lần nữa để tắt đánh số. Marker nạp từ một ô giữ nguyên số cũ và không được đánh số thêm khi nạp. Mũi tên và vùng Redact không bao giờ nhận số.

### Hình dạng và cỡ

- Options > `Nhãn & Chú thích` (Labels & Annotations): `Vị trí nhãn` (Label position) (`Phía trên` (Above), `Phía dưới` (Below) hoặc `Bên trong` (Inside)), `Cỡ chữ nhãn` (Label text size) (10-32 px) và `Cỡ huy hiệu bước` (Step badge size) (16-40 px).
- Nhãn giữ nguyên vị trí và cỡ chữ lúc nó được viết.
- Hộp nhãn dùng màu của chính marker, chữ đen hoặc trắng cho dễ đọc.

### Mẹo

- Nhãn, ghi chú và số thuộc về marker: chúng được lưu trong ô và profile, và hoàn tác, làm lại, xóa tác động lên chúng cùng marker. Sửa một nhãn là một bước hoàn tác.
- Nhãn và số được vẽ vào ảnh chụp màn hình; ghi chú thì không.
- Đổi màu marker bằng `Alt + P` (xem Bảng màu marker): nhãn và huy hiệu bước mới sẽ lấy màu đó.

:::
