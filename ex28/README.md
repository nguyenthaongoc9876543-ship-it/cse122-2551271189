# Bài 28 — Trình chiếu ảnh Carousel & Tabs

## Description — Mô tả

Trang **"Khám phá điểm đến"** dùng **Bootstrap 6.0.0-alpha.2** nạp qua CDN, kết hợp hai
thành phần tương tác: Carousel trình chiếu ảnh với lớp phủ chú thích và điều khiển
(`.carousel-overlay`) cùng Nav Pills / Tabs chuyển nội dung bên dưới. Thẻ mở đầu
`<html lang="vi" data-bs-theme="light">` giữ giao diện luôn ở chủ đề sáng như thiết kế mẫu.

Nền trang `.bg-1`, nội dung nằm trong `<main class="container py-7">` (riêng `.container` được
giới hạn `max-width: 900px` trong `css/style.css`). Tiêu đề `h1` "Khám phá điểm đến" căn giữa,
chữ xanh `.text-center.fg-primary.fw-bold.mb-7`. Bên dưới chia hai `<section>`: trình chiếu ảnh
và thông tin hành trình.

Khối trình chiếu `<div id="trinh" class="carousel carousel-overlay slide rounded overflow-hidden shadow">`
không đặt `data-bs-autoplay` nên Carousel đứng yên lúc mở trang, người dùng chủ động chuyển slide.
`.carousel-inner` (gắn `aria-live="polite"` để trình đọc màn hình được thông báo khi slide đổi và
`tabindex="0"` để vùng cuộn nhận focus bàn phím ở mọi trình duyệt) chứa 3 `.carousel-item`
(mỗi slide thêm `.position-relative`, slide đầu có `.active`), mỗi slide là một ảnh
`img.d-block.w-100` cao 360px, `object-fit: cover` qua biến `--slide-img-height`, kèm `width`/`height`
gốc và `alt` mô tả nội dung ảnh. Chú thích đặt phía dưới ảnh bằng
`div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3`
gồm `h5` tên địa danh và `p.mb-0` mô tả ngắn:

- Slide 1 — **Vịnh Hạ Long** / "Kỳ quan thiên nhiên thế giới"
- Slide 2 — **Hang Sơn Đoòng** / "Khám phá lòng đất kỳ vĩ"
- Slide 3 — **Thác Bản Giốc** / "Vẻ đẹp biên cương Việt Nam"

Sau `.carousel-inner` là `.carousel-overlay-controls` gồm nút trước
`button.btn-icon.btn-subtle.theme-secondary` (`data-bs-target="#trinh" data-bs-slide="prev"`,
chứa `span.carousel-icon-prev` có `aria-hidden="true"` và `span.visually-hidden` "Trước"), cụm chỉ mục
`.carousel-indicators` 3 nút `data-bs-slide-to="0|1|2"` với `aria-label` lần lượt
"Ảnh 1: Vịnh Hạ Long", "Ảnh 2: Hang Sơn Đoòng", "Ảnh 3: Thác Bản Giốc" (nút đầu có `.active` và
`aria-current="true"`) và nút tiếp tương tự với `data-bs-slide="next"`, `span.carousel-icon-next`
(`aria-hidden="true"`), "Tiếp".

Phần thông tin bên dưới: `div.d-flex.justify-content-center.mt-9` bọc `ul.nav.nav-pills`
(`role="tablist"`) gồm 3 `li.nav-item` (`role="presentation"`) chứa `button.nav-link`
(`data-bs-toggle="tab"`, `data-bs-target` lần lượt `#t1`, `#t2`, `#t3`, `role="tab"`,
`aria-selected` tương ứng `true`/`false`/`false`; nút đầu `.active`): **Giới thiệu**, **Lịch trình**,
**Chi phí**. Khung nội dung `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` gồm 3
`div.tab-pane` (`role="tabpanel"`, `aria-labelledby` trỏ tới nút tab tương ứng), riêng `#t1`
có `.show.active`; ở v6 mỗi `.tab-pane` tự mờ dần khi hiện nên không cần thêm lớp `.fade`.

Trang không cần JavaScript riêng: Carousel hoạt động bằng các thuộc tính `data-bs-target`,
`data-bs-slide`, `data-bs-slide-to`, còn Tabs dùng `data-bs-toggle="tab"` của Bootstrap.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần trình duyệt hiện đại có kết nối mạng để tải Bootstrap
6.0.0-alpha.2 từ CDN jsDelivr.

