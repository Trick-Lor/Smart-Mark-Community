---
title: "Smart Mark - Đánh dấu và làm nổi bật mọi trang web bằng phím tắt."
titleTemplate: false
description: "Smart Mark giúp bạn đánh dấu và làm nổi bật mọi trang web bằng phím tắt: viền phần tử, vẽ vùng tự do, gộp phần tử, đánh dấu văn bản đã chọn, nhận diện khối ảnh bằng OpenCV, ẩn lớp, thêm nhãn, ghi chú và số bước, vẽ mũi tên và che thông tin, di chuyển và đổi cỡ marker, cắt hoặc chép ảnh chụp, xuất hướng dẫn từng bước, chép locator và ghi lại các bước cho bài test, so sánh một vùng với ảnh chuẩn, lưu bố cục vào 10 ô và xuất ảnh chụp màn hình. Có 12 ngôn ngữ và sáu giao diện; không thu thập dữ liệu, mọi thứ nằm trên máy bạn."
outline: [2, 3]
pageClass: sm-home
---

# Smart Mark

<p class="sm-lead">Đánh dấu và làm nổi bật mọi trang web bằng phím tắt.</p>

Smart Mark giúp bạn đánh dấu và làm nổi bật mọi trang web bằng phím tắt: viền phần tử, vẽ vùng tự do, gộp phần tử, đánh dấu văn bản đã chọn, nhận diện khối ảnh bằng OpenCV, ẩn lớp, thêm nhãn, ghi chú và số bước, vẽ mũi tên và che thông tin, di chuyển và đổi cỡ marker, cắt hoặc chép ảnh chụp, xuất hướng dẫn từng bước, chép locator và ghi lại các bước cho bài test, so sánh một vùng với ảnh chuẩn, lưu bố cục vào 10 ô và xuất ảnh chụp màn hình. Có 12 ngôn ngữ và sáu giao diện; không thu thập dữ liệu, mọi thứ nằm trên máy bạn.

<div class="sm-actions"><a class="sm-button sm-button--brand" href="https://chromewebstore.google.com/detail/smart-mark/hpoalckkedhkjeanpkgjimcnljbddogl">Thêm vào Chrome</a><a class="sm-button" href="https://github.com/Trick-Lor/smart-mark-community/issues">Góp ý</a><a class="sm-button" href="#quick-start">Bắt đầu nhanh</a></div>

## Bắt đầu nhanh {#quick-start}

1. Cài Smart Mark và ghim biểu tượng của nó lên thanh công cụ.
2. Mở một trang web bình thường rồi bấm `Alt + Z` để bật chế độ Element.
3. Rê chuột lên một phần tử và bấm `Shift + Z`: marker đầu tiên đã xong. Bấm `Esc` để thoát.

<div class="sm-video">
  <iframe src="https://www.youtube-nocookie.com/embed/6NlwbRJomok" title="Video giới thiệu Smart Mark" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
</div>

## Tính năng chính {#core-features}

Mỗi mục bên dưới tóm tắt một tính năng; bấm liên kết ở cuối mục để xem hướng dẫn đầy đủ.

### Chế độ Element {#element-marking}

Rê chuột lên bất kỳ phần tử nào trên trang web - nút, ảnh, thẻ hay đoạn văn - rồi thả một marker hình hộp ôm sát phần tử đó. Rất hợp để chỉ điểm trong ảnh chụp màn hình, báo lỗi và bài hướng dẫn.

| Phím | Tác dụng |
| --- | --- |
| `Alt + Z` | bật / tắt chế độ Element |
| `Shift + Z` | đặt hoặc bỏ marker trên phần tử đang rê |
| `Ctrl + Shift + Z` | bấm để xoá marker Element |
| `Ctrl + Shift + Alt + Z` | xoá mọi marker Element |

[Hướng dẫn đầy đủ: Chế độ Element](/vi/guide/element-marking)

### Chế độ Free Draw {#free-draw}

Vẽ một marker chữ nhật ở bất kỳ đâu trên trang, không phụ thuộc phần tử nào. Kéo thả tự do, hoặc bấm hai góc đối diện để chính xác hơn.

