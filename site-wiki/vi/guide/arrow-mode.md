---
title: "Vẽ mũi tên lên trang web"
description: "Kéo chuột để vẽ mũi tên chỉ vào đúng chỗ trên trang web. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chế độ Arrow

Kéo chuột để vẽ mũi tên chỉ vào đúng chỗ trên trang web.

<div class="sm-media">
<video class="sm-demo" src="/media/arrow-mode.vi.mp4" poster="/media/arrow-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Arrow" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=215s" data-video="GyLLji8nedw?start=215&amp;end=234">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "arrow", bấm `Enter`.
2. Giữ chuột ở chỗ bắt đầu, kéo tới chỗ cần chỉ, rồi thả. Mũi tên hiện ra.
3. Bấm `Esc` để dừng. Mũi tên vẫn còn.

**Kết quả:** Mũi tên nằm trên trang, chỉ đúng chỗ.

**Dùng để:** chỉ một nơi trên ảnh Trái Đất.

::: warning * Có phím nhanh hơn: `Alt + R`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Bật / tắt chế độ Arrow".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + R` * | bật / tắt chế độ Arrow (kéo để vẽ) |
| `Ctrl + Shift + X` | bấm để xóa một mũi tên |
| `Esc` | bỏ nét đang kéo và thoát chế độ |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/arrow-mode.vi.png)

Cần Smart Mark 1.1.0 trở lên.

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
