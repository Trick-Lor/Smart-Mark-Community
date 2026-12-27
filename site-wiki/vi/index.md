---
title: "Smart Mark - Đánh dấu và làm nổi bật mọi trang web bằng phím tắt."
titleTemplate: false
description: "Khoanh phần tử, vẽ khung, chọn khối trên những trang chỉ toàn hình, thêm nhãn và số bước, rồi xuất ảnh chụp hoặc hướng dẫn từng bước - tất cả bằng bàn phím. Không máy chủ, không theo dõi."
outline: [2, 3]
pageClass: sm-home
---

# Smart Mark

<p class="sm-lead">Đánh dấu và làm nổi bật mọi trang web bằng phím tắt.</p>

Khoanh phần tử, vẽ khung, chọn khối trên những trang chỉ toàn hình, thêm nhãn và số bước, rồi xuất ảnh chụp hoặc hướng dẫn từng bước - tất cả bằng bàn phím. Không máy chủ, không theo dõi.

<div class="sm-actions"><a class="sm-button sm-button--brand" href="https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl">Thêm vào Chrome</a><a class="sm-button" href="https://github.com/Trick-Lor/smart-mark-community/issues">Góp ý</a><a class="sm-button" href="#quick-start">Bắt đầu nhanh</a></div>

## Bắt đầu nhanh {#quick-start}

1. Cài Smart Mark và ghim biểu tượng của nó lên thanh công cụ.
2. Mở một trang web bình thường rồi nhấn `Alt + Z` để bật chế độ Element.
3. Rê chuột lên một phần tử và nhấn `Shift + Z`: marker đầu tiên đã xong. Nhấn `Esc` để thoát.

<div class="sm-video">
  <iframe src="https://www.youtube-nocookie.com/embed/lzcBs6ZAfHA" title="Video giới thiệu Smart Mark" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
</div>

## Đánh dấu {#mark}

Mỗi mục bên dưới tóm tắt một tính năng; bấm liên kết ở cuối mục để xem hướng dẫn đầy đủ.

### Chế độ Element {#element-marking}

Rê chuột lên bất kỳ phần tử nào trên trang web - nút, ảnh, thẻ hay đoạn văn - rồi thả một marker hình hộp ôm sát phần tử đó. Rất hợp để chỉ điểm trong ảnh chụp màn hình, báo lỗi và bài hướng dẫn.

<video class="sm-demo" src="/media/element-marking.vi.mp4" poster="/media/element-marking-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Element" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + Z` | bật / tắt chế độ Element |
| `Shift + Z` | đặt hoặc bỏ marker trên phần tử đang rê |
| `Ctrl + Shift + Z` | bấm để xóa marker Element |
| `Ctrl + Shift + Alt + Z` | xóa mọi marker Element |

[Hướng dẫn đầy đủ: Chế độ Element](/vi/guide/element-marking)

### Chế độ Free Draw {#free-draw}

Vẽ một marker chữ nhật ở bất kỳ đâu trên trang, không phụ thuộc phần tử nào. Kéo thả tự do, hoặc bấm hai góc đối diện để chính xác hơn.

<video class="sm-demo" src="/media/free-draw.vi.mp4" poster="/media/free-draw-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Free Draw" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + X` | bật / tắt chế độ Free Draw (kéo để vẽ) |
| `Shift + X` | ghim góc thứ nhất, rồi bấm góc đối diện |
| `Ctrl + Shift + X` | bấm để xóa marker Free Draw |
| `Ctrl + Shift + Alt + X` | xóa mọi marker Free Draw |

[Hướng dẫn đầy đủ: Chế độ Free Draw](/vi/guide/free-draw)

### Chế độ Merge {#element-merge}

Đánh dấu chính xác một vùng chữ nhật xác định bởi hai phần tử. Hộp trải từ góc trên trái của phần tử thứ nhất tới góc dưới phải của phần tử thứ hai - lý tưởng để đánh dấu cả một khu vực gồm nhiều phần tử.

