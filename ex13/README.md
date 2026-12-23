# Bài 13 — Đồng hồ số điện tử

## Description — Mô tả

Trang "Đồng hồ số" hiển thị giờ hiện tại theo định dạng `hh:mm:ss` bằng ảnh GIF 7 đoạn:
mỗi chữ số là một ảnh `00.gif` … `09.gif` (cao `52px`), dấu hai chấm là ảnh `haicham.gif`,
đặt trên nền đen. Đồng hồ lấy giờ hệ thống qua `new Date()`
(`getHours()`, `getMinutes()`, `getSeconds()`) và tự cập nhật mỗi giây bằng bộ hẹn giờ
căn theo mốc giây hệ thống. Thời gian mỗi buổi được tách thành hàng chục và hàng đơn vị
(`Math.floor(so / 10)` và `so % 10`) để chọn 2 ảnh số tương ứng. Bên dưới là lời chào theo buổi
("Chào buổi sáng!" trước 12h, "Chào buổi chiều!" 12h–17h, "Chào buổi tối!" từ 18h), cũng được
làm mới mỗi phút để đúng khi trang mở qua các mốc 12h/18h.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox).
Tải (clone) repository về máy:

```
git clone https://github.com/nguyenthaongoc9876543-ship-it/cse122-2551271189.git
```

## Usage — Cách sử dụng

Mở tệp `ex13/index.html` bằng trình duyệt, hoặc chạy cục bộ bằng một trong hai cách:

```
npx serve ex13
```

hoặc dùng Live Server trong VS Code: chuột phải vào `index.html` → `Open with Live Server`.
Đồng hồ tự chạy ngay khi mở trang — không cần bấm gì.

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── css/style.css
├── js/script.js
├── images/
│   ├── 00.gif … 09.gif
│   ├── haicham.gif
│   ├── favicon.svg
│   └── demo.png
└── README.md
```

## Đoạn mã JavaScript tiêu biểu

Tách một số thành 2 ảnh (hàng chục + hàng đơn vị), cập nhật mỗi giây và đổi lời chào theo buổi:

```js
const layAnhSo = (so) => [`0${Math.floor(so / 10)}`, `0${so % 10}`];

const capNhatDongHo = () => {
  const bayGio = new Date();
  const tenAnh = [
    ...layAnhSo(bayGio.getHours()),
    "haicham",
    ...layAnhSo(bayGio.getMinutes()),
    "haicham",
    ...layAnhSo(bayGio.getSeconds()),
  ];
  // cập nhật src cho 8 thẻ img đã tạo sẵn
  cacAnh.forEach((anh, viTri) => {
    const duongDan = `images/${tenAnh[viTri]}.gif`;
    if (anh.getAttribute("src") !== duongDan) {
      anh.src = duongDan;
    }
  });
};

// tự căn nhịp theo giây hệ thống, tránh trôi giờ sau thời gian dài
const henCapNhatDongHo = () => {
  capNhatDongHo();
  setTimeout(henCapNhatDongHo, 1000 - (Date.now() % 1000));
};
henCapNhatDongHo();
```

## Thông số thiết kế

| Thành phần | Thuộc tính | Giá trị |
|---|---|---|
| Nền trang | `body` | Nền `#f2f2f2`, chữ serif `"Times New Roman", Cambria, serif`; biến màu khai báo trong `:root` |
| Bảng đồng hồ | `.dong-ho` | Nền `#000000`, bo góc `20px`, cao `234px`, chữ số dàn theo hàng ngang (`display: flex; justify-content: center; gap: 30px`), chừa khoảng trống lớn phía dưới |
| Chữ số | `images/00.gif` … `09.gif` | Ảnh GIF 7 đoạn cao `52px` (rộng tự động theo tỉ lệ gốc), mỗi cụm giờ/phút/giây dùng 2 ảnh |
| Dấu hai chấm | `images/haicham.gif` | Ảnh GIF cao `52px`, đặt giữa giờ–phút và phút–giây |
| Lời chào | `.chao` | Thẻ trắng `#ffffff`, bo góc `16px`, `margin: 66px 48px 0`, `padding: 23px 16px`, chữ `#c62828` cỡ `76px`, căn giữa |
| Cập nhật đồng hồ | `setTimeout(henCapNhatDongHo, 1000 - Date.now() % 1000)` | Đổi `src` của 8 ảnh mỗi giây theo `getHours()`, `getMinutes()`, `getSeconds()`; tự căn lại theo giây hệ thống nên không trôi nhịp |
| Lời chào theo buổi | `new Date().getHours()` | `< 12`: "Chào buổi sáng!"; `12–17`: "Chào buổi chiều!"; `≥ 18`: "Chào buổi tối!"; tự cập nhật mỗi phút bằng `setInterval` |
| Accessibility | `<h1 class="sr-only">`, `role="img"`, `aria-live="polite"` | Tiêu đề ẩn cho cấu trúc heading; khối đồng hồ có `aria-label` cập nhật theo giờ thực; lời chào khai báo `aria-live="polite"` để trình đọc màn hình đọc khi đổi buổi |
| Dark mode | `@media (prefers-color-scheme: dark)` | Nền `#121212`, thẻ `#1e1e1e`, chữ `#ff8a80`; đồng hồ thêm viền sáng để tách khỏi nền |
| Responsive | `@media (max-width: 600px)` | Ảnh cao `40px`, khoảng cách `10px`, lời chào `36px`; không có thanh cuộn ngang ở 320px |
| In ấn | `@media print` | Ép bảng màu sáng và giữ nền đen của đồng hồ khi in |

## Ảnh chụp giao diện

![Giao diện bài 13 — Đồng hồ số điện tử](images/demo.png)

## Author — Tác giả

- MSSV: 2551271189
- Môn học: CSE122 — Lập trình Web
