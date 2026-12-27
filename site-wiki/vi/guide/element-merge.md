---
title: "Chế độ Merge"
description: "Đánh dấu chính xác một vùng chữ nhật xác định bởi hai phần tử."
---

# Chế độ Merge

Đánh dấu chính xác một vùng chữ nhật xác định bởi hai phần tử. Hộp trải từ góc trên trái của phần tử thứ nhất tới góc dưới phải của phần tử thứ hai - lý tưởng để đánh dấu cả một khu vực gồm nhiều phần tử.

<div class="sm-before-after">
  <figure>
    <img src="/media/element-merge-before.vi.jpg" alt="Chế độ Merge - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/element-merge-after.vi.jpg" alt="Chế độ Merge - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/element-merge.vi.mp4" poster="/media/element-merge-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Merge" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + Q` | bật / tắt chế độ Merge; nhấn lại sau lần bấm đầu để hủy |
| `Ctrl + Shift + D` | bấm để xóa bất kỳ marker nào |
| `Ctrl + Shift + Alt + D` | xóa mọi marker trên trang |
| `Esc` | thoát chế độ |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Cài Smart Mark và ghim biểu tượng của nó.
- Mở một trang web bình thường.

### Từng bước

1. Nhấn `Alt + Q` để bật chế độ Merge.
2. Bấm phần tử thứ nhất. Smart Mark ghi lại góc trên trái của nó và bắt đầu một hộp động.
3. Rê sang phần tử thứ hai. Viền cam cho thấy khoảng sẽ được đánh dấu.
4. Bấm phần tử thứ hai. Marker giờ phủ vùng từ góc trên trái của phần tử một tới góc dưới phải của phần tử hai.
5. Đổi ý sau lần bấm đầu? Nhấn `Alt + Q` lần nữa, hoặc `Esc`, để hủy.
6. Nhấn `Esc` để thoát khi xong.

### Điều chỉnh (tùy chọn)

- `Alt + O` đổi hình dạng, `Alt + W` đổi cách ôm, `Alt + =` / `Alt + -` nới hoặc thu hộp 5 px, `Alt + ]` / `Alt + [` bo góc (xem Hình dạng và cách ôm).
- Mở trang Options để đặt màu cho Merge.

### Hoàn tác và dọn dẹp

- `Ctrl + Z` hoàn tác marker vừa đặt, `Ctrl + Y` làm lại.
- `Ctrl + Shift + D`, rồi bấm vào một marker để xóa riêng nó. Nhấn `Ctrl + Shift + D` lần nữa, hoặc `Esc`, để thoát chế độ xóa.
- `Ctrl + Shift + Alt + D` xóa mọi marker trên trang.
- Khi trên trang không có marker nào, hai phím này không làm gì và được nhường cho trang như bình thường.

### Lưu lại

- `Ctrl + Shift + Alt + 0-9` lưu các marker hiện tại vào ô 0-9.
- `Alt + 0-9` nạp lại marker từ một ô.

### Mẹo

- Dùng khi hộp của một phần tử quá nhỏ - chọn phần tử đầu và phần tử cuối để bao trọn cả vùng.
- Viền cam ở lần bấm thứ hai cho thấy đúng khoảng trước khi bạn chốt.
- Marker Merge tính là marker Element: `Ctrl + Shift + Z` và `Ctrl + Shift + Alt + Z` cũng xóa được nó.
- Có thứ đang che phần tử bạn cần? Giữ `Alt` rồi click vào nó để ẩn trước, giống hệt ở Chế độ Element (Ẩn thứ đang che).

:::
