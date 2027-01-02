---
title: "Làm mờ thông tin trên trang web"
description: "Kéo chuột lên thông tin riêng tư, chỗ đó bị làm mờ. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chế độ Redact

Kéo chuột lên thông tin riêng tư, chỗ đó bị làm mờ.

<div class="sm-media">
<video class="sm-demo" src="/media/redact-mode.vi.mp4" poster="/media/redact-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Redact" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=235s" data-video="GyLLji8nedw?start=235&amp;end=255">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "redact", bấm `Enter`.
2. Giữ chuột, kéo phủ lên chỗ cần che, rồi thả. Chỗ đó mờ đi.
3. Bấm `Esc` để dừng. Chỗ che vẫn còn.

**Kết quả:** Chỗ đó mờ ngay trên trang, ảnh chụp ra cũng mờ.

**Dùng để:** che cột email trước khi gửi ảnh cho người khác.

::: warning * Có phím nhanh hơn: `Alt + B`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Bật / tắt chế độ Redact".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + B` * | bật / tắt chế độ Redact (kéo để che) |
| `Ctrl + Shift + X` | bấm để xóa một vùng Redact |
| `Esc` | bỏ nét đang kéo và thoát chế độ |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/redact-mode.vi.png)

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Cài Smart Mark và ghim biểu tượng của nó.
- Mở một trang web bình thường.

### Che bằng Redact

1. Nhấn `Alt + B` để bật chế độ Redact. Một toast báo chế độ đã bật.
2. Kéo một hộp lên thứ cần che rồi thả. Kéo ngắn hơn 6 px thì không vẽ gì; `Esc` giữa lúc kéo bỏ nét đang kéo và thoát chế độ.
3. `Kiểu Redact` (Redact style) trong Options > `Nhãn & Chú thích` (Labels & Annotations): `Làm mờ` (Blur) (mặc định) hoặc `Hộp đặc` (Solid box). `Độ mờ vùng che` (Blur strength) ở cùng chỗ chỉnh độ mờ trên trang, từ 5 đến 100 px, mặc định 10; chữ to cần mờ hơn. Vùng Redact giữ nguyên kiểu và độ mờ lúc nó được vẽ.
4. Trong mọi ảnh Smart Mark tạo ra (tải ảnh chụp, chép vào clipboard, Crop, xuất hướng dẫn), vùng Redact luôn được che, dù đang ở chế độ nào: vùng làm mờ được biến thành các khối thô rồi làm mờ, còn hộp đặc được tô phủ lên; cả hai được áp dụng trước khi vẽ khung marker, nhãn và huy hiệu.

### Redact không làm được gì

- Redact che những gì được nhìn thấy trên trang và trong ảnh xuất. Chữ gốc của trang vẫn nằm trong trang, bên dưới.
- Vì vậy hãy dùng nó để giữ một cái tên hay một con số khỏi lọt vào ảnh chụp, đừng coi nó là cách bảo vệ thông tin.

### Dùng như mọi marker

- `Ctrl + Z` hoàn tác, `Ctrl + Y` làm lại. `Ctrl + Shift + X`, rồi click, xóa một cái; `Ctrl + Shift + Alt + X` xóa mọi marker Free Draw, kể cả mũi tên và vùng Redact; `Ctrl + Shift + Alt + D` dọn sạch trang. Khi trên trang không có marker Free Draw, mũi tên hay vùng Redact nào, `Ctrl + Shift + X` và `Ctrl + Shift + Alt + X` không làm gì và được nhường cho trang.
- Ô lưu, profile và ảnh chụp màn hình đều có vùng Redact.
- Vùng Redact không nhận số bước.
- Di chuyển hoặc đổi cỡ nó trong chế độ Edit (xem Chế độ Edit: di chuyển và đổi cỡ).

:::
