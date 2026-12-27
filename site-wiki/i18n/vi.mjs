/**
 * @file ./site/i18n/vi.mjs
 * @description Vietnamese copy for the docs site, keyed by feature id. Read by .agents/scripts/gen-feature-guides.mjs and gen-landing.mjs; a missing field falls back to English and is printed as a gap, a toneless string aborts the run (lib/toneless-check.mjs). Full diacritics only. Product words stay in English like the extension's own vi locale: Smart Mark, marker, Element / Free Draw / Merge, Image, Options, Oval, Inscribe / Median / Circumscribe, toast; Rectangle is "Chu nhat" and Diamond is "Thoi" there too.
 * @scope project
 * @updated-at 2026-12-23
 */

"use strict";

/** Site-level strings (hero text = tagline, hero tagline = description). */
export const SITE_VI = {
    tagline: "Đánh dấu và làm nổi bật mọi trang web bằng phím tắt.",
    description: "Khoanh phần tử, vẽ khung, chọn khối trên những trang chỉ toàn hình, thêm nhãn và số bước, rồi xuất ảnh chụp hoặc hướng dẫn từng bước - tất cả bằng bàn phím. Không máy chủ, không theo dõi."
};

/** Fixed page labels used by the generators. */
export const LABELS_VI = {
    beforeYouStart : "Trước khi bắt đầu",
    shortcuts      : "Dùng nhanh",
    keys           : "Phím",
    action         : "Làm gì",
    beforeShot     : "Trước",
    afterShot      : "Sau",
    details        : "Từng bước và mẹo",
    detailsOpen    : "Mở hướng dẫn đầy đủ",
    videoSoon      : "Video sẽ có sớm.",
    sinceNote      : "Có từ Smart Mark {version}. Nếu bản bạn đang cài cũ hơn, tính năng này sẽ đến trong lần cập nhật kế tiếp trên Chrome Web Store.",
    rebindNote     : "Các tổ hợp phím trên là mặc định; trừ `Esc`, phím nào cũng đổi được trong trang Options (`Ctrl + ,` đổi ở chrome://extensions/shortcuts).",
    keysOffTitle   : "Phím tắt sẵn",
    keysOffSteps   : [
        "Mở Options (`Ctrl + Alt + ,`) > {{ui:UI_SECTION_SHORTCUTS}}.",
        "Tick ô ở đầu từng dòng được khoanh đỏ trong hình. Có tác dụng ngay, không cần tải lại trang. {{ui:LABEL_SHORTCUTS_ALL_ON}} ở trên danh sách bật mọi phím cùng lúc.",
        "Hoặc không cần phím: mở bảng lệnh (`Alt + Y`), gõ tên công cụ, nhấn `Enter`."
    ],
    keysOffSince   : "Cần Smart Mark {version} trở lên.",
    keysOffAlt     : "Các dòng cần tick trong Options, mục Phím tắt",
    keysOffShort   : "Phím tắt sẵn: bật trong Options > {{ui:UI_SECTION_SHORTCUTS}}.",
    groups         : {
        mark     : "Đánh dấu",
        explain  : "Giải thích",
        capture  : "Chụp và xuất",
        manage   : "Quản lý marker",
        customize: "Tùy biến"
    },
    nav            : {
        "mark-text"         : "Chữ đã bôi đen",
        "edit-mode"         : "Chế độ Edit",
        "labels-notes-steps": "Nhãn và số bước",
        "marker-palette"    : "Màu marker",
        "screenshot-export" : "Chụp màn hình",
        "crop-clipboard"    : "Crop và clipboard",
        "guide-export"      : "Xuất hướng dẫn",
        "keep-and-auto-mark": "Giữ lại và tự đánh dấu",
        "record-mode"       : "Chế độ Record",
        "custom-shortcuts"  : "Phím tắt",
        "site-control"      : "Tắt theo site"
    },
    addToChrome    : "Thêm vào Chrome",
    feedback: "Góp ý",
    readGuide      : "Đọc hướng dẫn",
    howToUse       : "Cách dùng",
    faq            : "Câu hỏi thường gặp",
    demoTitle      : "Video giới thiệu Smart Mark",
    guide          : "Hướng dẫn",
    about          : "Giới thiệu",
    aboutTitle     : "Giới thiệu Smart Mark",
    getStarted     : "Bắt đầu nhanh",
    startSteps     : [
        "Cài Smart Mark và ghim biểu tượng của nó lên thanh công cụ.",
        "Mở một trang web bình thường rồi nhấn `Alt + Z` để bật chế độ Element.",
        "Rê chuột lên một phần tử và nhấn `Shift + Z`: marker đầu tiên đã xong. Nhấn `Esc` để thoát."
    ],
    allFeatures    : "Mỗi mục bên dưới tóm tắt một tính năng; bấm liên kết ở cuối mục để xem hướng dẫn đầy đủ.",
    fullGuide      : "Hướng dẫn đầy đủ",
    moreHeading    : "Tìm hiểu thêm",
    moreText       : "Câu hỏi thường gặp, quyền riêng tư và các liên kết nằm ở trang Giới thiệu.",
    privacyHeading : "Quyền riêng tư",
    privacyText    : "Smart Mark không có máy chủ, không analytics và không theo dõi. Thiết lập và bố cục đã lưu nằm trong bộ nhớ của chính Chrome; nếu bạn bật đồng bộ Chrome, chính Chrome sao chép thiết lập giữa các trình duyệt bạn đã đăng nhập.",
    linksHeading   : "Liên kết",
    linkGithub     : "Kho cộng đồng trên GitHub",
    linkIssues     : "Báo lỗi hoặc góp ý",
    linkPrivacy    : "Chính sách quyền riêng tư (tiếng Anh)",
    linkVideo      : "Video giới thiệu trên YouTube",
    themeLabel     : "Chủ đề"
};

/** One { q, a } per FAQ entry, same order as FAQ in feature-demos.config.mjs. */
export const FAQ_VI = [
    { q: "Smart Mark có miễn phí không?", a: "Có. Smart Mark hoàn toàn miễn phí, không quảng cáo, không cần tài khoản." },
    { q: "Nó có thu thập dữ liệu của tôi không?", a: "Không. Thiết lập và bố cục marker được lưu trong bộ nhớ riêng của Chrome. Nếu bạn bật đồng bộ Chrome, chính Google Chrome sao chép chúng giữa các trình duyệt bạn đã đăng nhập; Smart Mark không có server, không gửi gì cho nhà phát triển hay bên thứ ba, và extension không chứa analytics hay theo dõi nào." },
    { q: "Nó chạy trên trình duyệt nào?", a: "Google Chrome (Manifest V3). Chạy trên mọi trang web bình thường, nhưng không chạy trên các trang nội bộ chrome:// hay Web Store." },
    { q: "Tôi có phải nhớ hết phím tắt không?", a: "Không. Popup hiện phím của các chế độ chính và ô tìm kiếm của nó tìm được mọi phím tắt còn lại, bảng lệnh (`Alt + Y`) tìm lệnh theo tên, một toast hiện chế độ đang bật trong lúc bạn làm việc, và bạn đổi được gần như mọi tổ hợp trong trang Options (phím mở popup đổi ở chrome://extensions/shortcuts, còn Esc thì giữ nguyên)." }
];

const BEFORE_COMMON = ["Cài Smart Mark và ghim biểu tượng của nó.", "Mở một trang web bình thường."];
const SAVE_SECTION = {
    heading: "Lưu lại",
    lines: [
        "- `Ctrl + Shift + Alt + 0-9` lưu các marker hiện tại vào ô 0-9.",
        "- `Alt + 0-9` nạp lại marker từ một ô."
    ]
};
const undoSection = (removeOneKeys, removeAllKeys, what, extraLines = []) => ({
    heading: "Hoàn tác và dọn dẹp",
    lines: [
        "- `Ctrl + Z` hoàn tác marker vừa đặt, `Ctrl + Y` làm lại.",
        `- \`${removeOneKeys}\`, rồi bấm vào một marker để xóa riêng nó. Nhấn \`${removeOneKeys}\` lần nữa, hoặc \`Esc\`, để thoát chế độ xóa.`,
        `- \`${removeAllKeys}\` ${what}.`,
        ...extraLines
    ]
});
const shapeSection = (colorTarget) => ({
    heading: "Chỉnh hình marker (tùy chọn)",
    lines: [
        "- `Alt + O` - đổi hình dạng: {{ui:UI_SHAPE_RECTANGLE}}, {{ui:UI_SHAPE_OVAL}} hoặc {{ui:UI_SHAPE_DIAMOND}}.",
        "- `Alt + W` - đổi cách ôm: {{ui:UI_FIT_INSCRIBE}}, {{ui:UI_FIT_MEDIAN}} hoặc {{ui:UI_FIT_CIRCUMSCRIBE}}.",
        "- `Alt + =` / `Alt + -` - nới hoặc thu hộp 5 px.",
        "- `Alt + ]` / `Alt + [` - bo góc tròn hơn hoặc vuông hơn 1 px ({{ui:UI_SHAPE_RECTANGLE}} và {{ui:UI_SHAPE_DIAMOND}}).",
        `- Mở trang Options để đặt màu cho ${colorTarget}.`
    ]
});

/**
 * Per-feature copy: { title, summary, before[], sections[{ heading, lines[] }],
 * shortcutDescs[] } aligned to the English entry of the same id. Every feature
 * is translated; a field left out falls back to English and is reported.
 */
