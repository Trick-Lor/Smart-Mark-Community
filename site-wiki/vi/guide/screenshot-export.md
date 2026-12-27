---
title: "Chụp màn hình kèm marker"
description: "Tải về một ảnh PNG của trang có vẽ sẵn các marker của bạn - sẵn sàng để dán vào báo cáo lỗi, tài liệu hay khung chat."
---

# Chụp màn hình kèm marker

Tải về một ảnh PNG của trang có vẽ sẵn các marker của bạn - sẵn sàng để dán vào báo cáo lỗi, tài liệu hay khung chat.

::: warning Phím tắt sẵn
1. Mở Options (`Ctrl + Alt + ,`) > `Phím tắt` (Keyboard Shortcuts).
2. Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. `Bật tất cả` (Turn all on) ở trên danh sách bật mọi phím cùng lúc.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/screenshot-export.vi.png)

Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`.

Cần Smart Mark 1.1.0 trở lên.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/screenshot-export-before.vi.jpg" alt="Chụp màn hình kèm marker - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/screenshot-export-after.vi.jpg" alt="Chụp màn hình kèm marker - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/screenshot-export.vi.mp4" poster="/media/screenshot-export-before.vi.jpg" width="1280" height="720" aria-label="Chụp màn hình kèm marker" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + S` | tải về ảnh PNG của trang kèm các marker |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một trang có ít nhất một marker.

### Từng bước

1. Đánh dấu những gì bạn muốn chỉ ra.
2. Nhấn `Ctrl + Shift + Alt + S`.
3. Smart Mark chụp cả trang cùng các marker và tải về file `smart-mark-<site>-<date>.png`.
4. Một toast xác nhận đã tải, hoặc báo cho bạn khi không tạo được ảnh (xuất ảnh chụp thất bại).

### Mẹo

- Trang dài hơn cửa sổ được vẽ lại để làm ảnh: video hay trang nhúng của site khác sẽ bị thiếu. Crop (`Alt + C`) thì chụp đúng những gì đang có trên màn hình.
- Trang có kích thước dựng ảnh quá 30 000 px ở một cạnh, hoặc quá khoảng 67 triệu điểm ảnh, bị từ chối với toast xuất ảnh chụp thất bại.
- Vùng Redact luôn được che trong ảnh, dù đang ở chế độ nào.
- Toast và các khung nhãn của chế độ Image không xuất hiện trong ảnh.
- Lớp bạn đã ẩn vẫn ẩn trong ảnh (xem Chế độ Hide Layer).
- Ảnh được tạo ngay trong trình duyệt của bạn. Không có gì được tải lên.

:::