| Phím | Tác dụng |
| --- | --- |
| `Alt + X` | bật / tắt chế độ Free Draw (kéo để vẽ) |
| `Shift + X` | chuyển sang chế độ bấm hai góc |
| `Ctrl + Shift + X` | bấm để xoá marker Free Draw |
| `Ctrl + Shift + Alt + X` | xoá mọi marker Free Draw |

[Hướng dẫn đầy đủ: Chế độ Free Draw](/vi/guide/free-draw)

### Chế độ Merge {#element-merge}

Đánh dấu chính xác một vùng chữ nhật xác định bởi hai phần tử. Hộp trải từ góc trên trái của phần tử thứ nhất tới góc dưới phải của phần tử thứ hai - lý tưởng để đánh dấu cả một khu vực gồm nhiều phần tử.

| Phím | Tác dụng |
| --- | --- |
| `Alt + Q` | bật / tắt chế độ Merge; nhấn lại sau lần bấm đầu để huỷ |
| `Ctrl + Shift + D` | bấm để xoá bất kỳ marker nào |
| `Ctrl + Shift + Alt + D` | xoá mọi marker trên trang |
| `Esc` | thoát chế độ |

[Hướng dẫn đầy đủ: Chế độ Merge](/vi/guide/element-merge)

### Hình dạng và cách ôm {#shape-and-fit}

Đổi hình dạng marker (Chữ nhật, Oval, Thoi) và độ ôm sát mục tiêu ngay bằng bàn phím. Thay đổi áp dụng cho các marker bạn vẽ tiếp theo, ở mọi chế độ đánh dấu.

| Phím | Tác dụng |
| --- | --- |
| `Alt + O` | xoay vòng hình dạng: `Chữ nhật` (Rectangle), `Oval`, `Thoi` (Diamond) |
| `Alt + W` | xoay vòng cách ôm: `Inscribe`, `Median`, `Circumscribe` |
| `Alt + =` | lề +5 px (thô) |
| `Alt + -` | lề -5 px (thô) |

[Hướng dẫn đầy đủ: Hình dạng và cách ôm](/vi/guide/shape-and-fit)

### Chế độ Image {#image-marking}

Khi cả trang là một ảnh lớn, một video, một SVG hay một ảnh chụp màn hình thì không có phần tử nào để rê chuột. Đánh dấu theo ảnh quét trang, tìm các khối nhìn thấy được và cho bạn chọn bằng cú bấm hoặc bằng một phím.

| Phím | Tác dụng |
| --- | --- |
| `Alt + S` | quét trang và hiện các khối có số (nhấn lần nữa để thoát) |
| `Esc` | thoát chế độ và xoá các khung số |

[Hướng dẫn đầy đủ: Chế độ Image](/vi/guide/image-marking)

## Tính năng nhỏ {#smaller-features}

### Lưu và nạp bố cục {#save-and-load}

Lưu các marker trên một trang vào một ô có số, rồi khôi phục bất cứ lúc nào - tổng cộng 10 ô dùng chung cho mọi trang. Rất hợp cho checklist review dùng lại hoặc khi quay lại trang sau.

<img class="sm-demo" src="/media/save-and-load.gif" alt="Lưu và nạp bố cục" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Shift + Alt + 0-9` | lưu marker hiện tại vào ô N |
| `Alt + 0-9` | nạp marker từ ô N (thay thế hiện tại) |

[Hướng dẫn đầy đủ: Lưu và nạp bố cục](/vi/guide/save-and-load)

### Hoàn tác và làm lại {#history}

Lùi và tiến qua từng thao tác đánh dấu, nên một lần lỡ tay chỉ cách một phím bấm.

<img class="sm-demo" src="/media/history.gif" alt="Hoàn tác và làm lại" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Z` | hoàn tác thao tác marker vừa rồi |
| `Ctrl + Y` | làm lại thao tác vừa hoàn tác |

[Hướng dẫn đầy đủ: Hoàn tác và làm lại](/vi/guide/history)

