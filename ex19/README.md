# Bài 19 — Trang giới thiệu địa danh

## Description — Mô tả

Trang giới thiệu "Mũi Né – Huyền bí và quyến rũ" bố cục 2 cột: ảnh đồi cát Mũi Né bên trái
có bo góc và bóng đổ; bên phải là tiêu đề màu vàng có đổ bóng và khối nội dung viền nét đứt
màu cam, bo góc, trong đó các từ Phan Thiết, Hòn Rơm được tô đỏ in đậm.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox).
Tải (clone) repository về máy:

```
git clone https://github.com/nguyenthaongoc9876543-ship-it/cse122-2551271189.git
```

## Usage — Cách sử dụng

Mở tệp `ex19/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code:
chuột phải vào `index.html` → `Open with Live Server`.

## Cấu trúc thư mục

```
ex19/
├── index.html
├── css/style.css
├── images/
└── README.md
```

## Thông số thiết kế

| Thành phần | Thuộc tính | Giá trị |
|---|---|---|
| Nền trang | màu nền / chữ | `#FFFFFF` / `#111111` |
| Ảnh đồi cát | cột trái / bo góc | ~300px (ảnh gốc 500×325), bo góc 8px, có bóng đổ |
| Tiêu đề | màu / cỡ chữ | `#C9A227`, 28px, in đậm, đổ bóng chữ |
| Khối nội dung | viền / nền / bo góc | nét đứt 2px `#E07B00`, nền `#FFFFFF`, bo góc 8px |
| Đoạn văn | cỡ chữ / giãn dòng | 17px, line-height 1.72 |
| Từ nhấn mạnh | màu / kiểu | `#C62828`, in đậm |
| Responsive | breakpoint | ≤ 760px xếp 1 cột |

## Ảnh chụp giao diện

![Giao diện bài 19 — Mũi Né – Huyền bí và quyến rũ](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
