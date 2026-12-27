---
title: "Xuất hướng dẫn từng bước"
description: "Biến một trang đã đánh dấu thành bài hướng dẫn nhỏ: một phím tải về file ZIP gồm hướng dẫn Markdown, ảnh cả trang và ảnh cận cảnh của từng bước đã đánh số."
---

# Xuất hướng dẫn từng bước

Biến một trang đã đánh dấu thành bài hướng dẫn nhỏ: một phím tải về file ZIP gồm hướng dẫn Markdown, ảnh cả trang và ảnh cận cảnh của từng bước đã đánh số.

::: warning Phím tắt sẵn
1. Mở Options (`Ctrl + Alt + ,`) > `Phím tắt` (Keyboard Shortcuts).
2. Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. `Bật tất cả` (Turn all on) ở trên danh sách bật mọi phím cùng lúc.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/guide-export.vi.png)

Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`.

Cần Smart Mark 1.1.0 trở lên.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/guide-export-before.vi.jpg" alt="Xuất hướng dẫn từng bước - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/guide-export-after.vi.jpg" alt="Xuất hướng dẫn từng bước - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/guide-export.vi.mp4" poster="/media/guide-export-before.vi.jpg" width="1280" height="720" aria-label="Xuất hướng dẫn từng bước" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + G` | tải hướng dẫn từng bước về thành file ZIP |
| `Alt + N` | bật / tắt đánh số bước |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Trang có marker, tốt nhất là đã đánh số và có nhãn hoặc ghi chú (xem Nhãn, ghi chú và số bước).

### Từng bước

1. Nhấn `Alt + N` để bật đánh số bước, rồi đánh dấu các thứ theo thứ tự bạn muốn người đọc làm theo.
2. Tùy chọn: viết một nhãn (`Alt + L`) và một ghi chú (`Alt + M`) lên từng marker.
3. Nhấn `Ctrl + Shift + Alt + G`.
4. Smart Mark tải về `smart-mark-guide-<site>-<date>.zip` và một toast báo đã lưu hướng dẫn.

### Trong file ZIP có gì

- `guide.md`: tiêu đề, địa chỉ trang bỏ phần query và hash, ngày, ảnh cả trang, các bước đã đánh số theo thứ tự (mỗi bước kèm nhãn, ảnh cận cảnh và ghi chú), rồi đến các marker không đánh số nhưng có nhãn hoặc ghi chú.
- `page.png`: trang kèm marker.
- `step-1.png`, `step-2.png` và tiếp theo: mỗi bước một ảnh cận cảnh, gồm marker cộng 60 px xung quanh.
- Chữ lấy từ trang và chữ bạn gõ được escape, nên không làm hỏng Markdown.

### Mẹo

- Khi trên trang chẳng có gì để viết (không số, không nhãn, không ghi chú), một toast báo cho bạn và không tải gì về.
- File ZIP được tạo ngay trong trình duyệt của bạn. Không có gì được tải lên.
- Trang có kích thước dựng ảnh quá 30 000 px ở một cạnh, hoặc quá khoảng 67 triệu điểm ảnh, bị từ chối với toast xuất ảnh chụp thất bại. Vùng Redact luôn được che trong các ảnh.
- Độ trễ khi chụp và chế độ Crop không áp dụng cho việc xuất hướng dẫn.

:::
