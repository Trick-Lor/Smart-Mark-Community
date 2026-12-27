---
title: "Hình dạng và cách ôm"
description: "Đổi hình dạng marker (Chữ nhật, Oval, Thoi) và độ ôm sát mục tiêu ngay bằng bàn phím."
---

# Hình dạng và cách ôm

Đổi hình dạng marker (Chữ nhật, Oval, Thoi) và độ ôm sát mục tiêu ngay bằng bàn phím. Thay đổi áp dụng cho các marker bạn vẽ tiếp theo, ở mọi chế độ đánh dấu.

<div class="sm-before-after">
  <figure>
    <img src="/media/shape-and-fit-before.vi.jpg" alt="Hình dạng và cách ôm - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/shape-and-fit-after.vi.jpg" alt="Hình dạng và cách ôm - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/shape-and-fit.vi.mp4" poster="/media/shape-and-fit-before.vi.jpg" width="1280" height="720" aria-label="Hình dạng và cách ôm" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + O` | xoay vòng hình dạng: `Chữ nhật` (Rectangle), `Oval`, `Thoi` (Diamond) |
| `Alt + W` | xoay vòng cách ôm: `Inscribe`, `Median`, `Circumscribe` |
| `Alt + =` | lề +5 px (thô) |
| `Alt + -` | lề -5 px (thô) |
| `Ctrl + Alt + =` | lề +1 px (tinh) |
| `Ctrl + Alt + -` | lề -1 px (tinh) |
| `Alt + ]` | bo góc +1 px |
| `Alt + [` | bo góc -1 px |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Cài Smart Mark và ghim biểu tượng của nó.
- Đang ở một chế độ đánh dấu bất kỳ (Element, Free Draw hoặc Merge).

### Từng bước

1. Nhấn `Alt + O` để xoay vòng hình dạng: `Chữ nhật` (Rectangle), `Oval`, `Thoi` (Diamond).
2. Nhấn `Alt + W` để xoay vòng cách ôm: `Inscribe` (nằm trong hộp), `Median` (ở giữa), `Circumscribe` (bao quanh hộp).
3. Nhấn `Alt + =` hoặc `Alt + -` để nới hoặc thu hộp 5 px; giữ thêm `Ctrl` để đi từng 1 px.
4. Nhấn `Alt + ]` hoặc `Alt + [` để bo góc tròn hơn hoặc vuông hơn 1 px (chỉ `Chữ nhật` (Rectangle) và `Thoi` (Diamond)).
5. Vẽ một marker - nó dùng hình dạng, cách ôm, lề và bo góc hiện tại.
6. Options > `Cấu hình marker` (Marker Configuration) có các giá trị này, thêm `Lề gốc` (Base offset): số pixel cố định cộng vào mọi marker, ngoài phần lề.

### Mẹo

- Một toast hiện hình dạng và cách ôm hiện tại mỗi lần bạn nhấn phím, nên bạn luôn biết thiết lập đang dùng.
- Oval và Thoi rất hợp để khoanh hoặc chỉ vào mục tiêu tròn hay không đều.

:::