<video class="sm-demo" src="/media/element-merge.vi.mp4" poster="/media/element-merge-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Merge" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + Q` | bật / tắt chế độ Merge; nhấn lại sau lần bấm đầu để hủy |
| `Ctrl + Shift + D` | bấm để xóa bất kỳ marker nào |
| `Ctrl + Shift + Alt + D` | xóa mọi marker trên trang |
| `Esc` | thoát chế độ |

[Hướng dẫn đầy đủ: Chế độ Merge](/vi/guide/element-merge)

### Chế độ Image {#image-marking}

Khi cả trang là một ảnh lớn, một video, một SVG hay một ảnh chụp màn hình thì không có phần tử nào để rê chuột. Chế độ Image quét trang, tìm các khối hình và cho bạn chọn bằng cú bấm chuột hoặc một phím.

<video class="sm-demo" src="/media/image-marking.vi.mp4" poster="/media/image-marking-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Image" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + S` | quét trang và hiện các khối có nhãn (nhấn lần nữa để thoát) |
| `Esc` | thoát chế độ và bỏ các khung nhãn |

[Hướng dẫn đầy đủ: Chế độ Image](/vi/guide/image-marking)

### Chế độ Hide Layer {#hide-layer}

Banner cookie, thanh header dính hay một popup đang che chỗ bạn muốn đánh dấu? Ẩn nó bằng một cú bấm, đánh dấu phần bên dưới, rồi cho nó hiện lại khi xong. Không có gì trên trang bị xóa.

<video class="sm-demo" src="/media/hide-layer.vi.mp4" poster="/media/hide-layer-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Hide Layer" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + A` | bật / tắt chế độ Hide Layer, rồi bấm vào một lớp để ẩn nó |
| `Ctrl + Shift + Alt + A` | cho mọi lớp đã ẩn hiện lại (một bước hoàn tác) |
| `Ctrl + Z` | hoàn tác bước vừa rồi, kể cả một lần ẩn |
| `Esc` | rời chế độ Hide Layer |

[Hướng dẫn đầy đủ: Chế độ Hide Layer](/vi/guide/hide-layer)

### Đánh dấu chữ đã bôi đen {#mark-text}

Bôi đen một đoạn chữ, chuột phải, rồi đánh dấu đúng đoạn đó: thành một khung bao quanh, hoặc tô một dải màu lên từng dòng như bút dạ quang.

<video class="sm-demo" src="/media/mark-text.vi.mp4" poster="/media/mark-text-before.vi.jpg" width="1280" height="720" aria-label="Đánh dấu chữ đã bôi đen" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Z` | hoàn tác lần đánh dấu vừa rồi, kể cả cả một đoạn tô |
| `Ctrl + Alt + ,` | mở trang Options để gán phím |

[Hướng dẫn đầy đủ: Đánh dấu chữ đã bôi đen](/vi/guide/mark-text)

### Chế độ Arrow {#arrow-mode}

Chỉ vào một thứ bằng mũi tên: kéo một lần từ điểm đầu tới đầu mũi tên. Mũi tên là marker bình thường, nên hoàn tác, ô lưu và ảnh chụp màn hình đối xử với nó như mọi marker khác.

<video class="sm-demo" src="/media/arrow-mode.vi.mp4" poster="/media/arrow-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Arrow" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + R` | bật / tắt chế độ Arrow (kéo để vẽ) |
| `Ctrl + Shift + X` | bấm để xóa một mũi tên |
| `Esc` | bỏ nét đang kéo và thoát chế độ |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: Chế độ Arrow](/vi/guide/arrow-mode)

### Chế độ Redact {#redact-mode}

Che một thứ bằng vùng làm mờ hoặc hộp đặc: kéo một lần lên nó. Hộp che nó trên trang và trong mọi ảnh Smart Mark tạo ra.

<video class="sm-demo" src="/media/redact-mode.vi.mp4" poster="/media/redact-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Redact" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + B` | bật / tắt chế độ Redact (kéo để che) |
| `Ctrl + Shift + X` | bấm để xóa một vùng Redact |
| `Esc` | bỏ nét đang kéo và thoát chế độ |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: Chế độ Redact](/vi/guide/redact-mode)

### Chế độ Edit: di chuyển và đổi cỡ {#edit-mode}

Đặt marker lệch một chút? Bật chế độ Edit rồi kéo marker để di chuyển, hoặc kéo một tay nắm để đổi cỡ, không cần xóa rồi vẽ lại.

