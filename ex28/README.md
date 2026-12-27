# Bài 28 — Trình chiếu ảnh Carousel & Tabs

## Description — Mô tả

Trang **"Khám phá điểm đến"** dùng **Bootstrap 6.0.0-alpha.2** nạp qua CDN, kết hợp hai
thành phần tương tác: Carousel trình chiếu ảnh với lớp phủ chú thích và điều khiển
(`.carousel-overlay`) cùng Nav Pills / Tabs chuyển nội dung bên dưới.

Nền trang `.bg-1`, nội dung nằm trong `<main class="container">` (riêng `.container` được
giới hạn `max-width: 900px` trong `css/style.css`). Tiêu đề `h1` "Khám phá điểm đến" căn giữa,
chữ xanh `.text-center.fg-primary.fw-bold.mb-9`. Bên dưới chia hai `<section>`: trình chiếu ảnh
và thông tin hành trình.

Khối trình chiếu `<div id="trinh" class="carousel carousel-overlay slide rounded overflow-hidden shadow">`
bật tự chạy bằng `data-bs-autoplay="true"`. `.carousel-inner` (gắn `aria-live="polite"` để trình đọc
màn hình được thông báo khi slide đổi và `tabindex="0"` để vùng cuộn nhận focus bàn phím ở mọi
trình duyệt) chứa 3 `.carousel-item` (mỗi slide thêm `.position-relative`,
slide đầu có `.active`), mỗi slide là một ảnh `img.d-block.w-100` cao 360px, `object-fit: cover`
qua biến `--slide-img-height`, kèm `width`/`height` gốc; ảnh slide 2 và 3 thêm `loading="lazy"`
để chỉ tải khi cần. File `js/script.js` (nạp bằng `<script src="js/script.js" defer></script>`)
tắt tự chạy khi hệ điều hành bật chế độ giảm chuyển động (`prefers-reduced-motion: reduce`):
khi đó thuộc tính `data-bs-autoplay` bị gỡ trước lúc Bootstrap khởi tạo và script tự tạo
carousel bằng API chính thức `Carousel.getOrCreateInstance(..., { autoplay: false })` (import
động đúng module CDN), nên carousel không tự chạy nhưng vẫn chuyển slide đồng bộ bằng nút, chỉ
mục và phím mũi tên. Chú thích đặt phía dưới ảnh bằng
`div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3`
gồm `h5` tên địa danh và `p.mb-0` mô tả ngắn:

- Slide 1 — **Vịnh Hạ Long** / "Kỳ quan thiên nhiên thế giới"
- Slide 2 — **Hang Sơn Đoòng** / "Khám phá lòng đất kỳ vĩ"
- Slide 3 — **Thác Bản Giốc** / "Vẻ đẹp biên cương Việt Nam"

Sau `.carousel-inner` là `.carousel-overlay-controls` gồm nút trước
`button.btn-icon.btn-subtle.theme-secondary` (`data-bs-target="#trinh" data-bs-slide="prev"`,
chứa `span.carousel-icon-prev` và `span.visually-hidden` "Trước"), cụm chỉ mục
`.carousel-indicators` 3 nút `data-bs-slide-to="0|1|2"` (nút đầu có `.active` và
`aria-current="true"`) và nút tiếp tương tự với `data-bs-slide="next"`, `span.carousel-icon-next`,
"Tiếp".

Phần thông tin bên dưới: `div.d-flex.justify-content-center.mt-9` bọc `ul.nav.nav-pills`
gồm 3 `button.nav-link` (`data-bs-toggle="tab"`, `data-bs-target` lần lượt `#t1`, `#t2`, `#t3`;
nút đầu `.active`): **Giới thiệu**, **Lịch trình**, **Chi phí**. Khung nội dung
`div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` gồm 3 `div.tab-pane`, riêng `#t1`
có `.show.active`; không dùng `.fade` để nội dung đổi tab hiện ngay.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần trình duyệt hiện đại (Chrome, Edge, Firefox) có kết nối
mạng để tải Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr.

