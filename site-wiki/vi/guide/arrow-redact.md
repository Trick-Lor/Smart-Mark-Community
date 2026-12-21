---
title: "Chế độ Arrow và Redact"
description: "Chỉ vào một thứ bằng mũi tên, hoặc che nó bằng vùng làm mờ hay hộp đặc."
---

# Chế độ Arrow và Redact

Chỉ vào một thứ bằng mũi tên, hoặc che nó bằng vùng làm mờ hay hộp đặc. Cả hai vẽ bằng một lần kéo và là marker bình thường: hoàn tác, ô lưu và ảnh chụp màn hình đối xử với chúng như mọi marker khác.

::: info
Có từ Smart Mark 1.1.0. Nếu bản bạn đang cài cũ hơn, tính năng này sẽ đến trong lần cập nhật kế tiếp trên Chrome Web Store.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/arrow-redact-before.jpg" alt="Chế độ Arrow và Redact - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/arrow-redact-after.jpg" alt="Chế độ Arrow và Redact - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

![Chế độ Arrow và Redact](/media/arrow-redact.gif)

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + R` | bật / tắt chế độ Arrow (kéo để vẽ) |
| `Alt + B` | bật / tắt chế độ Redact (kéo để che) |
| `Ctrl + Shift + X` | bấm để xoá một mũi tên hay một vùng Redact |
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
5. Mũi tên lấy màu, độ dày và kiểu nét hiện tại của marker. `Đầu mũi tên` (Arrow head) trong Options > `Cấu hình marker` (Marker Configuration) quyết định đầu mũi tên: `Ở đầu cuối` (At the end) (mặc định), `Cả hai đầu` (Both ends) hoặc `Không (đường thẳng)` (None (line)). Mũi tên giữ nguyên kiểu lúc nó được vẽ.

### Che bằng Redact

1. Nhấn `Alt + B` để bật chế độ Redact. Một toast báo chế độ đã bật.
2. Kéo một hộp lên thứ cần che rồi thả. Kéo ngắn hơn 6 px thì không vẽ gì; `Esc` giữa lúc kéo bỏ nét đang kéo và thoát chế độ.
3. `Kiểu Redact` (Redact style) trong Options > `Cấu hình marker` (Marker Configuration): `Làm mờ` (Blur) (mặc định) hoặc `Hộp đặc` (Solid box). Vùng Redact giữ nguyên kiểu lúc nó được vẽ.
4. Trong mọi ảnh Smart Mark tạo ra (tải ảnh chụp, chép vào clipboard, Crop, xuất hướng dẫn), vùng Redact luôn được che, dù đang ở chế độ nào: vùng làm mờ được biến thành các khối thô rồi làm mờ, còn hộp đặc được tô phủ lên; cả hai được áp dụng trước khi vẽ khung marker, nhãn và huy hiệu.

### Redact không làm được gì

- Redact che những gì được nhìn thấy trên trang và trong ảnh xuất. Chữ gốc của trang vẫn nằm trong trang, bên dưới.
- Vì vậy hãy dùng nó để giữ một cái tên hay một con số khỏi lọt vào ảnh chụp, đừng coi nó là cách bảo vệ thông tin.

### Dùng như mọi marker

- `Ctrl + Z` hoàn tác, `Ctrl + Y` làm lại. `Ctrl + Shift + X`, rồi click, xoá một cái; `Ctrl + Shift + Alt + X` xoá mọi marker Free Draw, kể cả mũi tên và vùng Redact; `Ctrl + Shift + Alt + D` dọn sạch trang. Khi trên trang không có marker Free Draw, mũi tên hay vùng Redact nào, `Ctrl + Shift + X` và `Ctrl + Shift + Alt + X` không làm gì và được nhường cho trang.
- Ô lưu, profile và ảnh chụp màn hình đều có chúng.
- Mũi tên có thể mang nhãn (`Alt + L`); mũi tên và vùng Redact đều không nhận số bước.
- Di chuyển, đổi cỡ hoặc chỉnh hướng chúng trong chế độ Edit (xem Chế độ Edit: di chuyển và đổi cỡ).

:::