### Xoá marker {#cleanup}

Xoá một marker bằng cách bấm vào nó, hoặc dọn cả trang một lần - dùng được ở mọi chế độ đánh dấu.

<img class="sm-demo" src="/media/cleanup.gif" alt="Xoá marker" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Shift + D` | bấm để xoá một marker bất kỳ |
| `Ctrl + Shift + Alt + D` | xoá mọi marker trên trang |
| `Esc` | thoát chế độ xoá |

[Hướng dẫn đầy đủ: Xoá marker](/vi/guide/cleanup)

### Chế độ Hide Layer {#hide-layer}

Banner cookie, thanh header dính hay một popup đang che chỗ bạn muốn đánh dấu? Ẩn nó bằng một cú bấm, đánh dấu phần bên dưới, rồi cho nó hiện lại khi xong. Không có gì trên trang bị xoá.

<img class="sm-demo" src="/media/hide-layer.gif" alt="Chế độ Hide Layer" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Alt + A` | bật / tắt chế độ Hide Layer, rồi bấm vào một lớp để ẩn nó |
| `Ctrl + Shift + Alt + A` | cho mọi lớp đã ẩn hiện lại (một bước hoàn tác) |
| `Ctrl + Z` | hoàn tác bước vừa rồi, kể cả một lần ẩn |
| `Esc` | rời chế độ Hide Layer |

[Hướng dẫn đầy đủ: Chế độ Hide Layer](/vi/guide/hide-layer)

### Đánh dấu chữ đã bôi đen {#mark-text}

Bôi đen một đoạn chữ, chuột phải, rồi đánh dấu đúng đoạn đó: thành một khung bao quanh, hoặc tô một dải màu lên từng dòng như bút dạ quang.

<img class="sm-demo" src="/media/mark-text.gif" alt="Đánh dấu chữ đã bôi đen" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Z` | hoàn tác lần đánh dấu vừa rồi, kể cả cả một đoạn tô |
| `Ctrl + Alt + ,` | mở trang Options để gán phím |

[Hướng dẫn đầy đủ: Đánh dấu chữ đã bôi đen](/vi/guide/mark-text)

### Nhãn, ghi chú và số bước {#labels-notes-steps}

Viết một nhãn ngắn lên marker, gắn thêm ghi chú dài hơn, và đánh số marker 1, 2, 3 để trang đọc như một danh sách các bước. Rất tiện cho báo lỗi và bài hướng dẫn.

| Phím | Tác dụng |
| --- | --- |
| `Alt + L` | viết nhãn lên marker đang trỏ (hoặc marker mới nhất) |
| `Alt + M` | viết ghi chú lên marker đang trỏ (hoặc marker mới nhất) |
| `Alt + N` | bật / tắt đánh số bước |
| `Esc` | bỏ nhãn hoặc ghi chú đang sửa |

[Hướng dẫn đầy đủ: Nhãn, ghi chú và số bước](/vi/guide/labels-notes-steps)

### Chế độ Arrow và Redact {#arrow-redact}

Chỉ vào một thứ bằng mũi tên, hoặc che nó bằng vùng làm mờ hay hộp đặc. Cả hai vẽ bằng một lần kéo và là marker bình thường: hoàn tác, ô lưu và ảnh chụp màn hình đối xử với chúng như mọi marker khác.

| Phím | Tác dụng |
| --- | --- |
| `Alt + R` | bật / tắt chế độ Arrow (kéo để vẽ) |
| `Alt + B` | bật / tắt chế độ Redact (kéo để che) |
| `Ctrl + Shift + X` | bấm để xoá một mũi tên hay một vùng Redact |
| `Esc` | bỏ nét đang kéo và thoát chế độ |

[Hướng dẫn đầy đủ: Chế độ Arrow và Redact](/vi/guide/arrow-redact)

### Chế độ Edit: di chuyển và đổi cỡ {#edit-mode}

Đặt marker lệch một chút? Bật chế độ Edit rồi kéo marker để di chuyển, hoặc kéo một tay nắm để đổi cỡ, không cần xoá rồi vẽ lại.

| Phím | Tác dụng |
| --- | --- |
| `Alt + J` | bật / tắt chế độ Edit |
| `Ctrl + Z` | hoàn tác lần di chuyển hoặc đổi cỡ vừa rồi |
| `Esc` | thoát chế độ Edit |

[Hướng dẫn đầy đủ: Chế độ Edit: di chuyển và đổi cỡ](/vi/guide/edit-mode)

### Bảng màu marker {#marker-palette}

Đổi màu các marker kế tiếp bằng một phím hoặc một cú click: tám màu có sẵn có tên, cùng những màu tự chọn bạn dùng gần đây.

| Phím | Tác dụng |
| --- | --- |
| `Alt + P` | đổi sang màu marker có sẵn kế tiếp |

[Hướng dẫn đầy đủ: Bảng màu marker](/vi/guide/marker-palette)

### Crop, clipboard và độ trễ khi chụp {#crop-clipboard}

Chụp trang kèm marker theo cách bạn cần: chép ảnh vào clipboard, cắt riêng một vùng, hoặc chờ vài giây trước để kịp mở một menu.

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Shift + Alt + C` | chép ảnh trang kèm marker vào clipboard |
| `Alt + C` | bật / tắt chế độ Crop (kéo một hộp để chụp) |
| `Ctrl + Shift + Alt + S` | tải ảnh về thành file PNG |
| `Esc` | huỷ lần đếm ngược |

