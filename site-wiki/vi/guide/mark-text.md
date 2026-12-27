---
title: "Đánh dấu chữ đã bôi đen"
description: "Bôi đen một đoạn chữ, chuột phải, rồi đánh dấu đúng đoạn đó: thành một khung bao quanh, hoặc tô một dải màu lên từng dòng như bút dạ quang."
---

# Đánh dấu chữ đã bôi đen

Bôi đen một đoạn chữ, chuột phải, rồi đánh dấu đúng đoạn đó: thành một khung bao quanh, hoặc tô một dải màu lên từng dòng như bút dạ quang.

::: info
Có từ Smart Mark 1.1.0. Nếu bản bạn đang cài cũ hơn, tính năng này sẽ đến trong lần cập nhật kế tiếp trên Chrome Web Store.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/mark-text-before.vi.jpg" alt="Đánh dấu chữ đã bôi đen - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/mark-text-after.vi.jpg" alt="Đánh dấu chữ đã bôi đen - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/mark-text.vi.mp4" poster="/media/mark-text-before.vi.jpg" width="1280" height="720" aria-label="Đánh dấu chữ đã bôi đen" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Z` | hoàn tác lần đánh dấu vừa rồi, kể cả cả một đoạn tô |
| `Ctrl + Alt + ,` | mở trang Options để gán phím |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Một trang có đoạn chữ bạn muốn chỉ ra.

### Từng bước

1. Bôi đen đoạn chữ bằng chuột.
2. Chuột phải lên đó và mở mục Smart Mark.
3. Chọn Đánh dấu chữ: khung bao (một marker quanh đoạn chữ) hoặc Đánh dấu chữ: tô từng dòng (mỗi dòng một dải màu).
4. Đoạn chữ được đánh dấu, vùng bôi đen tự bỏ, và một toast xác nhận.

### Dùng phím tắt

- Lệnh Đánh dấu chữ đã bôi đen mặc định chưa có phím tắt. Gán phím trong Options > `Phím tắt` (Keyboard Shortcuts), ví dụ `Alt + I`.
- Phím tắt dùng kiểu mặc định: Options > `Cấu hình marker` (Marker Configuration) > `Chữ đã bôi đen` (Selected text) > `Kiểu đánh dấu chữ mặc định` (Default text style) (`Khung bao` (Box) hoặc `Tô từng dòng` (Highlight lines)).
- Khi đã gán, mục chuột phải của kiểu mặc định hiện luôn phím đó, ví dụ Đánh dấu chữ: khung bao (Alt+I). Đổi phím hoặc đổi ngôn ngữ thì menu đổi theo ngay.

### Mẹo

- Một lần tô là một marker dù dài bao nhiêu dòng: một lần `Ctrl + Z` là mất cả đoạn, và ô lưu lưu nguyên đoạn.
- Kiểu khung bao dùng hình dạng, cách ôm, lề và `Marker` hiện tại. Kiểu tô dùng `Tô chữ` (Text highlight) (Options > `Màu & Kiểu dáng` (Colors & Style)), mặc định vàng.
- Chữ trong ô nhập hay vùng văn bản không đánh dấu được; hãy bôi đen chữ trên chính trang.
- Vùng bôi đen dài hơn khoảng 2 000 dòng thì không được đánh dấu; một toast báo vùng quá chi tiết để giữ, hãy đánh dấu phần nhỏ hơn.

:::
