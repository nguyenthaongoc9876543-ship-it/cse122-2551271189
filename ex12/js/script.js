const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");
const formLich = document.getElementById("form-lich");
const oNamKetQua = document.querySelector(".nam");
const oThangKetQua = document.querySelector(".thang");
const oNgayKetQua = document.querySelector(".ngay");
const oThuKetQua = document.querySelector(".thu");
const oLoiChao = document.getElementById("loi-chao");
const oThongBao = document.getElementById("thong-bao");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

const chaoTheoBuoi = () => {
  const gio = new Date().getHours();
  if (gio < 12) {
    return "Chào buổi sáng!";
  }
  if (gio < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
};

const capNhatLoiChao = () => {
  oLoiChao.textContent = chaoTheoBuoi();
};

const hienThiThongBao = (noiDung) => {
  oThongBao.textContent = noiDung;
  oThongBao.hidden = noiDung === "";
};

const inLich = () => {
  const ngay = Number(oNgay.value);
  const thang = Number(oThang.value);
  const nam = Number(oNam.value);

  const mocNgay = new Date(nam, thang - 1, ngay);
  const hopLe =
    Number.isInteger(ngay) &&
    Number.isInteger(thang) &&
    Number.isInteger(nam) &&
    mocNgay.getFullYear() === nam &&
    mocNgay.getMonth() === thang - 1 &&
    mocNgay.getDate() === ngay;

  if (!hopLe) {
    hienThiThongBao("Ngày không hợp lệ. Vui lòng kiểm tra lại ngày, tháng, năm.");
    return;
  }

  hienThiThongBao("");
  oNamKetQua.textContent = String(nam);
  oThangKetQua.textContent = "Tháng " + thang;
  oNgayKetQua.textContent = String(ngay);
  oThuKetQua.textContent = dinhDangThu.format(mocNgay);
  capNhatLoiChao();
};

const dienNgayHienTai = () => {
  const homNay = new Date();
  oNgay.value = homNay.getDate();
  oThang.value = homNay.getMonth() + 1;
  oNam.value = homNay.getFullYear();
};

formLich.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  inLich();
});

dienNgayHienTai();
inLich();
setInterval(capNhatLoiChao, 60 * 1000);
