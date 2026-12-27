---
title: "Khi gõ chữ và tắt theo site"
description: "Smart Mark không cản đường bạn: phím tắt tạm nghỉ khi bạn đang gõ chữ, một phím chỉ bị giữ lại khi thật sự có việc để làm, và bạn có thể tắt extension trên những site bạn chọn."
---

# Khi gõ chữ và tắt theo site

Smart Mark không cản đường bạn: phím tắt tạm nghỉ khi bạn đang gõ chữ, một phím chỉ bị giữ lại khi thật sự có việc để làm, và bạn có thể tắt extension trên những site bạn chọn.

::: info
Có từ Smart Mark 1.1.0. Nếu bản bạn đang cài cũ hơn, tính năng này sẽ đến trong lần cập nhật kế tiếp trên Chrome Web Store.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/site-control-before.vi.jpg" alt="Khi gõ chữ và tắt theo site - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/site-control-after.vi.jpg" alt="Khi gõ chữ và tắt theo site - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/site-control.vi.mp4" poster="/media/site-control-before.vi.jpg" width="1280" height="720" aria-label="Khi gõ chữ và tắt theo site" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + ,` | mở popup (`Tắt trên trang này` (Disable on this site) nằm ở chân popup) |
| `Ctrl + Alt + ,` | mở trang Options (mục `Quyền theo trang` (Site Access)) |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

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