[Hướng dẫn đầy đủ: Crop, clipboard và độ trễ khi chụp](/vi/guide/crop-clipboard)

### Xuất hướng dẫn từng bước {#guide-export}

Biến một trang đã đánh dấu thành bài hướng dẫn nhỏ: một phím tải về file ZIP gồm hướng dẫn Markdown, ảnh cả trang và ảnh cận cảnh của từng bước đã đánh số.

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Shift + Alt + G` | tải hướng dẫn từng bước về thành file ZIP |
| `Alt + N` | bật / tắt đánh số bước |

[Hướng dẫn đầy đủ: Xuất hướng dẫn từng bước](/vi/guide/guide-export)

### Bám theo, giữ lại và tự đánh dấu {#keep-and-auto-mark}

Cho marker sống lâu hơn trang: để chúng bám theo phần tử khi bố cục xê dịch, giữ marker của một trang cho lần ghé sau, hoặc lưu một quy tắc đánh dấu lại đúng các phần tử đó mỗi lần trang mở ra.

| Phím | Tác dụng |
| --- | --- |
| `Alt + Z` | chế độ Element, nơi tạo các marker để bám theo phần tử, giữ theo trang hoặc thành quy tắc |
| `Alt + Y` | mở bảng lệnh để chạy Quên marker đã lưu của trang này hoặc Lưu thành quy tắc tự đánh dấu (hai lệnh này không có phím mặc định) |

[Hướng dẫn đầy đủ: Bám theo, giữ lại và tự đánh dấu](/vi/guide/keep-and-auto-mark)

### Chép locator {#copy-locator}

Trỏ vào một marker hoặc một phần tử và chép một dòng để bài test dùng tìm lại nó: Playwright assertion, Playwright locator, CSS selector hoặc XPath.

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Shift + Alt + L` | chép locator của marker hoặc phần tử dưới con trỏ |

[Hướng dẫn đầy đủ: Chép locator](/vi/guide/copy-locator)

### Chế độ Record và file ghi lại {#record-mode}

Bạn cứ thao tác trên trang, Smart Mark biến những gì bạn làm thành marker đánh số và các bước test. Xuất chúng ra file cho bài test, hoặc nhập một file ghi lại và xem các bước của nó thành marker trên trang.

| Phím | Tác dụng |
| --- | --- |
| `Alt + U` | bật / tắt chế độ Record |
| `Ctrl + Shift + Alt + R` | xuất bản ghi thành file ZIP (recording.json và recording.spec.ts) |
| `Ctrl + Shift + Alt + I` | nhập một file ghi lại; các bước của nó thành marker đánh số |
| `Esc` | dừng ghi |