## Usage — Cách sử dụng

Mở `ex28/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code:
chuột phải vào `index.html` → `Open with Live Server`.

Hoặc chạy máy chủ tĩnh từ thư mục gốc repository (cần Node.js và npm):

```bash
npx serve ex28
```

- Carousel không tự chạy khi mở trang; bấm nút mũi tên trái/phải ở hai bên ảnh để xem slide
  trước/tiếp, bấm 3 chấm giữa để nhảy tới slide tương ứng.
- Có thể focus vùng ảnh bằng phím Tab rồi dùng phím mũi tên trái/phải để chuyển slide
  (viền focus xanh hiện quanh khung carousel).
- Bấm lần lượt **Giới thiệu**, **Lịch trình**, **Chi phí** để đổi nội dung trong khung bên dưới.
- Thu hẹp cửa sổ xuống 375px: ảnh, chú thích, nút điều khiển và hàng tab vẫn gọn, không cuộn ngang.
- Giao diện luôn sáng theo thiết kế mẫu nhờ `data-bs-theme="light"` trên thẻ `<html>`.

## Cấu trúc thư mục

```text
ex28/
├── index.html
├── css/style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── favicon.svg
│   └── demo.png
└── README.md
```

## Đoạn mã tiêu biểu

Nạp Bootstrap 6 qua CDN, CSS riêng đặt sau và JavaScript Bootstrap nạp dạng module:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

Carousel với chú thích phủ trên ảnh (không tự chạy):

```html
<div id="trinh" class="carousel carousel-overlay slide rounded overflow-hidden shadow">
  <div class="carousel-inner" aria-live="polite" tabindex="0">
    <div class="carousel-item position-relative active">
      <img class="d-block w-100" src="images/1-vinh-ha-long.jpg" alt="Bãi biển và hàng dừa nhìn ra Vịnh Hạ Long" width="1280" height="855">
      <div class="position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3">
        <h5>Vịnh Hạ Long</h5>
        <p class="mb-0">Kỳ quan thiên nhiên thế giới</p>
      </div>
    </div>
    ...
  </div>
  ...
</div>
```

Cụm điều khiển overlay (nút trước, chỉ mục, nút tiếp):

```html
<div class="carousel-overlay-controls">
  <button class="btn-icon btn-subtle theme-secondary" type="button" data-bs-target="#trinh" data-bs-slide="prev">
    <span class="carousel-icon-prev" aria-hidden="true"></span>
    <span class="visually-hidden">Trước</span>
  </button>
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#trinh" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Ảnh 1: Vịnh Hạ Long"></button>
    <button type="button" data-bs-target="#trinh" data-bs-slide-to="1" aria-label="Ảnh 2: Hang Sơn Đoòng"></button>
    <button type="button" data-bs-target="#trinh" data-bs-slide-to="2" aria-label="Ảnh 3: Thác Bản Giốc"></button>
  </div>
  <button class="btn-icon btn-subtle theme-secondary" type="button" data-bs-target="#trinh" data-bs-slide="next">
    <span class="carousel-icon-next" aria-hidden="true"></span>
    <span class="visually-hidden">Tiếp</span>
  </button>
</div>
```

Nav Pills và khung nội dung Tab:

```html
<div class="d-flex justify-content-center mt-9">
  <ul class="nav nav-pills" role="tablist">
    <li class="nav-item" role="presentation">
      <button class="nav-link active" id="tabGioiThieu" type="button" data-bs-toggle="tab" data-bs-target="#t1" role="tab" aria-controls="t1" aria-selected="true">Giới thiệu</button>
    </li>
    <li class="nav-item" role="presentation">
      <button class="nav-link" id="tabLichTrinh" type="button" data-bs-toggle="tab" data-bs-target="#t2" role="tab" aria-controls="t2" aria-selected="false">Lịch trình</button>
    </li>
    <li class="nav-item" role="presentation">
      <button class="nav-link" id="tabChiPhi" type="button" data-bs-toggle="tab" data-bs-target="#t3" role="tab" aria-controls="t3" aria-selected="false">Chi phí</button>
    </li>
  </ul>
</div>
<div class="tab-content bg-body border p-7 mt-5 rounded shadow-sm">
  <div class="tab-pane show active" id="t1" role="tabpanel" aria-labelledby="tabGioiThieu">
    <p class="mb-0">Hành trình khám phá các danh thắng nổi tiếng Việt Nam với dịch vụ tiêu chuẩn 4 sao.</p>
  </div>
  ...
