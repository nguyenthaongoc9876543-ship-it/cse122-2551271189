# Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid

## Description — Mô tả

Trang "Hệ thống bài tập Lập trình Web" chia bố cục thành 4 vùng bằng CSS Grid với
`grid-template-areas`: banner đỏ trên cùng (ảnh nền `Nen_banner.jpg`, logo `LogoTT.gif`,
tiêu đề trắng có đổ bóng), menu dọc bên trái rộng 200px (nền chuyển sắc
`#C62828 → #8E0000`), nội dung chính ở giữa (tiêu đề đỏ, hộp menu con vàng `#FFE082` bo góc,
khung nội dung viền `#e0e0e0`) và cột quảng cáo bên phải rộng 160px chứa 2 ảnh
`Qcao01.gif`, `Qcao02.gif` xếp dọc. Thu hẹp màn hình ≤ 768px thì gộp về 1 cột.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox).
Tải (clone) repository về máy:

```
git clone https://github.com/nguyenthaongoc9876543-ship-it/cse122-2551271189.git
```

## Usage — Cách sử dụng

Mở tệp `ex21/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code:
chuột phải vào `index.html` → `Open with Live Server`.

## Cấu trúc thư mục

```
ex21/
├── index.html
├── css/style.css
├── images/
└── README.md
```

## Thông số thiết kế

| Thành phần | Thuộc tính | Giá trị |
|---|---|---|
| Bố cục | grid-template-areas | `"banner banner banner"` / `"menu main qc"`, cột `200px 1fr 160px` |
| Banner | nền / chữ | `#C62828` + ảnh nền `Nen_banner.jpg`, chữ trắng đậm 22px có đổ bóng, cao 74px |
| Menu dọc | nền / rộng | chuyển sắc `#C62828 → #8E0000`, cột trái 200px, chữ trắng 14px |
| Hộp menu con | nền / bo góc | `#FFE082`, bo góc 6px, chữ 16px |
| Nội dung | nền / viền | `#FFFFFF`, viền 1px `#e0e0e0`, bo góc 6px, chữ 16px |
| Cột quảng cáo | rộng | 160px, 2 ảnh xếp dọc (130×180 và 136×210) |
| Giao diện tối | prefers-color-scheme | nền `#121212`, hộp `#1e1e1e`, viền `#3a3a3a`, hộp vàng `#5a4a12` |
| Responsive | breakpoint | ≤ 768px gộp 1 cột: banner → menu → nội dung → quảng cáo |

## Ảnh chụp giao diện

![Giao diện bài 21 — Hệ thống bài tập Lập trình Web](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
