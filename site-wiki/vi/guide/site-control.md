---
title: "Phím tắt Smart Mark bị trùng với trang web"
description: "Có trang web dùng cùng phím tắt với Smart Mark, nên bấm phím thì trang web chạy, Smart Mark không chạy. Ở đây bạn chọn lại cho từng trang, hoặc tắt Smart Mark ở trang đó. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Quyền theo trang

Có trang web dùng cùng phím tắt với Smart Mark, nên bấm phím thì trang web chạy, Smart Mark không chạy. Ở đây bạn chọn lại cho từng trang, hoặc tắt Smart Mark ở trang đó.

<div class="sm-media">
<video class="sm-demo" src="/media/site-control.vi.mp4" poster="/media/site-control-before.vi.jpg" width="1280" height="720" aria-label="Quyền theo trang" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=1169s" data-video="GyLLji8nedw?start=1169&amp;end=1255">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Ctrl + Alt + ,` để mở Options, mở mục `Quyền theo trang`.
2. Gõ địa chỉ của trang, chỉ cần như `excalidraw.com`, bấm `Thêm`. Trang mới thêm là `Tắt phím tắt ở đây`: Smart Mark không nhận phím nào ở đó. Chỉ cần tắt thì xong.
3. Vẫn muốn dùng Smart Mark ở đó thì đổi `Tắt phím tắt ở đây` thành `Trùng phím: Smart Mark thắng`. Quay lại trang, bấm `Alt + Z`, bấm vào chỗ cần khoanh, bấm `Esc`.

**Kết quả:** Trang đó theo lựa chọn của bạn, trang khác vẫn như cũ.

**Dùng để:** khoanh một nút trên trang vẽ Excalidraw, nơi bấm `Alt + Z` thì các nút bị ẩn đi.

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + ,` | mở popup (`Tắt trên trang này` (Disable on this site) nằm ở chân popup) |
| `Ctrl + Alt + ,` | mở trang Options (mục `Quyền theo trang` (Site Access)) |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

Cần Smart Mark 1.2.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.

### Khi bạn đang gõ chữ

- Khi con trỏ nằm trong ô nhập, vùng văn bản hay trình soạn thảo, mọi phím tắt của Smart Mark được nhường cho trang. `Ctrl + Z` hoàn tác chữ bạn gõ như bình thường.
- `Esc` vẫn thoát chế độ đánh dấu.

### Chỉ khi có việc để làm

- `Ctrl + Z` và `Ctrl + Y` chỉ bị giữ lại khi có lịch sử marker để hoàn tác hoặc làm lại.
- Các phím xóa tất cả chỉ bị giữ lại khi trang có marker tương ứng.
- Các phím vào chế độ xóa (`Ctrl + Shift + D`, `Ctrl + Shift + Z`, `Ctrl + Shift + X`) cũng vậy (khi chế độ xóa đó đã bật thì chúng vẫn được giữ để thoát), và `Shift + X` chỉ có tác dụng khi Free Draw đang bật. Trong bảng lệnh, các lệnh vào chế độ xóa bị làm xám kèm lý do; `Shift + X` không có trong bảng lệnh.
- Ngoài ra trang nhận phím như bình thường và không có toast nào hiện lên.

### Phím trùng với trang web, và tắt trên một site

- Options > `Quyền theo trang` (Site Access) > `Phím trùng với trang web` (Keys a website also uses) áp dụng cho mọi trang. `Trùng phím: trang web thắng` (Same key: website wins) (mặc định): phím nào trang web có dùng thì của trang web, phím khác chạy Smart Mark. `Trùng phím: Smart Mark thắng` (Same key: Smart Mark wins): trang web không nhận phím đó. `Trùng phím: cả hai cùng chạy` (Same key: both run): trang web trước, rồi tới Smart Mark, nên `Ctrl + Z` có thể hoàn tác ở cả hai.
- Lựa chọn riêng cho một site: gõ tên miền rồi nhấn `Thêm` (Add), sau đó chọn trong danh sách ở dòng của nó: `Tắt phím tắt ở đây` (Shortcuts off here) hoặc một trong ba lựa chọn trên. Lựa chọn có hiệu lực cho cả các tên miền con.
- `Tắt phím tắt ở đây` (Shortcuts off here): mọi phím tắt đều tắt trên site đó. `Tắt trên trang này` (Disable on this site) ở chân popup cũng làm việc này.
- Khi một chế độ của Smart Mark đang bật, phím của nó luôn là của Smart Mark, trừ chế độ Record.
- Marker đã có trên trang vẫn hiển thị, và thay đổi áp dụng không cần tải lại. Một số trang dùng phím mà không báo cho trình duyệt: ở đó cả hai cùng chạy, hãy chọn riêng cho site đó.

### Tắt riêng một phím tắt

- Trong Options > `Phím tắt` (Keyboard Shortcuts), bỏ chọn ô của một phím tắt để tắt riêng phím đó. Tổ hợp phím của nó vẫn được giữ để dùng sau và hiện bị gạch ngang.

:::
