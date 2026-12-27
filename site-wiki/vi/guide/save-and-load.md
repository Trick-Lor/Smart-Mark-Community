---
title: "Lưu và nạp bố cục"
description: "Lưu các marker trên một trang vào một ô có số, rồi khôi phục bất cứ lúc nào - tổng cộng 10 ô dùng chung cho mọi trang."
---

# Lưu và nạp bố cục

Lưu các marker trên một trang vào một ô có số, rồi khôi phục bất cứ lúc nào - tổng cộng 10 ô dùng chung cho mọi trang. Rất hợp cho checklist review dùng lại hoặc khi quay lại trang sau.

<div class="sm-before-after">
  <figure>
    <img src="/media/save-and-load-before.vi.jpg" alt="Lưu và nạp bố cục - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/save-and-load-after.vi.jpg" alt="Lưu và nạp bố cục - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/save-and-load.vi.mp4" poster="/media/save-and-load-before.vi.jpg" width="1280" height="720" aria-label="Lưu và nạp bố cục" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + 0-9` | lưu marker hiện tại vào ô N |
| `Alt + 0-9` | nạp marker từ ô N (thay thế hiện tại) |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đặt vài marker lên trang trước.

### Từng bước

1. Nhấn `Ctrl + Shift + Alt + 0-9` để lưu các marker hiện tại vào ô 0 tới 9.
2. Tải lại trang hoặc quay lại sau.
3. Nhấn `Alt + 0-9` để nạp lại marker từ ô đó (thay thế các marker hiện có). Việc nạp là một bước hoàn tác: `Ctrl + Z` gỡ các marker vừa nạp, và `Ctrl + Z` lần thứ hai đưa lại các marker mà chúng đã thay thế.
4. Popup tô sáng những ô đang có dữ liệu.
5. Khi trên trang chưa có marker nào, việc lưu không làm gì: một toast báo trang chưa có marker, và ô giữ nguyên dữ liệu cũ.

### Quản lý ô lưu

- Options > `Ô lưu marker` (Marker Slots): dấu x trên một ô xóa ô đó; `Xóa mọi ô` (Delete all slots) xóa mọi ô sau khi bạn xác nhận.
- `Xác nhận ghi đè` (Confirm overwrite): khi bật, lưu vào ô đã có marker phải nhấn lần hai trong vòng 3 giây; lần nhấn đầu chỉ hiện toast.
- `Số ô hiện` (Slots shown) (1-10) đặt số ô hiện trong popup và Options. Ô bị ẩn vẫn giữ phím tắt và dữ liệu.

### Khi nào marker mất

- Marker chưa lưu sẽ mất khi bạn tải lại trang hoặc rời trang. Hãy lưu vào ô trước.
- Cuộn trang hay trang thay đổi không làm marker dịch đi hay mất; chỉ Clear, hoàn tác hoặc tải lại mới xóa nó.
- Một ô nạp được trên mọi trang. Nếu ô được lưu ở trang khác, một toast cho biết trang đó.

### Mẹo

- Phím số trên bàn phím số (numpad) cũng dùng được cho phím tắt ô lưu.
- Ô lưu nằm trong bộ nhớ riêng của Chrome. Nếu bật đồng bộ Chrome, chính Chrome chép chúng sang các trình duyệt bạn đã đăng nhập; Smart Mark tự nó không gửi đi đâu.

:::
