---
title: "Xem trang web có gì đổi"
description: "So trang bây giờ với ảnh đã lưu, chỗ nào đổi thì được tô hồng. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# So sánh trực quan

So trang bây giờ với ảnh đã lưu, chỗ nào đổi thì được tô hồng.

<div class="sm-media">
<video class="sm-demo" src="/media/visual-compare.vi.mp4" poster="/media/visual-compare-before.vi.jpg" width="1280" height="720" aria-label="So sánh trực quan" muted loop playsinline controls preload="none"></video>
</div>

## Cách dùng

1. Lưu ảnh trước bằng [Lưu ảnh chuẩn cho vùng của một marker](/vi/guide/save-baseline).
2. Khi trang đã đổi, trỏ chuột vào khung đỏ đó. Nếu đã tải lại trang thì khoanh lại trước: bấm `Alt + Z`, bấm vào đúng chỗ cũ, bấm `Esc`.
3. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "so sánh", bấm `Enter`. Chỗ đổi được tô hồng.

**Kết quả:** Thấy ngay chỗ nào đổi, kèm số phần trăm.

**Dùng để:** sửa trang xong, xem có chỗ nào đổi ngoài ý muốn.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + V`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "So sánh vùng của một marker với ảnh chuẩn của nó".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + V` * | so vùng với ảnh chuẩn của nó |
| `Esc` | gỡ lớp tô màu của một lần so sánh |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/visual-compare.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "compare a marker".

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một marker trên vùng bạn muốn theo dõi, tốt nhất là marker Element.

### Từng bước

1. Về sau, trên cùng trang đó, rê chuột lên marker rồi nhấn `Ctrl + Shift + Alt + V`.
2. Một toast cho kết quả: không thay đổi; thay đổi kèm tỉ lệ vùng và số khu vực đã đổi; kích thước đã đổi kèm kích thước cũ và mới; hoặc marker chưa có ảnh chuẩn, hãy lưu một ảnh trước.
3. Khi có thay đổi, một lớp cho chuột đi xuyên qua tô màu các điểm ảnh đã đổi và vẽ một khung quanh mỗi khu vực đã đổi. Nhấn `Esc` để gỡ lớp này; xóa một marker hoặc xóa tất cả marker cũng gỡ lớp này.

### Đọc kỹ trước khi tin

- Ảnh chuẩn chỉ có giá trị trên cùng một máy, cùng phông chữ, cùng mức zoom và cùng cỡ cửa sổ. So sánh trên máy khác hoặc ở mức zoom khác, bạn sẽ thấy những khác biệt không phải thay đổi thật; Smart Mark báo khi mức zoom khác với lúc lưu ảnh chuẩn hoặc kích thước đã đổi.
- Phép so sánh là từng điểm ảnh một: một kênh màu lệch quá 16 trên 255 thì tính là đổi. Bất cứ gì làm điểm ảnh dịch đi đều bị tính, kể cả cách dựng phông chữ khác.
- Ảnh là ảnh Chrome chụp tab đang hiện. Hãy để tab đó ở phía trước. Marker của chính Smart Mark được ẩn khi chụp; vùng Redact vẫn còn, và vùng nằm dưới Redact làm mờ được lưu với độ mờ mạnh giống ảnh chụp màn hình xuất ra. Tính năng chạy trên trang http:// và https://, không chạy trong các khung (frame).

:::
