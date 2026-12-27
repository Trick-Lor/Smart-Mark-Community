---
title: "Chế độ Record và file ghi lại"
description: "Bạn cứ thao tác trên trang, Smart Mark biến những gì bạn làm thành marker đánh số và các bước test."
---

# Chế độ Record và file ghi lại

Bạn cứ thao tác trên trang, Smart Mark biến những gì bạn làm thành marker đánh số và các bước test. Xuất chúng ra file cho bài test, hoặc nhập một file ghi lại và xem các bước của nó thành marker trên trang.

::: warning Phím tắt sẵn
1. Mở Options (`Ctrl + Alt + ,`) > `Phím tắt` (Keyboard Shortcuts).
2. Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. `Bật tất cả` (Turn all on) ở trên danh sách bật mọi phím cùng lúc.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/record-mode.vi.png)

Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`.

Cần Smart Mark 1.1.0 trở lên.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/record-mode-before.vi.jpg" alt="Chế độ Record và file ghi lại - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/record-mode-after.vi.jpg" alt="Chế độ Record và file ghi lại - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/record-mode.vi.mp4" poster="/media/record-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Record và file ghi lại" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + U` | bật / tắt chế độ Record |
| `Ctrl + Shift + Alt + R` | xuất bản ghi thành file ZIP (recording.json và recording.spec.ts) |
| `Ctrl + Shift + Alt + I` | nhập một file ghi lại; các bước của nó thành marker đánh số |
| `Esc` | dừng ghi |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một trang web bình thường. Tải một trang mới sẽ kết thúc bản ghi, nên hãy xuất trước khi rời trang.

### Ghi lại

1. Nhấn `Alt + U` để bật chế độ Record. Một toast cảnh báo rằng tải trang mới sẽ kết thúc bản ghi, và một huy hiệu "đang ghi - số bước" kèm chấm đỏ nằm ở góc trên bên phải. Huy hiệu không có trong ảnh chụp màn hình và chuột đi xuyên qua nó.
2. Dùng trang như bình thường. Smart Mark chỉ quan sát; trang vẫn nhận mọi sự kiện nguyên vẹn.
3. Nó ghi những gì bạn thật sự làm: click, chữ trong một ô nhập sau khi đã ổn định, lựa chọn trong danh sách, checkbox và radio, `Enter` trong ô nhập một dòng (giữ phím `Enter` chỉ ghi một bước), và các thay đổi địa chỉ xảy ra tại chỗ (kể cả quay lại và tiến tới).
4. Mỗi bước nhận một marker Element có đánh số trên phần tử của nó. Nhiều bước liên tiếp trên cùng một phần tử dùng chung một marker. Xóa marker thì bước của nó rời khỏi bản xuất; hoàn tác thì đưa nó trở lại.
5. `Alt + U` lần nữa, `Esc`, hoặc bật một chế độ khác sẽ dừng ghi. Khi dừng hoặc xuất, ô bạn đang gõ dở cũng được ghi lại. Một bản ghi chứa tối đa 200 bước và chỉ ghi trong khung (frame) nơi bạn đã nhấn phím.

### Xuất

1. Nhấn `Ctrl + Shift + Alt + R`, trong lúc đang ghi hoặc sau khi đã dừng.
2. Smart Mark tải về `smart-mark-recording-<site>-<date>.zip` gồm hai file: `recording.json`, viết theo định dạng @puppeteer/replay (setViewport, navigate, click, change và các lần nhấn phím, với selector ARIA, CSS và XPath), và `recording.spec.ts`, một bài test Playwright (goto, click, fill, selectOption, check, uncheck và press, kèm bước kiểm tra địa chỉ sau một lần đổi địa chỉ tại chỗ). Tiêu đề của bản ghi, và tên bài test, là `Smart Mark recording - ` cộng với tên miền (host) của site.
3. Chưa ghi bước nào thì chỉ có một toast hiện ra.
4. Việc xuất không chạy gì và không gửi gì. Các file xuất ra chưa được kiểm tra với DevTools Recorder của Chrome, nên đừng chắc chắn là chúng mở được ở đó; chúng được viết theo định dạng @puppeteer/replay.
5. Muốn bỏ một bản ghi, chạy lệnh Bỏ các bước đã ghi (không có phím mặc định; gán một phím trong Options > `Phím tắt` (Keyboard Shortcuts) hoặc dùng bảng lệnh, `Alt + Y`). Lệnh dừng ghi, quên các bước và gỡ marker của chúng.

