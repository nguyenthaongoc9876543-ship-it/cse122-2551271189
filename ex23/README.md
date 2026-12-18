# Bài 23 — Thư viện ảnh hiệu ứng Hover

## Description — Mô tả

Trang "Thư viện ảnh — Hiệu ứng Hover" trưng bày 6 danh thắng Việt Nam trong lưới CSS Grid
3 cột (`gap: 16px`). Mỗi ô ảnh có tỉ lệ 16:9, bo góc 12px, đổ bóng; khi rê chuột (hoặc nhấn
Tab) ảnh phóng to 1.12 bằng `transform: scale()` với `transition` 0.4s, kèm lớp phủ
gradient đen mờ chứa tên địa danh. Trang chính là `ex23/index.html` (không dùng tên
`bai23.html` theo đúng quy chuẩn nộp bài).

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox).
Tải (clone) repository về máy:

```
git clone https://github.com/nguyenthaongoc9876543-ship-it/cse122-2551271189.git
```

## Usage — Cách sử dụng

Mở tệp `ex23/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code:
chuột phải vào `index.html` → `Open with Live Server`. Rê chuột lên ảnh (hoặc nhấn Tab)
để thấy hiệu ứng phóng to và lớp phủ chú thích.

## Cấu trúc thư mục

```
ex23/
├── index.html
├── css/style.css
├── images/
└── README.md
```

## Đoạn mã CSS tiêu biểu

Hover zoom — phóng to ảnh bằng `transform` (transition nội suy được, mượt):

```css
.o-anh img {
  transition: transform var(--thoi-gian) ease; /* --thoi-gian: 0.4s */
}

.o-anh:hover img,
.o-anh:focus-visible img {
  transform: scale(1.12);
}
```

Lớp phủ gradient đáy ảnh — gradient tĩnh, không đặt `transition: background` cho
`linear-gradient` vì CSS không nội suy được giữa hai gradient:

```css
.lop-phu {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding: 0 13px 12px;
  color: var(--chu-anh);
  font-size: 14px;
  font-weight: bold;
  background: linear-gradient(to top, var(--phu-dam), var(--phu-trong) 22%);
}
```

## Thông số thiết kế

| Thành phần | Thuộc tính | Giá trị |
|---|---|---|
| Biến màu (`:root`) | nền / chữ / chữ mờ / nhấn | `#f8fafc` / `#1e293b` / `#64748b` / `#2563eb` |
| Biến lớp phủ (`:root`) | chữ trên ảnh / gradient | `--chu-anh: #ffffff`, `--phu-dam: rgba(0, 0, 0, 0.75)`, `--phu-trong: rgba(0, 0, 0, 0)` |
| Lưới ảnh | grid | 3 cột, `gap: 16px`, ô ảnh tỉ lệ 16:9 |
| Ô ảnh | bo góc / bóng đổ | `--bo-goc: 12px`, `box-shadow: 0 6px 18px` |
| Ảnh | object-fit / transition | `cover`, `transform 0.4s ease`, hover/focus `scale(1.12)` |
| Lớp phủ | gradient / chữ | `var(--phu-dam)` → trong suốt 22%, chữ trắng 14px đậm `var(--chu-anh)` |
| Dark mode | prefers-color-scheme | nền `#0f172a`, chữ `#e2e8f0`, chữ mờ `#94a3b8`, nhấn `#60a5fa` |
| Focus bàn phím | focus-visible | outline 2px `var(--nhan)`, ô ảnh có `tabindex="0"` |
| Giảm chuyển động | prefers-reduced-motion | tắt transition và bỏ zoom |
| Responsive | breakpoint | ≤ 768px: 2 cột; ≤ 480px: 1 cột |

## Ảnh chụp demo

![Giao diện bài 23 — Thư viện ảnh hiệu ứng Hover](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
