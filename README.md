# cse122-2551271189 — Bài tập môn CSE122 (Lập trình Web)

## Description — Mô tả

Repository lưu các bài tập thực hành HTML/CSS của môn CSE122.
Mỗi bài tập nằm trong một thư mục riêng `exNN` (`ex01`, `ex02`, ...) đúng quy chuẩn nộp bài:
tệp chính luôn là `index.html`, CSS tách riêng trong `css/style.css`, hình ảnh đặt trong `images/`.

## Installation — Cài đặt

Không cần cài đặt thêm gì — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox).
Tải (clone) repository về máy:

```
git clone https://github.com/nguyenthaongoc9876543-ship-it/cse122-2551271189.git
```

## Usage — Cách sử dụng

Mở trực tiếp tệp `index.html` của bài tương ứng bằng trình duyệt, ví dụ:

- `ex03/index.html` — Bài 03: Trang giới thiệu Vịnh Hạ Long
- `ex04/index.html` — Bài 04: Trang giới thiệu thành phố Đà Nẵng
- `ex05/index.html` — Bài 05: Công ty Hoa tươi Nhân Ái
- `ex08/index.html` — Bài 08: Ai? Cái gì? Ở đâu? ...
- `ex09/index.html` — Bài 09: Hồ sơ cá nhân trực tuyến (CV Online)
- `ex12/index.html` — Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
- `ex13/index.html` — Bài 13: Đồng hồ số điện tử
- `ex14/index.html` — Bài 14: 6 kỳ quan thiên nhiên Việt Nam
- `ex15/index.html` — Bài 15: Máy tính bỏ túi
- `ex16/index.html` — Bài 16: Danh sách việc cần làm
- `ex17/index.html` — Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript
- `ex18/index.html` — Bài 18: Bông điên điển – Món ngon mùa nước nổi
- `ex19/index.html` — Bài 19: Mũi Né – Huyền bí và quyến rũ
- `ex20/index.html` — Bài 20: Hiệu ứng ảnh với CSS Filter
- `ex21/index.html` — Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid
- `ex22/index.html` — Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS
- `ex23/index.html` — Bài 23: Thư viện ảnh hiệu ứng Hover
- `ex24/index.html` — Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp
- `ex25/index.html` — Bài 25: Trang du lịch với Navbar & Grid
- `ex26/index.html` — Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap
- `ex27/index.html` — Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion
- `ex28/index.html` — Bài 28: Trình chiếu ảnh Carousel & Tabs

Hoặc dùng Live Server trong VS Code: chuột phải vào `index.html` → `Open with Live Server`.
Với Bài 17, từ thư mục gốc có thể chạy `npx serve ex17` (cần Node.js và npm).
Biểu mẫu kiểm tra từng trường khi nhập và kiểm tra lại cả bốn trường khi đăng ký; dữ liệu không được gửi đến máy chủ.
Tên tệp và thư mục dùng tiếng Anh; tên biến, hàm và lớp CSS của Bài 17 dùng tiếng Việt không dấu.
Với bài 24, có thể chạy `npm start` (cần Node.js) để phục vụ `ex24` bằng `npx serve ex24`.
Bài 25, Bài 26, Bài 27 và Bài 28 nạp Bootstrap 6.0.0-alpha.2 qua CDN nên cần kết nối mạng khi mở trang.

## Cấu trúc thư mục

```
cse122-2551271189/
├── ex01/ ... ex28/     # mỗi bài tập một thư mục
│   ├── index.html      # trang chính của bài
│   ├── css/style.css   # toàn bộ CSS của bài
│   ├── js/script.js    # JavaScript của bài (các bài có xử lý JS)
│   └── images/         # hình ảnh của bài
├── README.md
├── package.json
└── .gitignore
```

## Ảnh chụp giao diện

### Bài 03 — Vịnh Hạ Long

![Giao diện bài 03 — Vịnh Hạ Long](ex03/images/demo.png)

### Bài 04 — Đà Nẵng

![Giao diện bài 04 — Đà Nẵng](ex04/images/demo.png)

### Bài 05 — Công ty Hoa tươi Nhân Ái

![Giao diện bài 05 — Công ty Hoa tươi Nhân Ái](ex05/images/demo.png)

### Bài 08 — Ai? Cái gì? Ở đâu? ...

![Giao diện bài 08 — Ai? Cái gì? Ở đâu? ...](ex08/images/demo.png)

### Bài 09 — Hồ sơ cá nhân trực tuyến (CV Online)

![Giao diện bài 09 — Hồ sơ cá nhân trực tuyến](ex09/images/demo.png)

### Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

![Giao diện bài 12 — Ứng dụng In lịch](ex12/images/demo.png)

### Bài 13 — Đồng hồ số điện tử

![Giao diện bài 13 — Đồng hồ số](ex13/images/demo.png)

### Bài 14 — 6 kỳ quan thiên nhiên Việt Nam

![Giao diện bài 14 — 6 kỳ quan thiên nhiên Việt Nam](ex14/images/demo.png)

### Bài 15 — Máy tính bỏ túi

![Giao diện bài 15 — Máy tính bỏ túi](ex15/images/demo.png)

### Bài 16 — Danh sách việc cần làm

![Giao diện bài 16 — Danh sách việc cần làm](ex16/images/demo.png)

### Bài 18 — Bông điên điển – Món ngon mùa nước nổi

![Giao diện bài 18 — Bông điên điển](ex18/images/demo.png)

### Bài 19 — Mũi Né – Huyền bí và quyến rũ

![Giao diện bài 19 — Mũi Né](ex19/images/demo.png)

### Bài 20 — Hiệu ứng ảnh với CSS Filter

![Giao diện bài 20 — Phòng thí nghiệm hiệu ứng ảnh](ex20/images/demo.png)

### Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid

![Giao diện bài 21 — Hệ thống bài tập Lập trình Web](ex21/images/demo.png)

### Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

![Giao diện bài 22 — Chế độ Tối](ex22/images/demo-toi.png)

![Giao diện bài 22 — Chế độ Sáng](ex22/images/demo-sang.png)

### Bài 23 — Thư viện ảnh hiệu ứng Hover

![Giao diện bài 23 — Thư viện ảnh hiệu ứng Hover](ex23/images/demo.png)

### Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp

![Giao diện bài 24 — Bảng giá 3 gói](ex24/images/demo.png)

### Bài 25 — Trang du lịch với Navbar & Grid

![Giao diện bài 25 — Trang du lịch với Navbar & Grid](ex25/images/demo.png)

### Bài 26 — Form đăng ký CLB Lập trình Web với Bootstrap

![Giao diện bài 26 — Form đăng ký CLB Lập trình Web](ex26/images/demo.png)

### Bài 27 — Trang sản phẩm du lịch với Card, Dialog & Accordion

![Giao diện bài 27 — Danh lam thắng cảnh với Card, Dialog & Accordion](ex27/images/demo.png)

### Bài 28 — Trình chiếu ảnh Carousel & Tabs

![Giao diện bài 28 — Khám phá điểm đến với Carousel & Tabs](ex28/images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
