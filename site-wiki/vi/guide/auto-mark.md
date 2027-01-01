---
title: "Tự đánh dấu lại mỗi khi mở trang web"
description: "Khoanh 1 lần, lần sau mở trang là khung tự hiện. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Quy tắc tự đánh dấu

Khoanh 1 lần, lần sau mở trang là khung tự hiện.

<div class="sm-media">
<video class="sm-demo" src="/media/auto-mark.vi.mp4" poster="/media/auto-mark-before.vi.jpg" width="1280" height="720" aria-label="Quy tắc tự đánh dấu" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=q6xBF7BEt8I&amp;t=1132s" data-video="q6xBF7BEt8I?start=1132&amp;end=1168">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Z`, bấm vào thứ bạn xem mỗi ngày, bấm `Esc`.
2. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "quy tắc", bấm `Enter`.
3. Tải lại trang. Khung tự hiện ra.

**Kết quả:** Lần nào mở trang cũng có sẵn khung.

**Dùng để:** khoanh sẵn giá một cuốn sách bạn xem mỗi ngày.

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + Z` | chế độ Element, nơi tạo các marker để bám theo phần tử, giữ theo trang hoặc thành quy tắc |
| `Alt + Y` | mở bảng lệnh để chạy Quên marker đã lưu của trang này hoặc Lưu thành quy tắc tự đánh dấu (hai lệnh này không có phím mặc định) |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

Smart Mark đang để tiếng Anh thì gõ: "auto-mark rule".

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Marker tạo bằng chế độ Element (`Alt + Z`).

### Quy tắc tự đánh dấu

1. Đánh dấu các phần tử bạn muốn bằng chế độ Element.
2. Chạy lệnh Lưu marker Element thành quy tắc tự đánh dấu. Lệnh không có phím mặc định: gán một phím trong Options > `Phím tắt` (Keyboard Shortcuts), hoặc chạy từ bảng lệnh (`Alt + Y`).
3. Toast báo Đã lưu quy tắc, kèm số marker trong đó. Hộp vẽ tay, mũi tên, vùng Redact, vùng tô chữ, marker Merge và Scan Image không thuộc phần tử nào nên bị bỏ ra. Một quy tắc chứa tối đa 30 marker.
4. Từ giờ, trang nào có địa chỉ khớp quy tắc sẽ có các marker đó trên các phần tử đó mà không cần nhấn phím, kèm toast Đã áp dụng quy tắc. Phần tử xuất hiện muộn được đánh dấu khi nó xuất hiện (Smart Mark theo dõi khoảng 30 giây).
5. Việc đặt marker của quy tắc không tạo bước hoàn tác. Marker bạn xóa sẽ vắng mặt cho tới khi trang được tải lại.
6. Quản lý quy tắc trong Options > `Quyền theo trang` (Site Access) > `Quy tắc tự đánh dấu` (Auto-mark rules): mỗi quy tắc một hàng với tên, mẫu địa chỉ và số marker, một công tắc (`Bật` (On)), `Sửa` (Edit) và `Xóa` (Delete), cùng nút `Xóa mọi quy tắc` (Delete all rules), nút này cũng xóa cả những mục quy tắc mà phiên bản này không đọc được (nếu không thì chúng được giữ nguyên).

### Mẫu địa chỉ

- Mẫu là một địa chỉ không có `?` hay `#`, ví dụ `https://example.com/docs/*`.
- Một `*` đứng một mình trong đường dẫn khớp một đoạn; `*` ở cuối khớp phần còn lại; `*.` trước tên miền khớp site đó và các subdomain của nó. Không có biểu thức chính quy.
- Mẫu được chuẩn hóa khi lưu: cổng mặc định như `:443` bị bỏ và đường dẫn có ký tự không phải ASCII được viết theo cách trình duyệt viết. Đường dẫn có đoạn `..` bị từ chối.
- Site bạn đã tắt trong Quyền theo trang vẫn tắt, quy tắc cũng vậy.

### Những gì được lưu

- Marker tạo bằng chế độ Element nhớ cách tìm lại phần tử của nó. Việc đó có thể gồm những mẩu ngắn chữ của chính phần tử (tối đa 40 ký tự), vai trò và tên của nó, hoặc một test id. Quy tắc lưu những thứ này cùng mẫu địa chỉ và các nhãn, ghi chú bạn đã viết.
- Quy tắc nằm trong bộ nhớ đồng bộ của Chrome (khoảng 8 KB cho mọi quy tắc, tối đa 20 quy tắc), nên khi đồng bộ Chrome bật, chính Chrome sao chép chúng sang các trình duyệt khác bạn đã đăng nhập. Smart Mark không gửi gì đi đâu.
- Giữ marker theo trang không bao giờ giữ marker của quy tắc, nên chúng không quay về hai lần.

:::
