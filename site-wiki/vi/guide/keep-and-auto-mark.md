---
title: "Bám theo, giữ lại và tự đánh dấu"
description: "Cho marker sống lâu hơn trang: để chúng bám theo phần tử khi bố cục xê dịch, giữ marker của một trang cho lần ghé sau, hoặc lưu một quy tắc đánh dấu lại đúng các phần tử đó mỗi lần trang mở ra."
---

# Bám theo, giữ lại và tự đánh dấu

Cho marker sống lâu hơn trang: để chúng bám theo phần tử khi bố cục xê dịch, giữ marker của một trang cho lần ghé sau, hoặc lưu một quy tắc đánh dấu lại đúng các phần tử đó mỗi lần trang mở ra.

::: info
Có từ Smart Mark 1.1.0. Nếu bản bạn đang cài cũ hơn, tính năng này sẽ đến trong lần cập nhật kế tiếp trên Chrome Web Store.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/keep-and-auto-mark-before.vi.jpg" alt="Bám theo, giữ lại và tự đánh dấu - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/keep-and-auto-mark-after.vi.jpg" alt="Bám theo, giữ lại và tự đánh dấu - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/keep-and-auto-mark.vi.mp4" poster="/media/keep-and-auto-mark-before.vi.jpg" width="1280" height="720" aria-label="Bám theo, giữ lại và tự đánh dấu" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + Z` | chế độ Element, nơi tạo các marker để bám theo phần tử, giữ theo trang hoặc thành quy tắc |
| `Alt + Y` | mở bảng lệnh để chạy Quên marker đã lưu của trang này hoặc Lưu thành quy tắc tự đánh dấu (hai lệnh này không có phím mặc định) |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Marker tạo bằng chế độ Element (`Alt + Z`); ba tính năng dưới đây dùng tốt nhất với loại marker đó.

### Bám theo phần tử

1. Mở Options > `Hành vi đánh dấu` (Marking Behavior) và bật `Bám theo phần tử` (Follow the element) (mặc định là tắt).
2. Marker tạo bằng chế độ Element nhớ nó đã được tạo trên phần tử nào. Sau khi đổi cỡ cửa sổ, một lần cuộn dừng lại, trang thay đổi hoặc một ảnh tải xong, marker chuyển tới hộp mới của phần tử. Nhãn, huy hiệu và ghi chú đi theo.
3. Nếu phần tử không còn, marker đứng yên tại chỗ cũ và Smart Mark tìm lại phần tử đó sau 2 đến 16 giây, không phải ngay lập tức. Không có gì bị xóa.
4. Marker Free Draw, Merge, Image, vùng tô chữ, mũi tên và Redact không thuộc phần tử nào, nên không bao giờ bám theo.
5. Một lần bám theo không phải là một bước hoàn tác.

### Giữ marker theo trang

1. Mở Options > `Ô lưu marker` (Marker Slots) > `Trang đã lưu` (Saved pages) và bật `Giữ marker theo trang` (Keep markers per page) (mặc định là tắt).
2. Từ lúc đó marker của một trang được lưu sau mỗi thay đổi, chậm khoảng nửa giây, và lưu thêm một lần nữa khi bạn rời trang. Bật thiết lập này lên thì trước hết nó đưa về những gì đã lưu cho trang. Mở lại đúng trang đó thì marker quay về, kèm một toast báo đã khôi phục.
3. "Cùng một trang" nghĩa là cùng site và cùng đường dẫn; phần query và hash phía sau bị bỏ qua.
4. Marker được khôi phục là trạng thái xuất phát của trang: chúng không thêm bước hoàn tác nào, nên `Ctrl + Z` ngay sau khi nạp vẫn đến tay trang. Marker Element đi tới chỗ phần tử của nó hiện giờ.
5. Để quên một trang, chạy lệnh Quên marker đã lưu của trang này. Lệnh không có phím mặc định: gán một phím trong Options > `Phím tắt` (Keyboard Shortcuts), hoặc chạy từ bảng lệnh (`Alt + Y`). `Xóa mọi trang đã lưu` (Clear all saved pages) quên mọi trang.
6. Giới hạn: một trang cần hơn khoảng 256 000 ký tự dữ liệu marker thì không được lưu (một toast báo); tối đa 200 trang và 2 000 000 ký tự tổng cộng, và các trang được lưu lâu nhất bị bỏ trước. Trang có địa chỉ (site và đường dẫn) dài hơn 1 024 ký tự thì không được giữ.
7. Trong cửa sổ ẩn danh (incognito), không có gì được giữ hay khôi phục. Ô lưu và ảnh chuẩn so sánh trực quan do chính bạn lưu vẫn được lưu ở đó như trong cửa sổ thường.

### Quy tắc tự đánh dấu

1. Đánh dấu các phần tử bạn muốn bằng chế độ Element.
2. Chạy lệnh Lưu marker Element thành quy tắc tự đánh dấu. Lệnh không có phím mặc định: gán một phím trong Options > `Phím tắt` (Keyboard Shortcuts), hoặc chạy từ bảng lệnh (`Alt + Y`).
3. Một toast cho biết bao nhiêu marker đã vào quy tắc và bao nhiêu bị bỏ ra ngoài. Hộp vẽ tay, mũi tên, vùng Redact, vùng tô chữ, marker Merge và Image không thuộc phần tử nào nên bị bỏ ra. Một quy tắc chứa tối đa 30 marker.
4. Từ giờ, trang nào có địa chỉ khớp quy tắc sẽ có các marker đó trên các phần tử đó mà không cần nhấn phím, kèm một toast báo đã đặt. Phần tử xuất hiện muộn được đánh dấu khi nó xuất hiện (Smart Mark theo dõi khoảng 30 giây).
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
- Giữ marker theo trang lưu các địa chỉ trang (site và đường dẫn) cùng marker trong bộ nhớ của Chrome, chỉ trên máy này. Xóa chúng bằng các lệnh ở trên bất cứ lúc nào.
- Giữ marker theo trang không bao giờ giữ marker của quy tắc, nên chúng không quay về hai lần.

:::
