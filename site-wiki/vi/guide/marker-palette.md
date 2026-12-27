---
title: "Bảng màu marker"
description: "Đổi màu các marker kế tiếp bằng một phím hoặc một cú click: tám màu có sẵn có tên, cùng những màu tự chọn bạn dùng gần đây."
---

# Bảng màu marker

Đổi màu các marker kế tiếp bằng một phím hoặc một cú click: tám màu có sẵn có tên, cùng những màu tự chọn bạn dùng gần đây.

::: warning Phím tắt sẵn
1. Mở Options (`Ctrl + Alt + ,`) > `Phím tắt` (Keyboard Shortcuts).
2. Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. `Bật tất cả` (Turn all on) ở trên danh sách bật mọi phím cùng lúc.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/marker-palette.vi.png)

Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`.

Cần Smart Mark 1.1.0 trở lên.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/marker-palette-before.vi.jpg" alt="Bảng màu marker - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/marker-palette-after.vi.jpg" alt="Bảng màu marker - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/marker-palette.vi.mp4" poster="/media/marker-palette-before.vi.jpg" width="1280" height="720" aria-label="Bảng màu marker" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + P` | đổi sang màu marker có sẵn kế tiếp |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đã cài Smart Mark.

### Từng bước

1. Nhấn `Alt + P`. Màu marker chuyển sang màu có sẵn kế tiếp: `Đỏ` (Red) (mặc định), `Cam` (Orange), `Vàng` (Yellow), `Xanh lá` (Green), `Xanh dương` (Blue), `Tím` (Purple), `Hồng` (Pink), `Đen` (Black), rồi quay lại màu đầu. Một toast cho biết tên màu.
2. Một màu không có trong bảng (màu tự chọn) sẽ chuyển về `Đỏ` (Red) ở lần nhấn kế tiếp.
3. Đặt marker. Marker, nhãn, mũi tên và huy hiệu bước mới lấy màu này; marker đang có trên trang giữ màu cũ.
4. Thích dùng chuột? Options > `Màu & Kiểu dáng` (Colors & Style) > `Marker` có một hàng ô màu dưới bộ chọn màu, và popup có hàng giống vậy ở `Cấu hình marker` (Marker Configuration) > `Màu marker` (Marker color). Ô màu của màu hiện tại được làm nổi.

### Màu gần đây

- Khi bạn chốt một màu tự chọn trong bộ chọn màu ở Options, nó được thêm vào đầu một danh sách ngắn các màu gần đây (tối đa 5, không bao giờ là màu có sẵn).
- Màu gần đây hiện sau một vạch ngăn ở cả hai hàng ô màu, nên một cú click là lấy lại được.

### Mẹo

- Bảng màu đặt cùng thiết lập `Màu marker` (Marker color) với bộ chọn màu, nên Options, popup và profile của bạn luôn khớp nhau.
- Mỗi chế độ đánh dấu vẫn có thể có màu riêng: xem Màu marker.

:::
