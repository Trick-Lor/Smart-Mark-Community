---
title: "Lưu ảnh một vùng trang web để so sánh"
description: "Marker là khung bạn khoanh. Ảnh chuẩn là ảnh chụp chỗ đó khi nó còn đúng, để sau này xem có gì đổi. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Lưu ảnh chuẩn cho vùng của một marker

Marker là khung bạn khoanh. Ảnh chuẩn là ảnh chụp chỗ đó khi nó còn đúng, để sau này xem có gì đổi.

<div class="sm-media">
<video class="sm-demo" src="/media/save-baseline.vi.mp4" poster="/media/save-baseline-before.vi.jpg" width="1280" height="720" aria-label="Lưu ảnh chuẩn cho vùng của một marker" muted loop playsinline controls preload="none"></video>
</div>

## Cách dùng

1. Bấm `Alt + Z`, bấm vào chỗ cần theo dõi, bấm `Esc`. Để chuột trên khung đỏ.
2. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "lưu ảnh chuẩn", bấm `Enter`.
3. Khi trang đã đổi, so với ảnh này bằng [So sánh trực quan](/vi/guide/visual-compare).

**Kết quả:** 1 ảnh để so, chỉ lưu trên máy này. Khi so thì để cùng mức zoom và cùng cỡ cửa sổ.

**Dùng để:** lưu một chỗ trước khi sửa trang, sửa xong thì so lại.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + B`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Lưu ảnh chuẩn cho vùng của một marker".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + B` * | lưu ảnh chuẩn của vùng marker |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/visual-compare.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "save a baseline".

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một marker trên vùng bạn muốn theo dõi, tốt nhất là marker Element.

### Từng bước

1. Rê chuột lên marker (khi con trỏ không nằm trên marker nào, marker mới nhất được dùng) rồi nhấn `Ctrl + Shift + Alt + B`. Một toast báo đã lưu ảnh chuẩn.

### Vùng nào

- Với marker Element có phần tử tìm thấy, vùng là hộp của phần tử đó. Nếu không, vùng là hình chữ nhật của chính marker.
- Ảnh chuẩn tìm lại vùng của nó qua phần tử: sau khi tải lại, trên một marker mới, vẫn tìm ra. Không có phần tử thì nó khớp theo cùng hình chữ nhật marker trên cùng trang (site và đường dẫn).
- Vùng nằm một phần ngoài màn hình được cuộn vào tầm nhìn rồi trang được cuộn lại. Toàn bộ vùng phải nằm trong cửa sổ: vùng lớn hơn bị từ chối với toast báo vùng quá lớn, phải vừa trong cửa sổ.

### Ảnh chuẩn được giữ ở đâu

- Trong bộ nhớ của Chrome, chỉ trên máy này, kèm địa chỉ trang và phần tử của vùng. Tối đa 50 ảnh chuẩn, 1 MB mỗi ảnh và 4 MB tổng cộng; ảnh cũ nhất bị bỏ trước. Lưu lại thì thay ảnh chuẩn của vùng đó. Trang có địa chỉ (site và đường dẫn) dài hơn 1 024 ký tự bị từ chối.
- Ảnh chuẩn không nằm trong profile và không được gửi đi đâu.
- Xóa ảnh chuẩn của trang hiện tại bằng lệnh Xóa các ảnh chuẩn của trang này (không có phím mặc định; gán một phím trong Options > `Phím tắt` (Keyboard Shortcuts) hoặc dùng bảng lệnh, `Alt + Y`), hoặc xóa tất cả bằng Options > `Ô lưu marker` (Marker Slots) > `Trang đã lưu` (Saved pages) > `Xóa mọi ảnh chuẩn` (Delete all baselines).

:::
