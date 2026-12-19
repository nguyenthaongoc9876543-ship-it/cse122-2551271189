# Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Description — Mô tả

Trang "Chế độ Tối / Sáng" minh họa kỹ thuật Dark / Light Theme hiện đại: toàn bộ màu sắc
khai báo bằng biến CSS trong `:root` (chế độ Sáng) và ghi đè trong `body.toi` (chế độ Tối).
Nút gạt `.cong-gat` (64×32px, `role="switch"`) đổi giao diện ngay bằng JavaScript, có
`transition` cho màu nền và chữ chuyển dần, tự chọn chế độ Tối theo `prefers-color-scheme`
khi người dùng chưa chọn và ghi nhớ lựa chọn vào `localStorage`.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox).
Tải (clone) repository về máy:

```
git clone https://github.com/nguyenthaongoc9876543-ship-it/cse122-2551271189.git
```

## Usage — Cách sử dụng

Mở tệp `ex22/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code:
chuột phải vào `index.html` → `Open with Live Server`. Bấm nút gạt góc phải để đổi
qua lại giữa chế độ Tối và Sáng.

## Cấu trúc thư mục

```
ex22/
├── index.html
├── css/style.css
├── js/script.js
├── images/
├── package.json
└── README.md
```

## Thông số thiết kế

| Thành phần | Thuộc tính | Giá trị |
|---|---|---|
| Biến màu chế độ Sáng (`:root`) | nền / chữ / thẻ / viền / nhấn / chấm | `#ffffff` / `#0f172a` / `#f1f5f9` / `#e2e8f0` / `#2563eb` / `#ffffff` |
| Biến màu chế độ Tối (`body.toi`) | nền / chữ / thẻ / viền / nhấn | `#0f172a` / `#e2e8f0` / `#1e293b` / `#334155` / `#60a5fa` |
| Thanh đầu trang | tiêu đề / nút gạt | "Chế độ Tối / Sáng" 24px đậm; nút gạt 64×32px, chấm tròn trắng 24px (`var(--cham)`) |
| Thẻ thông tin | nền / viền / bo góc | `var(--the)` / `var(--vien)` / bo góc 10px, tiêu đề 16px `var(--nhan)`, chữ 14px |
| Chuyển màu | transition | nền/chữ/viền 0.3s ease, chấm gạt 0.25s, bật sau khi tải trang (`body.hieu-ung`) để không nhấp nháy khi reload; tắt khi `prefers-reduced-motion: reduce` |
| Ghi nhớ lựa chọn | localStorage | khóa `theme` (`toi` / `sang`), đọc lại khi tải trang |
| Mặc định hệ thống | prefers-color-scheme | `dark` dùng bộ biến tối; JS chỉ ghi đè khi người dùng bấm nút |
| Responsive | breakpoint | ≤ 480px: padding 20px 14px, tiêu đề 20px |

## Ảnh chụp giao diện

### Chế độ Tối

![Giao diện bài 22 — Chế độ Tối](images/demo-toi.png)

### Chế độ Sáng

![Giao diện bài 22 — Chế độ Sáng](images/demo-sang.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
