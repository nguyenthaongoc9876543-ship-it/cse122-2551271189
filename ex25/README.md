# Bài 25 — Trang du lịch với Navbar & Grid

## Description — Mô tả

Trang giới thiệu các điểm đến của CSE.TLU Travel dùng **Bootstrap 6.0.0-alpha.2**
nạp qua CDN. Thanh điều hướng Navbar dùng Drawer co giãn (`lg:navbar-expand`):
trên màn hình từ 1024px trở lên menu hiển thị ngang ở bên phải; dưới 1024px menu
thu vào nút hamburger, bấm vào sẽ trượt ra drawer ở phía phải.

Khối Hero nằm trong `.container.py-7` với thẻ trắng bo góc lớn (`rounded-5`, `shadow-sm`).
Ba điểm đến Vịnh Hạ Long, Thác Bản Giốc, Fansipan xếp trên lưới 12 cột (`.row.g-7`,
mỗi cột `.md:col-4`): màn hình từ 768px trở lên chia 3 cột bằng nhau, dưới 768px
tự xếp chồng 1 cột. Thẻ dùng `.card.h-100` để các thẻ trong cùng hàng luôn cao bằng nhau.
Chân trang nền đen, chữ trắng, căn giữa.

Một số tên lớp trong đề (`.bg-light`, `.fs-3`, `.navs-auto`, `.card-title`, `.card-text`,
`.btn-outline-primary`) không còn trong Bootstrap 6.0.0-alpha.2 nên được bổ sung
tương đương trong `css/style.css`.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần trình duyệt hiện đại (Chrome, Edge, Firefox) có kết nối
mạng để tải Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr.

## Usage — Cách sử dụng

Mở `ex25/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code:
chuột phải vào `index.html` → `Open with Live Server`.

- Thu nhỏ cửa sổ dưới 1024px để thấy nút hamburger; bấm để mở drawer menu bên phải.
- Đóng drawer bằng nút ×, phím `Esc` hoặc bấm ra ngoài.
- Thu nhỏ dưới 768px để thấy 3 thẻ điểm đến xếp dọc.

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── css/style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── favicon.svg
│   └── demo.png
└── README.md
```

## Đoạn mã tiêu biểu

Navbar dùng Drawer, nạp Bootstrap 6 bằng thẻ script dạng module:

```html
<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#trang-chu">CSE.TLU Travel</a>
    <button class="btn btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Mở menu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <dialog class="drawer drawer-end" id="menu" aria-labelledby="tieu-de-menu">
      <div class="drawer-header">
        <h2 class="drawer-title" id="tieu-de-menu">Menu</h2>
        <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Đóng"></button>
      </div>
      <div class="drawer-body">
        <ul class="nav navbar-nav navs-auto">
          <li class="nav-item"><a class="nav-link active" aria-current="page" href="#trang-chu">Trang chủ</a></li>
          <li class="nav-item"><a class="nav-link" href="#diem-den">Điểm đến</a></li>
          <li class="nav-item"><a class="nav-link" href="#lien-he">Liên hệ</a></li>
        </ul>
      </div>
    </dialog>
  </div>
</nav>
```

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

Ảnh trong thẻ luôn cao 180px và được cắt vừa khung:

```css
.card-img-top {
  height: 180px;
  object-fit: cover;
}
```

## Thông số thiết kế

| Thành phần | Lớp Bootstrap 6 | Tác dụng hiển thị & đáp ứng |
|---|---|---|
| Thanh điều hướng | `navbar lg:navbar-expand bg-primary` + `data-bs-theme="dark"` | Nền xanh, chữ trắng; dưới 1024px menu thu vào nút hamburger và trượt ra dạng drawer ở phải |
| Căn phải menu | `nav navbar-nav navs-auto` | `margin-inline-start: auto` đẩy cụm menu sát lề phải trên màn hình rộng |
| Khối Hero | `p-7 mb-7 bg-white rounded-5 shadow-sm` | Đệm 1.5rem, cách dưới 1.5rem, nền trắng, bo góc 0.5rem, bóng nhẹ |
| Tiêu đề Hero | `fs-3xl fw-bold` | Cỡ chữ lớn, đậm (vai trò `.display-*`) |
| Lưới 3 cột | `row g-7` + `md:col-4` | Khoảng cách hàng/cột 1.5rem; chia 3 cột từ md (≥768px), nhỏ hơn xếp 1 cột |
| Thẻ đồng chiều cao | `card h-100 shadow-sm` | Ba thẻ trong cùng hàng cao bằng nhau; `.card-body` tự giãn |
| Chân trang | `bg-black fg-white text-center py-5 mt-7` | Nền đen, chữ trắng căn giữa, đệm trên/dưới 1.5rem |

Ghi chú kỹ thuật:

- Bootstrap 6 đổi thang khoảng cách: `3 = 0.5rem`, `5 = 1rem`, `7 = 1.5rem`, nên `py-7` tương ứng `py-5` của Bootstrap 5.
- Breakpoint viết dạng tiền tố `md:col-4` (không phải `col-md-4`); mốc `lg` là 1024px.
- Phải nạp JS bằng `<script type="module">`, thiếu `type="module"` thì nút thu gọn không hoạt động.
- Nút hamburger và drawer dùng API mới: `data-bs-toggle="drawer"`, `data-bs-target="#menu"`, `data-bs-dismiss="drawer"`.
- Mọi liên kết đều trỏ tới anchor có thật trong trang: `#trang-chu` (thân trang), `#diem-den` (lưới điểm đến), `#lien-he` (chân trang) và `#vinh-ha-long`, `#thac-ban-gioc`, `#fansipan` (từng thẻ điểm đến), không còn `href="#"`.
- Hỗ trợ giao diện tối theo `prefers-color-scheme` và vòng focus bàn phím (`:focus-visible`).

## Ảnh chụp demo

![Giao diện bài 25 — Trang du lịch với Navbar & Grid](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
