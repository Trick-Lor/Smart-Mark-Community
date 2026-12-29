---
title: "Tắt Smart Mark trên trang web bạn chọn"
description: "Trang web nào có phím trùng thì tắt Smart Mark ở riêng trang đó. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Quyền theo trang

Trang web nào có phím trùng thì tắt Smart Mark ở riêng trang đó.

<div class="sm-media">
<video class="sm-demo" src="/media/site-control.vi.mp4" poster="/media/site-control-before.vi.jpg" width="1280" height="720" aria-label="Quyền theo trang" muted loop playsinline controls preload="none"></video>
</div>

## Cách dùng

1. Bấm `Ctrl + Alt + ,` để mở Options, mở mục `Quyền theo trang`.
2. Gõ tên miền của trang, ví dụ `excalidraw.com`, bấm `Thêm`.
3. Quay lại trang web đó. Các phím chạy như khi chưa cài Smart Mark.

**Kết quả:** Smart Mark tắt ở trang đó, trang khác vẫn dùng bình thường.

**Dùng để:** tắt trên bảng vẽ Excalidraw, nơi `Alt + Z` là phím ẩn các nút.

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + ,` | mở popup (`Tắt trên trang này` (Disable on this site) nằm ở chân popup) |
| `Ctrl + Alt + ,` | mở trang Options (mục `Quyền theo trang` (Site Access)) |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.

### Khi bạn đang gõ chữ

- Khi con trỏ nằm trong ô nhập, vùng văn bản hay trình soạn thảo, mọi phím tắt của Smart Mark được nhường cho trang. `Ctrl + Z` hoàn tác chữ bạn gõ như bình thường.
- `Esc` vẫn thoát chế độ đánh dấu.

### Chỉ khi có việc để làm

- `Ctrl + Z` và `Ctrl + Y` chỉ bị giữ lại khi có lịch sử marker để hoàn tác hoặc làm lại.
- Các phím xóa tất cả chỉ bị giữ lại khi trang có marker tương ứng.
- Các phím vào chế độ xóa (`Ctrl + Shift + D`, `Ctrl + Shift + Z`, `Ctrl + Shift + X`) cũng vậy (khi chế độ xóa đó đã bật thì chúng vẫn được giữ để thoát), và `Shift + X` chỉ có tác dụng khi Free Draw đang bật. Trong bảng lệnh, các lệnh vào chế độ xóa bị làm xám kèm lý do; `Shift + X` không có trong bảng lệnh.
- Ngoài ra trang nhận phím như bình thường và không có toast nào hiện lên.

### Tắt Smart Mark trên một site

1. Mở popup và dùng `Tắt trên trang này` (Disable on this site) ở chân popup, hoặc
2. mở trang Options, mở rộng mục `Quyền theo trang` (Site Access), gõ tên miền rồi nhấn `Thêm` (Add). Xóa một site cũng ở danh sách đó.
3. Trên site có trong danh sách và các tên miền con của nó, mọi phím tắt đều tắt. Marker đã có trên trang vẫn hiển thị, và thay đổi áp dụng không cần tải lại.

### Tắt riêng một phím tắt

- Trong Options > `Phím tắt` (Keyboard Shortcuts), bỏ chọn ô của một phím tắt để tắt riêng phím đó. Tổ hợp phím của nó vẫn được giữ để dùng sau và hiện bị gạch ngang.

:::