## Usage — Cách sử dụng

Mở `ex28/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code:
chuột phải vào `index.html` → `Open with Live Server`.

Hoặc chạy máy chủ tĩnh từ thư mục gốc repository (cần Node.js và npm):

```bash
npx serve ex28
```

- Carousel tự chuyển slide sau mỗi 5 giây (`data-bs-autoplay="true"`).
- Bấm nút mũi tên trái/phải ở hai bên ảnh để xem slide trước/tiếp; bấm 3 chấm giữa để nhảy
  tới slide tương ứng. Sau khi người dùng bấm, chế độ tự chạy sẽ dừng.
- Bấm lần lượt **Giới thiệu**, **Lịch trình**, **Chi phí** để đổi nội dung trong khung bên dưới.
- Thu hẹp cửa sổ xuống 375px: ảnh, chú thích, nút điều khiển và hàng tab vẫn gọn, không cuộn ngang.
- Giao diện tự chuyển tối theo cài đặt hệ điều hành (`prefers-color-scheme: dark`).
- Khi hệ điều hành bật "giảm chuyển động" (`prefers-reduced-motion: reduce`), carousel không tự
  chạy nhưng vẫn chuyển slide được bằng nút mũi tên, chỉ mục và phím mũi tên khi focus vùng ảnh
  (viền focus xanh hiện quanh khung carousel).

## Cấu trúc thư mục

```text
ex28/
├── index.html
├── css/style.css
├── js/script.js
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

Carousel với chú thích phủ trên ảnh:

```html
<div id="trinh" class="carousel carousel-overlay slide rounded overflow-hidden shadow" data-bs-autoplay="true">
  <div class="carousel-inner" aria-live="polite" tabindex="0">
    <div class="carousel-item active position-relative">
      <img class="d-block w-100" src="images/1-vinh-ha-long.jpg" alt="Vịnh Hạ Long" width="1280" height="855">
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
    <span class="carousel-icon-prev"></span>
    <span class="visually-hidden">Trước</span>
  </button>
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#trinh" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Vịnh Hạ Long"></button>
    <button type="button" data-bs-target="#trinh" data-bs-slide-to="1" aria-label="Hang Sơn Đoòng"></button>
    <button type="button" data-bs-target="#trinh" data-bs-slide-to="2" aria-label="Thác Bản Giốc"></button>
  </div>
  <button class="btn-icon btn-subtle theme-secondary" type="button" data-bs-target="#trinh" data-bs-slide="next">
    <span class="carousel-icon-next"></span>
    <span class="visually-hidden">Tiếp</span>
  </button>
</div>
```

Nav Pills và khung nội dung Tab:

```html
<div class="d-flex justify-content-center mt-9">
  <ul class="nav nav-pills">
    <li class="nav-item">
      <button class="nav-link active" id="tabGioiThieu" type="button" data-bs-toggle="tab" data-bs-target="#t1" aria-controls="t1">Giới thiệu</button>
    </li>
    <li class="nav-item">
      <button class="nav-link" id="tabLichTrinh" type="button" data-bs-toggle="tab" data-bs-target="#t2" aria-controls="t2">Lịch trình</button>
    </li>
    <li class="nav-item">
      <button class="nav-link" id="tabChiPhi" type="button" data-bs-toggle="tab" data-bs-target="#t3" aria-controls="t3">Chi phí</button>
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
  --panel-border: var(--bs-border-color);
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

@media (prefers-color-scheme: dark) {
  :root {
    --panel-border: var(--bs-border-color-translucent);
  }

  .tab-content {
    border-color: var(--panel-border);
  }
}
```

Tắt tự chạy khi người dùng bật giảm chuyển động (nạp trước `</body>`):

```html
<script src="js/script.js" defer></script>
```

