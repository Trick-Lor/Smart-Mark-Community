---
title: "Chụp một vùng trang web"
description: "Kéo một khung, chỉ phần trong khung được chụp. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chế độ Crop

Kéo một khung, chỉ phần trong khung được chụp.

<div class="sm-media">
<video class="sm-demo" src="/media/crop-mode.vi.mp4" poster="/media/crop-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Crop" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=613s" data-video="GyLLji8nedw?start=613&amp;end=637">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "crop", bấm `Enter`.
2. Giữ chuột, kéo quanh phần cần chụp, rồi thả. Ảnh tự tải về.
3. Bấm `Ctrl + J` để xem file vừa tải. Bấm vào ảnh để mở.

**Kết quả:** 1 ảnh PNG chỉ có phần bạn chọn.

**Dùng để:** lấy riêng tấm hình con chim trong một bài viết.

::: warning * Có phím nhanh hơn: `Alt + C`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Bật / tắt chế độ Crop".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + C` * | bật / tắt chế độ Crop (kéo một hộp để chụp) |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/crop-clipboard.vi.png)

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Trang có ít nhất một marker.

### Cắt một vùng với Crop

1. Nhấn `Alt + C` để bật chế độ Crop. Một toast báo chế độ đã bật.
2. Kéo một hộp lên phần bạn muốn rồi thả. Bạn thấy gì trong hộp thì ảnh đúng như vậy, kèm các marker của bạn và nét như trên màn hình.
3. Hộp nhỏ hơn 8 px ở một cạnh thì không xuất gì. Sau một lần chụp, chế độ tự tắt.
4. Ảnh đi đâu: Options > `Chụp & Xuất` (Capture & Export) > `Chế độ Crop lưu vào` (Crop mode saves to): `File` (mặc định, tải về một file `...-region.png`) hoặc `Clipboard`.

### Mẹo

- Trang dài hơn cửa sổ được vẽ lại từ một bản sao của trang. Menu chỉ mở khi rê chuột (CSS `:hover`) và video hay trang nhúng của site khác sẽ không có trong ảnh. Crop thì chụp đúng những gì trên màn hình, gồm cả video và trang nhúng.
- Ảnh được tạo ngay trong trình duyệt của bạn và không có gì được tải lên.
- Vùng Redact luôn được che trong ảnh, dù đang ở chế độ nào.

:::
