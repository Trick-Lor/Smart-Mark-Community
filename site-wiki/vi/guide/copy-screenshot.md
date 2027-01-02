---
title: "Copy ảnh chụp trang web"
description: "Chụp trang có khung đỏ, rồi dán thẳng vào chat, tài liệu hay bảng vẽ. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chép ảnh chụp kèm marker

Chụp trang có khung đỏ, rồi dán thẳng vào chat, tài liệu hay bảng vẽ.

<div class="sm-media">
<video class="sm-demo" src="/media/copy-screenshot.vi.mp4" poster="/media/copy-screenshot-before.vi.jpg" width="1280" height="720" aria-label="Chép ảnh chụp kèm marker" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=576s" data-video="GyLLji8nedw?start=576&amp;end=612">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Z`, bấm vào chỗ cần chỉ, bấm `Esc`.
2. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "chép ảnh", bấm `Enter`.
3. Sang chỗ cần dán, bấm `Ctrl + V`. Ảnh hiện ra.

**Kết quả:** Ảnh nằm ngay chỗ bạn dán, không phải tìm file.

**Dùng để:** gửi nhanh ảnh chỗ sai vào nhóm chat.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + C`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Chép ảnh chụp kèm marker".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + C` * | chép ảnh trang kèm marker vào clipboard |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/crop-clipboard.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "copy screenshot".

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Trang có ít nhất một marker.

### Chép vào clipboard

1. Đánh dấu những gì bạn muốn chỉ ra.
2. Nhấn `Ctrl + Shift + Alt + C`. Một toast báo đã chép ảnh. Với trang dài hơn cửa sổ, toast Đang chụp trang hiện trước.
3. Dán ảnh vào chat, tài liệu hoặc báo lỗi.
4. `Ctrl + Shift + Alt + S` thì tải chính bức ảnh đó về thành file (xem Chụp màn hình kèm marker).

### Khi clipboard từ chối

- Trang hoặc trình duyệt có thể từ chối clipboard: trang không an toàn, chính sách của trang chặn nó, cửa sổ vừa mất focus, hoặc ảnh dựng quá lâu sau lần bạn nhấn phím.
- Khi đó Smart Mark lưu ảnh thành file và toast báo Đã lưu thành file. Hãy tìm trong thư mục tải về.

### Mẹo

- Trang dài hơn cửa sổ được vẽ lại từ một bản sao của trang. Menu chỉ mở khi rê chuột (CSS `:hover`) và video hay trang nhúng của site khác sẽ không có trong ảnh. Crop thì chụp đúng những gì trên màn hình, gồm cả video và trang nhúng.
- Ảnh được tạo ngay trong trình duyệt của bạn và không có gì được tải lên.
- Trang có kích thước dựng ảnh quá 30 000 px ở một cạnh, hoặc quá khoảng 67 triệu điểm ảnh, thì không chụp được: toast báo Không chụp được.
- Vùng Redact luôn được che trong ảnh, dù đang ở chế độ nào.

:::
