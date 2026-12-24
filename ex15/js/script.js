"use strict";

const oPhepTinh = document.getElementById("phep-tinh");
const oKetQua = document.getElementById("ket-qua");
const banPhim = document.querySelector(".luoi-phim");
const toanTu = /^[+*/-]$/;
const mauSo = /^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/;

let bieuThuc = "";
let ketQuaTruoc = null;
let trangThai = "nhap";
let dangDuyetNut = false;

const tinhGiaTri = (chuoi) => {
  let viTri = 0;

  const nhan = (kyTu) => {
    if (chuoi[viTri] !== kyTu) return false;
    viTri += 1;
    return true;
  };

  const docGiaTri = () => {
    let giaTri;
    if (nhan("(")) {
      giaTri = docTong();
      if (!nhan(")")) throw new Error("Thiếu ngoặc đóng");
    } else {
      const so = chuoi.slice(viTri).match(mauSo);
      if (!so) throw new Error("Biểu thức không hợp lệ");
      viTri += so[0].length;
      giaTri = Number(so[0]);
    }
    if (nhan("%")) giaTri /= 100;
    return giaTri;
  };

  const docCoDau = () => {
    if (nhan("+")) return docCoDau();
    if (nhan("-")) return -docCoDau();
    return docGiaTri();
  };

  const docTich = () => {
    let giaTri = docCoDau();
    while (viTri < chuoi.length) {
      if (nhan("*")) {
        giaTri *= docCoDau();
      } else if (nhan("/")) {
        const soChia = docCoDau();
        if (soChia === 0) throw new Error("Không thể chia cho 0");
        giaTri /= soChia;
      } else {
        break;
      }
    }
    return giaTri;
  };

  const docTong = () => {
    let giaTri = docTich();
    while (viTri < chuoi.length) {
      if (nhan("+")) giaTri += docTich();
      else if (nhan("-")) giaTri -= docTich();
      else break;
    }
    return giaTri;
  };

  const giaTri = docTong();
  if (viTri !== chuoi.length) throw new Error("Biểu thức không hợp lệ");
  if (!Number.isFinite(giaTri)) throw new Error("Kết quả quá lớn");
  return Number(giaTri.toPrecision(15));
};

const hienBieuThuc = () => {
  oPhepTinh.textContent = bieuThuc.replace(/\d+(?:\.\d*)?e[+-]?\d+|[+*/-]/g, (phan) => {
    const kyHieu = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    return toanTu.test(phan) ? ` ${kyHieu[phan]} ` : phan;
  }).trim();
  oPhepTinh.scrollLeft = oPhepTinh.scrollWidth;
};

const hienKetQua = (giaTri) => {
  oKetQua.textContent = giaTri;
  oKetQua.classList.toggle("dai", String(giaTri).length > 12);
};

const xuLyPhim = (phim) => {
  if (phim === "clear") {
    bieuThuc = "";
    ketQuaTruoc = null;
    trangThai = "nhap";
    hienBieuThuc();
    hienKetQua(0);
    return;
  }

  if (phim === "=") {
    if (!bieuThuc || trangThai === "xong") return;
    try {
      ketQuaTruoc = tinhGiaTri(bieuThuc);
      hienKetQua(ketQuaTruoc);
      trangThai = "xong";
    } catch (loi) {
      hienKetQua(loi.message);
      trangThai = "loi";
    }
    return;
  }

  if (phim === "backspace") {
    bieuThuc = bieuThuc.slice(0, -1);
    trangThai = "nhap";
    hienBieuThuc();
    hienKetQua(0);
    return;
  }

  if (trangThai !== "nhap") {
    if (trangThai === "xong") {
      bieuThuc = toanTu.test(phim) || phim === "%" ? String(ketQuaTruoc) : "";
    }
    trangThai = "nhap";
    hienKetQua(0);
  }

  const cuoi = bieuThuc.at(-1);
  const ngoacMo = (bieuThuc.match(/\(/g) || []).length - (bieuThuc.match(/\)/g) || []).length;
  const daCoGiaTri = cuoi !== undefined && /[\d.)%]/.test(cuoi);
  if (phim === "ngoac") phim = ngoacMo > 0 && daCoGiaTri ? ")" : "(";

  let them = "";
  if (phim === "(") {
    them = daCoGiaTri ? "*(" : "(";
  } else if (phim === ")") {
    if (ngoacMo > 0 && daCoGiaTri) them = ")";
  } else if (phim === "%") {
    if (daCoGiaTri && cuoi !== "%") them = "%";
  } else if (phim === ".") {
    const soCuoi = bieuThuc.match(/[\d.]+$/)?.[0];
    if (!soCuoi?.includes(".")) them = soCuoi ? "." : /[)%]/.test(cuoi ?? "") ? "*0." : "0.";
  } else if (/^\d$/.test(phim)) {
    them = /[)%]/.test(cuoi ?? "") ? `*${phim}` : phim;
  } else if (toanTu.test(phim) && (daCoGiaTri || phim === "-" || phim === "+")) {
    them = phim;
  }

  if (bieuThuc.length + them.length <= 120) bieuThuc += them;
  hienBieuThuc();
};

banPhim.addEventListener("pointerdown", () => { dangDuyetNut = false; });

banPhim.addEventListener("click", (suKien) => {
  const nut = suKien.target.closest("button[data-phim]");
  if (nut) xuLyPhim(nut.dataset.phim);
});

document.addEventListener("keydown", (suKien) => {
  if (suKien.ctrlKey || suKien.metaKey || suKien.altKey || suKien.isComposing) return;
  const phim = suKien.key;
  if (phim === "Tab") dangDuyetNut = true;
  if (phim === "Enter" && dangDuyetNut && suKien.target.matches("button")) return;

  const phimTat = { Enter: "=", Escape: "clear", Delete: "clear", Backspace: "backspace", c: "clear", C: "clear", ",": ".", "×": "*", "÷": "/", "−": "-" };
  const lenh = Object.hasOwn(phimTat, phim) ? phimTat[phim] : phim;
  if (!/^[0-9.+*/%()=-]$/.test(lenh) && lenh !== "clear" && lenh !== "backspace") return;
  suKien.preventDefault();
  dangDuyetNut = false;
  xuLyPhim(lenh);
});
