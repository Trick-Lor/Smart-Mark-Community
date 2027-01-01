---
title: "Đánh số từng bước trên trang web"
description: "Khoanh đến đâu, khung đỏ tự có số 1, 2, 3 đến đó. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Số bước

Khoanh đến đâu, khung đỏ tự có số 1, 2, 3 đến đó.

<div class="sm-media">
<video class="sm-demo" src="/media/step-numbers.vi.mp4" poster="/media/step-numbers-before.vi.jpg" width="1280" height="720" aria-label="Số bước" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=q6xBF7BEt8I&amp;t=278s" data-video="q6xBF7BEt8I?start=278&amp;end=302">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "số bước", bấm `Enter`.
2. Bấm `Alt + Z`, rồi bấm lần lượt từng thứ. Số 1, 2, 3 hiện theo thứ tự.
3. Bấm `Esc` để dừng. Số vẫn còn. Muốn tắt đánh số thì làm lại bước 1.

**Kết quả:** Mỗi khung đỏ có một số.

**Dùng để:** chỉ người khác bấm theo từng bước để mua một cuốn sách.

::: warning * Có phím nhanh hơn: `Alt + N`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Bật / tắt số bước".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + N` * | bật / tắt đánh số bước |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/labels-notes-steps.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "step numbers".

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Trên trang có ít nhất một marker, ví dụ tạo bằng chế độ Element (`Alt + Z`).

### Đánh số marker thành các bước

1. Nhấn `Alt + N` để bật đánh số bước. Một toast báo đã bật. Việc này chỉ có hiệu lực trong lần tải trang này.
2. Đặt marker bằng bất kỳ chế độ nào. Mỗi marker mới nhận số kế tiếp trong một huy hiệu tròn ở góc trên bên trái.
3. Xóa một marker có số thì các số khép khoảng trống lại; hoàn tác thì mở khoảng trống ra.
4. Nhấn `Alt + N` lần nữa để tắt đánh số. Marker nạp từ một ô giữ nguyên số cũ và không được đánh số thêm khi nạp. Mũi tên và vùng Redact không bao giờ nhận số.

### Hình dạng và cỡ

- Options > `Nhãn & Chú thích` (Labels & Annotations): `Vị trí nhãn` (Label position) (`Phía trên` (Above), `Phía dưới` (Below) hoặc `Bên trong` (Inside)), `Cỡ chữ nhãn` (Label text size) (10-32 px) và `Cỡ huy hiệu bước` (Step badge size) (16-40 px).

### Mẹo

- Nhãn, ghi chú và số thuộc về marker: chúng được lưu trong ô và profile, và hoàn tác, làm lại, xóa tác động lên chúng cùng marker. Sửa một nhãn là một bước hoàn tác.

:::
