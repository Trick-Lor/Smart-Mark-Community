---
title: "Xem trang web có gì đổi"
description: "Save ảnh của một vùng, lần sau so lại xem có gì đổi. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# So sánh trực quan

Save ảnh của một vùng, lần sau so lại xem có gì đổi.

::: warning Phím tắt sẵn
1. Mở Options (`Ctrl + Alt + ,`) > `Phím tắt` (Keyboard Shortcuts).
2. Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. `Bật tất cả` (Turn all on) ở trên danh sách bật mọi phím cùng lúc.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/visual-compare.vi.png)

Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`.

Cần Smart Mark 1.1.0 trở lên.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/visual-compare-before.vi.jpg" alt="So sánh trực quan - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/visual-compare-after.vi.jpg" alt="So sánh trực quan - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/visual-compare.vi.mp4" poster="/media/visual-compare-before.vi.jpg" width="1280" height="720" aria-label="So sánh trực quan" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + B` | lưu ảnh chuẩn của vùng marker |
| `Ctrl + Shift + Alt + V` | so vùng với ảnh chuẩn của nó |
| `Esc` | gỡ lớp tô màu của một lần so sánh |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một marker trên vùng bạn muốn theo dõi, tốt nhất là marker Element.

### Từng bước

1. Rê chuột lên marker (khi con trỏ không nằm trên marker nào, marker mới nhất được dùng) rồi nhấn `Ctrl + Shift + Alt + B`. Một toast báo đã lưu ảnh chuẩn.
2. Về sau, trên cùng trang đó, rê chuột lên marker rồi nhấn `Ctrl + Shift + Alt + V`.
3. Một toast cho kết quả: không thay đổi; thay đổi kèm tỉ lệ vùng và số khu vực đã đổi; kích thước đã đổi kèm kích thước cũ và mới; hoặc marker chưa có ảnh chuẩn, hãy lưu một ảnh trước.
4. Khi có thay đổi, một lớp cho chuột đi xuyên qua tô màu các điểm ảnh đã đổi và vẽ một khung quanh mỗi khu vực đã đổi. Nhấn `Esc` để gỡ lớp này; xóa một marker hoặc xóa tất cả marker cũng gỡ lớp này.

### Vùng nào

- Với marker Element có phần tử tìm thấy, vùng là hộp của phần tử đó. Nếu không, vùng là hình chữ nhật của chính marker.
- Ảnh chuẩn tìm lại vùng của nó qua phần tử: sau khi tải lại, trên một marker mới, vẫn tìm ra. Không có phần tử thì nó khớp theo cùng hình chữ nhật marker trên cùng trang (site và đường dẫn).
- Vùng nằm một phần ngoài màn hình được cuộn vào tầm nhìn rồi trang được cuộn lại. Toàn bộ vùng phải nằm trong cửa sổ: vùng lớn hơn bị từ chối với toast báo vùng quá lớn, phải vừa trong cửa sổ.

### Đọc kỹ trước khi tin

- Ảnh chuẩn chỉ có giá trị trên cùng một máy, cùng phông chữ, cùng mức zoom và cùng cỡ cửa sổ. So sánh trên máy khác hoặc ở mức zoom khác, bạn sẽ thấy những khác biệt không phải thay đổi thật; Smart Mark báo khi mức zoom khác với lúc lưu ảnh chuẩn hoặc kích thước đã đổi.
- Phép so sánh là từng điểm ảnh một: một kênh màu lệch quá 16 trên 255 thì tính là đổi. Bất cứ gì làm điểm ảnh dịch đi đều bị tính, kể cả cách dựng phông chữ khác.
- Ảnh là ảnh Chrome chụp tab đang hiện. Hãy để tab đó ở phía trước. Marker của chính Smart Mark được ẩn khi chụp; vùng Redact vẫn còn, và vùng nằm dưới Redact làm mờ được lưu với độ mờ mạnh giống ảnh chụp màn hình xuất ra. Tính năng chạy trên trang http:// và https://, không chạy trong các khung (frame).

### Ảnh chuẩn được giữ ở đâu

- Trong bộ nhớ của Chrome, chỉ trên máy này, kèm địa chỉ trang và phần tử của vùng. Tối đa 50 ảnh chuẩn, 1 MB mỗi ảnh và 4 MB tổng cộng; ảnh cũ nhất bị bỏ trước. Lưu lại thì thay ảnh chuẩn của vùng đó. Trang có địa chỉ (site và đường dẫn) dài hơn 1 024 ký tự bị từ chối.
- Ảnh chuẩn không nằm trong profile và không được gửi đi đâu.
- Xóa ảnh chuẩn của trang hiện tại bằng lệnh Xóa các ảnh chuẩn của trang này (không có phím mặc định; gán một phím trong Options > `Phím tắt` (Keyboard Shortcuts) hoặc dùng bảng lệnh, `Alt + Y`), hoặc xóa tất cả bằng Options > `Ô lưu marker` (Marker Slots) > `Trang đã lưu` (Saved pages) > `Xóa mọi ảnh chuẩn` (Delete all baselines).

:::
