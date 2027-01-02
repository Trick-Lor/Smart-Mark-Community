---
title: "Giữ marker sau khi tải lại trang"
description: "Marker là khung bạn khoanh. Tải lại trang, khung vẫn còn. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Giữ marker theo trang

Marker là khung bạn khoanh. Tải lại trang, khung vẫn còn.

<div class="sm-media">
<video class="sm-demo" src="/media/keep-markers.vi.mp4" poster="/media/keep-markers-before.vi.jpg" width="1280" height="720" aria-label="Giữ marker theo trang" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=1087s" data-video="GyLLji8nedw?start=1087&amp;end=1131">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Ctrl + Alt + ,` để mở Options, mở mục `Ô lưu marker`.
2. Tick ô `Giữ marker theo trang`.
3. Về lại trang. Bấm `Alt + Z`, bấm vào chỗ cần khoanh, bấm `Esc`. Tải lại trang, khung vẫn còn.

**Kết quả:** Mở lại đúng trang đó là thấy khung cũ. Chỉ lưu trên máy này.

**Dùng để:** đọc dở một trang dài, mai mở ra đọc tiếp.

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + Y` | mở bảng lệnh để chạy Quên marker đã lưu của trang này hoặc Lưu thành quy tắc tự đánh dấu (hai lệnh này không có phím mặc định) |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Marker tạo bằng chế độ Element (`Alt + Z`).

### Giữ marker theo trang

1. Mở Options > `Ô lưu marker` (Marker Slots) > `Trang đã lưu` (Saved pages) và bật `Giữ marker theo trang` (Keep markers per page) (mặc định là tắt).
2. Từ lúc đó marker của một trang được lưu sau mỗi thay đổi, chậm khoảng nửa giây, và lưu thêm một lần nữa khi bạn rời trang. Bật thiết lập này lên thì trước hết nó đưa về những gì đã lưu cho trang. Mở lại đúng trang đó thì marker quay về, kèm một toast báo đã khôi phục.
3. "Cùng một trang" nghĩa là cùng site và cùng đường dẫn; phần query và hash phía sau bị bỏ qua.
4. Marker được khôi phục là trạng thái xuất phát của trang: chúng không thêm bước hoàn tác nào, nên `Ctrl + Z` ngay sau khi nạp vẫn đến tay trang. Marker Element đi tới chỗ phần tử của nó hiện giờ.
5. Để quên một trang, chạy lệnh Quên marker đã lưu của trang này. Lệnh không có phím mặc định: gán một phím trong Options > `Phím tắt` (Keyboard Shortcuts), hoặc chạy từ bảng lệnh (`Alt + Y`). `Xóa mọi trang đã lưu` (Clear all saved pages) quên mọi trang.
6. Giới hạn: một trang cần hơn khoảng 256 000 ký tự dữ liệu marker thì không được lưu (một toast báo); tối đa 200 trang và 2 000 000 ký tự tổng cộng, và các trang được lưu lâu nhất bị bỏ trước. Trang có địa chỉ (site và đường dẫn) dài hơn 1 024 ký tự thì không được giữ.
7. Trong cửa sổ ẩn danh (incognito), không có gì được giữ hay khôi phục. Ô lưu và ảnh chuẩn so sánh trực quan do chính bạn lưu vẫn được lưu ở đó như trong cửa sổ thường.

### Những gì được lưu

- Giữ marker theo trang lưu các địa chỉ trang (site và đường dẫn) cùng marker trong bộ nhớ của Chrome, chỉ trên máy này. Xóa chúng bằng các lệnh ở trên bất cứ lúc nào.
- Giữ marker theo trang không bao giờ giữ marker của quy tắc, nên chúng không quay về hai lần.

:::
