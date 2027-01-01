---
title: "Xem lại các bước đã ghi trên trang web"
description: "Đồng nghiệp ghi lại các bước trên một trang web rồi gửi file cho bạn. Mở file đó, trang hiện số ở từng chỗ cần bấm. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Nhập tệp bản ghi

Đồng nghiệp ghi lại các bước trên một trang web rồi gửi file cho bạn. Mở file đó, trang hiện số ở từng chỗ cần bấm.

<div class="sm-media">
<video class="sm-demo" src="/media/import-recording.vi.mp4" poster="/media/import-recording-before.vi.jpg" width="1280" height="720" aria-label="Nhập tệp bản ghi" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=q6xBF7BEt8I&amp;t=793s" data-video="q6xBF7BEt8I?start=793&amp;end=825">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Giải nén file ZIP bạn nhận được. Mở đúng trang web mà người gửi đã ghi.
2. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "nhập tệp", bấm `Enter`. Chọn file `recording.json`.
3. Bấm lần lượt theo số, từ 1 trở đi.

**Kết quả:** Mỗi bước có một số, nằm ngay chỗ cần bấm.

**Dùng để:** làm theo đồng nghiệp mà không phải hỏi lại từng bước.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + I`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Nhập tệp bản ghi".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + I` * | nhập một file ghi lại; các bước của nó thành marker đánh số |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/record-mode.vi.png)

Smart Mark đang để tiếng Anh thì gõ: "import a recording".

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một trang web bình thường. Tải một trang mới sẽ kết thúc bản ghi, nên hãy xuất trước khi rời trang.

### Nhập một file ghi lại

1. Nhấn `Ctrl + Shift + Alt + I`. Một hộp chọn file mở ra cho một file `.json` trên máy: bản xuất từ Chrome DevTools Recorder, một user flow @puppeteer/replay, hoặc `recording.json` trong file ZIP của chính Smart Mark. Nếu trình duyệt không cho mở hộp chọn, một toast nhắc bạn nhấn phím lần nữa.
2. Mỗi bước trỏ vào một phần tử và tìm thấy đúng một kết quả khớp trên trang này sẽ nhận một marker đánh số và một nhãn ghi hành động (Click, Type, Select, Check, Press Enter). Chữ đã gõ trong file không bao giờ được hiện.
3. Các bước không đặt được nằm trong một bảng ở góc trên bên phải, kèm vị trí trong file, hành động và lý do. `Esc` hoặc nút đóng sẽ đóng bảng.
4. Một lần `Ctrl + Z` gỡ mọi marker của lần nhập; `Ctrl + Y` đưa chúng trở lại.

### Giới hạn khi nhập

- File được coi là không đáng tin: tối đa 1 MB và 300 bước, và mục nào không phải loại bước đã biết thì bị bỏ qua.
- Bước navigate và viewport không làm gì. Bước ở khung hoặc tab khác, và bước có phần tử không tìm thấy hoặc tìm thấy hai lần, được đưa vào bảng.
- Trong các selector XPath, chỉ dạng đường dẫn thuần mà DevTools Recorder viết (ví dụ `//*[@id="main"]/div/a` hoặc `/html/body/div[2]`) được đọc; selector ARIA, CSS và text của một bước vẫn dùng như trước.
- Một file không thể trỏ vào các bảng của chính Smart Mark: phần tử nằm trong đó không bao giờ được tìm thấy.
- Không có gì từ file được lưu lại và không có gì được gửi đi.

### Xuất từ Chrome DevTools Recorder

1. Ghi một luồng thao tác trong bảng Recorder của Chrome DevTools như bình thường.
2. Smart Mark thêm một mục xuất vào bảng Recorder: mở menu Export của bản ghi và chọn Smart Mark walkthrough. Mục này lưu `<tên bản ghi>.json`. Không có phím và không có cài đặt cho nó.
3. Mọi giá trị đã gõ trong file được thay bằng `<value>` (hoặc `<secret>` khi selector của ô trông như ô mật khẩu, mã hoặc thẻ). Các ký tự đã gõ, bước chứa mã và bước giả lập mạng bị bỏ đi, và địa chỉ chỉ giữ site và đường dẫn.
4. Trên trang, nhấn `Ctrl + Shift + Alt + I` và chọn file: các bước của nó thành marker đánh số, như ở phần Nhập một file ghi lại. Chức năng Import của chính Recorder cũng mở được file này.
5. Bản xuất chỉ biết selector của một ô, nên ô mật khẩu chỉ có selector thường sẽ được che thành `<value>`. Giá trị của nó vẫn không bao giờ được ghi.

:::
