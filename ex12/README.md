# Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Description — Mô tả

Trang "In lịch" cho phép nhập Ngày / Tháng / Năm rồi bấm nút "In lịch" để in tờ lịch bloc:
Năm (đỏ, nhỏ) → "Tháng X" (xanh) → số ngày (đỏ, rất lớn) → thứ trong tuần (xanh) → lời chào theo buổi
(in nghiêng, màu đỏ). Thứ trong tuần được tính tự động bằng
`Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` trên đối tượng `new Date(nam, thang - 1, ngay)`;
lời chào lấy giờ thực tế của máy (`new Date().getHours()`) để chọn "Chào buổi sáng!" (trước 12h),
"Chào buổi chiều!" (12h–17h) hoặc "Chào buổi tối!" (từ 18h trở đi). Biểu mẫu bắt sự kiện `submit`,
gọi `event.preventDefault()` để không tải lại trang và cập nhật tờ lịch ngay lập tức. Khi mở trang,
ô nhập và tờ lịch mặc định hiển thị ngày hiện tại. Ngày không hợp lệ (ví dụ 31/02) sẽ hiện thông báo lỗi
bên dưới biểu mẫu và giữ nguyên tờ lịch cũ. Lời chào được làm mới mỗi phút bằng `setInterval`
để phản ánh đúng buổi hiện tại khi trang mở qua các mốc 12h/18h.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox).
Tải (clone) repository về máy:

```
git clone https://github.com/nguyenthaongoc9876543-ship-it/cse122-2551271189.git
```

## Usage — Cách sử dụng

Mở tệp `ex12/index.html` bằng trình duyệt, hoặc chạy cục bộ bằng một trong hai cách:

```
npx serve ex12
```

hoặc dùng Live Server trong VS Code: chuột phải vào `index.html` → `Open with Live Server`.
Nhập Ngày, Tháng, Năm rồi bấm **In lịch** (hoặc nhấn Enter) để cập nhật tờ lịch và lời chào.
Nền trang dùng ảnh `images/Nen.gif` lặp lại.

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── css/style.css
├── js/script.js
├── images/
│   ├── Nen.gif
│   ├── favicon.svg
│   └── demo.png
└── README.md
```

## Đoạn mã JavaScript tiêu biểu

Tạo đối tượng `Date`, định dạng thứ tiếng Việt, chặn tải lại trang và làm mới lời chào theo buổi:

```js
const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

const capNhatLoiChao = () => {
  oLoiChao.textContent = chaoTheoBuoi();
};

formLich.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  inLich();
});

const mocNgay = new Date(nam, thang - 1, ngay);
oThuKetQua.textContent = dinhDangThu.format(mocNgay);

setInterval(capNhatLoiChao, 60 * 1000);
```

## Thông số thiết kế

| Thành phần | Thuộc tính | Giá trị |
|---|---|---|
| Nền trang & khung chính | `body`, `.khung-bai` | Biến màu trong `:root`; ảnh nền `Nen.gif` lặp lại; khung rộng `420px`, nền `rgba(255,255,255,0.94)`, bo góc `10px`, đổ bóng |
| Tờ lịch bloc | `<div class="to-lich" id="ket-qua">` | Viền `1px solid #cccccc`, nền `#ffffff`, bo góc `10px`; 4 thẻ con `.nam`, `.thang`, `.ngay`, `.thu` |
| Năm / Số ngày | `.nam`, `.ngay` | Chữ `#c62828`, in đậm; năm `13px`, số ngày `52px` (rất lớn) |
| Tháng / Thứ | `.thang`, `.thu` | Chữ `#1565c0`, in đậm, `16px`; thứ tự động từ `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` |
| Dòng lời chào | `<p class="chao" id="loi-chao">` | Chữ `#c62828`, `16px`, `font-style: italic`, in đậm, `margin: 16px 0` |
| Biểu mẫu tra cứu | `<form id="form-lich">` | Viền `2px solid #1565c0`, bo góc `8px`; `display: flex; gap: 10px; align-items: center; justify-content: center` |
| Ô nhập Ngày / Tháng / Năm | `.truong input` | Rộng `63px`, cao `24px`, viền `1px solid #cccccc`, bo góc `5px`, chữ căn giữa `12px`; ẩn mũi tên spinner |
| Nút "In lịch" | `.nut` | Nền `#546e7a` (hover `#455a64`), chữ trắng in đậm `12px`, rộng `54px`, bo góc `8px`; chữ tự xuống 2 dòng "In / lịch" |
| Xử lý sự kiện | `submit` + `addEventListener` | `event.preventDefault()` chặn tải lại trang; ngày không hợp lệ (ví dụ 31/02) hiện thông báo `.loi` và giữ nguyên tờ lịch |
| Lời chào theo buổi | `new Date().getHours()` | `< 12`: "Chào buổi sáng!"; `12–17`: "Chào buổi chiều!"; `≥ 18`: "Chào buổi tối!"; tự cập nhật mỗi phút bằng `setInterval` |
| Dark mode | `@media (prefers-color-scheme: dark)` | Ghi đè biến màu trong `:root` (chữ sáng trên nền tối) và làm tối ảnh nền |
| Responsive | `@media (max-width: 440px)` | Khung co theo chiều rộng màn hình, biểu mẫu tự xuống dòng, không có thanh cuộn ngang |
| Accessibility | `:focus-visible`, `<label for>` | Viền focus xanh `2px` cho ô nhập và nút; mỗi ô nhập có nhãn liên kết; tiêu đề `<h1 class="sr-only">` cho cấu trúc heading |
| In ấn | `@media print` | Ép biến màu về bảng màu sáng, ẩn biểu mẫu và dòng báo lỗi để chỉ in tờ lịch |

## Ảnh chụp giao diện

![Giao diện bài 12 — In lịch theo Ngày – Tháng – Năm](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
