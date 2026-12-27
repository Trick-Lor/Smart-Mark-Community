---
title: "Chép locator"
description: "Trỏ vào một marker hoặc một phần tử và chép một dòng để bài test dùng tìm lại nó: Playwright assertion, Playwright locator, CSS selector hoặc XPath."
---

# Chép locator

Trỏ vào một marker hoặc một phần tử và chép một dòng để bài test dùng tìm lại nó: Playwright assertion, Playwright locator, CSS selector hoặc XPath.

::: warning Phím tắt sẵn
1. Mở Options (`Ctrl + Alt + ,`) > `Phím tắt` (Keyboard Shortcuts).
2. Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. `Bật tất cả` (Turn all on) ở trên danh sách bật mọi phím cùng lúc.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/copy-locator.vi.png)

Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`.

Cần Smart Mark 1.1.0 trở lên.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/copy-locator-before.vi.jpg" alt="Chép locator - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/copy-locator-after.vi.jpg" alt="Chép locator - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/copy-locator.vi.mp4" poster="/media/copy-locator-before.vi.jpg" width="1280" height="720" aria-label="Chép locator" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + L` | chép locator của marker hoặc phần tử dưới con trỏ |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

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
