const body = document.body;
const nut = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");

function capNhat(toi) {
  body.classList.toggle("toi", toi);
  nut.setAttribute("aria-checked", String(toi));
  trangThai.textContent = toi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
}

nut.addEventListener("click", () => {
  capNhat(!body.classList.contains("toi"));
});
