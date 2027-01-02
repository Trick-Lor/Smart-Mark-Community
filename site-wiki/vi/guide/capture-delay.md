---
title: "Hẹn giờ chụp màn hình trang web"
description: "Chờ vài giây rồi mới chụp, để bạn kịp mở menu. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Độ trễ khi chụp

Chờ vài giây rồi mới chụp, để bạn kịp mở menu.

<div class="sm-media">
<video class="sm-demo" src="/media/capture-delay.vi.mp4" poster="/media/capture-delay-before.vi.jpg" width="1280" height="720" aria-label="Độ trễ khi chụp" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=523s" data-video="GyLLji8nedw?start=523&amp;end=575">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Ctrl + Alt + ,` để mở Options. Mở mục `Chụp & Xuất`, chọn `Độ trễ khi chụp` là `5 giây`.
2. Về lại trang. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "xuất ảnh", bấm `Enter`.
3. Mở menu trong lúc đếm ngược. Hết giờ là chụp. Bấm `Ctrl + J`, rồi bấm vào ảnh để mở.

**Kết quả:** Ảnh có cả menu đang mở.

**Dùng để:** chụp một menu tự đóng khi bạn bấm chỗ khác.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + S`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Xuất ảnh chụp kèm marker".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + S` * | tải ảnh về thành file PNG |
| `Esc` | hủy lần đếm ngược |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/crop-clipboard.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "export screenshot".

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Trang có ít nhất một marker.

### Chờ rồi mới chụp

- Options > `Chụp & Xuất` (Capture & Export) > `Độ trễ khi chụp` (Capture delay): `Tắt` (Off) (mặc định), `3 giây` (3 seconds), `5 giây` (5 seconds) hoặc `10 giây` (10 seconds).
- Độ trễ áp dụng cho việc tải ảnh về và chép vào clipboard. Chế độ Crop và xuất hướng dẫn không chờ.
- Một toast đếm ngược 3, 2, 1 rồi mới dựng ảnh. Dùng thời gian đó để mở một menu hoặc rê chuột lên thứ gì đó. `Esc` hủy (toast báo đã hủy chụp) và không lưu gì; tắt Smart Mark cho site đó cũng hủy lần đếm. Nhấn phím lần nữa trong lúc đếm chỉ hiện lại số đếm.
- Chép vào clipboard chạy được với độ trễ khoảng 3 giây. Từ 5 giây trở lên trình duyệt từ chối và ảnh được lưu thành file, trừ khi bạn click hoặc nhấn một phím trong lúc đếm ngược.

### Mẹo

- Trang dài hơn cửa sổ được vẽ lại từ một bản sao của trang. Menu chỉ mở khi rê chuột (CSS `:hover`) và video hay trang nhúng của site khác sẽ không có trong ảnh. Crop thì chụp đúng những gì trên màn hình, gồm cả video và trang nhúng.

:::