export const FEATURES_VI = {
    "element-marking": {
        title  : "Chế độ Element",
        summary: "Rê chuột lên bất kỳ phần tử nào trên trang web - nút, ảnh, thẻ hay đoạn văn - rồi thả một marker hình hộp ôm sát phần tử đó. Rất hợp để chỉ điểm trong ảnh chụp màn hình, báo lỗi và bài hướng dẫn.",
        before : ["Cài Smart Mark và ghim biểu tượng của nó.", "Mở một trang web bình thường (không chạy trên các trang nội bộ chrome://)."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Alt + Z` để bật chế độ Element. Một toast nhỏ xác nhận chế độ.",
                    "2. Rê chuột lên một phần tử. Viền xanh dương cho thấy đúng phần tử sẽ được đánh dấu; bản xem trước màu xanh lá cho thấy hình dạng marker.",
                    "3. Click vào phần tử, hoặc nhấn `Shift + Z`, để đặt marker lên nó.",
                    "4. Click lần nữa (hoặc `Shift + Z` lần nữa) để bỏ marker đó. Marker của khung ngoài vẫn giữ nguyên khi bạn click một phần tử nằm bên trong.",
                    "5. Rê sang phần tử khác và đánh dấu theo cùng cách.",
                    "6. Nhấn `Esc` để thoát chế độ Element khi xong."
                ]
            },
            {
                heading: "Ẩn thứ đang che (Alt + click)",
                lines: [
                    "1. Khi đang ở chế độ Element, giữ `Alt` trên phần tử đang che thứ bạn cần, ví dụ banner cookie. Sau một chút (mặc định 300 ms) bản xem trước chuyển đỏ với dấu X lớn.",
                    "2. Vẫn giữ `Alt` và click: phần tử đó bị ẩn, không có marker nào được đặt.",
                    "3. Chọn nhầm? Vẫn giữ `Alt` và lăn chuột lên để chuyển sang phần tử cha, lăn xuống để quay lại. Trang không cuộn trong lúc đó.",
                    "4. Thả `Alt` rồi click như bình thường để đánh dấu thứ nằm bên dưới.",
                    "5. `Ctrl + Z` hiện lại phần tử vừa ẩn; `Ctrl + Shift + Alt + A` hiện lại mọi lớp đã ẩn. Phím, thời gian chờ và cách chuyển phần tử cha nằm ở Options > {{ui:UI_SECTION_BEHAVIOR}} > {{ui:UI_GROUP_HIDE}} (xem Chế độ Hide Layer)."
                ]
            },
            shapeSection("chế độ Element"),
            undoSection("Ctrl + Shift + Z", "Ctrl + Shift + Alt + Z", "xóa mọi marker Element cùng lúc", ["- Marker tạo bằng chế độ Merge cũng tính là marker Element, nên hai phím này xóa cả chúng.", "- Khi trên trang không có marker Element nào, hai phím này không làm gì và được nhường cho trang như bình thường."]),
            SAVE_SECTION,
            {
                heading: "Mẹo",
                lines: [
                    "- Viền xanh dương cho thấy hộp thật của phần tử, nên bạn biết chính xác cái gì được đánh dấu dù marker đã nới lề hay đổi dạng. Viền tự ẩn khi bản xem trước xanh lá đã trùng đúng hộp đó (Chữ nhật, lề bằng 0).",
                    "- Marker nằm yên chỗ bạn đặt: cuộn trang hay trang thay đổi đều không làm nó dịch đi. Tải lại trang thì marker mất, trừ khi bạn đã lưu vào ô."
                ]
            }
        ],
        shortcutDescs: ["bật / tắt chế độ Element", "đặt hoặc bỏ marker trên phần tử đang rê", "bấm để xóa marker Element", "xóa mọi marker Element", "thoát chế độ"]
    },
    "free-draw": {
        title  : "Chế độ Free Draw",
        summary: "Vẽ một marker chữ nhật ở bất kỳ đâu trên trang, không phụ thuộc phần tử nào. Kéo thả tự do, hoặc bấm hai góc đối diện để chính xác hơn.",
        before : BEFORE_COMMON,
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Alt + X` để bật chế độ Free Draw.",
                    "2. Bấm và kéo trên trang để vẽ một hình chữ nhật, thả chuột để đặt marker.",
                    "3. Khi cần khung thật chính xác (không bắt buộc): đưa con trỏ tới góc thứ nhất, nhấn `Shift + X` để ghim điểm đó, rồi bấm vào góc đối diện. Sau marker này, chế độ quay về kéo thả.",
                    "4. Lặp lại để vẽ thêm marker.",
                    "5. Nhấn `Esc` để thoát khi xong."
                ]
            },
            shapeSection("Free Draw"),
            undoSection("Ctrl + Shift + X", "Ctrl + Shift + Alt + X", "xóa mọi marker Free Draw cùng lúc", ["- Khi trên trang không có marker Free Draw nào, hai phím này không làm gì và được nhường cho trang như bình thường."]),
            SAVE_SECTION,
            {
                heading: "Mẹo",
                lines: [
                    "- Trong lúc kéo, viền xanh dương cho thấy hộp thô tính từ điểm bắt đầu, giúp bạn đặt thật chính xác. Viền tự ẩn khi bản xem trước đã trùng đúng hộp đó (Chữ nhật, lề bằng 0).",
                    "- Bấm hai góc tiện khi khó kéo một mạch (ví dụ qua vùng nội dung đang cuộn). Mỗi khung như vậy nhấn `Shift + X` một lần; phím này chỉ có tác dụng khi Free Draw đang bật, nếu không thì được nhường cho trang."
                ]
            }
        ],
        shortcutDescs: ["bật / tắt chế độ Free Draw (kéo để vẽ)", "ghim góc thứ nhất, rồi bấm góc đối diện", "bấm để xóa marker Free Draw", "xóa mọi marker Free Draw", "thoát chế độ"]
    },
    "element-merge": {
        title  : "Chế độ Merge",
        summary: "Đánh dấu chính xác một vùng chữ nhật xác định bởi hai phần tử. Hộp trải từ góc trên trái của phần tử thứ nhất tới góc dưới phải của phần tử thứ hai - lý tưởng để đánh dấu cả một khu vực gồm nhiều phần tử.",
        before : BEFORE_COMMON,
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Alt + Q` để bật chế độ Merge.",
                    "2. Bấm phần tử thứ nhất. Smart Mark ghi lại góc trên trái của nó và bắt đầu một hộp động.",
                    "3. Rê sang phần tử thứ hai. Viền cam cho thấy khoảng sẽ được đánh dấu.",
                    "4. Bấm phần tử thứ hai. Marker giờ phủ vùng từ góc trên trái của phần tử một tới góc dưới phải của phần tử hai.",
                    "5. Đổi ý sau lần bấm đầu? Nhấn `Alt + Q` lần nữa, hoặc `Esc`, để hủy.",
                    "6. Nhấn `Esc` để thoát khi xong."
                ]
            },
            {
                heading: "Điều chỉnh (tùy chọn)",
                lines: [
                    "- `Alt + O` đổi hình dạng, `Alt + W` đổi cách ôm, `Alt + =` / `Alt + -` nới hoặc thu hộp 5 px, `Alt + ]` / `Alt + [` bo góc (xem Hình dạng và cách ôm).",
                    "- Mở trang Options để đặt màu cho Merge."
                ]
            },
            undoSection("Ctrl + Shift + D", "Ctrl + Shift + Alt + D", "xóa mọi marker trên trang", ["- Khi trên trang không có marker nào, hai phím này không làm gì và được nhường cho trang như bình thường."]),
            SAVE_SECTION,
            {
                heading: "Mẹo",
                lines: [
                    "- Dùng khi hộp của một phần tử quá nhỏ - chọn phần tử đầu và phần tử cuối để bao trọn cả vùng.",
                    "- Viền cam ở lần bấm thứ hai cho thấy đúng khoảng trước khi bạn chốt.",
                    "- Marker Merge tính là marker Element: `Ctrl + Shift + Z` và `Ctrl + Shift + Alt + Z` cũng xóa được nó.",
                    "- Có thứ đang che phần tử bạn cần? Giữ `Alt` rồi click vào nó để ẩn trước, giống hệt ở Chế độ Element (Ẩn thứ đang che)."
                ]
            }
        ],
        shortcutDescs: ["bật / tắt chế độ Merge; nhấn lại sau lần bấm đầu để hủy", "bấm để xóa bất kỳ marker nào", "xóa mọi marker trên trang", "thoát chế độ"]
    },
    "shape-and-fit": {
        title  : "Hình dạng và cách ôm",
        summary: "Đổi hình dạng marker (Chữ nhật, Oval, Thoi) và độ ôm sát mục tiêu ngay bằng bàn phím. Thay đổi áp dụng cho các marker bạn vẽ tiếp theo, ở mọi chế độ đánh dấu.",
        before : ["Cài Smart Mark và ghim biểu tượng của nó.", "Đang ở một chế độ đánh dấu bất kỳ (Element, Free Draw hoặc Merge)."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Alt + O` để xoay vòng hình dạng: {{ui:UI_SHAPE_RECTANGLE}}, {{ui:UI_SHAPE_OVAL}}, {{ui:UI_SHAPE_DIAMOND}}.",
                    "2. Nhấn `Alt + W` để xoay vòng cách ôm: {{ui:UI_FIT_INSCRIBE}} (nằm trong hộp), {{ui:UI_FIT_MEDIAN}} (ở giữa), {{ui:UI_FIT_CIRCUMSCRIBE}} (bao quanh hộp).",
                    "3. Nhấn `Alt + =` hoặc `Alt + -` để nới hoặc thu hộp 5 px; giữ thêm `Ctrl` để đi từng 1 px.",
                    "4. Nhấn `Alt + ]` hoặc `Alt + [` để bo góc tròn hơn hoặc vuông hơn 1 px (chỉ {{ui:UI_SHAPE_RECTANGLE}} và {{ui:UI_SHAPE_DIAMOND}}).",
                    "5. Vẽ một marker - nó dùng hình dạng, cách ôm, lề và bo góc hiện tại.",
                    "6. Options > {{ui:UI_SECTION_MARKER_CONFIG}} có các giá trị này, thêm {{ui:UI_BASE_OFFSET_LABEL}}: số pixel cố định cộng vào mọi marker, ngoài phần lề."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Một toast hiện hình dạng và cách ôm hiện tại mỗi lần bạn nhấn phím, nên bạn luôn biết thiết lập đang dùng.",
                    "- Oval và Thoi rất hợp để khoanh hoặc chỉ vào mục tiêu tròn hay không đều."
                ]
            }
        ],
        shortcutDescs: ["xoay vòng hình dạng: {{ui:UI_SHAPE_RECTANGLE}}, {{ui:UI_SHAPE_OVAL}}, {{ui:UI_SHAPE_DIAMOND}}", "xoay vòng cách ôm: {{ui:UI_FIT_INSCRIBE}}, {{ui:UI_FIT_MEDIAN}}, {{ui:UI_FIT_CIRCUMSCRIBE}}", "lề +5 px (thô)", "lề -5 px (thô)", "lề +1 px (tinh)", "lề -1 px (tinh)", "bo góc +1 px", "bo góc -1 px"]
    },
    "save-and-load": {
        title  : "Lưu và nạp bố cục",
        summary: "Lưu các marker trên một trang vào một ô có số, rồi khôi phục bất cứ lúc nào - tổng cộng 10 ô dùng chung cho mọi trang. Rất hợp cho checklist review dùng lại hoặc khi quay lại trang sau.",
        before : ["Đặt vài marker lên trang trước."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Ctrl + Shift + Alt + 0-9` để lưu các marker hiện tại vào ô 0 tới 9.",
                    "2. Tải lại trang hoặc quay lại sau.",
                    "3. Nhấn `Alt + 0-9` để nạp lại marker từ ô đó (thay thế các marker hiện có). Việc nạp là một bước hoàn tác: `Ctrl + Z` gỡ các marker vừa nạp, và `Ctrl + Z` lần thứ hai đưa lại các marker mà chúng đã thay thế.",
                    "4. Popup tô sáng những ô đang có dữ liệu.",
                    "5. Khi trên trang chưa có marker nào, việc lưu không làm gì: một toast báo trang chưa có marker, và ô giữ nguyên dữ liệu cũ."
                ]
            },
            {
                heading: "Quản lý ô lưu",
                lines: [
                    "- Options > {{ui:UI_SECTION_SLOTS}}: dấu x trên một ô xóa ô đó; {{ui:UI_SLOTS_DELETE_ALL}} xóa mọi ô sau khi bạn xác nhận.",
                    "- {{ui:UI_SLOTS_CONFIRM_LABEL}}: khi bật, lưu vào ô đã có marker phải nhấn lần hai trong vòng 3 giây; lần nhấn đầu chỉ hiện toast.",
                    "- {{ui:UI_SLOTS_COUNT_LABEL}} (1-10) đặt số ô hiện trong popup và Options. Ô bị ẩn vẫn giữ phím tắt và dữ liệu."
                ]
            },
            {
                heading: "Khi nào marker mất",
                lines: [
                    "- Marker chưa lưu sẽ mất khi bạn tải lại trang hoặc rời trang. Hãy lưu vào ô trước.",
                    "- Cuộn trang hay trang thay đổi không làm marker dịch đi hay mất; chỉ Clear, hoàn tác hoặc tải lại mới xóa nó.",
                    "- Một ô nạp được trên mọi trang. Nếu ô được lưu ở trang khác, một toast cho biết trang đó."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Phím số trên bàn phím số (numpad) cũng dùng được cho phím tắt ô lưu.",
                    "- Ô lưu nằm trong bộ nhớ riêng của Chrome. Nếu bật đồng bộ Chrome, chính Chrome chép chúng sang các trình duyệt bạn đã đăng nhập; Smart Mark tự nó không gửi đi đâu."
                ]
            }
        ],
        shortcutDescs: ["lưu marker hiện tại vào ô N", "nạp marker từ ô N (thay thế hiện tại)"]
    },
    "history": {
        title  : "Hoàn tác và làm lại",
        summary: "Lùi và tiến qua từng thao tác đánh dấu, nên một lần lỡ tay chỉ cách một phím bấm.",
        before : ["Đặt hoặc xóa vài marker trước."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Ctrl + Z` để hoàn tác thao tác marker vừa rồi.",
                    "2. Nhấn `Ctrl + Y` để làm lại.",
                    "3. Hoàn tác và làm lại áp dụng cho việc tạo và xóa marker, nạp một ô lưu và ẩn một lớp."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Khi không còn gì để hoàn tác, `Ctrl + Z` về lại trang như bình thường (ví dụ để hoàn tác chữ bạn gõ).",
                    "- {{ui:UI_UNDO_DEPTH_LABEL}} (10-500) nằm trong Options > {{ui:UI_SECTION_BEHAVIOR}}."
                ]
            }
        ],
        shortcutDescs: ["hoàn tác thao tác marker vừa rồi", "làm lại thao tác vừa hoàn tác"]
    },
    "cleanup": {
        title  : "Xóa marker",
        summary: "Xóa một marker bằng cách bấm vào nó, hoặc dọn cả trang một lần - dùng được ở mọi chế độ đánh dấu.",
        before : ["Có vài marker trên trang."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Ctrl + Shift + D`, rồi bấm vào bất kỳ marker nào để xóa riêng nó.",
                    "2. Nhấn `Ctrl + Shift + Alt + D` để xóa mọi marker trên trang cùng lúc.",
                    "3. Nhấn `Ctrl + Shift + D` lần nữa, hoặc `Esc`, để rời chế độ xóa. Các marker bạn không bấm vẫn còn."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Khi trên trang không có marker nào, `Ctrl + Shift + D` và `Ctrl + Shift + Alt + D` không làm gì và được nhường cho trang như bình thường; trong bảng lệnh chúng bị làm xám.",
                    "- Mỗi chế độ đánh dấu còn có phím xóa riêng: xem Chế độ Element và Chế độ Free Draw.",
                    "- Xóa marker không làm hiện lại các lớp bạn đã ẩn; dùng `Ctrl + Shift + Alt + A` cho việc đó (xem Chế độ Hide Layer)."
                ]
            }
        ],
        shortcutDescs: ["bấm để xóa một marker bất kỳ", "xóa mọi marker trên trang", "thoát chế độ xóa"]
    },
    "hide-layer": {
        title  : "Chế độ Hide Layer",
        summary: "Banner cookie, thanh header dính hay một popup đang che chỗ bạn muốn đánh dấu? Ẩn nó bằng một cú bấm, đánh dấu phần bên dưới, rồi cho nó hiện lại khi xong. Không có gì trên trang bị xóa.",
        before : ["Đã cài Smart Mark.", "Một trang có thứ gì đó che phần bạn muốn đánh dấu."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Alt + A` để bật chế độ Hide Layer. Phần tử dưới con trỏ có một khung đỏ với dấu X lớn.",
                    "2. Bấm để ẩn nó. Một toast cho biết đang ẩn bao nhiêu lớp, và con số đó cũng hiện trên biểu tượng thanh công cụ.",
                    "3. Đánh dấu phần bên dưới bằng chế độ đánh dấu bất kỳ.",
                    "4. Nhấn `Alt + A` lần nữa hoặc `Esc` để rời chế độ Hide Layer. Các lớp đã ẩn vẫn ẩn.",
                    "5. `Ctrl + Z` hoàn tác một lần ẩn như mọi bước marker khác, `Ctrl + Y` làm lại. `Ctrl + Shift + Alt + A` cho mọi lớp đã ẩn hiện lại cùng lúc."
                ]
            },
            {
                heading: "Ẩn ngay khi đang đánh dấu",
                lines: [
                    "- Trong chế độ Element (`Alt + Z`) hoặc Merge (`Alt + Q`), giữ `Alt`: sau một chút, bản xem trước chuyển sang đỏ. `Alt` + bấm là ẩn; bấm thường vẫn đánh dấu như cũ.",
                    "- Chọn nhầm phần tử? Vẫn giữ phím và lăn chuột lên để chuyển sang phần tử cha, lăn xuống để quay lại. Trang không cuộn trong lúc đó.",
                    "- Trong chế độ Hide Layer (`Alt + A`), lăn chuột chỉ chuyển phần tử cha khi bạn đang giữ `Alt` (hoặc phím ẩn bạn đã chọn); không giữ thì trang cuộn như thường."
                ]
            },
            {
                heading: "Thiết lập",
                lines: [
                    "- Options > {{ui:UI_SECTION_BEHAVIOR}} > {{ui:UI_GROUP_HIDE}}: {{ui:UI_HIDE_IN_PICK_LABEL}} (bật / tắt), {{ui:UI_HIDE_MODIFIER_LABEL}} ({{ui:LABEL_HIDE_MODIFIER_ALT}}, {{ui:LABEL_HIDE_MODIFIER_SHIFT}} hoặc {{ui:LABEL_HIDE_MODIFIER_CTRL}}), {{ui:UI_HIDE_CLIMB_LABEL}} ({{ui:LABEL_HIDE_CLIMB_WHEEL}}, {{ui:LABEL_HIDE_CLIMB_ARROWS}}, {{ui:LABEL_HIDE_CLIMB_PLUS_MINUS}} hoặc {{ui:LABEL_HIDE_CLIMB_CUSTOM}}) và {{ui:UI_HIDE_DELAY_LABEL}} (mặc định 300 ms).",
                    "- Options > {{ui:UI_SECTION_NOTIFICATIONS}}: {{ui:UI_HIDE_TOAST_LABEL}} và {{ui:UI_HIDE_BADGE_LABEL}}. Options > {{ui:UI_SECTION_COLORS}}: {{ui:UI_COLOR_HIDE}}."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Phần tử vẫn nằm trong trang và giữ chỗ của nó, nên bố cục và marker của bạn không dịch đi.",
                    "- Lớp đã ẩn vẫn ẩn ở chế độ Image (`Alt + S`) và khi chụp ảnh trang.",
                    "- Xóa marker không làm lớp đã ẩn hiện lại. Tải lại trang thì mọi thứ hiện lại."
                ]
            }
        ],
        shortcutDescs: ["bật / tắt chế độ Hide Layer, rồi bấm vào một lớp để ẩn nó", "cho mọi lớp đã ẩn hiện lại (một bước hoàn tác)", "hoàn tác bước vừa rồi, kể cả một lần ẩn", "rời chế độ Hide Layer"]
    },
    "mark-text": {
        title  : "Đánh dấu chữ đã bôi đen",
        summary: "Bôi đen một đoạn chữ, chuột phải, rồi đánh dấu đúng đoạn đó: thành một khung bao quanh, hoặc tô một dải màu lên từng dòng như bút dạ quang.",
        before : ["Đã cài Smart Mark.", "Một trang có đoạn chữ bạn muốn chỉ ra."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Bôi đen đoạn chữ bằng chuột.",
                    "2. Chuột phải lên đó và mở mục Smart Mark.",
                    "3. Chọn Đánh dấu chữ: khung bao (một marker quanh đoạn chữ) hoặc Đánh dấu chữ: tô từng dòng (mỗi dòng một dải màu).",
                    "4. Đoạn chữ được đánh dấu, vùng bôi đen tự bỏ, và một toast xác nhận."
                ]
            },
            {
                heading: "Dùng phím tắt",
                lines: [
                    "- Lệnh Đánh dấu chữ đã bôi đen mặc định chưa có phím tắt. Gán phím trong Options > {{ui:UI_SECTION_SHORTCUTS}}, ví dụ `Alt + I`.",
                    "- Phím tắt dùng kiểu mặc định: Options > {{ui:UI_SECTION_MARKER_CONFIG}} > {{ui:UI_GROUP_TEXT}} > {{ui:UI_TEXT_STYLE_LABEL}} ({{ui:LABEL_TEXT_STYLE_BOX}} hoặc {{ui:LABEL_TEXT_STYLE_LINES}}).",
                    "- Khi đã gán, mục chuột phải của kiểu mặc định hiện luôn phím đó, ví dụ Đánh dấu chữ: khung bao (Alt+I). Đổi phím hoặc đổi ngôn ngữ thì menu đổi theo ngay."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Một lần tô là một marker dù dài bao nhiêu dòng: một lần `Ctrl + Z` là mất cả đoạn, và ô lưu lưu nguyên đoạn.",
                    "- Kiểu khung bao dùng hình dạng, cách ôm, lề và {{ui:UI_COLOR_MARKER}} hiện tại. Kiểu tô dùng {{ui:UI_COLOR_TEXT}} (Options > {{ui:UI_SECTION_COLORS}}), mặc định vàng.",
                    "- Chữ trong ô nhập hay vùng văn bản không đánh dấu được; hãy bôi đen chữ trên chính trang.",
                    "- Vùng bôi đen dài hơn khoảng 2 000 dòng thì không được đánh dấu; một toast báo vùng quá chi tiết để giữ, hãy đánh dấu phần nhỏ hơn."
                ]
            }
        ],
        shortcutDescs: ["hoàn tác lần đánh dấu vừa rồi, kể cả cả một đoạn tô", "mở trang Options để gán phím"]
    },
    "labels-notes-steps": {
        title  : "Nhãn, ghi chú và số bước",
        summary: "Viết một nhãn ngắn lên marker, gắn thêm ghi chú dài hơn, và đánh số marker 1, 2, 3 để trang đọc như một danh sách các bước. Rất tiện cho báo lỗi và bài hướng dẫn.",
        before : ["Đã cài Smart Mark.", "Trên trang có ít nhất một marker, ví dụ tạo bằng chế độ Element (`Alt + Z`)."],
        sections: [
            {
                heading: "Viết nhãn",
                lines: [
                    "1. Rê chuột lên một marker rồi nhấn `Alt + L`. Nếu con trỏ không nằm trên marker nào, Smart Mark dùng marker mới nhất. Một ô nhập một dòng hiện ra ở chỗ nhãn sẽ nằm.",
                    "2. Gõ tối đa 80 ký tự.",
                    "3. Nhấn `Enter` hoặc click ra ngoài trang, kể cả khi một chế độ đánh dấu đang bật, để giữ chữ. `Esc` bỏ phần đang sửa. Giữ lại một nhãn rỗng thì nhãn bị xóa.",
                    "4. Khi ô nhập đang có focus, không phím tắt Smart Mark nào chạy và trang không nhận phím nào của bạn.",
                    "5. Khi trên trang chưa có marker nào, `Alt + L` vẫn dành cho trang như bình thường."
                ]
            },
            {
                heading: "Thêm ghi chú",
                lines: [
                    "1. Rê chuột lên một marker rồi nhấn `Alt + M`. Một ô văn bản mở ra dưới góc trên bên phải của marker.",
                    "2. Gõ tối đa 500 ký tự. `Enter` xuống dòng; `Ctrl + Enter` hoặc click ra ngoài để giữ ghi chú; `Esc` bỏ phần đang sửa. Giữ lại một ghi chú rỗng thì ghi chú bị xóa.",
                    "3. Marker có ghi chú hiện một huy hiệu tròn nhỏ ở góc trên bên phải. Rê chuột lên huy hiệu để đọc ghi chú, click để sửa.",
                    "4. Ghi chú không được vẽ vào ảnh chụp màn hình; nó đi vào bản xuất hướng dẫn (xem Xuất hướng dẫn từng bước)."
                ]
            },
            {
                heading: "Đánh số marker thành các bước",
                lines: [
                    "1. Nhấn `Alt + N` để bật đánh số bước. Một toast báo đã bật. Việc này chỉ có hiệu lực trong lần tải trang này.",
                    "2. Đặt marker bằng bất kỳ chế độ nào. Mỗi marker mới nhận số kế tiếp trong một huy hiệu tròn ở góc trên bên trái.",
                    "3. Xóa một marker có số thì các số khép khoảng trống lại; hoàn tác thì mở khoảng trống ra.",
                    "4. Nhấn `Alt + N` lần nữa để tắt đánh số. Marker nạp từ một ô giữ nguyên số cũ và không được đánh số thêm khi nạp. Mũi tên và vùng Redact không bao giờ nhận số."
                ]
            },
            {
                heading: "Hình dạng và cỡ",
                lines: [
                    "- Options > {{ui:UI_SECTION_ANNOTATIONS}}: {{ui:UI_LABEL_PLACE_LABEL}} ({{ui:UI_LABEL_PLACE_ABOVE}}, {{ui:UI_LABEL_PLACE_BELOW}} hoặc {{ui:UI_LABEL_PLACE_INSIDE}}), {{ui:UI_LABEL_FONT_LABEL}} (10-32 px) và {{ui:UI_STEP_BADGE_LABEL}} (16-40 px).",
                    "- Nhãn giữ nguyên vị trí và cỡ chữ lúc nó được viết.",
                    "- Hộp nhãn dùng màu của chính marker, chữ đen hoặc trắng cho dễ đọc."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Nhãn, ghi chú và số thuộc về marker: chúng được lưu trong ô và profile, và hoàn tác, làm lại, xóa tác động lên chúng cùng marker. Sửa một nhãn là một bước hoàn tác.",
                    "- Nhãn và số được vẽ vào ảnh chụp màn hình; ghi chú thì không.",
                    "- Đổi màu marker bằng `Alt + P` (xem Bảng màu marker): nhãn và huy hiệu bước mới sẽ lấy màu đó."
                ]
            }
        ],
        shortcutDescs: ["viết nhãn lên marker đang trỏ (hoặc marker mới nhất)", "viết ghi chú lên marker đang trỏ (hoặc marker mới nhất)", "bật / tắt đánh số bước", "bỏ nhãn hoặc ghi chú đang sửa"]
    },
    "arrow-mode": {
        title  : "Chế độ Arrow",
        summary: "Chỉ vào một thứ bằng mũi tên: kéo một lần từ điểm đầu tới đầu mũi tên. Mũi tên là marker bình thường, nên hoàn tác, ô lưu và ảnh chụp màn hình đối xử với nó như mọi marker khác.",
        before : BEFORE_COMMON,
        sections: [
            {
                heading: "Vẽ mũi tên",
                lines: [
                    "1. Nhấn `Alt + R` để bật chế độ Arrow. Một toast báo chế độ đã bật.",
                    "2. Nhấn chuột ở điểm mũi tên bắt đầu, kéo, rồi thả ở nơi đầu mũi tên cần tới. Lúc kéo bạn thấy mũi tên đúng như sẽ vẽ.",
                    "3. Kéo ngắn hơn 8 px thì không vẽ gì. `Esc` giữa lúc kéo bỏ nét đang kéo và thoát chế độ.",
                    "4. Trang không nhận các lần nhấn chuột này khi chế độ đang bật.",
                    "5. Mũi tên lấy màu, độ dày và kiểu nét hiện tại của marker. {{ui:UI_ARROW_HEAD_LABEL}} trong Options > {{ui:UI_SECTION_ANNOTATIONS}} quyết định đầu mũi tên: {{ui:UI_ARROW_HEAD_END}} (mặc định), {{ui:UI_ARROW_HEAD_BOTH}} hoặc {{ui:UI_ARROW_HEAD_NONE}}. Mũi tên giữ nguyên kiểu lúc nó được vẽ."
                ]
            },
            {
                heading: "Dùng như mọi marker",
                lines: [
                    "- `Ctrl + Z` hoàn tác, `Ctrl + Y` làm lại. `Ctrl + Shift + X`, rồi click, xóa một cái; `Ctrl + Shift + Alt + X` xóa mọi marker Free Draw, kể cả mũi tên và vùng Redact; `Ctrl + Shift + Alt + D` dọn sạch trang. Khi trên trang không có marker Free Draw, mũi tên hay vùng Redact nào, `Ctrl + Shift + X` và `Ctrl + Shift + Alt + X` không làm gì và được nhường cho trang.",
                    "- Ô lưu, profile và ảnh chụp màn hình đều có mũi tên.",
                    "- Mũi tên có thể mang nhãn (`Alt + L`); nó không nhận số bước.",
                    "- Di chuyển, đổi cỡ hoặc chỉnh hướng nó trong chế độ Edit (xem Chế độ Edit: di chuyển và đổi cỡ)."
                ]
            }
        ],
        shortcutDescs: ["bật / tắt chế độ Arrow (kéo để vẽ)", "bấm để xóa một mũi tên", "bỏ nét đang kéo và thoát chế độ"]
    },
    "redact-mode": {
        title  : "Chế độ Redact",
        summary: "Che một thứ bằng vùng làm mờ hoặc hộp đặc: kéo một lần lên nó. Hộp che nó trên trang và trong mọi ảnh Smart Mark tạo ra.",
        before : BEFORE_COMMON,
        sections: [
            {
                heading: "Che bằng Redact",
                lines: [
                    "1. Nhấn `Alt + B` để bật chế độ Redact. Một toast báo chế độ đã bật.",
                    "2. Kéo một hộp lên thứ cần che rồi thả. Kéo ngắn hơn 6 px thì không vẽ gì; `Esc` giữa lúc kéo bỏ nét đang kéo và thoát chế độ.",
                    "3. {{ui:UI_REDACT_STYLE_LABEL}} trong Options > {{ui:UI_SECTION_ANNOTATIONS}}: {{ui:UI_REDACT_STYLE_BLUR}} (mặc định) hoặc {{ui:UI_REDACT_STYLE_SOLID}}. Vùng Redact giữ nguyên kiểu lúc nó được vẽ.",
                    "4. Trong mọi ảnh Smart Mark tạo ra (tải ảnh chụp, chép vào clipboard, Crop, xuất hướng dẫn), vùng Redact luôn được che, dù đang ở chế độ nào: vùng làm mờ được biến thành các khối thô rồi làm mờ, còn hộp đặc được tô phủ lên; cả hai được áp dụng trước khi vẽ khung marker, nhãn và huy hiệu."
                ]
            },
            {
                heading: "Redact không làm được gì",
                lines: [
                    "- Redact che những gì được nhìn thấy trên trang và trong ảnh xuất. Chữ gốc của trang vẫn nằm trong trang, bên dưới.",
                    "- Vì vậy hãy dùng nó để giữ một cái tên hay một con số khỏi lọt vào ảnh chụp, đừng coi nó là cách bảo vệ thông tin."
                ]
            },
            {
                heading: "Dùng như mọi marker",
                lines: [
                    "- `Ctrl + Z` hoàn tác, `Ctrl + Y` làm lại. `Ctrl + Shift + X`, rồi click, xóa một cái; `Ctrl + Shift + Alt + X` xóa mọi marker Free Draw, kể cả mũi tên và vùng Redact; `Ctrl + Shift + Alt + D` dọn sạch trang. Khi trên trang không có marker Free Draw, mũi tên hay vùng Redact nào, `Ctrl + Shift + X` và `Ctrl + Shift + Alt + X` không làm gì và được nhường cho trang.",
                    "- Ô lưu, profile và ảnh chụp màn hình đều có vùng Redact.",
                    "- Vùng Redact không nhận số bước.",
                    "- Di chuyển hoặc đổi cỡ nó trong chế độ Edit (xem Chế độ Edit: di chuyển và đổi cỡ)."
                ]
            }
        ],
        shortcutDescs: ["bật / tắt chế độ Redact (kéo để che)", "bấm để xóa một vùng Redact", "bỏ nét đang kéo và thoát chế độ"]
    },
    "edit-mode": {
        title  : "Chế độ Edit: di chuyển và đổi cỡ",
        summary: "Đặt marker lệch một chút? Bật chế độ Edit rồi kéo marker để di chuyển, hoặc kéo một tay nắm để đổi cỡ, không cần xóa rồi vẽ lại.",
        before : ["Đã cài Smart Mark.", "Trên trang có ít nhất một marker."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Alt + J` để bật chế độ Edit. Một toast báo chế độ đã bật. Khi trên trang chưa có marker, phím này dành cho trang.",
                    "2. Rê chuột lên một marker. Marker nhỏ nhất dưới con trỏ hiện khung nét đứt và các tay nắm.",
                    "3. Kéo thân marker để di chuyển.",
                    "4. Kéo một tay nắm để đổi cỡ. Hộp hoặc vùng Redact có 8 tay nắm; cạnh đối diện đứng yên, và một cạnh không thể ngắn hơn 12 px.",
                    "5. Mũi tên có một tay nắm tròn ở mỗi đầu: kéo một đầu để chỉnh hướng mũi tên (dài ít nhất 8 px). Rê sát đường mũi tên để chọn nó.",
                    "6. Nhấn `Esc` hoặc `Alt + J` để thoát chế độ."
                ]
            },
            {
                heading: "Cần biết",
                lines: [
                    "- Vùng tô chữ tạo bằng Mark Selected Text (một dải cho mỗi dòng) không có tay nắm; nó chỉ di chuyển được.",
                    "- Nhãn, huy hiệu bước và ghi chú đi theo marker, và marker được vẽ lại ở cỡ mới theo đúng hình dạng và kiểu của nó.",
                    "- Trang không nhận các lần nhấn chuột khi chế độ Edit đang bật.",
                    "- Nếu bạn nhấn `Esc` khi đang kéo, nét kéo bị bỏ và marker quay về chỗ cũ."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Mỗi lần kéo xong là một bước hoàn tác: `Ctrl + Z` đưa marker về chỗ cũ.",
                    "- Ô lưu, profile và ảnh chụp màn hình dùng vị trí và cỡ mới của marker.",
                    "- Khi {{ui:UI_FOLLOW_ELEMENT_LABEL}} đang bật (xem Bám theo, giữ lại và tự đánh dấu), một lần di chuyển trong chế độ Edit được tính: marker giữ đúng chỗ bạn đặt."
                ]
            }
        ],
        shortcutDescs: ["bật / tắt chế độ Edit", "hoàn tác lần di chuyển hoặc đổi cỡ vừa rồi", "thoát chế độ Edit"]
    },
    "marker-palette": {
        title  : "Bảng màu marker",
        summary: "Đổi màu các marker kế tiếp bằng một phím hoặc một cú click: tám màu có sẵn có tên, cùng những màu tự chọn bạn dùng gần đây.",
        before : ["Đã cài Smart Mark."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Alt + P`. Màu marker chuyển sang màu có sẵn kế tiếp: {{ui:UI_PALETTE_RED}} (mặc định), {{ui:UI_PALETTE_ORANGE}}, {{ui:UI_PALETTE_YELLOW}}, {{ui:UI_PALETTE_GREEN}}, {{ui:UI_PALETTE_BLUE}}, {{ui:UI_PALETTE_PURPLE}}, {{ui:UI_PALETTE_PINK}}, {{ui:UI_PALETTE_BLACK}}, rồi quay lại màu đầu. Một toast cho biết tên màu.",
                    "2. Một màu không có trong bảng (màu tự chọn) sẽ chuyển về {{ui:UI_PALETTE_RED}} ở lần nhấn kế tiếp.",
                    "3. Đặt marker. Marker, nhãn, mũi tên và huy hiệu bước mới lấy màu này; marker đang có trên trang giữ màu cũ.",
                    "4. Thích dùng chuột? Options > {{ui:UI_SECTION_COLORS}} > {{ui:UI_COLOR_MARKER}} có một hàng ô màu dưới bộ chọn màu, và popup có hàng giống vậy ở {{ui:UI_SECTION_MARKER_CONFIG}} > {{ui:UI_MARKER_COLOR_LABEL}}. Ô màu của màu hiện tại được làm nổi."
                ]
            },
            {
                heading: "Màu gần đây",
                lines: [
                    "- Khi bạn chốt một màu tự chọn trong bộ chọn màu ở Options, nó được thêm vào đầu một danh sách ngắn các màu gần đây (tối đa 5, không bao giờ là màu có sẵn).",
                    "- Màu gần đây hiện sau một vạch ngăn ở cả hai hàng ô màu, nên một cú click là lấy lại được."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Bảng màu đặt cùng thiết lập {{ui:UI_MARKER_COLOR_LABEL}} với bộ chọn màu, nên Options, popup và profile của bạn luôn khớp nhau.",
                    "- Mỗi chế độ đánh dấu vẫn có thể có màu riêng: xem Màu marker."
                ]
            }
        ],
        shortcutDescs: ["đổi sang màu marker có sẵn kế tiếp"]
    },
    "crop-clipboard": {
        title  : "Crop, clipboard và độ trễ khi chụp",
        summary: "Chụp trang kèm marker theo cách bạn cần: chép ảnh vào clipboard, cắt riêng một vùng, hoặc chờ vài giây trước để kịp mở một menu.",
        before : ["Đã cài Smart Mark.", "Trang có ít nhất một marker."],
        sections: [
            {
                heading: "Chép vào clipboard",
                lines: [
                    "1. Đánh dấu những gì bạn muốn chỉ ra.",
                    "2. Nhấn `Ctrl + Shift + Alt + C`. Một toast báo đã chép ảnh. Với trang dài hơn cửa sổ, toast báo đang dựng trang hiện trước.",
                    "3. Dán ảnh vào chat, tài liệu hoặc báo lỗi.",
                    "4. `Ctrl + Shift + Alt + S` thì tải chính bức ảnh đó về thành file (xem Chụp màn hình kèm marker)."
                ]
            },
            {
                heading: "Khi clipboard từ chối",
                lines: [
                    "- Trang hoặc trình duyệt có thể từ chối clipboard: trang không an toàn, chính sách của trang chặn nó, cửa sổ vừa mất focus, hoặc ảnh dựng quá lâu sau lần bạn nhấn phím.",
                    "- Khi đó Smart Mark lưu ảnh thành file và toast báo không chép được ở đây, đã lưu thành file. Hãy tìm trong thư mục tải về."
                ]
            },
            {
                heading: "Cắt một vùng với Crop",
                lines: [
                    "1. Nhấn `Alt + C` để bật chế độ Crop. Một toast báo chế độ đã bật.",
                    "2. Kéo một hộp lên phần bạn muốn rồi thả. Bạn thấy gì trong hộp thì ảnh đúng như vậy, kèm các marker của bạn và nét như trên màn hình.",
                    "3. Hộp nhỏ hơn 8 px ở một cạnh thì không xuất gì. Sau một lần chụp, chế độ tự tắt.",
                    "4. Ảnh đi đâu: Options > {{ui:UI_SECTION_CAPTURE_EXPORT}} > {{ui:UI_EXPORT_REGION_TARGET_LABEL}}: {{ui:UI_EXPORT_TARGET_FILE}} (mặc định, tải về một file `...-region.png`) hoặc {{ui:UI_EXPORT_TARGET_CLIPBOARD}}."
                ]
            },
            {
                heading: "Chờ rồi mới chụp",
                lines: [
                    "- Options > {{ui:UI_SECTION_CAPTURE_EXPORT}} > {{ui:UI_CAPTURE_DELAY_LABEL}}: {{ui:UI_CAPTURE_DELAY_OFF}} (mặc định), {{ui:UI_CAPTURE_DELAY_3}}, {{ui:UI_CAPTURE_DELAY_5}} hoặc {{ui:UI_CAPTURE_DELAY_10}}.",
                    "- Độ trễ áp dụng cho việc tải ảnh về và chép vào clipboard. Chế độ Crop và xuất hướng dẫn không chờ.",
                    "- Một toast đếm ngược 3, 2, 1 rồi mới dựng ảnh. Dùng thời gian đó để mở một menu hoặc rê chuột lên thứ gì đó. `Esc` hủy (toast báo đã hủy chụp) và không lưu gì; tắt Smart Mark cho site đó cũng hủy lần đếm. Nhấn phím lần nữa trong lúc đếm chỉ hiện lại số đếm.",
                    "- Chép vào clipboard chạy được với độ trễ khoảng 3 giây. Từ 5 giây trở lên trình duyệt từ chối và ảnh được lưu thành file, trừ khi bạn click hoặc nhấn một phím trong lúc đếm ngược."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Trang dài hơn cửa sổ được vẽ lại từ một bản sao của trang. Menu chỉ mở khi rê chuột (CSS `:hover`) và video hay trang nhúng của site khác sẽ không có trong ảnh. Crop thì chụp đúng những gì trên màn hình, gồm cả video và trang nhúng.",
                    "- Ảnh được tạo ngay trong trình duyệt của bạn và không có gì được tải lên.",
                    "- Trang có kích thước dựng ảnh quá 30 000 px ở một cạnh, hoặc quá khoảng 67 triệu điểm ảnh, thì không chụp được: toast báo xuất ảnh chụp thất bại.",
                    "- Vùng Redact luôn được che trong ảnh, dù đang ở chế độ nào."
                ]
            }
        ],
        shortcutDescs: ["chép ảnh trang kèm marker vào clipboard", "bật / tắt chế độ Crop (kéo một hộp để chụp)", "tải ảnh về thành file PNG", "hủy lần đếm ngược"]
    },
    "guide-export": {
        title  : "Xuất hướng dẫn từng bước",
        summary: "Biến một trang đã đánh dấu thành bài hướng dẫn nhỏ: một phím tải về file ZIP gồm hướng dẫn Markdown, ảnh cả trang và ảnh cận cảnh của từng bước đã đánh số.",
        before : ["Đã cài Smart Mark.", "Trang có marker, tốt nhất là đã đánh số và có nhãn hoặc ghi chú (xem Nhãn, ghi chú và số bước)."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Alt + N` để bật đánh số bước, rồi đánh dấu các thứ theo thứ tự bạn muốn người đọc làm theo.",
                    "2. Tùy chọn: viết một nhãn (`Alt + L`) và một ghi chú (`Alt + M`) lên từng marker.",
                    "3. Nhấn `Ctrl + Shift + Alt + G`.",
                    "4. Smart Mark tải về `smart-mark-guide-<site>-<date>.zip` và một toast báo đã lưu hướng dẫn."
                ]
            },
            {
                heading: "Trong file ZIP có gì",
                lines: [
                    "- `guide.md`: tiêu đề, địa chỉ trang bỏ phần query và hash, ngày, ảnh cả trang, các bước đã đánh số theo thứ tự (mỗi bước kèm nhãn, ảnh cận cảnh và ghi chú), rồi đến các marker không đánh số nhưng có nhãn hoặc ghi chú.",
                    "- `page.png`: trang kèm marker.",
                    "- `step-1.png`, `step-2.png` và tiếp theo: mỗi bước một ảnh cận cảnh, gồm marker cộng 60 px xung quanh.",
                    "- Chữ lấy từ trang và chữ bạn gõ được escape, nên không làm hỏng Markdown."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Khi trên trang chẳng có gì để viết (không số, không nhãn, không ghi chú), một toast báo cho bạn và không tải gì về.",
                    "- File ZIP được tạo ngay trong trình duyệt của bạn. Không có gì được tải lên.",
                    "- Trang có kích thước dựng ảnh quá 30 000 px ở một cạnh, hoặc quá khoảng 67 triệu điểm ảnh, bị từ chối với toast xuất ảnh chụp thất bại. Vùng Redact luôn được che trong các ảnh.",
                    "- Độ trễ khi chụp và chế độ Crop không áp dụng cho việc xuất hướng dẫn."
                ]
            }
        ],
        shortcutDescs: ["tải hướng dẫn từng bước về thành file ZIP", "bật / tắt đánh số bước"]
    },
    "keep-and-auto-mark": {
        title  : "Bám theo, giữ lại và tự đánh dấu",
        summary: "Cho marker sống lâu hơn trang: để chúng bám theo phần tử khi bố cục xê dịch, giữ marker của một trang cho lần ghé sau, hoặc lưu một quy tắc đánh dấu lại đúng các phần tử đó mỗi lần trang mở ra.",
        before : ["Đã cài Smart Mark.", "Marker tạo bằng chế độ Element (`Alt + Z`); ba tính năng dưới đây dùng tốt nhất với loại marker đó."],
        sections: [
            {
                heading: "Bám theo phần tử",
                lines: [
                    "1. Mở Options > {{ui:UI_SECTION_BEHAVIOR}} và bật {{ui:UI_FOLLOW_ELEMENT_LABEL}} (mặc định là tắt).",
                    "2. Marker tạo bằng chế độ Element nhớ nó đã được tạo trên phần tử nào. Sau khi đổi cỡ cửa sổ, một lần cuộn dừng lại, trang thay đổi hoặc một ảnh tải xong, marker chuyển tới hộp mới của phần tử. Nhãn, huy hiệu và ghi chú đi theo.",
                    "3. Nếu phần tử không còn, marker đứng yên tại chỗ cũ và Smart Mark tìm lại phần tử đó sau 2 đến 16 giây, không phải ngay lập tức. Không có gì bị xóa.",
                    "4. Marker Free Draw, Merge, Image, vùng tô chữ, mũi tên và Redact không thuộc phần tử nào, nên không bao giờ bám theo.",
                    "5. Một lần bám theo không phải là một bước hoàn tác."
                ]
            },
            {
                heading: "Giữ marker theo trang",
                lines: [
                    "1. Mở Options > {{ui:UI_SECTION_SLOTS}} > {{ui:UI_GROUP_PAGES}} và bật {{ui:UI_PAGE_AUTOSAVE_LABEL}} (mặc định là tắt).",
                    "2. Từ lúc đó marker của một trang được lưu sau mỗi thay đổi, chậm khoảng nửa giây, và lưu thêm một lần nữa khi bạn rời trang. Bật thiết lập này lên thì trước hết nó đưa về những gì đã lưu cho trang. Mở lại đúng trang đó thì marker quay về, kèm một toast báo đã khôi phục.",
                    "3. \"Cùng một trang\" nghĩa là cùng site và cùng đường dẫn; phần query và hash phía sau bị bỏ qua.",
                    "4. Marker được khôi phục là trạng thái xuất phát của trang: chúng không thêm bước hoàn tác nào, nên `Ctrl + Z` ngay sau khi nạp vẫn đến tay trang. Marker Element đi tới chỗ phần tử của nó hiện giờ.",
                    "5. Để quên một trang, chạy lệnh Quên marker đã lưu của trang này. Lệnh không có phím mặc định: gán một phím trong Options > {{ui:UI_SECTION_SHORTCUTS}}, hoặc chạy từ bảng lệnh (`Alt + Y`). {{ui:UI_PAGES_CLEAR_ALL}} quên mọi trang.",
                    "6. Giới hạn: một trang cần hơn khoảng 256 000 ký tự dữ liệu marker thì không được lưu (một toast báo); tối đa 200 trang và 2 000 000 ký tự tổng cộng, và các trang được lưu lâu nhất bị bỏ trước. Trang có địa chỉ (site và đường dẫn) dài hơn 1 024 ký tự thì không được giữ.",
                    "7. Trong cửa sổ ẩn danh (incognito), không có gì được giữ hay khôi phục. Ô lưu và ảnh chuẩn so sánh trực quan do chính bạn lưu vẫn được lưu ở đó như trong cửa sổ thường."
                ]
            },
            {
                heading: "Quy tắc tự đánh dấu",
                lines: [
                    "1. Đánh dấu các phần tử bạn muốn bằng chế độ Element.",
                    "2. Chạy lệnh Lưu marker Element thành quy tắc tự đánh dấu. Lệnh không có phím mặc định: gán một phím trong Options > {{ui:UI_SECTION_SHORTCUTS}}, hoặc chạy từ bảng lệnh (`Alt + Y`).",
                    "3. Một toast cho biết bao nhiêu marker đã vào quy tắc và bao nhiêu bị bỏ ra ngoài. Hộp vẽ tay, mũi tên, vùng Redact, vùng tô chữ, marker Merge và Image không thuộc phần tử nào nên bị bỏ ra. Một quy tắc chứa tối đa 30 marker.",
                    "4. Từ giờ, trang nào có địa chỉ khớp quy tắc sẽ có các marker đó trên các phần tử đó mà không cần nhấn phím, kèm một toast báo đã đặt. Phần tử xuất hiện muộn được đánh dấu khi nó xuất hiện (Smart Mark theo dõi khoảng 30 giây).",
                    "5. Việc đặt marker của quy tắc không tạo bước hoàn tác. Marker bạn xóa sẽ vắng mặt cho tới khi trang được tải lại.",
                    "6. Quản lý quy tắc trong Options > {{ui:UI_SECTION_SITES}} > {{ui:UI_GROUP_AUTO_MARK}}: mỗi quy tắc một hàng với tên, mẫu địa chỉ và số marker, một công tắc ({{ui:LABEL_RULE_ON}}), {{ui:LABEL_RULE_EDIT}} và {{ui:LABEL_RULE_DELETE}}, cùng nút {{ui:UI_RULES_DELETE_ALL}}, nút này cũng xóa cả những mục quy tắc mà phiên bản này không đọc được (nếu không thì chúng được giữ nguyên)."
                ]
            },
            {
                heading: "Mẫu địa chỉ",
                lines: [
                    "- Mẫu là một địa chỉ không có `?` hay `#`, ví dụ `https://example.com/docs/*`.",
                    "- Một `*` đứng một mình trong đường dẫn khớp một đoạn; `*` ở cuối khớp phần còn lại; `*.` trước tên miền khớp site đó và các subdomain của nó. Không có biểu thức chính quy.",
                    "- Mẫu được chuẩn hóa khi lưu: cổng mặc định như `:443` bị bỏ và đường dẫn có ký tự không phải ASCII được viết theo cách trình duyệt viết. Đường dẫn có đoạn `..` bị từ chối.",
                    "- Site bạn đã tắt trong Quyền theo trang vẫn tắt, quy tắc cũng vậy."
                ]
            },
            {
                heading: "Những gì được lưu",
                lines: [
                    "- Marker tạo bằng chế độ Element nhớ cách tìm lại phần tử của nó. Việc đó có thể gồm những mẩu ngắn chữ của chính phần tử (tối đa 40 ký tự), vai trò và tên của nó, hoặc một test id. Quy tắc lưu những thứ này cùng mẫu địa chỉ và các nhãn, ghi chú bạn đã viết.",
                    "- Quy tắc nằm trong bộ nhớ đồng bộ của Chrome (khoảng 8 KB cho mọi quy tắc, tối đa 20 quy tắc), nên khi đồng bộ Chrome bật, chính Chrome sao chép chúng sang các trình duyệt khác bạn đã đăng nhập. Smart Mark không gửi gì đi đâu.",
                    "- Giữ marker theo trang lưu các địa chỉ trang (site và đường dẫn) cùng marker trong bộ nhớ của Chrome, chỉ trên máy này. Xóa chúng bằng các lệnh ở trên bất cứ lúc nào.",
                    "- Giữ marker theo trang không bao giờ giữ marker của quy tắc, nên chúng không quay về hai lần."
                ]
            }
        ],
        shortcutDescs: ["chế độ Element, nơi tạo các marker để bám theo phần tử, giữ theo trang hoặc thành quy tắc", "mở bảng lệnh để chạy Quên marker đã lưu của trang này hoặc Lưu thành quy tắc tự đánh dấu (hai lệnh này không có phím mặc định)"]
    },
    "copy-locator": {
        title  : "Chép locator",
        summary: "Trỏ vào một marker hoặc một phần tử và chép một dòng để bài test dùng tìm lại nó: Playwright assertion, Playwright locator, CSS selector hoặc XPath.",
        before : ["Đã cài Smart Mark.", "Một trang có phần tử bạn muốn tìm lại từ bài test."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Rê chuột lên một marker hoặc một phần tử trên trang.",
                    "2. Nhấn `Ctrl + Shift + Alt + L`.",
                    "3. Một dòng được chép vào clipboard và một toast hiện nó (cắt ở 80 ký tự).",
                    "4. Dán vào bài test của bạn."
                ]
            },
            {
                heading: "Nó trỏ vào đâu",
                lines: [
                    "- Marker nhỏ nhất dưới con trỏ được tạo bằng chế độ Element, dùng các locator đã lưu lúc marker được tạo.",
                    "- Nếu không, là phần tử trang đang nằm dưới con trỏ.",
                    "- Không có gì để trỏ: một toast báo không tìm thấy locator."
                ]
            },
            {
                heading: "Chọn định dạng",
                lines: [
                    "- Options > {{ui:UI_SECTION_CAPTURE_EXPORT}} > {{ui:UI_LOCATOR_FORMAT_LABEL}}: {{ui:UI_LOCATOR_FORMAT_ASSERT}} (mặc định), {{ui:UI_LOCATOR_FORMAT_PLAYWRIGHT}}, {{ui:UI_LOCATOR_FORMAT_CSS}} hoặc {{ui:UI_LOCATOR_FORMAT_XPATH}}.",
                    "- Dòng mặc định trông như `await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeVisible();`. Định dạng locator bỏ phần `await expect(...)`.",
                    "- Smart Mark chọn cách đầu tiên chỉ khớp đúng phần tử đó: thuộc tính test id (như `data-testid`), vai trò kèm tên, label, placeholder, alt text, title, chữ ngắn của chính phần tử (tối đa 40 ký tự), rồi đến đường dẫn CSS. Cách nào không khớp gì hoặc khớp nhiều phần tử thì bị bỏ qua.",
                    "- Dấu nháy và dấu gạch chéo ngược được escape cho đúng định dạng bạn chọn."
                ]
            },
            {
                heading: "Giới hạn",
                lines: [
                    "- CSS selector không có dạng cho vai trò hay label, và XPath không có dạng cho vai trò. Dạng chữ của CSS `tag:text-is(\"x\")` chỉ chạy trong Playwright.",
                    "- Phần tử nằm trong shadow root không có XPath: một toast báo vậy và không chép gì.",
                    "- Nếu trang hoặc trình duyệt từ chối clipboard, toast hiện dòng đó (cắt ở 240 ký tự) để bạn tự bôi đen và chép.",
                    "- Dòng nào có chứa ký tự xuống dòng hoặc ký tự điều khiển khác thì không bao giờ được chép: Smart Mark dùng dạng kế tiếp mà nó viết được, và khi không còn dạng nào thì toast báo không tìm thấy locator."
                ]
            }
        ],
        shortcutDescs: ["chép locator của marker hoặc phần tử dưới con trỏ"]
    },
    "record-mode": {
        title  : "Chế độ Record và file ghi lại",
        summary: "Bạn cứ thao tác trên trang, Smart Mark biến những gì bạn làm thành marker đánh số và các bước test. Xuất chúng ra file cho bài test, hoặc nhập một file ghi lại và xem các bước của nó thành marker trên trang.",
        before : [
            "Đã cài Smart Mark.",
            "Một trang web bình thường. Tải một trang mới sẽ kết thúc bản ghi, nên hãy xuất trước khi rời trang."
        ],
        sections: [
            {
                heading: "Ghi lại",
                lines: [
                    "1. Nhấn `Alt + U` để bật chế độ Record. Một toast cảnh báo rằng tải trang mới sẽ kết thúc bản ghi, và một huy hiệu \"đang ghi - số bước\" kèm chấm đỏ nằm ở góc trên bên phải. Huy hiệu không có trong ảnh chụp màn hình và chuột đi xuyên qua nó.",
                    "2. Dùng trang như bình thường. Smart Mark chỉ quan sát; trang vẫn nhận mọi sự kiện nguyên vẹn.",
                    "3. Nó ghi những gì bạn thật sự làm: click, chữ trong một ô nhập sau khi đã ổn định, lựa chọn trong danh sách, checkbox và radio, `Enter` trong ô nhập một dòng (giữ phím `Enter` chỉ ghi một bước), và các thay đổi địa chỉ xảy ra tại chỗ (kể cả quay lại và tiến tới).",
                    "4. Mỗi bước nhận một marker Element có đánh số trên phần tử của nó. Nhiều bước liên tiếp trên cùng một phần tử dùng chung một marker. Xóa marker thì bước của nó rời khỏi bản xuất; hoàn tác thì đưa nó trở lại.",
                    "5. `Alt + U` lần nữa, `Esc`, hoặc bật một chế độ khác sẽ dừng ghi. Khi dừng hoặc xuất, ô bạn đang gõ dở cũng được ghi lại. Một bản ghi chứa tối đa 200 bước và chỉ ghi trong khung (frame) nơi bạn đã nhấn phím."
                ]
            },
            {
                heading: "Xuất",
                lines: [
                    "1. Nhấn `Ctrl + Shift + Alt + R`, trong lúc đang ghi hoặc sau khi đã dừng.",
                    "2. Smart Mark tải về `smart-mark-recording-<site>-<date>.zip` gồm hai file: `recording.json`, viết theo định dạng @puppeteer/replay (setViewport, navigate, click, change và các lần nhấn phím, với selector ARIA, CSS và XPath), và `recording.spec.ts`, một bài test Playwright (goto, click, fill, selectOption, check, uncheck và press, kèm bước kiểm tra địa chỉ sau một lần đổi địa chỉ tại chỗ). Tiêu đề của bản ghi, và tên bài test, là `Smart Mark recording - ` cộng với tên miền (host) của site.",
                    "3. Chưa ghi bước nào thì chỉ có một toast hiện ra.",
                    "4. Việc xuất không chạy gì và không gửi gì. Các file xuất ra chưa được kiểm tra với DevTools Recorder của Chrome, nên đừng chắc chắn là chúng mở được ở đó; chúng được viết theo định dạng @puppeteer/replay.",
                    "5. Muốn bỏ một bản ghi, chạy lệnh Bỏ các bước đã ghi (không có phím mặc định; gán một phím trong Options > {{ui:UI_SECTION_SHORTCUTS}} hoặc dùng bảng lệnh, `Alt + Y`). Lệnh dừng ghi, quên các bước và gỡ marker của chúng."
                ]
            },
            {
                heading: "Những gì không bao giờ được ghi",
                lines: [
                    "- Ô mật khẩu, và các ô đánh dấu là số thẻ, mã dùng một lần, mật khẩu hiện tại hoặc mật khẩu mới, hay có tên, id, nhãn hoặc placeholder trông như bí mật, hoặc có chữ được vẽ thành chấm tròn, không bao giờ được ghi: bước chỉ có `<secret>`.",
                    "- Chữ gõ ở các ô khác được ghi thành `<value>`, trừ khi bạn bật {{ui:UI_RECORD_TYPED_VALUES_LABEL}} trong Options > {{ui:UI_SECTION_CAPTURE_EXPORT}} (mặc định là tắt). Lựa chọn trong danh sách và trạng thái checkbox được giữ nguyên.",
                    "- Khi chưa bật {{ui:UI_RECORD_TYPED_VALUES_LABEL}}, chữ đã gõ cũng không xuất hiện trong phần mô tả phần tử và địa chỉ trang của các bước sau. Một bước mà mọi cách tìm phần tử của nó đều trích dẫn chữ đã gõ sẽ bị bỏ qua, và một toast báo bước không được ghi vì không có cách nào tìm lại phần tử đó.",
                    "- Ô chọn file và ô ẩn không bao giờ được ghi. Địa chỉ chỉ giữ site và đường dẫn.",
                    "- Các bước nằm trong bộ nhớ tạm, chỉ trong lần tải trang này. Chuyển sang trang khác hoàn toàn thì bản ghi kết thúc và mất, nên hãy xuất trước."
                ]
            },
            {
                heading: "Xuất từ Chrome DevTools Recorder",
                lines: [
                    "1. Ghi một luồng thao tác trong bảng Recorder của Chrome DevTools như bình thường.",
                    "2. Smart Mark thêm một mục xuất vào bảng Recorder: mở menu Export của bản ghi và chọn Smart Mark walkthrough. Mục này lưu `<tên bản ghi>.json`. Không có phím và không có cài đặt cho nó.",
                    "3. Mọi giá trị đã gõ trong file được thay bằng `<value>` (hoặc `<secret>` khi selector của ô trông như ô mật khẩu, mã hoặc thẻ). Các ký tự đã gõ, bước chứa mã và bước giả lập mạng bị bỏ đi, và địa chỉ chỉ giữ site và đường dẫn.",
                    "4. Trên trang, nhấn `Ctrl + Shift + Alt + I` và chọn file: các bước của nó thành marker đánh số, như ở phần Nhập một file ghi lại. Chức năng Import của chính Recorder cũng mở được file này.",
                    "5. Bản xuất chỉ biết selector của một ô, nên ô mật khẩu chỉ có selector thường sẽ được che thành `<value>`. Giá trị của nó vẫn không bao giờ được ghi."
                ]
            },
            {
                heading: "Nhập một file ghi lại",
                lines: [
                    "1. Nhấn `Ctrl + Shift + Alt + I`. Một hộp chọn file mở ra cho một file `.json` trên máy: bản xuất từ Chrome DevTools Recorder, một user flow @puppeteer/replay, hoặc `recording.json` trong file ZIP của chính Smart Mark. Nếu trình duyệt không cho mở hộp chọn, một toast nhắc bạn nhấn phím lần nữa.",
                    "2. Mỗi bước trỏ vào một phần tử và tìm thấy đúng một kết quả khớp trên trang này sẽ nhận một marker đánh số và một nhãn ghi hành động (Click, Type, Select, Check, Press Enter). Chữ đã gõ trong file không bao giờ được hiện.",
                    "3. Các bước không đặt được nằm trong một bảng ở góc trên bên phải, kèm vị trí trong file, hành động và lý do. `Esc` hoặc nút đóng sẽ đóng bảng. Một toast cho biết các con số.",
                    "4. Một lần `Ctrl + Z` gỡ mọi marker của lần nhập; `Ctrl + Y` đưa chúng trở lại."
                ]
            },
            {
                heading: "Giới hạn khi nhập",
                lines: [
                    "- File được coi là không đáng tin: tối đa 1 MB và 300 bước, và mục nào không phải loại bước đã biết thì bị bỏ qua.",
                    "- Bước navigate và viewport không làm gì. Bước ở khung hoặc tab khác, và bước có phần tử không tìm thấy hoặc tìm thấy hai lần, được đưa vào bảng.",
                    "- Trong các selector XPath, chỉ dạng đường dẫn thuần mà DevTools Recorder viết (ví dụ `//*[@id=\"main\"]/div/a` hoặc `/html/body/div[2]`) được đọc; selector ARIA, CSS và text của một bước vẫn dùng như trước.",
                    "- Một file không thể trỏ vào các bảng của chính Smart Mark: phần tử nằm trong đó không bao giờ được tìm thấy.",
                    "- Không có gì từ file được lưu lại và không có gì được gửi đi."
                ]
            }
        ],
        shortcutDescs: ["bật / tắt chế độ Record", "xuất bản ghi thành file ZIP (recording.json và recording.spec.ts)", "nhập một file ghi lại; các bước của nó thành marker đánh số", "dừng ghi"]
    },
    "visual-compare": {
        title  : "So sánh trực quan",
        summary: "Lưu ảnh của một vùng đã đánh dấu làm ảnh chuẩn. Về sau, so vùng đó với ảnh chuẩn: Smart Mark cho biết nó có đổi không và đổi ở đâu.",
        before : ["Đã cài Smart Mark.", "Một marker trên vùng bạn muốn theo dõi, tốt nhất là marker Element."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Rê chuột lên marker (khi con trỏ không nằm trên marker nào, marker mới nhất được dùng) rồi nhấn `Ctrl + Shift + Alt + B`. Một toast báo đã lưu ảnh chuẩn.",
                    "2. Về sau, trên cùng trang đó, rê chuột lên marker rồi nhấn `Ctrl + Shift + Alt + V`.",
                    "3. Một toast cho kết quả: không thay đổi; thay đổi kèm tỉ lệ vùng và số khu vực đã đổi; kích thước đã đổi kèm kích thước cũ và mới; hoặc marker chưa có ảnh chuẩn, hãy lưu một ảnh trước.",
                    "4. Khi có thay đổi, một lớp cho chuột đi xuyên qua tô màu các điểm ảnh đã đổi và vẽ một khung quanh mỗi khu vực đã đổi. Nhấn `Esc` để gỡ lớp này; xóa một marker hoặc xóa tất cả marker cũng gỡ lớp này."
                ]
            },
            {
                heading: "Vùng nào",
                lines: [
                    "- Với marker Element có phần tử tìm thấy, vùng là hộp của phần tử đó. Nếu không, vùng là hình chữ nhật của chính marker.",
                    "- Ảnh chuẩn tìm lại vùng của nó qua phần tử: sau khi tải lại, trên một marker mới, vẫn tìm ra. Không có phần tử thì nó khớp theo cùng hình chữ nhật marker trên cùng trang (site và đường dẫn).",
                    "- Vùng nằm một phần ngoài màn hình được cuộn vào tầm nhìn rồi trang được cuộn lại. Toàn bộ vùng phải nằm trong cửa sổ: vùng lớn hơn bị từ chối với toast báo vùng quá lớn, phải vừa trong cửa sổ."
                ]
            },
            {
                heading: "Đọc kỹ trước khi tin",
                lines: [
                    "- Ảnh chuẩn chỉ có giá trị trên cùng một máy, cùng phông chữ, cùng mức zoom và cùng cỡ cửa sổ. So sánh trên máy khác hoặc ở mức zoom khác, bạn sẽ thấy những khác biệt không phải thay đổi thật; Smart Mark báo khi mức zoom khác với lúc lưu ảnh chuẩn hoặc kích thước đã đổi.",
                    "- Phép so sánh là từng điểm ảnh một: một kênh màu lệch quá 16 trên 255 thì tính là đổi. Bất cứ gì làm điểm ảnh dịch đi đều bị tính, kể cả cách dựng phông chữ khác.",
                    "- Ảnh là ảnh Chrome chụp tab đang hiện. Hãy để tab đó ở phía trước. Marker của chính Smart Mark được ẩn khi chụp; vùng Redact vẫn còn, và vùng nằm dưới Redact làm mờ được lưu với độ mờ mạnh giống ảnh chụp màn hình xuất ra. Tính năng chạy trên trang http:// và https://, không chạy trong các khung (frame)."
                ]
            },
            {
                heading: "Ảnh chuẩn được giữ ở đâu",
                lines: [
                    "- Trong bộ nhớ của Chrome, chỉ trên máy này, kèm địa chỉ trang và phần tử của vùng. Tối đa 50 ảnh chuẩn, 1 MB mỗi ảnh và 4 MB tổng cộng; ảnh cũ nhất bị bỏ trước. Lưu lại thì thay ảnh chuẩn của vùng đó. Trang có địa chỉ (site và đường dẫn) dài hơn 1 024 ký tự bị từ chối.",
                    "- Ảnh chuẩn không nằm trong profile và không được gửi đi đâu.",
                    "- Xóa ảnh chuẩn của trang hiện tại bằng lệnh Xóa các ảnh chuẩn của trang này (không có phím mặc định; gán một phím trong Options > {{ui:UI_SECTION_SHORTCUTS}} hoặc dùng bảng lệnh, `Alt + Y`), hoặc xóa tất cả bằng Options > {{ui:UI_SECTION_SLOTS}} > {{ui:UI_GROUP_PAGES}} > {{ui:UI_BASELINES_DELETE_ALL}}."
                ]
            }
        ],
        shortcutDescs: ["lưu ảnh chuẩn của vùng marker", "so vùng với ảnh chuẩn của nó", "gỡ lớp tô màu của một lần so sánh"]
    },
    "command-palette": {
        title  : "Bảng lệnh",
        summary: "Quên phím tắt? Nhấn một phím, gõ vài chữ của tên lệnh rồi nhấn Enter. Mọi lệnh của Smart Mark nằm trong một danh sách tìm kiếm được, kể cả những lệnh không có phím tắt.",
        before : ["Đã cài Smart Mark.", "Mở một trang web bình thường."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Alt + Y`. Một ô tìm kiếm mở ra gần đầu trang.",
                    "2. Gõ một phần tên hoặc nhóm của lệnh, hoặc một tổ hợp phím như `alt+z`. Tên lệnh hiện theo ngôn ngữ Smart Mark của bạn.",
                    "3. Di chuyển bằng phím mũi tên và nhấn `Enter` để chạy lệnh, hoặc click vào một hàng. Hộp tự đóng.",
                    "4. `Esc`, click ra ngoài hộp, hoặc `Alt + Y` lần nữa sẽ đóng hộp mà không chạy gì. Khi không có gì khớp, hộp báo không có lệnh nào khớp."
                ]
            },
            {
                heading: "Danh sách hiện gì",
                lines: [
                    "- Mọi lệnh dùng được trên trang, kèm nhóm và phím hiện tại của nó. Lệnh không có phím cũng nằm trong danh sách; đây là cách dễ nhất để chạy Lưu thành quy tắc tự đánh dấu, Quên marker đã lưu và Bỏ các bước đã ghi.",
                    "- Khi ô tìm còn trống, năm lệnh bạn chạy gần nhất từ bảng lệnh hiện trước, dưới {{ui:TOAST_PALETTE_RECENT}}; phần còn lại nằm dưới {{ui:TOAST_PALETTE_OTHER}}. Lệnh mới nhất được chọn sẵn, nên `Alt + Y` rồi `Enter` là chạy lại nó. Lệnh bạn chạy bằng phím tắt không được thêm vào.",
                    "- Lệnh chưa chạy được lúc này bị làm xám kèm lý do (chưa có gì để hoàn tác, trang chưa có marker, chưa ghi bước nào, và tương tự). Phím mũi tên bỏ qua nó.",
                    "- 20 hàng của ô lưu chỉ hiện khi chữ bạn gõ khớp với chúng.",
                    "- Không có trong danh sách: phím mở popup (của Chrome), `Esc`, chính bảng lệnh, và những lệnh cần vị trí con trỏ để nhắm, như đánh dấu phần tử đang rê chuột."
                ]
            },
            {
                heading: "Cần biết",
                lines: [
                    "- Khi hộp đang mở, nó nhận mọi phím và click: trang không thấy phím nào bạn gõ, và click vào một hàng, hay cú click thứ hai của một lần double click lên hàng đó, không bao giờ đánh dấu hay ẩn thứ nằm bên dưới. Chế độ hiện tại vẫn bật.",
                    "- Một lệnh chạy từ bảng lệnh đi qua cùng các bước kiểm tra như phím của nó. Site bạn đã tắt vẫn tắt, nhưng phím tắt bạn đã tắt trong Options vẫn chạy được từ bảng lệnh.",
                    "- Nhãn, ghi chú, chép locator và ảnh chuẩn dùng vị trí con trỏ từ trước khi hộp mở.",
                    "- Bảng lệnh lấy màu theo theme Smart Mark của bạn. Danh sách lệnh vừa dùng chỉ lưu trên máy này: chỉ tên lệnh, không có gì về trang web. Cửa sổ ẩn danh không thêm gì vào danh sách."
                ]
            }
        ],
        shortcutDescs: ["mở hoặc đóng bảng lệnh", "chạy lệnh đang chọn", "đóng bảng lệnh mà không chạy"]
    },
    "colors": {
        title  : "Màu marker",
        summary: "Cho mỗi chế độ đánh dấu một màu riêng, để marker Element, marker Free Draw và marker Merge dễ phân biệt chỉ bằng một cái nhìn.",
        before : ["Mở trang Options (`Ctrl + Alt + ,`)."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Mở trang Options và mở rộng mục {{ui:UI_SECTION_COLORS}}.",
                    "2. Chọn màu cho từng chế độ: {{ui:UI_COLOR_MARKER}}, Element, Free Draw, Merge, Remove, Image và {{ui:UI_COLOR_HIDE}}.",
                    "3. {{ui:UI_GROUP_OUTLINE}} có màu riêng: {{ui:UI_OUTLINE_LABEL}} (hộp trên phần tử thật khi bạn chọn) và {{ui:UI_OUTLINE_MERGE_LABEL}}, kèm {{ui:UI_OUTLINE_WIDTH_LABEL}}.",
                    "4. {{ui:UI_GROUP_OVERLAY}} đặt màu lớp phủ tối trên trang trong lúc Free Draw và Merge.",
                    "5. Thay đổi áp dụng ngay - bản xem trước, viền và marker tương ứng đều đổi sang màu đã chọn.",
                    "6. {{ui:UI_COLOR_FORMAT_LABEL}} quyết định mọi ô màu hiện và nhận giá trị thế nào: chữ HEX, hoặc số RGB / HSL.",
                    "7. {{ui:UI_RESET_COLORS}} đưa màu và kiểu về giá trị của profile đang chọn."
                ]
            }
        ],
        shortcutDescs: ["mở trang Options, nơi có phần màu"]
    },
    "notifications": {
        title  : "Toast báo chế độ",
        summary: "Một thẻ nhỏ nổi trên trang xác nhận mỗi lần đổi chế độ và mỗi lần nhấn phím tắt, nên bạn luôn biết cái gì đang bật. Có thể tắt nó hoặc ẩn tổ hợp phím.",
        before : ["Đã cài Smart Mark."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Bật một chế độ bất kỳ - toast hiện ở cuối trang.",
                    "2. Nhấn `Alt + T` để bật hoặc tắt toast.",
                    "3. Options > {{ui:UI_SECTION_NOTIFICATIONS}}: bật hoặc tắt {{ui:UI_NOTIFY_TOAST_LABEL}} và {{ui:UI_NOTIFY_TOAST_COMBO_LABEL}}, đặt {{ui:UI_NOTIFY_TOAST_DURATION_LABEL}} (0,5-5 giây), {{ui:UI_NOTIFY_TOAST_FADE_LABEL}} và {{ui:UI_NOTIFY_TOAST_POSITION_LABEL}} ({{ui:UI_NOTIFY_POSITION_BOTTOM}} hoặc {{ui:UI_NOTIFY_POSITION_TOP}})."
                ]
            },
            {
                heading: "Các thông báo khác",
                lines: [
                    "- {{ui:UI_NOTIFY_DESKTOP_LABEL}}: thông báo hệ thống khi Smart Mark bắt đầu nạp trên một trang và khi đã sẵn sàng (mỗi tab một lần, không tính iframe). Mặc định tắt; bật trong Options > {{ui:UI_SECTION_NOTIFICATIONS}}.",
                    "- {{ui:UI_HIDE_TOAST_LABEL}} và {{ui:UI_HIDE_BADGE_LABEL}}: số lớp đã ẩn hiện sau mỗi lần ẩn, và con số trên biểu tượng thanh công cụ (xem Chế độ Hide Layer)."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Toggle combo display và Toggle desktop notifications không có phím mặc định. Gán phím cho chúng trong Options > {{ui:UI_SECTION_SHORTCUTS}} nếu bạn hay bật tắt."
                ]
            }
        ],
        shortcutDescs: ["bật / tắt toast phím tắt"]
    },
    "custom-shortcuts": {
        title  : "Phím tắt tùy chỉnh",
        summary: "Đặt tổ hợp phím hợp tay bạn ngay trong trang Options - không cần tải lại. Gần như mọi phím tắt đều đổi được, và phím nào cũng tắt riêng được.",
        before : ["Mở trang Options (`Ctrl + Alt + ,`)."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Mở trang Options và mở rộng mục {{ui:UI_SECTION_SHORTCUTS}}.",
                    "2. Bấm {{ui:LABEL_SHORTCUT_EDIT}} ở một dòng bất kỳ, rồi nhấn tổ hợp phím mới.",
                    "3. Smart Mark kiểm tra tổ hợp với các phím hệ thống được giữ riêng và các dòng khác, rồi lưu lại.",
                    "4. Dùng {{ui:LABEL_SHORTCUTS_RESET_ALL}} để bỏ mọi thay đổi cùng lúc."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- `Esc` không đổi được. Phím mở popup `Ctrl + ,` thuộc về Chrome: đổi nó tại chrome://extensions/shortcuts.",
                    "- Vài hành động không có phím mặc định (ví dụ Toggle combo display); bấm {{ui:LABEL_SHORTCUT_EDIT}} để gán phím.",
                    "- Bỏ chọn ô ở đầu một dòng để tắt riêng phím tắt đó; tổ hợp phím vẫn được giữ và hiện bị gạch ngang.",
                    "- {{ui:LABEL_SHORTCUTS_ALL_ON}} ở trên danh sách bật cùng lúc mọi phím tắt đang tắt; con số trên nút cho biết còn bao nhiêu phím đang tắt.",
                    "- Danh sách phím tắt trong popup và Options luôn hiện tổ hợp bạn đang dùng."
                ]
            }
        ],
        shortcutDescs: ["mở popup", "mở trang Options"]
    },
    "settings": {
        title  : "Popup và Options",
        summary: "Mở popup gọn để chỉnh nhanh marker, hoặc trang Options đầy đủ cho mọi thứ - màu, hình dạng, ô lưu, thông báo và phím tắt - tất cả không rời bàn phím.",
        before : ["Đã cài và ghim Smart Mark."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Ctrl + ,` để mở popup (hoặc bấm biểu tượng trên thanh công cụ).",
                    "2. Trong popup: đặt hình dạng, cách ôm và lề; xem ô nào đã lưu; xem danh sách phím tắt đang dùng.",
                    "3. Nhấn `Ctrl + Alt + ,` để mở trang Options đầy đủ trong tab mới.",
                    "4. Trong Options: {{ui:UI_SECTION_APPEARANCE}}, {{ui:UI_SECTION_MARKER_CONFIG}}, {{ui:UI_SECTION_COLORS}}, {{ui:UI_SECTION_ANNOTATIONS}}, {{ui:UI_SECTION_CAPTURE_EXPORT}}, {{ui:UI_SECTION_BEHAVIOR}}, {{ui:UI_SECTION_DETECTION}}, {{ui:UI_SECTION_SLOTS}} (xóa một ô hoặc tất cả), {{ui:UI_SECTION_SITES}}, {{ui:UI_SECTION_SHORTCUTS}}, {{ui:UI_SECTION_NOTIFICATIONS}}, {{ui:UI_SECTION_PROFILES}} và {{ui:UI_SECTION_DIAGNOSTICS}}.",
                    "5. Chân popup có {{ui:LABEL_POPUP_SITE_DISABLE}}, link tới trang Options, và {{ui:UI_POPUP_HELP_LINK}} để mở trang hướng dẫn này."
                ]
            },
            {
                heading: "Trang Options",
                lines: [
                    "- Khung xem trước vẽ lại sau mỗi thay đổi, và chỉ vào phần một dòng thay đổi khi bạn rê chuột lên dòng đó.",
                    "- Trên màn hình rộng, trang chia ba cột: mục lục, các thiết lập và khung xem trước."
                ]
            },
            {
                heading: "Báo lỗi",
                lines: [
                    "1. Mở Options, mở mục {{ui:UI_SECTION_DIAGNOSTICS}}, bật {{ui:UI_DIAGNOSTICS_RECORD_LABEL}}.",
                    "2. Làm lại thao tác bị lỗi.",
                    "3. Quay lại mục {{ui:UI_SECTION_DIAGNOSTICS}}, bấm {{ui:UI_DIAGNOSTICS_COPY}} rồi dán vào nội dung báo lỗi.",
                    "4. Xong thì tắt {{ui:UI_DIAGNOSTICS_RECORD_LABEL}}; tắt cũng là xóa sạch phần đã ghi.",
                    "- Báo cáo nằm trên máy bạn: chỉ gồm việc Smart Mark đã làm, kèm phiên bản extension và chuỗi trình duyệt. Không gửi đi đâu."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Nếu `Ctrl + ,` trùng với extension khác, đổi nó tại chrome://extensions/shortcuts.",
                    "- Mọi mục trong Options đều thu gọn được và nhớ trạng thái mở / đóng."
                ]
            }
        ],
        shortcutDescs: ["mở popup", "mở trang Options"]
    },
    "image-marking": {
        title  : "Chế độ Image",
        summary: "Khi cả trang là một ảnh lớn, một video, một SVG hay một ảnh chụp màn hình thì không có phần tử nào để rê chuột. Chế độ Image quét trang, tìm các khối hình và cho bạn chọn bằng cú bấm chuột hoặc một phím.",
        before : BEFORE_COMMON,
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Nhấn `Alt + S`. Với cách chụp Screenshot, một toast hiện Đang chụp trang 1/N trong lúc Smart Mark cuộn qua trang dài; sau đó trang mờ đi và một vạch quét chạy qua màn hình trong lúc phân tích.",
                    "2. Mỗi khối tìm được có một khung tím kèm nhãn, và một toast báo tìm được bao nhiêu khối. Nếu toast báo Không thấy khối nào hoặc Phân tích trang thất bại thì không có gì để chọn; hãy thử đổi thiết lập nhận diện.",
                    "3. Bấm chuột vào một khối, hoặc nhấn phím nhãn của nó, để đặt marker lên khối đó. Chọn bao nhiêu khối cũng được; bấm lại một khối đã đánh dấu để bỏ marker của nó.",
                    "4. Nhấn `Esc` để thoát chế độ. Các khung nhãn biến mất, marker của bạn vẫn còn."
                ]
            },
            {
                heading: "Chọn bằng phím",
                lines: [
                    "- Các khối đang thấy trên màn hình được gắn nhãn theo thứ tự đọc (trên xuống, rồi trái sang phải) và gắn lại khi bạn cuộn.",
                    "- Mặc định chín khối đầu mang nhãn `1`-`9`, các khối sau mang chữ `A`-`Z` (bỏ qua I và O). Nhấn một phím là chọn ngay.",
                    "- Thích dùng số? Đặt {{ui:UI_DETECT_BADGE_LABELS_LABEL}} thành {{ui:LABEL_OPENCV_LABELS_NUMBERS}} trong trang Options. Khi đó, nếu có hơn 9 khối trên màn hình, gõ nhanh hai chữ số: `1` rồi `5` chọn khối 15; gõ riêng `0` chọn khối 10."
                ]
            },
            {
                heading: "Tinh chỉnh việc nhận diện",
                lines: [
                    "- Mở trang Options và mở rộng mục {{ui:UI_SECTION_DETECTION}}.",
                    "- Các thanh trượt {{ui:UI_DETECT_DETAIL_LABEL}}, {{ui:UI_DETECT_DENOISE_LABEL}}, {{ui:UI_DETECT_COLOR_SENSE_LABEL}} (1-5) và {{ui:UI_DETECT_MIN_SIDE_LABEL}} quyết định thế nào thì tính là một khối. {{ui:LABEL_OPENCV_ADVANCED_TOGGLE}} hiện các giá trị gốc; {{ui:LABEL_OPENCV_RESET}} trả tất cả về như cũ.",
                    "- {{ui:UI_DETECT_CAPTURE_LABEL}}: {{ui:LABEL_OPENCV_CAPTURE_SCREENSHOT}} (mặc định, chính xác từng điểm ảnh) hoặc {{ui:LABEL_OPENCV_CAPTURE_RENDER}} (không cuộn trang).",
                    "- {{ui:UI_DETECT_ANIMATION_LABEL}}, {{ui:UI_DETECT_SWEEP_LABEL}}, {{ui:UI_DETECT_REVEAL_LABEL}} (khối hiện dần theo vạch quét, hoặc hiện hết một lần lúc xong), {{ui:UI_DETECT_BADGE_SIZE_LABEL}}, {{ui:UI_DETECT_BADGE_DIGITS_LABEL}} và {{ui:UI_DETECT_BADGE_LABELS_LABEL}} đổi cách hiển thị lúc quét và cách bạn chọn khối.",
                    "- Thử thiết lập trên ảnh của chính bạn: trong khung xem trước, dùng {{ui:LABEL_PREVIEW_LAB_LOAD}}, hoặc thả hay dán một ảnh chụp màn hình."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Marker tạo ở đây là marker bình thường: hoàn tác, làm lại, ô lưu và xóa tất cả đều dùng được.",
                    "- Lớp bạn đã ẩn vẫn ẩn khi quét, nên hãy ẩn banner trước nếu nó che chỗ bạn cần (xem Chế độ Hide Layer).",
                    "- Việc phân tích chạy ngay trong trình duyệt của bạn. Ảnh của trang không bao giờ được tải lên đâu cả.",
                    "- Rời chế độ Image quá 60 giây thì lần `Alt + S` kế tiếp nạp lại OpenCV, nên lần quét đầu sau một quãng nghỉ sẽ chậm hơn."
                ]
            }
        ],
        shortcutDescs: ["quét trang và hiện các khối có nhãn (nhấn lần nữa để thoát)", "thoát chế độ và bỏ các khung nhãn"]
    },
    "themes": {
        title  : "Theme và ngôn ngữ",
        summary: "Đổi diện mạo của popup và trang Options, và ngôn ngữ Smart Mark hiển thị. Có sẵn sáu theme, cả sáng lẫn tối, và 12 ngôn ngữ. Marker trên trang web thì giống nhau ở mọi theme.",
        before : ["Mở trang Options (`Ctrl + Alt + ,`)."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Mở trang Options và mở rộng mục {{ui:UI_SECTION_APPEARANCE}}.",
                    "2. Chọn một {{ui:UI_THEME_LABEL}}: {{ui:UI_THEME_OPTION_HAND_DRAWN}} (mặc định), {{ui:UI_THEME_OPTION_HAND_DRAWN_DARK}}, {{ui:UI_THEME_OPTION_AI_VIBE}}, {{ui:UI_THEME_OPTION_AI_VIBE_DARK}}, {{ui:UI_THEME_OPTION_NEON}} hoặc {{ui:UI_THEME_OPTION_VS_CODE}}.",
                    "3. Popup và mọi tab Options đang mở đổi ngay lập tức - không cần tải lại."
                ]
            },
            {
                heading: "Ngôn ngữ",
                lines: [
                    "1. Cũng trong mục {{ui:UI_SECTION_APPEARANCE}}, chọn {{ui:UI_LANGUAGE_LABEL}}: {{ui:UI_LANGUAGE_OPTION_AUTO}} (mặc định) hoặc một trong 12 ngôn ngữ, mỗi ngôn ngữ ghi bằng chính tiếng của nó.",
                    "2. Options, popup, toast trên các trang đang mở và menu chuột phải đổi ngay - không cần tải lại.",
                    "- Theo Chrome dùng ngôn ngữ mà Chrome đang hiển thị menu của nó. Chữ nào chưa được dịch sẽ hiện tiếng Anh.",
                    "- Đọc hướng dẫn này bằng tiếng Việt thì chọn Tiếng Việt, để tên nút trong Smart Mark khớp với hướng dẫn.",
                    "- Tên extension trong chrome://extensions và trên Web Store vẫn theo Chrome."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Theme đổi giao diện các trang của riêng Smart Mark, và bảng lệnh (`Alt + Y`) lấy màu của theme. Marker, toast và lớp phủ trên trang web không bị ảnh hưởng.",
                    "- Theme được lưu cùng các thiết lập khác, nên profile cũng nhớ nó."
                ]
            }
        ],
        shortcutDescs: ["mở trang Options, nơi có ô chọn theme"]
    },
    "settings-search": {
        title  : "Tìm kiếm thiết lập",
        summary: "Tìm bất kỳ thiết lập, mục hay phím tắt nào bằng cách gõ một từ hoặc một tổ hợp phím. Dùng được ở cả popup lẫn trang Options, và nó chỉ lọc rồi nhảy tới - không bao giờ tự chạy một hành động.",
        before : ["Mở popup (`Ctrl + ,`) hoặc trang Options (`Ctrl + Alt + ,`)."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Ô tìm kiếm nằm ngay dưới phần đầu trang. Ở trang Options, nhấn `/` để nhảy vào ô đó.",
                    "2. Gõ một từ như `color` hoặc `toast`. Mục không khớp sẽ ẩn đi; mục khớp tự mở kèm số kết quả và phần chữ khớp được tô sáng.",
                    "3. Gõ một tổ hợp phím như `alt+s` (hoặc `alt s`) để tìm phím tắt đang gắn với các phím đó. Sau khi bạn đổi phím tắt, tìm kiếm sẽ thấy phím mới.",
                    "4. Nhấn `Esc` hoặc nút x để xóa. Mọi mục trở về trạng thái mở hoặc đóng như trước đó."
                ]
            },
            {
                heading: "Trong popup",
                lines: [
                    "- Kết quả chỉ có ở trang Options được liệt kê dưới nhóm In Options.",
                    "- Bấm vào một kết quả để mở trang Options, cuộn tới đúng thiết lập đó và thiết lập nhấp nháy."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Từ tiếng Việt khớp được dù bạn gõ có dấu hay không dấu."
                ]
            }
        ],
        shortcutDescs: ["mở popup", "mở trang Options"]
    },
    "profiles": {
        title  : "Profile và preset",
        summary: "Lưu toàn bộ thiết lập của bạn - mọi tùy chọn, các ô lưu marker và các preset - thành một profile có tên. Chuyển qua lại giữa các profile, áp một preset như Highlighter, mang thiết lập sang máy khác bằng một file, và hoàn tác thay đổi bạn không ưng.",
        before : ["Mở trang Options (`Ctrl + Alt + ,`)."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Mở trang Options và mở rộng mục {{ui:UI_SECTION_PROFILES}}. Lần đầu, Smart Mark tạo Default profile từ thiết lập hiện tại của bạn.",
                    "2. Đổi bất kỳ thiết lập nào. Thanh profile hiện modified (N), và {{ui:LABEL_PROFILE_SEE_CHANGES}} liệt kê những gì khác đi. Chưa có gì được ghi vào profile cho tới khi bạn lưu.",
                    "3. {{ui:LABEL_PROFILE_SAVE}} ghi đè profile đang chọn, trước đó hiện danh sách trước / sau để bạn bỏ bớt thay đổi nào tùy ý. {{ui:LABEL_PROFILE_SAVE_AS}} lưu thành profile mới với tên mới.",
                    "4. Chọn profile khác để chuyển. Nếu còn thay đổi chưa lưu, bạn được hỏi Save first, Discard hay Cancel, và thấy danh sách thay đổi trước khi áp dụng.",
                    "5. {{ui:LABEL_PROFILE_RENAME}}, {{ui:LABEL_PROFILE_DUPLICATE}} và {{ui:LABEL_PROFILE_DELETE}} áp lên profile đang chọn. Xóa profile thì xóa luôn các preset trong nó."
                ]
            },
            {
                heading: "Preset",
                lines: [
                    "- Một preset chỉ đổi vài thiết lập. Smart Mark có sẵn năm cái: Defaults, Highlighter (nền vàng 35% với nét mảnh), Bug report, High contrast và Subtle.",
                    "- Rê chuột lên một dòng preset để xem thử trong khung xem trước; Apply hiện danh sách thay đổi trước khi áp.",
                    "- {{ui:LABEL_PRESET_COPY}} chép một preset sang profile khác.",
                    "- {{ui:LABEL_PRESET_RESTORE}} khôi phục preset có sẵn mà bạn đã xóa."
                ]
            },
            {
                heading: "Xuất và nhập",
                lines: [
                    "- {{ui:LABEL_PROFILE_EXPORT}} tải profile về thành file JSON. {{ui:LABEL_PROFILE_COMMENTS}} ghi file có chú thích; {{ui:LABEL_PROFILE_EXPORT_ALL}} tải mỗi profile một file.",
                    "- {{ui:LABEL_PROFILE_SLOTS}} quyết định các ô lưu marker có đi kèm profile hay không.",
                    "- {{ui:LABEL_PROFILE_IMPORT}} đọc file profile hoặc file preset. File trùng tên sẽ ghi đè cái đang có sau khi bạn xác nhận danh sách thay đổi.",
                    "- Thiết lập lạ và giá trị ngoài khoảng cho phép bị bỏ qua kèm cảnh báo; phần còn lại của file vẫn được nạp.",
                    "- Một phím tắt ghi đè trong file mà trùng với phím tắt khác, dùng `Esc` hoặc không có phím thật thì bị bỏ."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Undo đảo lại thay đổi hàng loạt gần nhất (áp preset, chuyển profile, nhập file hoặc reset). Nó giữ một mức, nên nhấn lần nữa là làm lại thay đổi đó.",
                    "- Hộp xác nhận (xóa, ghi đè, reset) mở ra với focus ở nút Cancel. `Enter` chỉ xác nhận khi nút Delete hoặc OK đang có focus, và giữ phím `Enter` thì không bao giờ xác nhận.",
                    "- Các nút Reset đưa về giá trị của profile đang chọn, không phải mặc định gốc."
                ]
            }
        ],
        shortcutDescs: ["mở trang Options, nơi có mục {{ui:UI_SECTION_PROFILES}}"]
    },
    "screenshot-export": {
        title  : "Chụp màn hình kèm marker",
        summary: "Tải về một ảnh PNG của trang có vẽ sẵn các marker của bạn - sẵn sàng để dán vào báo cáo lỗi, tài liệu hay khung chat.",
        before : ["Đã cài Smart Mark.", "Một trang có ít nhất một marker."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Đánh dấu những gì bạn muốn chỉ ra.",
                    "2. Nhấn `Ctrl + Shift + Alt + S`.",
                    "3. Smart Mark chụp cả trang cùng các marker và tải về file `smart-mark-<site>-<date>.png`.",
                    "4. Một toast xác nhận đã tải, hoặc báo cho bạn khi không tạo được ảnh (xuất ảnh chụp thất bại)."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Trang dài hơn cửa sổ được vẽ lại để làm ảnh: video hay trang nhúng của site khác sẽ bị thiếu. Crop (`Alt + C`) thì chụp đúng những gì đang có trên màn hình.",
                    "- Trang có kích thước dựng ảnh quá 30 000 px ở một cạnh, hoặc quá khoảng 67 triệu điểm ảnh, bị từ chối với toast xuất ảnh chụp thất bại.",
                    "- Vùng Redact luôn được che trong ảnh, dù đang ở chế độ nào.",
                    "- Toast và các khung nhãn của chế độ Image không xuất hiện trong ảnh.",
                    "- Lớp bạn đã ẩn vẫn ẩn trong ảnh (xem Chế độ Hide Layer).",
                    "- Ảnh được tạo ngay trong trình duyệt của bạn. Không có gì được tải lên."
                ]
            }
        ],
        shortcutDescs: ["tải về ảnh PNG của trang kèm các marker"]
    },
    "marker-style": {
        title  : "Kiểu marker",
        summary: "Quyết định marker trông ra sao và hoạt động thế nào: độ dày nét, nét liền, nét đứt hay nét chấm, độ đậm của nền, lớp phủ tối đến mức nào, toast hiện bao lâu và hoàn tác nhớ bao nhiêu bước. Mọi thay đổi áp dụng ngay.",
        before : ["Mở trang Options (`Ctrl + Alt + ,`)."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Mở trang Options và mở rộng mục {{ui:UI_SECTION_COLORS}}. Khung xem trước vẽ lại sau mỗi thay đổi.",
                    "2. {{ui:UI_GROUP_MARKER_PLACED}}: {{ui:UI_LINE_WIDTH_LABEL}} (1-10 px), {{ui:UI_LINE_STYLE_LABEL}} ({{ui:UI_LINE_SOLID}}, {{ui:UI_LINE_DASHED}}, {{ui:UI_LINE_DOTTED}}) và {{ui:UI_FILL_OPACITY_LABEL}} (0% giữ kiểu chỉ có viền như cũ).",
                    "3. {{ui:UI_GROUP_PREVIEWS}}: độ dày và nền của đường viền bạn thấy khi rê chuột hoặc khi vẽ, cùng độ tối (0-60%) và độ nhòe của trang phía sau lớp phủ trong lúc Free Draw và Merge.",
                    "4. {{ui:UI_GROUP_PER_MODE}}: cho Element, Free Draw, Merge và Remove độ dày và kiểu nét xem trước riêng thay vì dùng chung.",
                    "5. {{ui:UI_NOTIFY_TOAST_DURATION_LABEL}}, {{ui:UI_NOTIFY_TOAST_FADE_LABEL}} và {{ui:UI_NOTIFY_TOAST_POSITION_LABEL}} nằm trong mục {{ui:UI_SECTION_NOTIFICATIONS}}; {{ui:UI_UNDO_DEPTH_LABEL}} (10-500) nằm trong mục {{ui:UI_SECTION_BEHAVIOR}}.",
                    "6. {{ui:UI_RESET_COLORS}} đưa các giá trị này về profile đang chọn."
                ]
            },
            {
                heading: "Kiểu bút dạ quang",
                lines: [
                    "- Mở mục Profiles và áp preset Highlighter: nền vàng 35% với nét mảnh, giống bút dạ quang."
                ]
            },
            {
                heading: "Mẹo",
                lines: [
                    "- Rê chuột lên bất kỳ dòng tùy chọn nào: một ghi chú giải thích nó và khung xem trước chỉ vào phần nó thay đổi.",
                    "- Màu và kiểu kết hợp với nhau: ô chọn màu đặt sắc màu, các dòng kiểu đặt độ đậm."
                ]
            }
        ],
        shortcutDescs: ["mở trang Options, nơi có các dòng chỉnh kiểu"]
    },
    "site-control": {
        title  : "Khi gõ chữ và tắt theo site",
        summary: "Smart Mark không cản đường bạn: phím tắt tạm nghỉ khi bạn đang gõ chữ, một phím chỉ bị giữ lại khi thật sự có việc để làm, và bạn có thể tắt extension trên những site bạn chọn.",
        before : ["Đã cài Smart Mark."],
        sections: [
            {
                heading: "Khi bạn đang gõ chữ",
                lines: [
                    "- Khi con trỏ nằm trong ô nhập, vùng văn bản hay trình soạn thảo, mọi phím tắt của Smart Mark được nhường cho trang. `Ctrl + Z` hoàn tác chữ bạn gõ như bình thường.",
                    "- `Esc` vẫn thoát chế độ đánh dấu."
                ]
            },
            {
                heading: "Chỉ khi có việc để làm",
                lines: [
                    "- `Ctrl + Z` và `Ctrl + Y` chỉ bị giữ lại khi có lịch sử marker để hoàn tác hoặc làm lại.",
                    "- Các phím xóa tất cả chỉ bị giữ lại khi trang có marker tương ứng.",
                    "- Các phím vào chế độ xóa (`Ctrl + Shift + D`, `Ctrl + Shift + Z`, `Ctrl + Shift + X`) cũng vậy (khi chế độ xóa đó đã bật thì chúng vẫn được giữ để thoát), và `Shift + X` chỉ có tác dụng khi Free Draw đang bật. Trong bảng lệnh, các lệnh vào chế độ xóa bị làm xám kèm lý do; `Shift + X` không có trong bảng lệnh.",
                    "- Ngoài ra trang nhận phím như bình thường và không có toast nào hiện lên."
                ]
            },
            {
                heading: "Tắt Smart Mark trên một site",
                lines: [
                    "1. Mở popup và dùng {{ui:LABEL_POPUP_SITE_DISABLE}} ở chân popup, hoặc",
                    "2. mở trang Options, mở rộng mục {{ui:UI_SECTION_SITES}}, gõ tên miền rồi nhấn {{ui:LABEL_SITES_ADD}}. Xóa một site cũng ở danh sách đó.",
                    "3. Trên site có trong danh sách và các tên miền con của nó, mọi phím tắt đều tắt. Marker đã có trên trang vẫn hiển thị, và thay đổi áp dụng không cần tải lại."
                ]
            },
            {
                heading: "Tắt riêng một phím tắt",
                lines: [
                    "- Trong Options > {{ui:UI_SECTION_SHORTCUTS}}, bỏ chọn ô của một phím tắt để tắt riêng phím đó. Tổ hợp phím của nó vẫn được giữ để dùng sau và hiện bị gạch ngang."
                ]
            }
        ],
        shortcutDescs: ["mở popup ({{ui:LABEL_POPUP_SITE_DISABLE}} nằm ở chân popup)", "mở trang Options (mục {{ui:UI_SECTION_SITES}})"]
    },
    "diagnostics": {
        title  : "Chẩn đoán và báo lỗi",
        summary: "Smart Mark không ghi gì cho tới khi bạn cho phép. Khi có trục trặc, bật Chẩn đoán, làm lại lỗi một lần, rồi chép một báo cáo ngắn để dán vào phần báo lỗi - báo cáo không rời khỏi máy bạn.",
        before : ["Mở trang Options (`Ctrl + Alt + ,`) và mở mục {{ui:UI_SECTION_DIAGNOSTICS}}."],
        sections: [
            {
                heading: "Từng bước",
                lines: [
                    "1. Tích {{ui:UI_DIAGNOSTICS_RECORD_LABEL}}. Từ lúc này Smart Mark lưu hoạt động gần đây của chính nó trong trình duyệt này. Tích ngay sau khi gặp lỗi vẫn bắt được lần chạy đó, miễn là bạn chưa tải lại trang.",
                    "2. Quay lại trang web và làm lại thao tác bị lỗi một lần.",
                    "3. Trở về Options > {{ui:UI_SECTION_DIAGNOSTICS}} rồi bấm {{ui:UI_DIAGNOSTICS_COPY}}. Báo cáo vào clipboard và hiện trong ô bên dưới, nên bạn vẫn bôi đen chép tay được nếu clipboard bị chặn.",
                    "4. Dán vào nội dung báo lỗi trên trang issue.",
                    "5. Xong thì bỏ tích {{ui:UI_DIAGNOSTICS_RECORD_LABEL}}. Bỏ tích cũng là xóa sạch phần đã ghi; nút {{ui:UI_DIAGNOSTICS_CLEAR}} xóa mà không tắt."
                ]
            },
            {
                heading: "Trong báo cáo có gì",
                lines: [
                    "- Phần đầu: tên và phiên bản extension, chuỗi trình duyệt của bạn.",
                    "- Tối đa 200 dòng có mốc thời gian, là hoạt động của chính Smart Mark: đổi chế độ, các bước của một lần nhận diện, cảnh báo, lỗi kèm dòng stack đầu tiên, và cả lỗi không ai bắt trên trang.",
                    "- Không có nội dung trang, địa chỉ trang, phím bạn gõ, marker của bạn, hay thông tin về bạn."
                ]
            },
            {
                heading: "Tốn bao nhiêu",
                lines: [
                    "- Khi tắt thì không ghi gì vào bộ nhớ lưu trữ, và bản phát hành mặc định là tắt. Trang chỉ giữ 200 dòng gần nhất trong bộ nhớ tạm, tải lại là mất.",
                    "- Khi bật, phần ghi bị chặn trần: 200 dòng, mỗi dòng cắt còn 300 ký tự, tức dưới 70 KB trong bộ nhớ riêng của extension (Chrome cho 10 MB).",
                    "- Chỉ giữ 200 dòng mới nhất, dòng cũ tự rụng.",
                    "- Tắt, bấm Xóa, hoặc gỡ extension là mất sạch."
                ]
            },
            {
                heading: "Nó không đi đâu cả",
                lines: [
                    "- Không máy chủ, không analytics, không gửi lên mạng. Báo cáo chỉ đi khi chính bạn dán nó vào đâu đó.",
                    "- Lưu theo từng máy và không nằm trong đồng bộ Chrome, nên không lan sang trình duyệt khác của bạn.",
                    "- Cũng không nằm trong file profile hay preset, nên xuất profile không mang nó theo."
                ]
            }
        ],
        shortcutDescs: ["mở trang Options, nơi có mục {{ui:UI_SECTION_DIAGNOSTICS}}"]
    }
};