[Hướng dẫn đầy đủ: Chế độ Record và file ghi lại](/vi/guide/record-mode)

### So sánh trực quan {#visual-compare}

Lưu ảnh của một vùng đã đánh dấu làm ảnh chuẩn. Về sau, so vùng đó với ảnh chuẩn: Smart Mark cho biết nó có đổi không và đổi ở đâu.

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Shift + Alt + B` | lưu ảnh chuẩn của vùng marker |
| `Ctrl + Shift + Alt + V` | so vùng với ảnh chuẩn của nó |
| `Esc` | gỡ lớp tô màu của một lần so sánh |

[Hướng dẫn đầy đủ: So sánh trực quan](/vi/guide/visual-compare)

### Bảng lệnh {#command-palette}

Quên phím tắt? Nhấn một phím, gõ vài chữ của tên lệnh rồi nhấn Enter. Mọi lệnh của Smart Mark nằm trong một danh sách tìm kiếm được, kể cả những lệnh không có phím tắt.

| Phím | Tác dụng |
| --- | --- |
| `Alt + Y` | mở hoặc đóng bảng lệnh |
| `Enter` | chạy lệnh đang chọn |
| `Esc` | đóng bảng lệnh mà không chạy |

[Hướng dẫn đầy đủ: Bảng lệnh](/vi/guide/command-palette)

### Màu marker {#colors}

Cho mỗi chế độ đánh dấu một màu riêng, để marker Element, marker Free Draw và marker Merge dễ phân biệt chỉ bằng một cái nhìn.

<img class="sm-demo" src="/media/colors.gif" alt="Màu marker" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Alt + ,` | mở trang Options, nơi có phần màu |

[Hướng dẫn đầy đủ: Màu marker](/vi/guide/colors)

### Toast báo chế độ {#notifications}

Một thẻ nhỏ nổi trên trang xác nhận mỗi lần đổi chế độ và mỗi lần nhấn phím tắt, nên bạn luôn biết cái gì đang bật. Có thể tắt nó hoặc ẩn tổ hợp phím.

<img class="sm-demo" src="/media/notifications.gif" alt="Toast báo chế độ" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Alt + T` | bật / tắt toast phím tắt |

[Hướng dẫn đầy đủ: Toast báo chế độ](/vi/guide/notifications)

### Phím tắt tuỳ chỉnh {#custom-shortcuts}

Đặt tổ hợp phím hợp tay bạn ngay trong trang Options - không cần tải lại. Gần như mọi phím tắt đều đổi được, và phím nào cũng tắt riêng được.

<img class="sm-demo" src="/media/custom-shortcuts.gif" alt="Phím tắt tuỳ chỉnh" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + ,` | mở popup |
| `Ctrl + Alt + ,` | mở trang Options |

[Hướng dẫn đầy đủ: Phím tắt tuỳ chỉnh](/vi/guide/custom-shortcuts)

### Popup và Options {#settings}

Mở popup gọn để chỉnh nhanh marker, hoặc trang Options đầy đủ cho mọi thứ - màu, hình dạng, ô lưu, thông báo và phím tắt - tất cả không rời bàn phím.

<img class="sm-demo" src="/media/settings.gif" alt="Popup và Options" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + ,` | mở popup |
| `Ctrl + Alt + ,` | mở trang Options |

[Hướng dẫn đầy đủ: Popup và Options](/vi/guide/settings)

### Theme và ngôn ngữ {#themes}

Đổi diện mạo của popup và trang Options, và ngôn ngữ Smart Mark hiển thị. Có sẵn sáu theme, cả sáng lẫn tối, và 12 ngôn ngữ. Marker trên trang web thì giống nhau ở mọi theme.

<img class="sm-demo" src="/media/themes.gif" alt="Theme và ngôn ngữ" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Alt + ,` | mở trang Options, nơi có ô chọn theme |

[Hướng dẫn đầy đủ: Theme và ngôn ngữ](/vi/guide/themes)

