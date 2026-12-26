const bieuMau = document.getElementById('frmClb');
const hopKetQua = document.getElementById('ketQua');

function thuThapDuLieu(form) {
  return {
    hoTen: form.elements.hoTen.value.trim(),
    maSv: form.elements.maSv.value.trim(),
    email: form.elements.email.value.trim(),
    lop: form.elements.lop.value,
    kyNang: form.querySelector('input[name="kn"]:checked').value,
    mucTieu: form.elements.mucTieu.value.trim(),
    camKet: form.elements.camKet.checked,
  };
}

function taoThongBao(duLieu) {
  return `Đăng ký thành công: ${duLieu.hoTen} (${duLieu.maSv} - ${duLieu.lop}) | Kỹ năng: ${duLieu.kyNang}`;
}

function hienKetQua(hop, thongBao) {
  hop.textContent = thongBao;
  hop.classList.remove('d-none');
}

function anKetQua(hop) {
  hop.textContent = '';
  hop.classList.add('d-none');
}

bieuMau.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!bieuMau.checkValidity()) {
    bieuMau.reportValidity();
    return;
  }
  hienKetQua(hopKetQua, taoThongBao(thuThapDuLieu(bieuMau)));
});

bieuMau.addEventListener('reset', () => {
  anKetQua(hopKetQua);
});
