# Bài 26 — Form đăng ký CLB Lập trình Web với Bootstrap

## Description — Mô tả

Trang biểu mẫu "Đăng ký Câu lạc bộ Lập trình Web" dùng **Bootstrap 6.0.0-alpha.2**
nạp qua CDN. Biểu mẫu nằm trong thẻ `.card.club-card` giới hạn `max-width: 720px`,
căn giữa trang bằng `mx-auto`, có header nền xanh lá chữ trắng đậm.

Thân thẻ `.card-body.p-7` chứa `form#frmClb.row.g-5` dùng lưới 12 cột: hai ô đầu
(Họ và tên, Mã sinh viên) và hai ô tiếp theo (Email, Lớp) chia đôi bằng `.md:col-6`
từ 768px trở lên, dưới 768px xếp dọc. Mỗi trường là một `.form-field` (nhãn
`.form-label.fw-semibold` ở trên, điều khiển ở dưới). Ba radio kỹ năng nằm trong
`<fieldset class="col-12 form-group">` với `<legend>` "Kỹ năng yêu thích" và khối
`.d-flex.flex-wrap.gap-7`; ô cam kết nằm trong `<fieldset class="col-12 form-field">`
có `<legend class="visually-hidden">`. Trang có cấu trúc semantic `<main>` bọc
`.container` và `<section class="card club-card">` cho khu vực biểu mẫu. Hai nút hành
động dùng `.btn-solid.theme-secondary` (Nhập lại) và `.btn-solid.theme-success`
(Đăng ký ngay).

`js/script.js` chặn tải lại trang khi gửi, kiểm tra `checkValidity()`, ghi dòng
"Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ..." vào hộp
`.alert.theme-success` bên dưới biểu mẫu rồi bỏ lớp `d-none`; bấm "Nhập lại" sẽ ẩn
lại hộp thông báo. Logic được tách thành các hàm `thuThapDuLieu(form)`,
`taoThongBao(duLieu)`, `hienKetQua(hop, thongBao)` và `anKetQua(hop)` để dễ đọc,
dễ kiểm thử.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần trình duyệt hiện đại (Chrome, Edge, Firefox) có kết nối
mạng để tải Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr.

## Usage — Cách sử dụng

Mở `ex26/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code:
chuột phải vào `index.html` → `Open with Live Server`.

- Nhập Họ và tên, Mã sinh viên, Email hợp lệ, chọn Lớp và Kỹ năng yêu thích.
- Bấm **Đăng ký ngay** để thấy hộp thông báo xanh lá bên dưới biểu mẫu.
- Bấm **Nhập lại** để xoá dữ liệu và ẩn hộp thông báo.
- Thu hẹp cửa sổ dưới 768px để thấy các trường xếp thành một cột.

## Cấu trúc thư mục

```text
ex26/
├── index.html
├── css/style.css
├── js/script.js
├── images/
│   ├── favicon.svg
│   └── demo.png
└── README.md
```

## Đoạn mã tiêu biểu

Nạp Bootstrap 6 bằng thẻ script dạng module rồi mới nạp `js/script.js`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
...
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="js/script.js" defer></script>
```

Hai cột đầu của lưới biểu mẫu:

```html
<form id="frmClb" class="row g-5" data-bs-validate>
  <div class="md:col-6 form-field">
    <label class="form-label fw-semibold" for="hoTen">Họ và tên</label>
    <input class="form-control" type="text" id="hoTen" name="hoTen" placeholder="Nguyễn Văn A" autocomplete="name" required>
  </div>
  <div class="md:col-6 form-field">
    <label class="form-label fw-semibold" for="maSv">Mã sinh viên</label>
    <input class="form-control" type="text" id="maSv" name="maSv" placeholder="2251172001" autocomplete="off" inputmode="numeric" required>
  </div>
  <fieldset class="col-12 form-group">
    <legend class="form-label fw-semibold">Kỹ năng yêu thích</legend>
    <div class="d-flex flex-wrap gap-7">
      <div class="form-field">
        <input class="radio" type="radio" name="kn" id="knHtml" value="HTML5 / CSS3" checked>
        <label for="knHtml">HTML5 / CSS3</label>
      </div>
      ...
    </div>
  </fieldset>
</form>
```

Xử lý gửi biểu mẫu trong `js/script.js`:

