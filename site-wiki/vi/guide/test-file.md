---
title: "Ghi thao tác thành test Playwright"
description: "Biến các bước vừa ghi thành file cho Playwright, công cụ tự bấm trên trang web thay bạn. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Xuất các bước đã ghi thành file test

Biến các bước vừa ghi thành file cho Playwright, công cụ tự bấm trên trang web thay bạn.

<div class="sm-media">
<video class="sm-demo" src="/media/test-file.vi.mp4" poster="/media/test-file-before.vi.jpg" width="1280" height="720" aria-label="Xuất các bước đã ghi thành file test" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=q6xBF7BEt8I&amp;t=739s" data-video="q6xBF7BEt8I?start=739&amp;end=792">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Ghi các bước bằng [Chế độ Record](/vi/guide/record-mode). Bấm `Esc`, rồi bấm vào chỗ trống trên trang.
2. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "đã ghi", bấm `Enter`. File ZIP tự tải về.
3. Bấm `Ctrl + J`, giải nén, chép `recording.spec.ts` vào thư mục test. Chạy `npx playwright test recording.spec.ts --headed`.

**Kết quả:** Máy tự mở trang và làm lại đúng các bước. Chữ bạn gõ được thay bằng `<value>`, điền lại trước khi chạy.

**Dùng để:** kiểm tra lại một trang nhiều lần mà không phải tự bấm.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + R`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Xuất các bước đã ghi thành file test".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + R` * | xuất bản ghi thành file ZIP (recording.json và recording.spec.ts) |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/record-mode.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "export the recorded".

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một trang web bình thường. Tải một trang mới sẽ kết thúc bản ghi, nên hãy xuất trước khi rời trang.

### Xuất

1. Nhấn `Ctrl + Shift + Alt + R`, trong lúc đang ghi hoặc sau khi đã dừng.
2. Smart Mark tải về `smart-mark-recording-<site>-<date>.zip` gồm hai file: `recording.json`, viết theo định dạng @puppeteer/replay (setViewport, navigate, click, change và các lần nhấn phím, với selector ARIA, CSS và XPath), và `recording.spec.ts`, một bài test Playwright (goto, click, fill, selectOption, check, uncheck và press, kèm bước kiểm tra địa chỉ sau một lần đổi địa chỉ tại chỗ). Tiêu đề của bản ghi, và tên bài test, là `Smart Mark recording - ` cộng với tên miền (host) của site.
3. Chưa ghi bước nào thì chỉ có một toast hiện ra.
4. Việc xuất không chạy gì và không gửi gì. Các file xuất ra chưa được kiểm tra với DevTools Recorder của Chrome, nên đừng chắc chắn là chúng mở được ở đó; chúng được viết theo định dạng @puppeteer/replay.
5. Muốn bỏ một bản ghi, chạy lệnh Bỏ các bước đã ghi (không có phím mặc định; gán một phím trong Options > `Phím tắt` (Keyboard Shortcuts) hoặc dùng bảng lệnh, `Alt + Y`). Lệnh dừng ghi, quên các bước và gỡ marker của chúng.

### Những gì không bao giờ được ghi

- Ô mật khẩu, và các ô đánh dấu là số thẻ, mã dùng một lần, mật khẩu hiện tại hoặc mật khẩu mới, hay có tên, id, nhãn hoặc placeholder trông như bí mật, hoặc có chữ được vẽ thành chấm tròn, không bao giờ được ghi: bước chỉ có `<secret>`.
- Chữ gõ ở các ô khác được ghi thành `<value>`, trừ khi bạn bật `Ghi giá trị đã gõ` (Record typed values) trong Options > `Chụp & Xuất` (Capture & Export) (mặc định là tắt). Lựa chọn trong danh sách và trạng thái checkbox được giữ nguyên.
- Khi chưa bật `Ghi giá trị đã gõ` (Record typed values), chữ đã gõ cũng không xuất hiện trong phần mô tả phần tử và địa chỉ trang của các bước sau. Một bước mà mọi cách tìm phần tử của nó đều trích dẫn chữ đã gõ sẽ bị bỏ qua, và một toast báo Không ghi được bước.
- Ô chọn file và ô ẩn không bao giờ được ghi. Địa chỉ chỉ giữ site và đường dẫn.
- Các bước nằm trong bộ nhớ tạm, chỉ trong lần tải trang này. Chuyển sang trang khác hoàn toàn thì bản ghi kết thúc và mất, nên hãy xuất trước.

:::