<video class="sm-demo" src="/media/edit-mode.vi.mp4" poster="/media/edit-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Edit: di chuyển và đổi cỡ" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + J` | bật / tắt chế độ Edit |
| `Ctrl + Z` | hoàn tác lần di chuyển hoặc đổi cỡ vừa rồi |
| `Esc` | thoát chế độ Edit |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: Chế độ Edit: di chuyển và đổi cỡ](/vi/guide/edit-mode)

## Giải thích {#explain}

### Nhãn, ghi chú và số bước {#labels-notes-steps}

Viết một nhãn ngắn lên marker, gắn thêm ghi chú dài hơn, và đánh số marker 1, 2, 3 để trang đọc như một danh sách các bước. Rất tiện cho báo lỗi và bài hướng dẫn.

<video class="sm-demo" src="/media/labels-notes-steps.vi.mp4" poster="/media/labels-notes-steps-before.vi.jpg" width="1280" height="720" aria-label="Nhãn, ghi chú và số bước" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + L` | viết nhãn lên marker đang trỏ (hoặc marker mới nhất) |
| `Alt + M` | viết ghi chú lên marker đang trỏ (hoặc marker mới nhất) |
| `Alt + N` | bật / tắt đánh số bước |
| `Esc` | bỏ nhãn hoặc ghi chú đang sửa |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: Nhãn, ghi chú và số bước](/vi/guide/labels-notes-steps)

### Bảng màu marker {#marker-palette}

Đổi màu các marker kế tiếp bằng một phím hoặc một cú click: tám màu có sẵn có tên, cùng những màu tự chọn bạn dùng gần đây.

<video class="sm-demo" src="/media/marker-palette.vi.mp4" poster="/media/marker-palette-before.vi.jpg" width="1280" height="720" aria-label="Bảng màu marker" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + P` | đổi sang màu marker có sẵn kế tiếp |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: Bảng màu marker](/vi/guide/marker-palette)

### Hình dạng và cách ôm {#shape-and-fit}

Đổi hình dạng marker (Chữ nhật, Oval, Thoi) và độ ôm sát mục tiêu ngay bằng bàn phím. Thay đổi áp dụng cho các marker bạn vẽ tiếp theo, ở mọi chế độ đánh dấu.

<video class="sm-demo" src="/media/shape-and-fit.vi.mp4" poster="/media/shape-and-fit-before.vi.jpg" width="1280" height="720" aria-label="Hình dạng và cách ôm" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + O` | xoay vòng hình dạng: `Chữ nhật` (Rectangle), `Oval`, `Thoi` (Diamond) |
| `Alt + W` | xoay vòng cách ôm: `Inscribe`, `Median`, `Circumscribe` |
| `Alt + =` | lề +5 px (thô) |
| `Alt + -` | lề -5 px (thô) |

[Hướng dẫn đầy đủ: Hình dạng và cách ôm](/vi/guide/shape-and-fit)

## Chụp và xuất {#capture}

### Chụp màn hình kèm marker {#screenshot-export}

Tải về một ảnh PNG của trang có vẽ sẵn các marker của bạn - sẵn sàng để dán vào báo cáo lỗi, tài liệu hay khung chat.

<video class="sm-demo" src="/media/screenshot-export.vi.mp4" poster="/media/screenshot-export-before.vi.jpg" width="1280" height="720" aria-label="Chụp màn hình kèm marker" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + S` | tải về ảnh PNG của trang kèm các marker |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: Chụp màn hình kèm marker](/vi/guide/screenshot-export)

### Crop, clipboard và độ trễ khi chụp {#crop-clipboard}

Chụp trang kèm marker theo cách bạn cần: chép ảnh vào clipboard, cắt riêng một vùng, hoặc chờ vài giây trước để kịp mở một menu.

<video class="sm-demo" src="/media/crop-clipboard.vi.mp4" poster="/media/crop-clipboard-before.vi.jpg" width="1280" height="720" aria-label="Crop, clipboard và độ trễ khi chụp" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + C` | chép ảnh trang kèm marker vào clipboard |
| `Alt + C` | bật / tắt chế độ Crop (kéo một hộp để chụp) |
| `Ctrl + Shift + Alt + S` | tải ảnh về thành file PNG |
| `Esc` | hủy lần đếm ngược |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: Crop, clipboard và độ trễ khi chụp](/vi/guide/crop-clipboard)

