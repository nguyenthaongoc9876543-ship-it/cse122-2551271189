const body = document.body;
const nut = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");
const KHOA = "theme";
const media = window.matchMedia("(prefers-color-scheme: dark)");

function dangToi() {
  return body.classList.contains("toi") || (!body.classList.contains("sang") && media.matches);
}

function hienThi() {
  const toi = dangToi();
  nut.setAttribute("aria-checked", String(toi));
  trangThai.textContent = toi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
}

function datGiaoDien(toi) {
  body.classList.toggle("toi", toi);
  body.classList.toggle("sang", !toi);
  hienThi();
}

const daLuu = localStorage.getItem(KHOA);
if (daLuu === "toi" || daLuu === "sang") {
  datGiaoDien(daLuu === "toi");
} else {
  hienThi();
}

nut.addEventListener("click", () => {
  const toi = !dangToi();
  datGiaoDien(toi);
  localStorage.setItem(KHOA, toi ? "toi" : "sang");
});

media.addEventListener("change", () => {
  if (!localStorage.getItem(KHOA)) {
    hienThi();
  }
});

requestAnimationFrame(() => {
  requestAnimationFrame(() => body.classList.add("hieu-ung"));
});
