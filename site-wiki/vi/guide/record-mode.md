---
title: "Ghi thao tác trên trang web"
description: "Smart Mark ghi lại từng lần bạn bấm trên trang, đánh số 1, 2, 3. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chế độ Record

Smart Mark ghi lại từng lần bạn bấm trên trang, đánh số 1, 2, 3.

<div class="sm-media">
<video class="sm-demo" src="/media/record-mode.vi.mp4" poster="/media/record-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Record" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=715s" data-video="GyLLji8nedw?start=715&amp;end=738">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "chế độ record", bấm `Enter`.
2. Dùng trang như bình thường. Mỗi lần bấm hoặc gõ là một bước có số.
3. Bấm `Esc` để dừng ghi. Các số vẫn còn.

**Kết quả:** Các bước nằm trên trang theo thứ tự. Muốn lấy ra file thì xem [Xuất các bước đã ghi thành file test](/vi/guide/test-file).

**Dùng để:** ghi lại cách chỉnh chữ to và nền tối của một trang.

::: warning * Có phím nhanh hơn: `Alt + U`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Bật / tắt chế độ Record".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + U` * | bật / tắt chế độ Record |
| `Esc` | dừng ghi |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/record-mode.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "record mode".

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một trang web bình thường. Tải một trang mới sẽ kết thúc bản ghi, nên hãy xuất trước khi rời trang.

### Ghi lại

1. Nhấn `Alt + U` để bật chế độ Record. Tải trang mới sẽ kết thúc bản ghi, nên hãy xuất trước khi rời trang. Một huy hiệu "đang ghi - số bước" kèm chấm đỏ nằm ở góc trên bên phải. Huy hiệu không có trong ảnh chụp màn hình và chuột đi xuyên qua nó.
2. Dùng trang như bình thường. Smart Mark chỉ quan sát; trang vẫn nhận mọi sự kiện nguyên vẹn.
3. Nó ghi những gì bạn thật sự làm: click, chữ trong một ô nhập sau khi đã ổn định, lựa chọn trong danh sách, checkbox và radio, `Enter` trong ô nhập một dòng (giữ phím `Enter` chỉ ghi một bước), và các thay đổi địa chỉ xảy ra tại chỗ (kể cả quay lại và tiến tới).
4. Mỗi bước nhận một marker Element có đánh số trên phần tử của nó. Nhiều bước liên tiếp trên cùng một phần tử dùng chung một marker. Xóa marker thì bước của nó rời khỏi bản xuất; hoàn tác thì đưa nó trở lại.
5. `Alt + U` lần nữa, `Esc`, hoặc bật một chế độ khác sẽ dừng ghi. Khi dừng hoặc xuất, ô bạn đang gõ dở cũng được ghi lại. Một bản ghi chứa tối đa 200 bước và chỉ ghi trong khung (frame) nơi bạn đã nhấn phím.

### Những gì không bao giờ được ghi

- Ô mật khẩu, và các ô đánh dấu là số thẻ, mã dùng một lần, mật khẩu hiện tại hoặc mật khẩu mới, hay có tên, id, nhãn hoặc placeholder trông như bí mật, hoặc có chữ được vẽ thành chấm tròn, không bao giờ được ghi: bước chỉ có `<secret>`.
- Chữ gõ ở các ô khác được ghi thành `<value>`, trừ khi bạn bật `Ghi giá trị đã gõ` (Record typed values) trong Options > `Chụp & Xuất` (Capture & Export) (mặc định là tắt). Lựa chọn trong danh sách và trạng thái checkbox được giữ nguyên.
- Khi chưa bật `Ghi giá trị đã gõ` (Record typed values), chữ đã gõ cũng không xuất hiện trong phần mô tả phần tử và địa chỉ trang của các bước sau. Một bước mà mọi cách tìm phần tử của nó đều trích dẫn chữ đã gõ sẽ bị bỏ qua, và một toast báo Không ghi được bước.
- Ô chọn file và ô ẩn không bao giờ được ghi. Địa chỉ chỉ giữ site và đường dẫn.
- Các bước nằm trong bộ nhớ tạm, chỉ trong lần tải trang này. Chuyển sang trang khác hoàn toàn thì bản ghi kết thúc và mất, nên hãy xuất trước.

:::
