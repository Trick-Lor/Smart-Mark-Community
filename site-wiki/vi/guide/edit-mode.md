---
title: "Di chuyển, đổi cỡ marker trên trang web"
description: "Kéo marker để di chuyển hoặc đổi cỡ. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chế độ Edit: di chuyển và đổi cỡ

Kéo marker để di chuyển hoặc đổi cỡ.

::: warning Phím tắt sẵn
1. Mở Options (`Ctrl + Alt + ,`) > `Phím tắt` (Keyboard Shortcuts).
2. Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. `Bật tất cả` (Turn all on) ở trên danh sách bật mọi phím cùng lúc.

![Các dòng cần tick trong Options, mục Phím tắt](/media/keys-on/edit-mode.vi.png)

Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`.

Cần Smart Mark 1.1.0 trở lên.
:::

<div class="sm-before-after">
  <figure>
    <img src="/media/edit-mode-before.vi.jpg" alt="Chế độ Edit: di chuyển và đổi cỡ - Trước" loading="lazy">
    <figcaption>Trước</figcaption>
  </figure>
  <figure>
    <img src="/media/edit-mode-after.vi.jpg" alt="Chế độ Edit: di chuyển và đổi cỡ - Sau" loading="lazy">
    <figcaption>Sau</figcaption>
  </figure>
</div>

<video class="sm-demo" src="/media/edit-mode.vi.mp4" poster="/media/edit-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Edit: di chuyển và đổi cỡ" muted loop playsinline controls preload="none"></video>

## Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + J` | bật / tắt chế độ Edit |
| `Ctrl + Z` | hoàn tác lần di chuyển hoặc đổi cỡ vừa rồi |
| `Esc` | thoát chế độ Edit |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).

## Từng bước và mẹo

::: details Mở hướng dẫn đầy đủ

### Trước khi bắt đầu

- Đã cài Smart Mark.
- Trên trang có ít nhất một marker.

### Từng bước

1. Nhấn `Alt + J` để bật chế độ Edit. Một toast báo chế độ đã bật. Khi trên trang chưa có marker, phím này dành cho trang.
2. Rê chuột lên một marker. Marker nhỏ nhất dưới con trỏ hiện khung nét đứt và các tay nắm.
3. Kéo thân marker để di chuyển.
4. Kéo một tay nắm để đổi cỡ. Hộp hoặc vùng Redact có 8 tay nắm; cạnh đối diện đứng yên, và một cạnh không thể ngắn hơn 12 px.
5. Mũi tên có một tay nắm tròn ở mỗi đầu: kéo một đầu để chỉnh hướng mũi tên (dài ít nhất 8 px). Rê sát đường mũi tên để chọn nó.
6. Nhấn `Esc` hoặc `Alt + J` để thoát chế độ.

### Cần biết

- Vùng tô chữ tạo bằng Mark Selected Text (một dải cho mỗi dòng) không có tay nắm; nó chỉ di chuyển được.
- Nhãn, huy hiệu bước và ghi chú đi theo marker, và marker được vẽ lại ở cỡ mới theo đúng hình dạng và kiểu của nó.
- Trang không nhận các lần nhấn chuột khi chế độ Edit đang bật.
- Nếu bạn nhấn `Esc` khi đang kéo, nét kéo bị bỏ và marker quay về chỗ cũ.

### Mẹo

- Mỗi lần kéo xong là một bước hoàn tác: `Ctrl + Z` đưa marker về chỗ cũ.
- Ô lưu, profile và ảnh chụp màn hình dùng vị trí và cỡ mới của marker.
- Khi `Bám theo phần tử` (Follow the element) đang bật (xem Bám theo, giữ lại và tự đánh dấu), một lần di chuyển trong chế độ Edit được tính: marker giữ đúng chỗ bạn đặt.

:::