### Những gì không bao giờ được ghi

- Ô mật khẩu, và các ô đánh dấu là số thẻ, mã dùng một lần, mật khẩu hiện tại hoặc mật khẩu mới, hay có tên, id, nhãn hoặc placeholder trông như bí mật, hoặc có chữ được vẽ thành chấm tròn, không bao giờ được ghi: bước chỉ có `<secret>`.
- Chữ gõ ở các ô khác được ghi thành `<value>`, trừ khi bạn bật `Ghi giá trị đã gõ` (Record typed values) trong Options > `Chụp & Xuất` (Capture & Export) (mặc định là tắt). Lựa chọn trong danh sách và trạng thái checkbox được giữ nguyên.
- Khi chưa bật `Ghi giá trị đã gõ` (Record typed values), chữ đã gõ cũng không xuất hiện trong phần mô tả phần tử và địa chỉ trang của các bước sau. Một bước mà mọi cách tìm phần tử của nó đều trích dẫn chữ đã gõ sẽ bị bỏ qua, và một toast báo bước không được ghi vì không có cách nào tìm lại phần tử đó.
- Ô chọn file và ô ẩn không bao giờ được ghi. Địa chỉ chỉ giữ site và đường dẫn.
- Các bước nằm trong bộ nhớ tạm, chỉ trong lần tải trang này. Chuyển sang trang khác hoàn toàn thì bản ghi kết thúc và mất, nên hãy xuất trước.

### Xuất từ Chrome DevTools Recorder

1. Ghi một luồng thao tác trong bảng Recorder của Chrome DevTools như bình thường.
2. Smart Mark thêm một mục xuất vào bảng Recorder: mở menu Export của bản ghi và chọn Smart Mark walkthrough. Mục này lưu `<tên bản ghi>.json`. Không có phím và không có cài đặt cho nó.
3. Mọi giá trị đã gõ trong file được thay bằng `<value>` (hoặc `<secret>` khi selector của ô trông như ô mật khẩu, mã hoặc thẻ). Các ký tự đã gõ, bước chứa mã và bước giả lập mạng bị bỏ đi, và địa chỉ chỉ giữ site và đường dẫn.
4. Trên trang, nhấn `Ctrl + Shift + Alt + I` và chọn file: các bước của nó thành marker đánh số, như ở phần Nhập một file ghi lại. Chức năng Import của chính Recorder cũng mở được file này.
5. Bản xuất chỉ biết selector của một ô, nên ô mật khẩu chỉ có selector thường sẽ được che thành `<value>`. Giá trị của nó vẫn không bao giờ được ghi.

### Nhập một file ghi lại

1. Nhấn `Ctrl + Shift + Alt + I`. Một hộp chọn file mở ra cho một file `.json` trên máy: bản xuất từ Chrome DevTools Recorder, một user flow @puppeteer/replay, hoặc `recording.json` trong file ZIP của chính Smart Mark. Nếu trình duyệt không cho mở hộp chọn, một toast nhắc bạn nhấn phím lần nữa.
2. Mỗi bước trỏ vào một phần tử và tìm thấy đúng một kết quả khớp trên trang này sẽ nhận một marker đánh số và một nhãn ghi hành động (Click, Type, Select, Check, Press Enter). Chữ đã gõ trong file không bao giờ được hiện.
3. Các bước không đặt được nằm trong một bảng ở góc trên bên phải, kèm vị trí trong file, hành động và lý do. `Esc` hoặc nút đóng sẽ đóng bảng. Một toast cho biết các con số.
4. Một lần `Ctrl + Z` gỡ mọi marker của lần nhập; `Ctrl + Y` đưa chúng trở lại.

### Giới hạn khi nhập

- File được coi là không đáng tin: tối đa 1 MB và 300 bước, và mục nào không phải loại bước đã biết thì bị bỏ qua.
- Bước navigate và viewport không làm gì. Bước ở khung hoặc tab khác, và bước có phần tử không tìm thấy hoặc tìm thấy hai lần, được đưa vào bảng.
- Trong các selector XPath, chỉ dạng đường dẫn thuần mà DevTools Recorder viết (ví dụ `//*[@id="main"]/div/a` hoặc `/html/body/div[2]`) được đọc; selector ARIA, CSS và text của một bước vẫn dùng như trước.
- Một file không thể trỏ vào các bảng của chính Smart Mark: phần tử nằm trong đó không bao giờ được tìm thấy.
- Không có gì từ file được lưu lại và không có gì được gửi đi.

:::
