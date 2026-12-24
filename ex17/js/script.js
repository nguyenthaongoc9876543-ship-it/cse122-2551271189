const bieuMau = document.querySelector('.the-dk');
const hoTen = document.querySelector('#full-name');
const email = document.querySelector('#email');
const matKhau = document.querySelector('#password');
const xacNhan = document.querySelector('#confirm-password');
const ketQua = document.querySelector('.ket-qua');
const mauEmail = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

const quyTac = new Map([
  [hoTen, () => hoTen.value.trim().length < 2 ? 'Họ và tên phải có ít nhất 2 ký tự' : ''],
  [email, () => {
    const diaChi = email.value.trim();
    if (!diaChi) return 'Vui lòng nhập email';
    if (diaChi.endsWith('@') && !diaChi.startsWith('@')) return 'Email không hợp lệ (thiếu tên miền)';
    return mauEmail.test(diaChi) ? '' : 'Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)';
  }],
  [matKhau, () => matKhau.value.length < 6 ? 'Mật khẩu phải có ít nhất 6 ký tự' : ''],
  [xacNhan, () => {
    if (!xacNhan.value) return 'Vui lòng xác nhận mật khẩu';
    return xacNhan.value === matKhau.value ? '' : 'Mật khẩu xác nhận không khớp';
  }]
]);
const cacThongBao = new Map();

for (const oNhap of quyTac.keys()) {
  cacThongBao.set(oNhap, document.getElementById(oNhap.getAttribute('aria-describedby')));
}

function kiemTra(oNhap) {
  const loi = quyTac.get(oNhap)();
  const hopLe = !loi;
  const thongBao = cacThongBao.get(oNhap);
  const noiDung = hopLe ? '✓ Hợp lệ' : `✗ ${loi}`;

  oNhap.classList.toggle('ok', hopLe);
  oNhap.classList.toggle('loi', !hopLe);
  oNhap.setAttribute('aria-invalid', String(!hopLe));
  thongBao.classList.toggle('ok', hopLe);
  thongBao.classList.toggle('loi', !hopLe);
  if (thongBao.textContent !== noiDung) thongBao.textContent = noiDung;

  return hopLe;
}

bieuMau.addEventListener('input', ({ target }) => {
  if (!quyTac.has(target)) return;
  ketQua.textContent = '';
  kiemTra(target);

  if (target === matKhau && (xacNhan.value || xacNhan.hasAttribute('aria-invalid'))) {
    kiemTra(xacNhan);
  }
});

bieuMau.addEventListener('submit', (suKien) => {
  suKien.preventDefault();
  let oLoiDauTien = null;

  for (const oNhap of quyTac.keys()) {
    if (!kiemTra(oNhap) && !oLoiDauTien) oLoiDauTien = oNhap;
  }

  if (oLoiDauTien) {
    ketQua.textContent = '';
    oLoiDauTien.focus();
    return;
  }

  ketQua.textContent = 'Dữ liệu hợp lệ. Biểu mẫu minh họa không gửi dữ liệu.';
});

bieuMau.querySelector('button[type="submit"]').disabled = false;