</div>
```

CSS riêng:

```css
:root {
  --page-max-width: 900px;
  --slide-img-height: 360px;
}

.container {
  max-width: var(--page-max-width);
}

.carousel-item img {
  height: var(--slide-img-height);
  object-fit: cover;
}

#trinh:has(.carousel-inner:focus-visible) {
  outline: var(--bs-focus-ring);
  outline-offset: var(--bs-focus-ring-offset);
}
```

## Thông số thiết kế

| Thành phần | Lớp Bootstrap 6 | Vai trò & đặc tả kỹ thuật |
|---|---|---|
| Cấu trúc trang | `<main class="container py-7">` + 2 `<section>` | Vùng nội dung chính, khu trình chiếu ảnh và khu thông tin hành trình semantic |
| Khung trang | `.container` + CSS riêng | Giới hạn `max-width: 900px` qua biến `--page-max-width`; đệm trên/dưới 1.5rem (`py-7`) |
| Nền trang | `body.bg-1` | Nền xám nhạt (gray-025) |
| Tiêu đề trang | `h1.text-center.fg-primary.fw-bold.mb-7` | Căn giữa, chữ xanh dương, đậm, cách carousel 1.5rem |
| Chủ đề | `<html lang="vi" data-bs-theme="light">` | Khóa giao diện sáng như thiết kế mẫu, không tự chuyển tối theo hệ điều hành |
| Carousel | `carousel carousel-overlay slide rounded overflow-hidden shadow` (`#trinh`) | Bo góc, cắt ảnh tràn viền, đổ bóng; không đặt `data-bs-autoplay` nên không tự chạy |
| Danh sách slide | `.carousel-inner[aria-live="polite"][tabindex="0"]` + 3 `.carousel-item` | Slide đầu `.active`; `aria-live="polite"` để trình đọc màn hình thông báo khi đổi slide; `tabindex="0"` để vùng cuộn nhận focus bàn phím, `:focus-visible` vẽ viền focus xanh quanh khung carousel; v6 dùng scroll-snap cuộn ngang để chuyển ảnh |
| Slide | `.carousel-item.position-relative` | Làm gốc định vị cho chú thích `position-absolute` bên trong |
| Ảnh slide | `img.d-block.w-100` + CSS riêng | Phủ hết bề ngang, cao 360px, `object-fit: cover`; có `width`/`height` gốc và `alt` mô tả chi tiết nội dung ảnh |
| Chú thích | `position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` | Hộp đen mờ đặt giữa, cách đáy 3rem (`mb-12`), trên nền ảnh nên chữ trắng luôn đọc được |
| Nội dung chú thích | `h5` + `p.mb-0` | Tên địa danh và câu mô tả ngắn, căn giữa |
| Cụm điều khiển | `.carousel-overlay-controls` | Thanh overlay ở đáy carousel (v6): trước – chỉ mục – tiếp, `z-index` nổi trên ảnh |
| Nút trước/tiếp | `btn-icon btn-subtle theme-secondary` | Nút tròn nền trong mờ; bấm để chuyển slide `data-bs-slide="prev"` / `"next"` |
| Biểu tượng nút | `span.carousel-icon-prev` / `span.carousel-icon-next` | Mũi tên do Bootstrap 6 vẽ bằng CSS; `aria-hidden="true"` để trình đọc màn hình bỏ qua |
| Nhãn ẩn | `span.visually-hidden` | "Trước" / "Tiếp" cho trình đọc màn hình |
| Chỉ mục slide | `.carousel-indicators` + 3 nút `data-bs-slide-to` | Nút đầu `.active` + `aria-current="true"`; `aria-label` "Ảnh 1: …" mô tả rõ đích đến; Bootstrap tự đồng bộ khi đổi slide |
| Hàng tab | `div.d-flex.justify-content-center.mt-9` + `ul.nav.nav-pills[role="tablist"]` | Căn giữa hàng tab (vì `.nav-pills` là khối inline-flex), cách carousel 2rem |
| Nút tab | `li.nav-item[role="presentation"]` + `button.nav-link[role="tab"]` | `data-bs-toggle="tab"`, `aria-controls` trỏ tới khung nội dung, `aria-selected` đánh dấu tab đang chọn |
| Khung nội dung tab | `tab-content bg-body border p-7 mt-5 rounded shadow-sm` | Nền theo chủ đề, viền, đệm 1.5rem, cách hàng tab 1rem, bo góc, bóng nhẹ |
| Nội dung tab | `div.tab-pane` (`#t1`, `#t2`, `#t3`) | `#t1` có `.show.active`; các khung có `role="tabpanel"` và `aria-labelledby` trỏ lại nút tab |