### Tìm kiếm thiết lập {#settings-search}

Tìm bất kỳ thiết lập, mục hay phím tắt nào bằng cách gõ một từ hoặc một tổ hợp phím. Dùng được ở cả popup lẫn trang Options, và nó chỉ lọc rồi nhảy tới - không bao giờ tự chạy một hành động.

<img class="sm-demo" src="/media/settings-search.gif" alt="Tìm kiếm thiết lập" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + ,` | mở popup |
| `Ctrl + Alt + ,` | mở trang Options |

[Hướng dẫn đầy đủ: Tìm kiếm thiết lập](/vi/guide/settings-search)

### Profile và preset {#profiles}

Lưu toàn bộ thiết lập của bạn - mọi tuỳ chọn, các ô lưu marker và các preset - thành một profile có tên. Chuyển qua lại giữa các profile, áp một preset như Highlighter, mang thiết lập sang máy khác bằng một file, và hoàn tác thay đổi bạn không ưng.

<img class="sm-demo" src="/media/profiles.gif" alt="Profile và preset" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Alt + ,` | mở trang Options, nơi có mục `Profile` (Profiles) |

[Hướng dẫn đầy đủ: Profile và preset](/vi/guide/profiles)

### Chụp màn hình kèm marker {#screenshot-export}

Tải về một ảnh PNG của trang có vẽ sẵn các marker của bạn - sẵn sàng để dán vào báo cáo lỗi, tài liệu hay khung chat.

<img class="sm-demo" src="/media/screenshot-export.gif" alt="Chụp màn hình kèm marker" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Shift + Alt + S` | tải về ảnh PNG của trang kèm các marker |

[Hướng dẫn đầy đủ: Chụp màn hình kèm marker](/vi/guide/screenshot-export)

### Kiểu marker {#marker-style}

Quyết định marker trông ra sao và hoạt động thế nào: độ dày nét, nét liền, nét đứt hay nét chấm, độ đậm của nền, lớp phủ tối đến mức nào, toast hiện bao lâu và hoàn tác nhớ bao nhiêu bước. Mọi thay đổi áp dụng ngay.

<img class="sm-demo" src="/media/marker-style.gif" alt="Kiểu marker" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Alt + ,` | mở trang Options, nơi có các dòng chỉnh kiểu |

[Hướng dẫn đầy đủ: Kiểu marker](/vi/guide/marker-style)

### Khi gõ chữ và tắt theo site {#site-control}

Smart Mark không cản đường bạn: phím tắt tạm nghỉ khi bạn đang gõ chữ, một phím chỉ bị giữ lại khi thật sự có việc để làm, và bạn có thể tắt extension trên những site bạn chọn.

<img class="sm-demo" src="/media/site-control.gif" alt="Khi gõ chữ và tắt theo site" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + ,` | mở popup (`Tắt trên trang này` (Disable on this site) nằm ở chân popup) |
| `Ctrl + Alt + ,` | mở trang Options (mục `Quyền theo trang` (Site access)) |

[Hướng dẫn đầy đủ: Khi gõ chữ và tắt theo site](/vi/guide/site-control)

### Chẩn đoán và báo lỗi {#diagnostics}

Smart Mark không ghi gì cho tới khi bạn cho phép. Khi có trục trặc, bật Chẩn đoán, làm lại lỗi một lần, rồi chép một báo cáo ngắn để dán vào phần báo lỗi - báo cáo không rời khỏi máy bạn.

<img class="sm-demo" src="/media/diagnostics.gif" alt="Chẩn đoán và báo lỗi" loading="lazy" decoding="async">

| Phím | Tác dụng |
| --- | --- |
| `Ctrl + Alt + ,` | mở trang Options, nơi có mục `Chẩn đoán` (Diagnostics) |

[Hướng dẫn đầy đủ: Chẩn đoán và báo lỗi](/vi/guide/diagnostics)

## Tìm hiểu thêm {#more}

Câu hỏi thường gặp, quyền riêng tư và các liên kết nằm ở trang Giới thiệu. [Giới thiệu](/vi/about)
