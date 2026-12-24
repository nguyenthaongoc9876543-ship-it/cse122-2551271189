"use strict";

const thanhNhap = document.querySelector(".thanh-nhap");
const oNhap = document.querySelector("#viec-moi");
const danhSach = document.querySelector(".danh-sach");
const chanTrang = document.querySelector(".chan-trang");

const congViec = [
  { ten: "Đọc chương HTML5 cơ bản", done: true },
  { ten: "Làm bài tập CSS Grid", done: false },
  { ten: "Quay video OBS nộp bài", done: false },
];

const capNhatBoDem = () => {
  const conLai = congViec.filter((viec) => !viec.done).length;
  chanTrang.textContent = `Còn ${conLai} việc chưa hoàn thành`;
};

const taoDong = (viec) => {
  const dong = document.createElement("li");
  dong.classList.toggle("done", viec.done);

  const nhan = document.createElement("label");
  nhan.className = "noi-dung-viec";

  const oKiem = document.createElement("input");
  oKiem.type = "checkbox";
  oKiem.className = "o-kiem";
  oKiem.checked = viec.done;

  const ten = document.createElement("span");
  ten.className = "ten-viec";
  ten.textContent = viec.ten;
  nhan.append(oKiem, ten);

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xoá";
  nutXoa.setAttribute("aria-label", `Xoá: ${viec.ten}`);

  oKiem.addEventListener("change", () => {
    viec.done = oKiem.checked;
    dong.classList.toggle("done", viec.done);
    capNhatBoDem();
  });

  nutXoa.addEventListener("click", () => {
    const dongKe = dong.nextElementSibling ?? dong.previousElementSibling;
    congViec.splice(congViec.indexOf(viec), 1);
    dong.remove();
    capNhatBoDem();
    (dongKe?.querySelector(".nut-xoa") ?? oNhap).focus();
  });

  dong.append(nhan, nutXoa);
  return dong;
};

thanhNhap.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  const ten = oNhap.value.trim();
  if (!ten) {
    oNhap.setCustomValidity("Vui lòng nhập tên công việc.");
    oNhap.reportValidity();
    return;
  }

  const viec = { ten, done: false };
  congViec.push(viec);
  danhSach.append(taoDong(viec));
  capNhatBoDem();
  thanhNhap.reset();
  oNhap.focus();
});

oNhap.addEventListener("input", () => oNhap.setCustomValidity(""));
danhSach.append(...congViec.map(taoDong));
capNhatBoDem();
