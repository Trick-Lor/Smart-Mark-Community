---
title: "Tạo hướng dẫn từng bước từ trang web"
description: "Khoanh từng bước, Smart Mark ghép thành bài hướng dẫn có hình. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Xuất hướng dẫn từng bước

Khoanh từng bước, Smart Mark ghép thành bài hướng dẫn có hình.

<div class="sm-media">
<video class="sm-demo" src="/media/guide-export.vi.mp4" poster="/media/guide-export-before.vi.jpg" width="1280" height="720" aria-label="Xuất hướng dẫn từng bước" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=638s" data-video="GyLLji8nedw?start=638&amp;end=670">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "số bước", bấm `Enter`. Rồi bấm `Alt + Z`, bấm lần lượt từng thứ, bấm `Esc`.
2. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "xuất hướng dẫn", bấm `Enter`. File ZIP tự tải về.
3. Bấm `Ctrl + J`, mở file ZIP, bấm giải nén. Mở `guide.md` bằng [VS Code](https://code.visualstudio.com/), một phần mềm miễn phí, rồi bấm `Ctrl + Shift + V` để thấy hình.

**Kết quả:** 1 bài hướng dẫn, bước nào cũng có hình.

**Dùng để:** chỉ người khác cách đặt mua sách.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + G`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Xuất hướng dẫn từng bước".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + G` * | tải hướng dẫn từng bước về thành file ZIP |
| `Alt + N` * | bật / tắt đánh số bước |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/guide-export.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "step numbers", "step-by-step guide".

Cần Smart Mark 1.1.0 trở lên.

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

- Khi trên trang chẳng có gì để viết (không số, không nhãn, không ghi chú), một toast báo Chưa có gì để xuất và không tải gì về.
- File ZIP được tạo ngay trong trình duyệt của bạn. Không có gì được tải lên.
- Trang có kích thước dựng ảnh quá 30 000 px ở một cạnh, hoặc quá khoảng 67 triệu điểm ảnh, bị từ chối với toast Không chụp được. Vùng Redact luôn được che trong các ảnh.
- Độ trễ khi chụp và chế độ Crop không áp dụng cho việc xuất hướng dẫn.

:::
