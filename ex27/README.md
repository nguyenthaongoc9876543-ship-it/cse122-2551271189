# Bài 27 — Trang sản phẩm du lịch với Card, Dialog & Accordion

## Description — Mô tả

Trang **"Danh lam thắng cảnh"** dùng **Bootstrap 6.0.0-alpha.2** nạp qua CDN, kết hợp
ba thành phần tương tác: lưới Card, hộp thoại Dialog (`<dialog>` gốc của trình duyệt)
và Accordion dựng trên thẻ `<details>`.

Nền trang `.bg-1`, nội dung nằm trong `<main class="container">` gồm `<h1 class="visually-hidden">`
và hai `<section>`: khu vực danh lam thắng cảnh và khu vực câu hỏi thường gặp. Tiêu đề `h2`
"Danh lam thắng cảnh" căn giữa, chữ đỏ `.text-center.fg-danger`.

Lưới 3 thẻ địa danh dùng `.row.g-7` (khoảng cách 1.5rem), mỗi cột `col-12 sm:col-6 lg:col-4`:
1 cột trên điện thoại, 2 cột từ 576px, 3 cột từ 1024px. Mỗi thẻ `<article class="card h-100 shadow-sm">`
có ảnh `.card-img-top` kèm `width`/`height` gốc, cao 175px (`object-fit: cover` viết trong
`css/style.css`) và `.card-body` (cột Flexbox sẵn có ở v6) gồm `h5.card-title`, mô tả
`p.card-text.fg-3` và nút `button.btn-solid.theme-danger.mt-auto.w-100` "Chi tiết" mở hộp
thoại qua `data-bs-toggle="dialog" data-bs-target="#md"`. Mỗi nút mang thêm `data-title` và
`data-info` chứa tên địa danh cùng thông tin lịch trình, giá vé.

Bên dưới là khối Câu hỏi thường gặp `div.accordion.theme-primary#ac` (`.mt-7.shadow-sm`) gồm
2 mục `<details class="accordion-item" name="ac">`. Mục 1 "Kinh nghiệm du lịch" mở sẵn
(thuộc tính `open`), mục 2 "Chi phí dự kiến" mặc định đóng. Vì cùng `name="ac"`, mở mục này
thì mục kia tự đóng mà không cần JavaScript.

Hộp thoại chi tiết `<dialog class="dialog" id="md">` (gắn `aria-labelledby="mdTitle"`,
`aria-describedby="mdBody"`) gồm `<header class="dialog-header">` (tiêu đề
`h5.dialog-title#mdTitle` và nút `.btn-close`), `.dialog-body#mdBody` và
`<footer class="dialog-footer">` với nút `button.btn-solid.theme-secondary` "Đóng"
(`data-bs-dismiss="dialog"`). Một `<script type="module">` lắng nghe sự kiện `show.bs.dialog`
trên `#md`, đọc `data-title` / `data-info` của `event.relatedTarget` (nút "Chi tiết" vừa bấm)
để gán vào `#mdTitle` và `#mdBody`.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần trình duyệt hiện đại (Chrome, Edge, Firefox) có kết nối
mạng để tải Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr.

## Usage — Cách sử dụng

Mở `ex27/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code:
chuột phải vào `index.html` → `Open with Live Server`.

- Bấm **Chi tiết** ở một thẻ địa danh để mở hộp thoại: tiêu đề và nội dung (lịch trình,
  giá vé) đổi theo thẻ vừa bấm.
- Đóng hộp thoại bằng nút **X**, nút **Đóng** ở chân hộp thoại hoặc phím **Esc**.
- Bấm vào tiêu đề "Chi phí dự kiến" để mở mục 2 — mục 1 tự đóng; bấm lại để đóng hẳn.
- Thu hẹp cửa sổ dưới 1024px thấy 2 cột, dưới 576px thấy 1 cột.

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── css/style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   ├── favicon.svg
│   └── demo.png
└── README.md
```

## Đoạn mã tiêu biểu

Nạp Bootstrap 6 qua CDN, CSS riêng đặt sau và JavaScript nạp dạng module:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

Một cột thẻ địa danh:

```html
<main class="container">
  <h1 class="visually-hidden">Danh lam thắng cảnh</h1>
  <section aria-labelledby="tieuDeDanhLam">
    <h2 class="text-center fg-danger mb-9" id="tieuDeDanhLam">Danh lam thắng cảnh</h2>
    <div class="row g-7">
      <div class="col-12 sm:col-6 lg:col-4">
        <article class="card h-100 shadow-sm">
          <img class="card-img-top" src="images/2-son-doong.jpg" alt="Hang Sơn Đoòng" width="768" height="1024">
          <div class="card-body">
            <h5 class="card-title">Hang Sơn Đoòng</h5>
            <p class="card-text fg-3">Hang động tự nhiên lớn nhất thế giới tại Quảng Bình.</p>
            <button class="btn-solid theme-danger mt-auto w-100" type="button"
              data-bs-toggle="dialog" data-bs-target="#md"
              data-title="Hang Sơn Đoòng" data-info="...">Chi tiết</button>
          </div>
        </article>
      </div>
      ...
    </div>
  </section>
</main>
```

Accordion trên `<details>` và hộp thoại `<dialog>`:

