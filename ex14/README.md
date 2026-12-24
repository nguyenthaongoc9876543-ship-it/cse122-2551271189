# Bài 14 — 6 kỳ quan thiên nhiên Việt Nam

## Description — Mô tả

Trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam bằng bố cục CSS Grid 3 cột × 2 hàng.
Mỗi thẻ được tạo từ một đối tượng dữ liệu JavaScript, gồm ảnh, tên địa danh và mô tả ngắn.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox).
Tải (clone) repository về máy:

```
git clone https://github.com/nguyenthaongoc9876543-ship-it/cse122-2551271189.git
```

## Usage — Cách sử dụng

Mở tệp `ex14/index.html` bằng trình duyệt, hoặc chạy cục bộ:

```
npx serve ex14
```

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── css/style.css
├── js/script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   ├── favicon.svg
│   └── demo.png
└── README.md
```

## Thông số thiết kế

| Thành phần | Thuộc tính | Giá trị |
|---|---|---|
| Dải tiêu đề | `<header>` | Nền `#2E7D32`, chữ vàng `#FFEB3B`, `text-align: center`, `padding: 18px` |
| Đoạn dẫn nhập | `<p class="dan-nhap">` | Chữ `#1b5e20`, in nghiêng, `padding: 14px 24px`, viền dưới `1px solid #e0e6df` |
| Lưới 6 kỳ quan | `<section class="luoi-ky-quan">` | `display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; padding: 20px 24px` |
| Mỗi thẻ kỳ quan | `<article class="ky-quan">` | Viền `1px solid #e0e6df`, bo góc `8px`, chữ số thứ tự `1.` … `6.` trong `h2` màu `#1b5e20` |
| Ảnh kỳ quan | `.ky-quan img` | Cao `150px`, `object-fit: cover`, viền dưới `3px solid #2E7D32` |
| Dữ liệu | `cacKyQuan` (`js/script.js`) | Mảng đối tượng `{ ten, anh, moTa }`; JavaScript dựng 6 thẻ bằng `map` + `createElement` |
| Responsive | `@media (max-width: 760px)` / `(max-width: 480px)` | 2 cột ở tablet, 1 cột ở màn hình nhỏ; không có thanh cuộn ngang ở 320px |
| Accessibility | `h1`, `alt`, `role="region"`, `aria-label` | Ảnh có `alt` theo tên địa danh; lưới là `<section role="region" aria-label="...">` trong `<main>`; mỗi thẻ có `tabindex="0"` để nhận `:focus-visible` |
| Tương tác | `.ky-quan:hover`, `.ky-quan:focus-visible` | Nhấc thẻ `translateY(-4px)`, đổ bóng, đổi viền, ảnh `scale(1.05)` trong `overflow: hidden`; tắt chuyển động khi `prefers-reduced-motion: reduce` |
| Dark mode | `@media (prefers-color-scheme: dark)` | Nền tối `#121812`, thẻ `#1e2720`, chữ `#edf5ee`, tiêu đề/đoạn dẫn xanh nhạt `#a5d6a7`, bóng thẻ tối `rgba(0, 0, 0, 0.55)` |
| In ấn | `@media print` | Ép lại bảng màu sáng (`#1b5e20`, `#e0e6df`, nền trắng, chữ đen) kể cả khi máy đang bật dark mode; giữ màu tiêu đề và ảnh khi in |

## Ảnh chụp giao diện

![Giao diện bài 14 — 6 kỳ quan thiên nhiên Việt Nam](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
