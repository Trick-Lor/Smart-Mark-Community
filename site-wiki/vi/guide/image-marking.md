---
title: "Tự tìm và đánh dấu các khối trên trang web"
description: "Smart Mark tự tìm các ô trong ảnh, bạn chỉ cần bấm chọn. Smart Mark là extension Chrome miễn phí để mark và highlight trang web bằng phím tắt."
---

# Chế độ Scan Image

Smart Mark tự tìm các ô trong ảnh, bạn chỉ cần bấm chọn.

<div class="sm-media">
<video class="sm-demo" src="/media/image-marking.vi.mp4" poster="/media/image-marking-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Scan Image" muted loop playsinline controls preload="none"></video>
<a class="sm-button sm-button--brand sm-watch" href="https://www.youtube.com/watch?v=GyLLji8nedw&amp;t=79s" data-video="GyLLji8nedw?start=79&amp;end=126">&#9654; Video hướng dẫn</a>
</div>

## Cách dùng

1. Bấm `Alt + S`. Smart Mark quét vài giây, trang dài thì tự cuộn, rồi khung hiện quanh các ô.
2. Bấm vào ô bạn muốn, hoặc gõ phím mà Smart Mark ghi ở góc ô đó.
3. Bấm `Esc` để dừng. Chỉ ô bạn chọn còn khung đỏ.

**Kết quả:** Khung đỏ ôm đúng ô, không cần kéo chuột.

**Dùng để:** cho người khác biết phải bấm nút nào trong ảnh chiếc remote.

[Thêm Smart Mark vào Chrome](https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl), miễn phí.

::: details Phím tắt và hướng dẫn đầy đủ

### Dùng nhanh

| Phím | Làm gì |
| --- | --- |
| `Alt + S` | quét trang và hiện các khối có nhãn (nhấn lần nữa để thoát) |
| `Esc` | thoát chế độ và bỏ các khung nhãn |

Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + Alt + ,`). Phím mở popup `Ctrl + ,` đổi ở chrome://extensions/shortcuts.

Cần Smart Mark 1.1.0 trở lên.

### Trước khi bắt đầu

- Cài Smart Mark và ghim biểu tượng của nó.
- Mở một trang web bình thường.

### Từng bước

1. Nhấn `Alt + S`. Với cách chụp Screenshot, một toast hiện Đang chụp 1/N trong lúc Smart Mark cuộn qua trang dài; sau đó trang mờ đi và một vạch quét chạy qua màn hình trong lúc phân tích.
2. Mỗi khối tìm được có một khung tím kèm nhãn, và một toast báo tìm được bao nhiêu khối. Nếu toast báo Không thấy khối nào hoặc Không quét được thì không có gì để chọn; hãy thử đổi thiết lập nhận diện.
3. Bấm chuột vào một khối, hoặc nhấn phím nhãn của nó, để đặt marker lên khối đó. Chọn bao nhiêu khối cũng được; bấm lại một khối đã đánh dấu để bỏ marker của nó.
4. Nhấn `Esc` để thoát chế độ. Các khung nhãn biến mất, marker của bạn vẫn còn.

### Chọn bằng phím

- Các khối đang thấy trên màn hình được gắn nhãn theo thứ tự đọc (trên xuống, rồi trái sang phải) và gắn lại khi bạn cuộn.
- Mặc định chín khối đầu mang nhãn `1`-`9`, các khối sau mang chữ `A`-`Z` (bỏ qua I và O). Nhấn một phím là chọn ngay.
- Thích dùng số? Đặt `Kiểu nhãn` (Label style) thành `Số (1, 2 ... 10, 11)` (Numbers (1, 2 ... 10, 11)) trong trang Options. Khi đó, nếu có hơn 9 khối trên màn hình, gõ nhanh hai chữ số: `1` rồi `5` chọn khối 15; gõ riêng `0` chọn khối 10.

### Tinh chỉnh việc nhận diện

- Mở trang Options và mở rộng mục `Nhận diện ảnh` (Image Detection).
- Các thanh trượt `Chi tiết` (Detail), `Khử nhiễu` (Denoise), `Độ nhạy màu` (Color sensitivity) (1-5) và `Cỡ khối tối thiểu` (Min block size) quyết định thế nào thì tính là một khối. `Tham số nâng cao` (Advanced parameters) hiện các giá trị gốc; `Đặt lại nhận diện` (Reset detection) trả tất cả về như cũ.
- `Cách chụp` (Capture method): `Screenshot (chính xác, có cuộn)` (Screenshot (exact, scrolls)) (mặc định, chính xác từng điểm ảnh) hoặc `Render (html2canvas)` (không cuộn trang).
- `Hiệu ứng nhận diện` (Detection animation), `Tốc độ quét` (Scan speed), `Hiện dần` (Reveal animation) (khối hiện dần theo vạch quét, hoặc hiện hết một lần lúc xong), `Cỡ huy hiệu` (Badge size), `Nhãn phím tắt` (Hotkey labels) và `Kiểu nhãn` (Label style) đổi cách hiển thị lúc quét và cách bạn chọn khối.
- Thử thiết lập trên ảnh của chính bạn: trong khung xem trước, dùng `Nạp ảnh` (Load image), hoặc thả hay dán một ảnh chụp màn hình.

### Mẹo

- Marker tạo ở đây là marker bình thường: hoàn tác, làm lại, ô lưu và xóa tất cả đều dùng được.
- Lớp bạn đã ẩn vẫn ẩn khi quét, nên hãy ẩn banner trước nếu nó che chỗ bạn cần (xem Chế độ Hide Layer).
- Việc phân tích chạy ngay trong trình duyệt của bạn. Ảnh của trang không bao giờ được tải lên đâu cả.
- Rời chế độ Scan Image quá 60 giây thì lần `Alt + S` kế tiếp nạp lại OpenCV, nên lần quét đầu sau một quãng nghỉ sẽ chậm hơn.

:::