```js
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const trinh = document.getElementById('trinh');
  trinh.removeAttribute('data-bs-autoplay');
  import('https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js')
    .then(({ Carousel }) => Carousel.getOrCreateInstance(trinh, { autoplay: false }));
}
```

## Thông số thiết kế

| Thành phần | Lớp Bootstrap 6 | Vai trò & đặc tả kỹ thuật |
|---|---|---|
| Cấu trúc trang | `<main class="container">` + 2 `<section>` | Vùng nội dung chính, khu trình chiếu ảnh và khu thông tin hành trình semantic |
| Khung trang | `.container` + CSS riêng | Giới hạn `max-width: 900px` qua biến `--page-max-width` |
| Nền trang | `body.bg-1.py-9` | Nền xám nhạt (gray-025), đệm trên/dưới 2rem |
| Tiêu đề trang | `h1.text-center.fg-primary.fw-bold.mb-9` | Căn giữa, chữ xanh dương, đậm, cách carousel 2rem |
| Carousel | `carousel carousel-overlay slide rounded overflow-hidden shadow` (`#trinh`) | Bo góc, cắt ảnh tràn viền, đổ bóng; `data-bs-autoplay="true"` tự chạy |
| Danh sách slide | `.carousel-inner[aria-live="polite"][tabindex="0"]` + 3 `.carousel-item` | Slide đầu `.active`; `aria-live="polite"` để trình đọc màn hình thông báo khi đổi slide; `tabindex="0"` để vùng cuộn nhận focus bàn phím, `:focus-visible` vẽ viền focus xanh quanh khung carousel; v6 dùng scroll-snap cuộn ngang để chuyển ảnh |
| Slide | `.carousel-item.position-relative` | Làm gốc định vị cho chú thích `position-absolute` bên trong |
| Ảnh slide | `img.d-block.w-100` + CSS riêng | Phủ hết bề ngang, cao 360px, `object-fit: cover`; có `width`/`height` gốc; slide 2–3 thêm `loading="lazy"` để tối ưu tải ảnh |
| Tự chạy & giảm chuyển động | `data-bs-autoplay="true"` + `js/script.js` | Tự chạy 5 giây/lần; khi `prefers-reduced-motion: reduce`, script gỡ `data-bs-autoplay` và khởi tạo `Carousel` với `autoplay: false` nên carousel không tự chạy nhưng vẫn đủ điều khiển |
| Chú thích | `position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` | Hộp đen mờ đặt giữa, cách đáy 3rem (`mb-12`), trên nền ảnh nên chữ trắng luôn đọc được |
| Nội dung chú thích | `h5` + `p.mb-0` | Tên địa danh và câu mô tả ngắn, căn giữa |
| Cụm điều khiển | `.carousel-overlay-controls` | Thanh overlay ở đáy carousel (v6): trước – chỉ mục – tiếp, `z-index` nổi trên ảnh |
| Nút trước/tiếp | `btn-icon btn-subtle theme-secondary` | Nút tròn nền trong mờ; bấm để chuyển slide `data-bs-slide="prev"` / `"next"` |
| Biểu tượng nút | `span.carousel-icon-prev` / `span.carousel-icon-next` | Mũi tên do Bootstrap 6 vẽ bằng CSS, không cần chữ |
| Nhãn ẩn | `span.visually-hidden` | "Trước" / "Tiếp" cho trình đọc màn hình |
| Chỉ mục slide | `.carousel-indicators` + 3 nút `data-bs-slide-to` | Nút đầu `.active` + `aria-current="true"`; Bootstrap tự đồng bộ khi đổi slide |
| Hàng tab | `div.d-flex.justify-content-center.mt-9` + `ul.nav.nav-pills` | Căn giữa hàng tab, cách carousel 2rem |
| Nút tab | `button.nav-link` + `data-bs-toggle="tab"` | Viên thuốc xanh cho tab đang chọn; `aria-controls` trỏ tới khung nội dung |
| Khung nội dung tab | `tab-content bg-body border p-7 mt-5 rounded shadow-sm` | Nền theo chủ đề, viền, đệm 1.5rem, cách hàng tab 1rem, bo góc, bóng nhẹ |
| Nội dung tab | `div.tab-pane` (`#t1`, `#t2`, `#t3`) | `#t1` có `.show.active`; không dùng `.fade`; Bootstrap tự gán `role`/`aria` cho tab và tabpanel |