### Xuất hướng dẫn từng bước {#guide-export}

Biến một trang đã đánh dấu thành bài hướng dẫn nhỏ: một phím tải về file ZIP gồm hướng dẫn Markdown, ảnh cả trang và ảnh cận cảnh của từng bước đã đánh số.

<video class="sm-demo" src="/media/guide-export.vi.mp4" poster="/media/guide-export-before.vi.jpg" width="1280" height="720" aria-label="Xuất hướng dẫn từng bước" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + G` | tải hướng dẫn từng bước về thành file ZIP |
| `Alt + N` | bật / tắt đánh số bước |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: Xuất hướng dẫn từng bước](/vi/guide/guide-export)

### Chép locator {#copy-locator}

Trỏ vào một marker hoặc một phần tử và chép một dòng để bài test dùng tìm lại nó: Playwright assertion, Playwright locator, CSS selector hoặc XPath.

<video class="sm-demo" src="/media/copy-locator.vi.mp4" poster="/media/copy-locator-before.vi.jpg" width="1280" height="720" aria-label="Chép locator" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + L` | chép locator của marker hoặc phần tử dưới con trỏ |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: Chép locator](/vi/guide/copy-locator)

### Chế độ Record và file ghi lại {#record-mode}

Bạn cứ thao tác trên trang, Smart Mark biến những gì bạn làm thành marker đánh số và các bước test. Xuất chúng ra file cho bài test, hoặc nhập một file ghi lại và xem các bước của nó thành marker trên trang.

<video class="sm-demo" src="/media/record-mode.vi.mp4" poster="/media/record-mode-before.vi.jpg" width="1280" height="720" aria-label="Chế độ Record và file ghi lại" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + U` | bật / tắt chế độ Record |
| `Ctrl + Shift + Alt + R` | xuất bản ghi thành file ZIP (recording.json và recording.spec.ts) |
| `Ctrl + Shift + Alt + I` | nhập một file ghi lại; các bước của nó thành marker đánh số |
| `Esc` | dừng ghi |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: Chế độ Record và file ghi lại](/vi/guide/record-mode)

### So sánh trực quan {#visual-compare}

Lưu ảnh của một vùng đã đánh dấu làm ảnh chuẩn. Về sau, so vùng đó với ảnh chuẩn: Smart Mark cho biết nó có đổi không và đổi ở đâu.

<video class="sm-demo" src="/media/visual-compare.vi.mp4" poster="/media/visual-compare-before.vi.jpg" width="1280" height="720" aria-label="So sánh trực quan" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + B` | lưu ảnh chuẩn của vùng marker |
| `Ctrl + Shift + Alt + V` | so vùng với ảnh chuẩn của nó |
| `Esc` | gỡ lớp tô màu của một lần so sánh |

_Phím tắt sẵn: bật trong Options > `Phím tắt` (Keyboard Shortcuts)._

[Hướng dẫn đầy đủ: So sánh trực quan](/vi/guide/visual-compare)

## Quản lý marker {#manage}

### Hoàn tác và làm lại {#history}

Lùi và tiến qua từng thao tác đánh dấu, nên một lần lỡ tay chỉ cách một phím bấm.

<video class="sm-demo" src="/media/history.vi.mp4" poster="/media/history-before.vi.jpg" width="1280" height="720" aria-label="Hoàn tác và làm lại" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Z` | hoàn tác thao tác marker vừa rồi |
| `Ctrl + Y` | làm lại thao tác vừa hoàn tác |

[Hướng dẫn đầy đủ: Hoàn tác và làm lại](/vi/guide/history)

### Xóa marker {#cleanup}

Xóa một marker bằng cách bấm vào nó, hoặc dọn cả trang một lần - dùng được ở mọi chế độ đánh dấu.

<video class="sm-demo" src="/media/cleanup.vi.mp4" poster="/media/cleanup-before.vi.jpg" width="1280" height="720" aria-label="Xóa marker" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + D` | bấm để xóa một marker bất kỳ |
| `Ctrl + Shift + Alt + D` | xóa mọi marker trên trang |
| `Esc` | thoát chế độ xóa |

[Hướng dẫn đầy đủ: Xóa marker](/vi/guide/cleanup)

### Lưu và nạp bố cục {#save-and-load}

