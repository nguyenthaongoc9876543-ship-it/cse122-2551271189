# Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp

## Description — Mô tả

Trang "Bảng giá khoá học" trình bày ba gói Starter, Pro và Team bằng CSS Grid.
Gói Pro ở giữa được làm nổi bật bằng viền tím chàm, bóng đổ màu và hiệu ứng
`transform: translateY(-10px)`. Bài dùng CSS thuần, không nạp Bootstrap bằng CDN.
Theo đề cập nhật ngày 10/12/2026, nội dung gói Pro dùng "Bootstrap 6".

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần trình duyệt hiện đại như Chrome, Edge hoặc Firefox.

## Usage — Cách sử dụng

Mở trang chính `ex24/index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code:
chuột phải vào `index.html` → `Open with Live Server`.

## Cấu trúc thư mục

```text
ex24/
├── index.html
├── css/style.css
├── images/favicon.svg
├── images/demo.png
└── README.md
```

## Đoạn mã CSS tiêu biểu

Lưới ba cột và thẻ Pro nổi bật:

```css
.bang-gia {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.plan.hot {
  border: 2px solid var(--nhan);
  transform: translateY(-10px);
  box-shadow: 0 16px 36px var(--bong-hot);
}
```

Các thẻ dùng Flexbox dọc; danh sách quyền lợi `flex: 1` để các nút nằm ở đáy thẻ.

## Thông số thiết kế

| Thành phần | Thuộc tính | Giá trị |
|---|---|---|
| Nền trang | gradient | `#eef2ff` → `#f8fafc` |
| Lưới | cột / khoảng cách | `repeat(3, 1fr)` / `20px` |
| Thẻ giá | nền / viền / bo góc | `#ffffff` / `#e2e8f0` / `14px` |
| Nhãn gói | nền / chữ | `#eef2ff` / `#4338ca` |
| Gói Pro | viền / nâng thẻ | `2px solid #4f46e5` / `translateY(-10px)` |
| Nút Pro | nền / chữ | `#4f46e5` / `#ffffff` |
| Hiệu ứng tải trang | animation | `fadeUp` 0.5s, trễ 0.1s mỗi thẻ |
| Responsive | breakpoint | `≤ 1024px`: hai cột; `≤ 768px`: một cột, bỏ transform Pro |
| Accessibility | bàn phím / chuyển động | `:focus-visible` / `prefers-reduced-motion` |
| In ấn | `@media print` | nền trắng, bỏ bóng đổ, bỏ nâng thẻ và animation |

## Ảnh chụp demo

![Giao diện bài 24 — Bảng giá 3 gói](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
