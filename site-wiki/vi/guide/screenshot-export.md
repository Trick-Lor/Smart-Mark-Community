---
title: "Chụp màn hình trang web kèm marker"
description: "Khoanh đỏ chỗ cần chỉ trên trang web, rồi lưu trang thành ảnh để gửi người khác. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chụp màn hình kèm marker

Khoanh đỏ chỗ cần chỉ trên trang web, rồi lưu trang thành ảnh để gửi người khác.

<div class="sm-media">
<video class="sm-demo" src="/media/screenshot-export.vi.mp4" poster="/media/screenshot-export-before.vi.jpg" width="1280" height="720" aria-label="Chụp màn hình kèm marker" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=496s" data-video="GyLLji8nedw?start=496&amp;end=522">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Z`, bấm vào chỗ cần chỉ. Khung đỏ hiện ra. Bấm `Esc`, khung vẫn còn.
2. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "xuất ảnh", bấm `Enter`.
3. Bấm `Ctrl + J` để xem file vừa tải. Bấm vào ảnh để mở.

**Kết quả:** 1 ảnh PNG của cả trang, có sẵn khung đỏ.

**Dùng để:** gửi ảnh chỗ lỗi cho người sửa, nhìn là biết ngay.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + S`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Xuất ảnh chụp kèm marker".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + S` * | tải về ảnh PNG của trang kèm các marker |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/screenshot-export.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "export screenshot".

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một trang có ít nhất một marker.

### Từng bước

1. Đánh dấu những gì bạn muốn chỉ ra.
2. Nhấn `Ctrl + Shift + Alt + S`.
3. Smart Mark chụp cả trang cùng các marker và tải về file `smart-mark-<site>-<date>.png`.
4. Một toast xác nhận đã tải, hoặc báo cho bạn khi không tạo được ảnh (Không chụp được).

### Mẹo

- Trang dài hơn cửa sổ được vẽ lại để làm ảnh: video hay trang nhúng của site khác sẽ bị thiếu. Crop (`Alt + C`) thì chụp đúng những gì đang có trên màn hình.
- Trang có kích thước dựng ảnh quá 30 000 px ở một cạnh, hoặc quá khoảng 67 triệu điểm ảnh, bị từ chối với toast Không chụp được.
- Vùng Redact luôn được che trong ảnh, dù đang ở chế độ nào.
- Toast và các khung nhãn của chế độ Scan Image không xuất hiện trong ảnh.
- Lớp bạn đã ẩn vẫn ẩn trong ảnh (xem Chế độ Hide Layer).
- Ảnh được tạo ngay trong trình duyệt của bạn. Không có gì được tải lên.

:::
