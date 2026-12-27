---
title: "Chế độ Arrow"
description: "Chỉ vào một thứ bằng mũi tên: kéo một lần từ điểm đầu tới đầu mũi tên."
---

# Chế độ Arrow

Chỉ vào một thứ bằng mũi tên: kéo một lần từ điểm đầu tới đầu mũi tên. Mũi tên là marker bình thường, nên hoàn tác, ô lưu và ảnh chụp màn hình đối xử với nó như mọi marker khác.

::: warning Phím tắt sẵn
1. Mở Options (`Ctrl + Alt + ,`) > `Phím tắt` (Keyboard Shortcuts).
2. Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. `Bật tất cả` (Turn all on) ở trên danh sách bật mọi phím cùng lúc.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/arrow-mode.vi.png)

Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`.

Cần Smart Mark 1.1.0 trở lên.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/arrow-mode-before.vi.jpg" alt="Chế độ Arrow - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/arrow-mode-after.vi.jpg" alt="Chế độ Arrow - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/arrow-mode.vi.mp4" poster="/media/arrow-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Arrow" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + R` | bật / tắt chế độ Arrow (kéo để vẽ) |
| `Ctrl + Shift + X` | bấm để xóa một mũi tên |
| `Esc` | bỏ nét đang kéo và thoát chế độ |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Cài Smart Mark và ghim biểu tượng của nó.
- Mở một trang web bình thường.

### Vẽ mũi tên

1. Nhấn `Alt + R` để bật chế độ Arrow. Một toast báo chế độ đã bật.
2. Nhấn chuột ở điểm mũi tên bắt đầu, kéo, rồi thả ở nơi đầu mũi tên cần tới. Lúc kéo bạn thấy mũi tên đúng như sẽ vẽ.
3. Kéo ngắn hơn 8 px thì không vẽ gì. `Esc` giữa lúc kéo bỏ nét đang kéo và thoát chế độ.
4. Trang không nhận các lần nhấn chuột này khi chế độ đang bật.
5. Mũi tên lấy màu, độ dày và kiểu nét hiện tại của marker. `Đầu mũi tên` (Arrow head) trong Options > `Nhãn & Chú thích` (Labels & Annotations) quyết định đầu mũi tên: `Ở đầu cuối` (At the end) (mặc định), `Cả hai đầu` (Both ends) hoặc `Không (đường thẳng)` (None (line)). Mũi tên giữ nguyên kiểu lúc nó được vẽ.

### Dùng như mọi marker

- `Ctrl + Z` hoàn tác, `Ctrl + Y` làm lại. `Ctrl + Shift + X`, rồi click, xóa một cái; `Ctrl + Shift + Alt + X` xóa mọi marker Free Draw, kể cả mũi tên và vùng Redact; `Ctrl + Shift + Alt + D` dọn sạch trang. Khi trên trang không có marker Free Draw, mũi tên hay vùng Redact nào, `Ctrl + Shift + X` và `Ctrl + Shift + Alt + X` không làm gì và được nhường cho trang.
- Ô lưu, profile và ảnh chụp màn hình đều có mũi tên.
- Mũi tên có thể mang nhãn (`Alt + L`); nó không nhận số bước.
- Di chuyển, đổi cỡ hoặc chỉnh hướng nó trong chế độ Edit (xem Chế độ Edit: di chuyển và đổi cỡ).

:::
