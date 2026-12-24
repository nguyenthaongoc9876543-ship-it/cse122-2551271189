# Bài 16 — Danh sách việc cần làm

## Description — Mô tả

Ứng dụng quản lý danh sách công việc bằng JavaScript. Khi mở trang, có ba việc mẫu, trong đó hai việc chưa hoàn thành. Bộ đếm tự cập nhật sau mỗi thao tác thêm, đánh dấu hoặc xoá.

## Installation — Cài đặt

Không cần cài thư viện. Có thể tải hoặc clone repository bằng Git:

```sh
git clone https://github.com/nguyenthaongoc9876543-ship-it/cse122-2551271189.git
cd cse122-2551271189
```

Sau đó mở `ex16/index.html` bằng trình duyệt.

## Usage — Cách sử dụng

Có thể chạy máy chủ cục bộ từ thư mục gốc (cần Node.js và npm):

```sh
npx serve ex16
```

- Nhập tên công việc rồi bấm **Thêm** hoặc nhấn `Enter`. Ô nhập được xoá trống sau khi thêm thành công.
- Bấm ô vuông hoặc tên việc để đổi trạng thái hoàn thành. Có thể dùng `Tab` để chọn ô vuông và `Space` để đánh dấu.
- Bấm **Xoá** để bỏ công việc khỏi danh sách. Công việc chỉ lưu trong phiên hiện tại; tải lại trang sẽ khôi phục danh sách mẫu.

## Cấu trúc thư mục

```text
ex16/
├── index.html
├── css/style.css
├── js/script.js
├── images/demo.png
└── README.md
```

Ảnh demo chỉ dùng trong README, không được tải trong ứng dụng. Bài 16 dùng `.gitignore` ở thư mục gốc của repository. Giao diện chuyển sang chế độ tối theo cài đặt hệ thống và hiện hướng dẫn thêm việc khi danh sách rỗng.

## Ảnh chụp giao diện

![Danh sách ba công việc mẫu và bộ đếm còn hai việc chưa hoàn thành](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
