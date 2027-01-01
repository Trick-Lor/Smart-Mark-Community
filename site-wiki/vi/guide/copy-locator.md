---
title: "Copy locator Playwright, CSS, XPath"
description: "Locator là dòng code chỉ đúng một chỗ trên trang. Bấm vào chỗ đó là chép được, để dán vào bài test tự động. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chép locator

Locator là dòng code chỉ đúng một chỗ trên trang. Bấm vào chỗ đó là chép được, để dán vào bài test tự động.

<div class="sm-media">
<video class="sm-demo" src="/media/copy-locator.vi.mp4" poster="/media/copy-locator-before.vi.jpg" width="1280" height="720" aria-label="Chép locator" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=q6xBF7BEt8I&amp;t=671s" data-video="q6xBF7BEt8I?start=671&amp;end=714">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "locator", bấm `Enter`.
2. Trỏ vào chỗ bạn muốn, chỗ đó sáng lên. Bấm chuột, dòng code được chép.
3. Mở file test trong phần mềm viết code, bấm vào dòng trống, bấm `Ctrl + V`. Dòng code hiện ra.

**Kết quả:** 1 dòng code, ví dụ `await expect(page.getByTestId('todo-title')).toBeVisible();`

**Dùng để:** cho máy tự kiểm tra một dòng có hiện trên trang hay không.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + L`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Chép locator của marker hoặc phần tử".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + L` * | chép locator của marker hoặc phần tử bạn click |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/copy-locator.vi.png)

Cần Smart Mark 1.2.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một trang có phần tử bạn muốn tìm lại từ bài test.

### Từng bước

1. Nhấn `Ctrl + Shift + Alt + L`.
2. Trỏ vào một marker hoặc một phần tử trên trang, nó sáng lên. Click vào nó.
3. Một dòng được chép vào clipboard và toast báo Đã chép locator.
4. Dán vào bài test của bạn.

### Nó trỏ vào đâu

- Marker nhỏ nhất ở chỗ bạn click, nếu nó được tạo bằng chế độ Element, dùng các locator đã lưu lúc marker được tạo.
- Nếu không, là phần tử trang ở chỗ bạn click.
- Không tìm được cách nào chỉ đúng nó: toast báo Không có locator.

### Chọn định dạng

- Options > `Chụp & Xuất` (Capture & Export) > `Định dạng locator` (Locator format): `Playwright assertion` (mặc định), `Playwright locator`, `CSS selector` hoặc `XPath`.
- Dòng mặc định trông như `await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeVisible();`. Định dạng locator bỏ phần `await expect(...)`.
- Smart Mark chọn cách đầu tiên chỉ khớp đúng phần tử đó: thuộc tính test id (như `data-testid`), vai trò kèm tên, label, placeholder, alt text, title, chữ ngắn của chính phần tử (tối đa 40 ký tự), rồi đến đường dẫn CSS. Cách nào không khớp gì hoặc khớp nhiều phần tử thì bị bỏ qua.
- Dấu nháy và dấu gạch chéo ngược được escape cho đúng định dạng bạn chọn.

### Giới hạn

- CSS selector không có dạng cho vai trò hay label, và XPath không có dạng cho vai trò. Dạng chữ của CSS `tag:text-is("x")` chỉ chạy trong Playwright.
- Phần tử nằm trong shadow root không có XPath: toast báo Không dùng được XPath và không chép gì.
- Nếu trang hoặc trình duyệt từ chối clipboard, toast báo Không chép được.
- Dòng nào có chứa ký tự xuống dòng hoặc ký tự điều khiển khác thì không bao giờ được chép: Smart Mark dùng dạng kế tiếp mà nó viết được, và khi không còn dạng nào thì toast báo Không có locator.

:::
