---
title: "Crop, clipboard và độ trễ khi chụp"
description: "Chụp trang kèm marker theo cách bạn cần: chép ảnh vào clipboard, cắt riêng một vùng, hoặc chờ vài giây trước để kịp mở một menu."
---

# Crop, clipboard và độ trễ khi chụp

Chụp trang kèm marker theo cách bạn cần: chép ảnh vào clipboard, cắt riêng một vùng, hoặc chờ vài giây trước để kịp mở một menu.

::: warning Phím tắt sẵn
1. Mở Options (`Ctrl + Alt + ,`) > `Phím tắt` (Keyboard Shortcuts).
2. Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. `Bật tất cả` (Turn all on) ở trên danh sách bật mọi phím cùng lúc.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/crop-clipboard.vi.png)

Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`.

Cần Smart Mark 1.1.0 trở lên.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/crop-clipboard-before.vi.jpg" alt="Crop, clipboard và độ trễ khi chụp - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/crop-clipboard-after.vi.jpg" alt="Crop, clipboard và độ trễ khi chụp - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/crop-clipboard.vi.mp4" poster="/media/crop-clipboard-before.vi.jpg" width="1280" height="720" aria-label="Crop, clipboard và độ trễ khi chụp" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + C` | chép ảnh trang kèm marker vào clipboard |
| `Alt + C` | bật / tắt chế độ Crop (kéo một hộp để chụp) |
| `Ctrl + Shift + Alt + S` | tải ảnh về thành file PNG |
| `Esc` | hủy lần đếm ngược |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Trang có ít nhất một marker.

### Chép vào clipboard

1. Đánh dấu những gì bạn muốn chỉ ra.
2. Nhấn `Ctrl + Shift + Alt + C`. Một toast báo đã chép ảnh. Với trang dài hơn cửa sổ, toast báo đang dựng trang hiện trước.
3. Dán ảnh vào chat, tài liệu hoặc báo lỗi.
4. `Ctrl + Shift + Alt + S` thì tải chính bức ảnh đó về thành file (xem Chụp màn hình kèm marker).

### Khi clipboard từ chối

- Trang hoặc trình duyệt có thể từ chối clipboard: trang không an toàn, chính sách của trang chặn nó, cửa sổ vừa mất focus, hoặc ảnh dựng quá lâu sau lần bạn nhấn phím.
- Khi đó Smart Mark lưu ảnh thành file và toast báo không chép được ở đây, đã lưu thành file. Hãy tìm trong thư mục tải về.

### Cắt một vùng với Crop

1. Nhấn `Alt + C` để bật chế độ Crop. Một toast báo chế độ đã bật.
2. Kéo một hộp lên phần bạn muốn rồi thả. Bạn thấy gì trong hộp thì ảnh đúng như vậy, kèm các marker của bạn và nét như trên màn hình.
3. Hộp nhỏ hơn 8 px ở một cạnh thì không xuất gì. Sau một lần chụp, chế độ tự tắt.
4. Ảnh đi đâu: Options > `Chụp & Xuất` (Capture & Export) > `Chế độ Crop lưu vào` (Crop mode saves to): `File` (mặc định, tải về một file `...-region.png`) hoặc `Clipboard`.

### Chờ rồi mới chụp

- Options > `Chụp & Xuất` (Capture & Export) > `Độ trễ khi chụp` (Capture delay): `Tắt` (Off) (mặc định), `3 giây` (3 seconds), `5 giây` (5 seconds) hoặc `10 giây` (10 seconds).
- Độ trễ áp dụng cho việc tải ảnh về và chép vào clipboard. Chế độ Crop và xuất hướng dẫn không chờ.
- Một toast đếm ngược 3, 2, 1 rồi mới dựng ảnh. Dùng thời gian đó để mở một menu hoặc rê chuột lên thứ gì đó. `Esc` hủy (toast báo đã hủy chụp) và không lưu gì; tắt Smart Mark cho site đó cũng hủy lần đếm. Nhấn phím lần nữa trong lúc đếm chỉ hiện lại số đếm.
- Chép vào clipboard chạy được với độ trễ khoảng 3 giây. Từ 5 giây trở lên trình duyệt từ chối và ảnh được lưu thành file, trừ khi bạn click hoặc nhấn một phím trong lúc đếm ngược.

### Mẹo

- Trang dài hơn cửa sổ được vẽ lại từ một bản sao của trang. Menu chỉ mở khi rê chuột (CSS `:hover`) và video hay trang nhúng của site khác sẽ không có trong ảnh. Crop thì chụp đúng những gì trên màn hình, gồm cả video và trang nhúng.
- Ảnh được tạo ngay trong trình duyệt của bạn và không có gì được tải lên.
- Trang có kích thước dựng ảnh quá 30 000 px ở một cạnh, hoặc quá khoảng 67 triệu điểm ảnh, thì không chụp được: toast báo xuất ảnh chụp thất bại.
- Vùng Redact luôn được che trong ảnh, dù đang ở chế độ nào.

:::