Ghi chú kỹ thuật:

- Bootstrap 6 không còn `.text-primary`, `.bg-light`, `.carousel-control-prev`, `.btn-sm`,
  `.fade` bắt buộc cho tab; thay bằng `.fg-primary`, `.bg-1`, `.carousel-overlay-controls`
  với `.btn-icon.btn-subtle.theme-secondary` và `.carousel-icon-prev/next`. Tab `.tab-pane`
  đã có hiệu ứng chuyển mờ sẵn trong v6 nên không cần thêm lớp `.fade`.
- Thang khoảng cách ở v6 dùng 0–12: `3 = .5rem`, `5 = 1rem`, `7 = 1.5rem`, `9 = 2rem`,
  `12 = 3rem`. Vì vậy `px-7.py-3` là đệm ngang 1.5rem, dọc 0.5rem; `mb-12` cách đáy 3rem.
- Ở v6, carousel dùng `scroll-snap` trên `.carousel-inner`; `data-bs-autoplay="true"` đăng ký
  tự chạy 5 giây/lần và tự dừng khi người dùng bấm nút, chỉ mục hoặc dùng bàn phím. Bootstrap 6
  chỉ giảm hiệu ứng cuộn khi bật `prefers-reduced-motion`, không tự tắt autoplay, nên
  `js/script.js` (defer) gỡ `data-bs-autoplay` trước sự kiện `load` rồi tự tạo carousel qua API
  chính thức (import động đúng module CDN) với `autoplay: false`; nhờ vậy phím mũi tên, nút và
  chỉ mục vẫn hoạt động đồng bộ mà carousel không tự chạy.
- `aria-live="polite"` đặt trên `.carousel-inner` giúp trình đọc màn hình thông báo nội dung mới
  khi slide chuyển; `tabindex="0"` cho phép vùng cuộn ngang nhận focus bàn phím ổn định ở mọi
  trình duyệt nên phím mũi tên luôn dùng được; khi focus bàn phím, `#trinh:has(.carousel-inner:focus-visible)`
  vẽ viền focus theo biến `--bs-focus-ring` của Bootstrap 6 ngay bên ngoài khung carousel (chữ
  trên ảnh sẽ che outline nếu vẽ bên trong `.carousel-inner`); ảnh slide 2 và 3 dùng
  `loading="lazy"`, ảnh đầu tải ngay.
- Tab chỉ cần một `button.nav-link` với `data-bs-toggle="tab"` và `data-bs-target` trỏ tới
  `.tab-pane`; thuộc tính `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`,
  `tabindex` và `aria-labelledby` do Bootstrap tự thêm khi khởi tạo.
- `css/style.css` khai báo biến CSS trong `:root` (`--page-max-width`, `--slide-img-height`,
  `--panel-border`). Khối `@media (prefers-color-scheme: dark)` đổi viền khung tab sang
  `--bs-border-color-translucent`; nền và chữ toàn trang đổi theo `light-dark()` của Bootstrap 6.
- Ảnh có `width`/`height` gốc (1280×855, 768×1024, 1280×960) để giảm nhảy bố cục; phần hiển thị
  cố định cao 360px nhờ CSS.
- Cụm điều khiển phủ trên ảnh giữ đúng thứ tự trước – chỉ mục – tiếp như yêu cầu của đề; đề cập
  nhật ngày 10/12/2026 từ Bootstrap 5.3 sang Bootstrap 6.

## Ảnh chụp demo

![Giao diện bài 28 — Khám phá điểm đến với Carousel & Tabs](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
