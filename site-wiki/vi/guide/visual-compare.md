---
title: "Xem trang web có gì đổi"
description: "Chụp lại một chỗ trên trang web, sau này so xem có gì đổi. Chỗ đổi hiện màu hồng. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# So sánh trực quan

Chụp lại một chỗ trên trang web, sau này so xem có gì đổi. Chỗ đổi hiện màu hồng.

<div class="sm-media">
<video class="sm-demo" src="/media/visual-compare.vi.mp4" poster="/media/visual-compare-before.vi.jpg" width="1280" height="720" aria-label="So sánh trực quan" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=q6xBF7BEt8I&amp;t=826s" data-video="q6xBF7BEt8I?start=826&amp;end=886">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Z`, bấm vào chỗ cần xem, khung đỏ hiện ra. Bấm `Esc`. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "lưu ảnh chuẩn", bấm `Enter`. Bấm vào khung đỏ, ảnh được lưu.
2. Sau này quay lại hoặc tải lại trang. Khung đỏ mất thì khoanh lại đúng chỗ cũ: bấm `Alt + Z`, bấm vào chỗ đó, bấm `Esc`. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "so sánh", bấm `Enter`. Bấm vào khung đỏ.
3. Chỗ đổi hiện màu hồng. Bấm `Esc` để bỏ màu.

**Kết quả:** Thấy ngay chỗ nào đổi. Lúc lưu và lúc so, để cùng mức zoom và cùng cỡ cửa sổ.

**Dùng để:** xem giá một món hàng có đổi không.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + B`, `Ctrl + Shift + Alt + V`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Lưu ảnh chuẩn cho vùng của một marker", "So sánh vùng của một marker với ảnh chuẩn của nó".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + B` * | lưu ảnh chuẩn của vùng marker |
| `Ctrl + Shift + Alt + V` * | so vùng với ảnh chuẩn của nó |
| `Esc` | gỡ lớp tô màu của một lần so sánh |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/visual-compare.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "save a baseline", "compare a marker".

Cần Smart Mark 1.2.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một marker trên vùng bạn muốn theo dõi, tốt nhất là marker Element.

### Từng bước

1. Nhấn `Ctrl + Shift + Alt + B`, rồi click vào marker đang sáng lên. Một toast báo Đã lưu ảnh chuẩn. Vùng đã có ảnh chuẩn thì toast báo Bấm lại để ghi đè: click lần nữa để thay ảnh cũ.
2. Về sau, trên cùng trang đó, nhấn `Ctrl + Shift + Alt + V` rồi click vào marker.
3. Toast cho kết quả: Không thay đổi; Đã đổi kèm tỉ lệ vùng và số khu vực; Kích thước đã khác kèm hai kích thước; Zoom đã khác; hoặc Chưa có ảnh chuẩn.
4. Khi có thay đổi, một lớp cho chuột đi xuyên qua tô màu các điểm ảnh đã đổi và vẽ một khung quanh mỗi khu vực đã đổi. Nhấn `Esc` để gỡ lớp này; xóa một marker hoặc xóa tất cả marker cũng gỡ lớp này.

### Vùng nào

- Với marker Element có phần tử tìm thấy, vùng là hộp của phần tử đó. Nếu không, vùng là hình chữ nhật của chính marker.
- Ảnh chuẩn tìm lại vùng của nó qua phần tử: sau khi tải lại, trên một marker mới, vẫn tìm ra. Không có phần tử thì nó khớp theo cùng hình chữ nhật marker trên cùng trang (site và đường dẫn).
- Vùng nằm một phần ngoài màn hình được cuộn vào tầm nhìn rồi trang được cuộn lại. Toàn bộ vùng phải nằm trong cửa sổ: vùng lớn hơn bị từ chối với toast Vùng quá lớn.

### Đọc kỹ trước khi tin

- Ảnh chuẩn chỉ có giá trị trên cùng một máy, cùng phông chữ, cùng mức zoom và cùng cỡ cửa sổ. So sánh trên máy khác hoặc ở mức zoom khác, bạn sẽ thấy những khác biệt không phải thay đổi thật; Smart Mark báo khi mức zoom khác với lúc lưu ảnh chuẩn hoặc kích thước đã đổi.
- Phép so sánh là từng điểm ảnh một: một kênh màu lệch quá 16 trên 255 thì tính là đổi. Bất cứ gì làm điểm ảnh dịch đi đều bị tính, kể cả cách dựng phông chữ khác.
- Ảnh là ảnh Chrome chụp tab đang hiện. Hãy để tab đó ở phía trước. Marker của chính Smart Mark được ẩn khi chụp; vùng Redact vẫn còn, và vùng nằm dưới Redact làm mờ được lưu với độ mờ mạnh giống ảnh chụp màn hình xuất ra. Tính năng chạy trên trang http:// và https://, không chạy trong các khung (frame).

### Ảnh chuẩn được giữ ở đâu

- Trong bộ nhớ của Chrome, chỉ trên máy này, kèm địa chỉ trang và phần tử của vùng. Tối đa 50 ảnh chuẩn, 1 MB mỗi ảnh và 4 MB tổng cộng; ảnh cũ nhất bị bỏ trước. Trang có địa chỉ (site và đường dẫn) dài hơn 1 024 ký tự bị từ chối.
- Ảnh chuẩn không nằm trong profile và không được gửi đi đâu.
- Xóa ảnh chuẩn của trang hiện tại bằng lệnh Xóa các ảnh chuẩn của trang này (không có phím mặc định; gán một phím trong Options > `Phím tắt` (Keyboard Shortcuts) hoặc dùng bảng lệnh, `Alt + Y`), hoặc xóa tất cả bằng Options > `Ô lưu marker` (Marker Slots) > `Trang đã lưu` (Saved pages) > `Xóa mọi ảnh chuẩn` (Delete all baselines).

:::