```js
function thuThapDuLieu(form) {
  return {
    hoTen: form.elements.hoTen.value.trim(),
    maSv: form.elements.maSv.value.trim(),
    email: form.elements.email.value.trim(),
    lop: form.elements.lop.value,
    kyNang: form.querySelector('input[name="kn"]:checked').value,
    mucTieu: form.elements.mucTieu.value.trim(),
    camKet: form.elements.camKet.checked,
  };
}

function taoThongBao(duLieu) {
  return `Đăng ký thành công: ${duLieu.hoTen} (${duLieu.maSv} - ${duLieu.lop}) | Kỹ năng: ${duLieu.kyNang}`;
}

function hienKetQua(hop, thongBao) {
  hop.textContent = thongBao;
  hop.classList.remove('d-none');
}

bieuMau.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!bieuMau.checkValidity()) {
    bieuMau.reportValidity();
    return;
  }
  hienKetQua(hopKetQua, taoThongBao(thuThapDuLieu(bieuMau)));
});
```

## Thông số thiết kế

| Thành phần | Lớp Bootstrap 6 | Vai trò & đặc tả kỹ thuật |
|---|---|---|
| Cấu trúc trang | `<main>` > `.container` > `<section class="card club-card">` | Vùng nội dung chính và khu vực biểu mẫu đúng thẻ semantic |
| Thẻ biểu mẫu | `card club-card shadow-sm mx-auto` | Giới hạn `max-width: 720px` qua biến `--club-card-width` trong `css/style.css`, căn giữa trang |
| Header thẻ | `card-header bg-success fg-contrast-success fw-bold fs-lg` | Nền xanh lá, chữ trắng, in đậm, cỡ lớn |
| Khung trường | `form-field` + `form-label fw-semibold` | Lưới CSS xếp nhãn trên điều khiển, khoảng cách 0.5rem; nhãn in đậm vừa |
| Ô nhập văn bản | `form-control` | Rộng 100%, bo góc, vòng sáng (focus ring) khi nhập |
| Danh sách thả xuống | `form-control` trên `<select>` | Cùng kiểu với ô nhập, có mũi tên SVG của Bootstrap (v6 bỏ `.form-select`) |
| Radio / Checkbox | `radio`, `check` đặt thẳng trên `<input>` | Trong `.form-field`, ô chọn ở cột 1, nhãn ở cột 2; không cần lớp bọc `.form-check` |
| Nhóm lựa chọn | `<fieldset>` + `<legend>` | Nhóm radio dùng `<legend>` "Kỹ năng yêu thích"; ô cam kết dùng `<legend class="visually-hidden">` |
| Radio nằm ngang | `d-flex flex-wrap gap-7` | Ba lựa chọn trên cùng một dòng, cách nhau 1.5rem |
| Lưới biểu mẫu | `row g-5` + `md:col-6` / `col-12` | Khoảng cách 1rem; chia đôi từ md (≥ 768px), mục dài trải 100% |
| Nút bấm | `btn-solid theme-secondary`, `btn-solid theme-success` | Nút nền đặc xám nhạt / xanh lá (v6 không cần lớp `.btn`) |
| Thông báo | `alert theme-success` | Hộp nền xanh lá nhạt, chữ và viền xanh lá |

Ghi chú kỹ thuật:

- Bootstrap 6 đổi thang khoảng cách: `3 = 0.5rem`, `5 = 1rem`, `7 = 1.5rem`; breakpoint viết dạng tiền tố `md:col-6` (không phải `col-md-6`).
- Thuộc tính `data-bs-validate` trên `<form>` chỉ tô đỏ ô bắt buộc sau khi người dùng đã tương tác (`:user-invalid`) — không còn lớp `.was-validated`.
- Phải nạp `bootstrap.bundle.min.js` bằng `<script type="module">`; `js/script.js` là script thường nạp sau có `defer`, chạy khi DOM đã sẵn sàng.
- Hộp kết quả `#ketQua` ẩn sẵn bằng `d-none`; JS bỏ `d-none` khi hợp lệ. Nút "Nhập lại" có `type="reset"`, sự kiện `reset` của form ẩn lại hộp thông báo.
- Ô Họ và tên, Mã sinh viên, Email có thêm `autocomplete` (`name`, `off`, `email`) và `inputmode` (`numeric`, `email`) để nhập liệu thuận tiện trên thiết bị di động.
- `css/style.css` khai báo biến CSS trong `:root` (`--club-card-width`, `--club-card-border`) và biến `--club-select-icon` cho mũi tên `<select>`. Giao diện tối tự động theo `prefers-color-scheme` nhờ `light-dark()` của Bootstrap 6; khối `@media (prefers-color-scheme: dark)` đổi mũi tên `<select>` sang bản màu sáng (`--bs-control-select-bg-dark`) và viền thẻ sang `--bs-border-color-translucent`.
- Đề cập nhật ngày 10/12/2026 từ Bootstrap 5.3 sang Bootstrap 6.

## Ảnh chụp demo

![Giao diện bài 26 — Form đăng ký CLB Lập trình Web](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
