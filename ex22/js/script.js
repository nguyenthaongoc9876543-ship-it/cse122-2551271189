const body = document.body;
const nut = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");
const KHOA = "theme";

function capNhat(toi) {
  body.classList.toggle("toi", toi);
  nut.setAttribute("aria-checked", String(toi));
  trangThai.textContent = toi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
}

const daLuu = localStorage.getItem(KHOA);
if (daLuu === "toi" || daLuu === "sang") {
  capNhat(daLuu === "toi");
}

nut.addEventListener("click", () => {
  const toi = !body.classList.contains("toi");
  capNhat(toi);
  localStorage.setItem(KHOA, toi ? "toi" : "sang");
});
