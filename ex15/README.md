# Bài 15 — Máy tính bỏ túi

## Description — Mô tả

Máy tính hỗ trợ cộng, trừ, nhân, chia, dấu ngoặc, số thập phân và phần trăm. JavaScript xử lý thứ tự phép tính mà không dùng `eval`. Giao diện dùng tông tối theo mẫu đề và không tải ảnh ngoài.

## Installation — Cài đặt

Không cần cài thư viện để dùng máy tính. Tải hoặc clone repository, rồi mở thư mục gốc của repo.

## Usage — Cách sử dụng

Mở trực tiếp `ex15/index.html` bằng trình duyệt hoặc chạy lệnh sau từ thư mục gốc (cần Node.js và npm):

```sh
npx serve ex15
```

- Bấm nút trên màn hình hoặc gõ số, phép toán và dấu ngoặc. Nút `( )` tự chọn mở hoặc đóng ngoặc theo vị trí nhập.
- Dùng `=` hoặc `Enter` để tính. Khi đang dùng `Tab` để chọn nút, `Enter` và `Space` kích hoạt nút đang được chọn.
- Dùng `C` hoặc `Esc` để xóa toàn bộ; `Backspace` xóa ký tự cuối.
- `%` chia giá trị đứng trước cho 100, ví dụ `200 × 10% = 20`. Biểu thức dài có thể cuộn ngang trong màn hình máy tính.

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── css/style.css
├── js/script.js
├── tests/calculator.test.cjs
├── images/demo.png
└── README.md
```

Bài dùng chung `.gitignore` và `package.json` ở thư mục gốc của repository.

## Kiểm thử

```sh
node --test ex15/tests/calculator.test.cjs
```

## Ảnh chụp giao diện

![Máy tính bỏ túi hiển thị phép tính 12 + 8 × 3 và kết quả 36](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
