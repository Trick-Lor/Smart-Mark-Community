---
title: "Save marker trên trang web"
description: "Lưu các khung đỏ đang có trên trang, lần sau mở ra dùng tiếp. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Lưu bố cục

Lưu các khung đỏ đang có trên trang, lần sau mở ra dùng tiếp.

<div class="sm-media">
<video class="sm-demo" src="/media/save-layout.vi.mp4" poster="/media/save-layout-before.vi.jpg" width="1280" height="720" aria-label="Lưu bố cục" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=q6xBF7BEt8I&amp;t=984s" data-video="q6xBF7BEt8I?start=984&amp;end=1020">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Z`, bấm vào từng chỗ cần khoanh, bấm `Esc`. Rồi bấm `Ctrl + Shift + Alt + 1` để lưu vào ô số 1.
2. Muốn xem các ô đã lưu thì bấm `Ctrl + Alt + ,`, mở mục `Ô lưu marker`.
3. Bộ khung khác thì dùng số khác, từ `0` đến `9`. Lần sau lấy ra bằng [Nạp bố cục](/vi/guide/load-layout).

**Kết quả:** Đóng trang rồi các khung vẫn còn trong ô.

**Dùng để:** chuẩn bị sẵn các khung trước buổi trình bày.

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + 0-9` | lưu marker hiện tại vào ô N |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

### Trước khi bắt đầu

- Đặt vài marker lên trang trước.

### Từng bước

1. Nhấn `Ctrl + Shift + Alt + 0-9` để lưu các marker hiện tại vào ô 0 tới 9.
2. Popup tô sáng những ô đang có dữ liệu.
3. Khi trên trang chưa có marker nào, việc lưu không làm gì: một toast báo trang chưa có marker, và ô giữ nguyên dữ liệu cũ.

### Quản lý ô lưu

- Options > `Ô lưu marker` (Marker Slots): dấu x trên một ô xóa ô đó; `Xóa mọi ô` (Delete all slots) xóa mọi ô sau khi bạn xác nhận.
- `Xác nhận ghi đè` (Confirm overwrite) (tắt sẵn): khi bật, lưu vào ô đã có marker phải nhấn lần hai trong vòng 3 giây; lần nhấn đầu chỉ hỏi lại. Tắt đi thì ghi đè ngay.
- `Số ô hiện` (Slots shown) (1-10) đặt số ô hiện trong popup và Options. Ô bị ẩn vẫn giữ phím tắt và dữ liệu.

### Mẹo

- Phím số trên bàn phím số (numpad) cũng dùng được cho phím tắt ô lưu.
- Ô lưu ở lại máy này, trong bộ nhớ riêng của Chrome. Smart Mark không gửi đi đâu.

:::