Ghi chú kỹ thuật:

- Bootstrap 6 không còn `.text-primary`, `.bg-light`, `.carousel-caption`, `.carousel-control-prev`,
  `.btn-close-white`, `data-bs-ride`, `.fade` bắt buộc cho tab; thay bằng `.fg-primary`, `.bg-1`,
  `.carousel-overlay-controls` với `.btn-icon.btn-subtle.theme-secondary` và
  `.carousel-icon-prev/next`; tự chạy (nếu muốn) dùng `data-bs-autoplay="true"` thay `data-bs-ride`.
  Tab `.tab-pane` đã có hiệu ứng chuyển mờ sẵn trong v6 nên không cần thêm lớp `.fade`.
- Thang khoảng cách ở v6 dùng 0–12: `3 = .5rem`, `5 = 1rem`, `7 = 1.5rem`, `9 = 2rem`,
  `12 = 3rem`. Vì vậy `px-7.py-3` là đệm ngang 1.5rem, dọc 0.5rem; `mb-12` cách đáy 3rem.
- Ở v6, carousel dùng `scroll-snap` trên `.carousel-inner` và lớp `carousel-overlay` phủ thanh
  điều khiển lên ảnh. Trang không đặt `data-bs-autoplay` để carousel đứng yên như thiết kế mẫu;
  nếu muốn tự chạy 5 giây/lần khi mở trang, chỉ cần thêm `data-bs-autoplay="true"` vào `#trinh`.
- `aria-live="polite"` đặt trên `.carousel-inner` giúp trình đọc màn hình thông báo nội dung mới
  khi slide chuyển; `tabindex="0"` cho phép vùng cuộn ngang nhận focus bàn phím ổn định ở mọi
  trình duyệt nên phím mũi tên luôn dùng được; khi focus bàn phím, `#trinh:has(.carousel-inner:focus-visible)`
  vẽ viền focus theo biến `--bs-focus-ring` của Bootstrap 6 ngay bên ngoài khung carousel (chữ
  trên ảnh sẽ che outline nếu vẽ bên trong `.carousel-inner`).
- Thuộc tính ARIA của tab được ghi sẵn trong HTML (`role="tablist"`, `role="presentation"`,
  `role="tab"`, `aria-selected`, `role="tabpanel"`, `aria-labelledby`) để đúng ngữ nghĩa ngay cả
  trước khi JavaScript Bootstrap chạy; Bootstrap 6 vẫn gắn hành vi chuyển tab và roving `tabindex`.
- `alt` của 3 ảnh mô tả nội dung ảnh thay vì lặp lại tên địa danh đã có trong chú thích; nút
  điều hướng có chữ ẩn "Trước"/"Tiếp"; hai `span` biểu tượng mũi tên mang `aria-hidden="true"`;
  các chỉ mục có `aria-label` dạng "Ảnh 1: Vịnh Hạ Long"…
- `css/style.css` khai báo biến CSS trong `:root` (`--page-max-width`, `--slide-img-height`).
  Trang khóa chủ đề sáng bằng `<html data-bs-theme="light">` nên không dùng thêm khối
  `@media (prefers-color-scheme: dark)`; nếu bỏ `data-bs-theme`, Bootstrap 6 sẽ tự chuyển tối
  theo cài đặt hệ điều hành.
- Ảnh có `width`/`height` gốc (1280×855, 768×1024, 1280×960) để giảm nhảy bố cục; phần hiển thị
  cố định cao 360px nhờ CSS.
- Cụm điều khiển phủ trên ảnh giữ đúng thứ tự trước – chỉ mục – tiếp như yêu cầu của đề; đề cập
  nhật ngày 10/12/2026 từ Bootstrap 5.3 sang Bootstrap 6. JavaScript của Bootstrap 6 chỉ có dạng
  module nên thẻ `<script>` bắt buộc có `type="module"`.

## Ảnh chụp demo

![Giao diện bài 28 — Khám phá điểm đến với Carousel & Tabs](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
