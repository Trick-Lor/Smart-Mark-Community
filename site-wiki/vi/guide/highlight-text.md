---
title: "Highlight chữ trên trang web"
description: "Bôi đen một đoạn chữ, từng dòng được tô vàng như dùng bút highlight. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Đánh dấu chữ: tô từng dòng

Bôi đen một đoạn chữ, từng dòng được tô vàng như dùng bút highlight.

<div class="sm-media">
<video class="sm-demo" src="/media/highlight-text.vi.mp4" poster="/media/highlight-text-before.vi.jpg" width="1280" height="720" aria-label="Đánh dấu chữ: tô từng dòng" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=q6xBF7BEt8I&amp;t=176s" data-video="q6xBF7BEt8I?start=176&amp;end=214">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Giữ chuột, kéo qua đoạn chữ để bôi đen.
2. Bấm chuột phải lên chữ, mở `Smart Mark`.
3. Chọn `Đánh dấu chữ: tô từng dòng`. Chữ được tô vàng.

**Kết quả:** Mỗi dòng có một dải màu vàng.

**Dùng để:** tô câu quan trọng trong một bài dài.

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Z` | hoàn tác lần đánh dấu vừa rồi, kể cả cả một đoạn tô |
| `Ctrl + Alt + ,` | mở trang Options để gán phím |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

Cần Smart Mark 1.1.0 trở lên.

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
- Vùng bôi đen dài hơn khoảng 2 000 dòng thì không được đánh dấu; một toast báo Vùng quá lớn.

:::