Lưu các marker trên một trang vào một ô có số, rồi khôi phục bất cứ lúc nào - tổng cộng 10 ô dùng chung cho mọi trang. Rất hợp cho checklist review dùng lại hoặc khi quay lại trang sau.

<video class="sm-demo" src="/media/save-and-load.vi.mp4" poster="/media/save-and-load-before.vi.jpg" width="1280" height="720" aria-label="Lưu và nạp bố cục" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + Shift + Alt + 0-9` | lưu marker hiện tại vào ô N |
| `Alt + 0-9` | nạp marker từ ô N (thay thế hiện tại) |

[Hướng dẫn đầy đủ: Lưu và nạp bố cục](/vi/guide/save-and-load)

### Bám theo, giữ lại và tự đánh dấu {#keep-and-auto-mark}

Cho marker sống lâu hơn trang: để chúng bám theo phần tử khi bố cục xê dịch, giữ marker của một trang cho lần ghé sau, hoặc lưu một quy tắc đánh dấu lại đúng các phần tử đó mỗi lần trang mở ra.

<video class="sm-demo" src="/media/keep-and-auto-mark.vi.mp4" poster="/media/keep-and-auto-mark-before.vi.jpg" width="1280" height="720" aria-label="Bám theo, giữ lại và tự đánh dấu" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + Z` | chế độ Element, nơi tạo các marker để bám theo phần tử, giữ theo trang hoặc thành quy tắc |
| `Alt + Y` | mở bảng lệnh để chạy Quên marker đã lưu của trang này hoặc Lưu thành quy tắc tự đánh dấu (hai lệnh này không có phím mặc định) |

[Hướng dẫn đầy đủ: Bám theo, giữ lại và tự đánh dấu](/vi/guide/keep-and-auto-mark)

## Tùy biến {#customize}

### Bảng lệnh {#command-palette}

Quên phím tắt? Nhấn một phím, gõ vài chữ của tên lệnh rồi nhấn Enter. Mọi lệnh của Smart Mark nằm trong một danh sách tìm kiếm được, kể cả những lệnh không có phím tắt.

<video class="sm-demo" src="/media/command-palette.vi.mp4" poster="/media/command-palette-before.vi.jpg" width="1280" height="720" aria-label="Bảng lệnh" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Alt + Y` | mở hoặc đóng bảng lệnh |
| `Enter` | chạy lệnh đang chọn |
| `Esc` | đóng bảng lệnh mà không chạy |

[Hướng dẫn đầy đủ: Bảng lệnh](/vi/guide/command-palette)

### Phím tắt tùy chỉnh {#custom-shortcuts}

Đặt tổ hợp phím hợp tay bạn ngay trong trang Options - không cần tải lại. Gần như mọi phím tắt đều đổi được, và phím nào cũng tắt riêng được.

<video class="sm-demo" src="/media/custom-shortcuts.vi.mp4" poster="/media/custom-shortcuts-before.vi.jpg" width="1280" height="720" aria-label="Phím tắt tùy chỉnh" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + ,` | mở popup |
| `Ctrl + Alt + ,` | mở trang Options |

[Hướng dẫn đầy đủ: Phím tắt tùy chỉnh](/vi/guide/custom-shortcuts)

### Khi gõ chữ và tắt theo site {#site-control}

Smart Mark không cản đường bạn: phím tắt tạm nghỉ khi bạn đang gõ chữ, một phím chỉ bị giữ lại khi thật sự có việc để làm, và bạn có thể tắt extension trên những site bạn chọn.

<video class="sm-demo" src="/media/site-control.vi.mp4" poster="/media/site-control-before.vi.jpg" width="1280" height="720" aria-label="Khi gõ chữ và tắt theo site" muted loop playsinline controls preload="none"></video>

| Phím | Làm gì |
| --- | --- |
| `Ctrl + ,` | mở popup (`Tắt trên trang này` (Disable on this site) nằm ở chân popup) |
| `Ctrl + Alt + ,` | mở trang Options (mục `Quyền theo trang` (Site Access)) |

[Hướng dẫn đầy đủ: Khi gõ chữ và tắt theo site](/vi/guide/site-control)

## Tìm hiểu thêm {#more}

Câu hỏi thường gặp, quyền riêng tư và các liên kết nằm ở trang Giới thiệu. [Giới thiệu](/vi/about)
