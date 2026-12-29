---
title: "Copy locator Playwright, CSS, XPath"
description: "Locator là dòng code chỉ đúng một chỗ trên trang. Lấy nó ở đây, dán vào bài test tự động. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chép locator

Locator là dòng code chỉ đúng một chỗ trên trang. Lấy nó ở đây, dán vào bài test tự động.

<div class="sm-media">
<video class="sm-demo" src="/media/copy-locator.vi.mp4" poster="/media/copy-locator-before.vi.jpg" width="1280" height="720" aria-label="Chép locator" muted loop playsinline controls preload="none"></video>
</div>

## Cách dùng

1. Trỏ chuột vào chỗ bạn muốn.
2. Bấm `Alt + Y`. Ô tìm lệnh hiện ra. Gõ "locator", bấm `Enter`.
3. Mở bài test, bấm `Ctrl + V`. Dòng code hiện ra.

**Kết quả:** 1 dòng code, ví dụ `await expect(page.getByTestId('todo-title')).toBeVisible();`

**Dùng để:** cho máy tự kiểm tra một dòng có hiện trên trang hay không.

::: warning * Có phím nhanh hơn: `Ctrl + Shift + Alt + L`, đang tắt sẵn.
Bật lên: `Ctrl + Alt + ,` > `Phím tắt` > tick ô "Chép locator của marker hoặc phần tử dưới con trỏ".
:::

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + L` * | chép locator của marker hoặc phần tử dưới con trỏ |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/copy-locator.vi.png)

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một trang có phần tử bạn muốn tìm lại từ bài test.

### Từng bước

1. Rê chuột lên một marker hoặc một phần tử trên trang.
2. Nhấn `Ctrl + Shift + Alt + L`.
3. Một dòng được chép vào clipboard và một toast hiện nó (cắt ở 80 ký tự).
4. Dán vào bài test của bạn.

### Nó trỏ vào đâu

- Marker nhỏ nhất dưới con trỏ được tạo bằng chế độ Element, dùng các locator đã lưu lúc marker được tạo.
- Nếu không, là phần tử trang đang nằm dưới con trỏ.
- Không có gì để trỏ: một toast báo không tìm thấy locator.

### Chọn định dạng

- Options > `Chụp & Xuất` (Capture & Export) > `Định dạng locator` (Locator format): `Playwright assertion` (mặc định), `Playwright locator`, `CSS selector` hoặc `XPath`.
- Dòng mặc định trông như `await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeVisible();`. Định dạng locator bỏ phần `await expect(...)`.
- Smart Mark chọn cách đầu tiên chỉ khớp đúng phần tử đó: thuộc tính test id (như `data-testid`), vai trò kèm tên, label, placeholder, alt text, title, chữ ngắn của chính phần tử (tối đa 40 ký tự), rồi đến đường dẫn CSS. Cách nào không khớp gì hoặc khớp nhiều phần tử thì bị bỏ qua.
- Dấu nháy và dấu gạch chéo ngược được escape cho đúng định dạng bạn chọn.

### Giới hạn

- CSS selector không có dạng cho vai trò hay label, và XPath không có dạng cho vai trò. Dạng chữ của CSS `tag:text-is("x")` chỉ chạy trong Playwright.
- Phần tử nằm trong shadow root không có XPath: một toast báo vậy và không chép gì.
- Nếu trang hoặc trình duyệt từ chối clipboard, toast hiện dòng đó (cắt ở 240 ký tự) để bạn tự bôi đen và chép.
- Dòng nào có chứa ký tự xuống dòng hoặc ký tự điều khiển khác thì không bao giờ được chép: Smart Mark dùng dạng kế tiếp mà nó viết được, và khi không còn dạng nào thì toast báo không tìm thấy locator.

:::