```html
<div class="accordion theme-primary mt-7 shadow-sm" id="ac">
  <details class="accordion-item" name="ac" open>
    <summary class="accordion-header">
      Kinh nghiệm du lịch
      <svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/></svg>
    </summary>
    <div class="accordion-body">Nên đặt vé trước 2 tuần và chuẩn bị trang phục phù hợp theo mùa.</div>
  </details>
</div>

<dialog class="dialog" id="md" aria-labelledby="mdTitle" aria-describedby="mdBody">
  <header class="dialog-header">
    <h5 class="dialog-title" id="mdTitle">Hang Sơn Đoòng</h5>
    <button class="btn-close" type="button" data-bs-dismiss="dialog" aria-label="Đóng"></button>
  </header>
  <div class="dialog-body" id="mdBody">Lịch trình 4 ngày 3 đêm khám phá hang động lớn nhất thế giới tại Quảng Bình. Giá vé tham khảo: 72.000.000đ/người.</div>
  <footer class="dialog-footer">
    <button class="btn-solid theme-secondary" type="button" data-bs-dismiss="dialog">Đóng</button>
  </footer>
</dialog>
```

Cập nhật tiêu đề và nội dung hộp thoại:

```html
<script type="module">
  const hopThoai = document.getElementById('md');

  hopThoai.addEventListener('show.bs.dialog', (event) => {
    const nutChiTiet = event.relatedTarget;
    document.getElementById('mdTitle').textContent = nutChiTiet.dataset.title;
    document.getElementById('mdBody').textContent = nutChiTiet.dataset.info;
  });
</script>
```

## Thông số thiết kế

| Thành phần | Lớp Bootstrap 6 | Vai trò & đặc tả kỹ thuật |
|---|---|---|
| Cấu trúc trang | `<main class="container">` + 2 `<section>` + `h1.visually-hidden` | Vùng nội dung chính, khu danh lam thắng cảnh và khu câu hỏi thường gặp semantic |
| Nền trang | `bg-1 py-9` | Nền xám nhạt (gray-025), đệm trên/dưới 2rem |
| Tiêu đề trang | `h2.text-center.fg-danger.mb-9` | Căn giữa, chữ đỏ, cách lưới thẻ 2rem |
| Lưới thẻ | `row g-7` | Khoảng cách 1.5rem giữa các cột và hàng |
| Cột thẻ | `col-12 sm:col-6 lg:col-4` | 1 cột < 576px, 2 cột từ sm 576px, 3 cột từ lg 1024px |
| Thẻ địa danh | `<article class="card h-100 shadow-sm">` | Cao bằng nhau trong hàng nhờ `h-100`, đổ bóng nhẹ |
| Ảnh thẻ | `card-img-top` + CSS riêng | Có `width`/`height` gốc; cao 175px, `object-fit: cover` qua biến `--destination-img-height` |
| Thân thẻ | `card-body` | Cột Flexbox sẵn có ở v6 (tiêu đề, mô tả, nút xếp dọc) |
| Tiêu đề thẻ | `h5.card-title` | Tên địa danh, cỡ 1rem |
| Mô tả | `p.card-text.fg-3` | Chữ mờ (xám), tự xuống dòng trong thẻ |
| Nút Chi tiết | `btn-solid theme-danger mt-auto w-100` | Nền đỏ đặc, rộng hết thẻ; `mt-auto` đẩy nút xuống đáy thẻ |
| Accordion | `accordion theme-primary mt-7 shadow-sm` (`#ac`) | Cách lưới thẻ 1.5rem; theme xanh dương cho mục đang mở |
| Mục accordion | `details.accordion-item[name="ac"]` | Cùng `name="ac"` nên mở mục này tự đóng mục kia, không cần JS |
| Header mục | `summary.accordion-header` + `svg.accordion-icon` | Mũi tên tự xoay 180° khi mở; mục 1 có `open` |
| Thân mục | `div.accordion-body` | Nội dung trả lời |
| Hộp thoại | `dialog.dialog#md` | Thẻ `<dialog>` gốc: trình duyệt tự lo nền mờ, Esc, giữ tiêu điểm |
| Header hộp thoại | `dialog-header` + `h5.dialog-title#mdTitle` + `btn-close` | Tiêu đề đổi theo địa danh, nút X đóng |
| Thân hộp thoại | `dialog-body#mdBody` | Nội dung lịch trình, giá vé |
| Footer hộp thoại | `dialog-footer` + `btn-solid theme-secondary` | Nút "Đóng" với `data-bs-dismiss="dialog"` |

Ghi chú kỹ thuật:

- Bootstrap 6 không còn biến toàn cục `bootstrap`, `.modal`, `.collapse` cho accordion,
  `.btn-danger`, `.text-muted`, `.col-sm-6`; thay bằng `<dialog>`, `<details>`, `.theme-*`,
  `.fg-*` và tiền tố breakpoint dạng `sm:col-6`.
- Thang khoảng cách ở v6 dùng 0–12: `3 = .5rem`, `5 = 1rem`, `7 = 1.5rem`, `9 = 2rem`,
  `12 = 3rem`.
- Đề yêu cầu JavaScript nằm trong một `<script type="module">` ngay trong `index.html`;
  module chạy sau khi DOM và Bootstrap bundle (cũng là module) được nạp.
- Sự kiện `show.bs.dialog` phát trên chính `<dialog>`; `event.relatedTarget` là nút "Chi tiết"
  đã bấm, nên chỉ cần đọc `dataset.title` / `dataset.info` để đổ vào hộp thoại.
- `css/style.css` khai báo biến CSS trong `:root` (`--destination-img-height`, `--destination-card-border`). Giao diện tối tự động theo `prefers-color-scheme` nhờ `light-dark()` của Bootstrap 6; khối `@media (prefers-color-scheme: dark)` đổi viền thẻ sang `--bs-border-color-translucent`.
- Ảnh có `width`/`height` gốc (768×1024, 1280×853, 1280×763) để giảm nhảy bố cục; phần hiển thị vẫn cố định cao 175px nhờ CSS.
- Đề cập nhật ngày 10/12/2026 từ Bootstrap 5.3 sang Bootstrap 6.

## Ảnh chụp demo

![Giao diện bài 27 — Danh lam thắng cảnh với Card, Dialog & Accordion](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
