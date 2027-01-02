---
title: "Ẩn banner, popup che trang web"
description: "Thứ gì che mất trang web thì bấm 1 cái là ẩn. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chế độ Hide Layer

Thứ gì che mất trang web thì bấm 1 cái là ẩn.

<div class="sm-media">
<video class="sm-demo" src="/media/hide-layer.vi.mp4" poster="/media/hide-layer-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Hide Layer" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=127s" data-video="GyLLji8nedw?start=127&amp;end=147">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + A`.
2. Trỏ vào thứ đang che. Khung đỏ hiện quanh nó. Bấm chuột là ẩn. Còn lớp nào che thì bấm tiếp.
3. Bấm `Esc` để dừng. Muốn hiện lại thì bấm `Ctrl + Shift + Alt + A`.

**Kết quả:** Thứ đó biến mất, bạn thấy phần nằm dưới.

**Dùng để:** ẩn thông báo che giữa trang trước khi chụp màn hình.

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + A` | bật / tắt chế độ Hide Layer, rồi bấm vào một lớp để ẩn nó |
| `Ctrl + Shift + Alt + A` | cho mọi lớp đã ẩn hiện lại (một bước hoàn tác) |
| `Ctrl + Z` | hoàn tác bước vừa rồi, kể cả một lần ẩn |
| `Esc` | rời chế độ Hide Layer |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một trang có thứ gì đó che phần bạn muốn đánh dấu.

### Từng bước

1. Nhấn `Alt + A` để bật chế độ Hide Layer. Phần tử dưới con trỏ có một khung đỏ với dấu X lớn.
2. Bấm để ẩn nó. Toast báo Số lớp đang ẩn: 1, và biểu tượng trên thanh công cụ hiện số lớp đang ẩn.
3. Đánh dấu phần bên dưới bằng chế độ đánh dấu bất kỳ.
4. Nhấn `Alt + A` lần nữa hoặc `Esc` để rời chế độ Hide Layer. Các lớp đã ẩn vẫn ẩn.
5. `Ctrl + Z` hoàn tác một lần ẩn như mọi bước marker khác, `Ctrl + Y` làm lại. `Ctrl + Shift + Alt + A` cho mọi lớp đã ẩn hiện lại cùng lúc.

### Ẩn ngay khi đang đánh dấu

- Trong chế độ Element (`Alt + Z`) hoặc Merge (`Alt + Q`), giữ `Alt`: sau một chút, bản xem trước chuyển sang đỏ. `Alt` + bấm là ẩn; bấm thường vẫn đánh dấu như cũ.
- Chọn nhầm phần tử? Vẫn giữ phím và lăn chuột lên để chuyển sang phần tử cha, lăn xuống để quay lại. Trang không cuộn trong lúc đó.
- Trong chế độ Hide Layer (`Alt + A`), lăn chuột chỉ chuyển phần tử cha khi bạn đang giữ `Alt` (hoặc phím ẩn bạn đã chọn); không giữ thì trang cuộn như thường.

### Thiết lập

- Options > `Hành vi đánh dấu` (Marking Behavior) > `Hide Layer`: `Ẩn trong Element và Merge` (Hide in Element and Merge) (bật / tắt), `Phím ẩn` (Hide modifier) (`Alt`, `Shift` hoặc `Ctrl`), `Lên khung cha` (Climb to parent) (`Lăn chuột` (Mouse wheel), `Mũi tên lên / xuống` (Arrow up / down), `Cộng / trừ` (Plus / minus) hoặc `Phím tắt tự chọn` (Custom shortcuts)) và `Thời gian chờ khi ẩn` (Hide preview delay) (mặc định 300 ms).
- Options > `Thông báo` (Notifications): `Toast khi ẩn` (Hide Layer toast) và `Số lớp ẩn trên icon` (Hidden count badge). Options > `Màu & Kiểu dáng` (Colors & Style): `Xem trước khi ẩn` (Hide preview).

### Mẹo

- Phần tử vẫn nằm trong trang và giữ chỗ của nó, nên bố cục và marker của bạn không dịch đi.
- Lớp đã ẩn vẫn ẩn ở chế độ Scan Image (`Alt + S`) và khi chụp ảnh trang.
- Xóa marker không làm lớp đã ẩn hiện lại. Tải lại trang thì mọi thứ hiện lại.

:::
