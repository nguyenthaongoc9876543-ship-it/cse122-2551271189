const oDongHo = document.getElementById("dong-ho");
const oLoiChao = document.getElementById("loi-chao");

const taoAnh = (ten) => {
  const anh = document.createElement("img");
  anh.src = `images/${ten}.gif`;
  anh.alt = "";
  anh.width = 16;
  anh.height = 21;
  return anh;
};

const layAnhSo = (so) => [`0${Math.floor(so / 10)}`, `0${so % 10}`];

const cacAnh = [
  ...layAnhSo(0),
  "haicham",
  ...layAnhSo(0),
  "haicham",
  ...layAnhSo(0),
].map(taoAnh);

cacAnh.forEach((anh) => oDongHo.appendChild(anh));

const capNhatDongHo = () => {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  const tenAnh = [
    ...layAnhSo(gio),
    "haicham",
    ...layAnhSo(phut),
    "haicham",
    ...layAnhSo(giay),
  ];

  cacAnh.forEach((anh, viTri) => {
    const duongDan = `images/${tenAnh[viTri]}.gif`;
    if (anh.getAttribute("src") !== duongDan) {
      anh.src = duongDan;
    }
  });

  oDongHo.setAttribute(
    "aria-label",
    `Đồng hồ số ${gio} giờ ${phut} phút ${giay} giây`
  );
};

const capNhatLoiChao = () => {
  const gio = new Date().getHours();
  let loiChao = "Chào buổi tối!";
  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
  }
  oLoiChao.textContent = loiChao;
};

const henCapNhatDongHo = () => {
  capNhatDongHo();
  setTimeout(henCapNhatDongHo, 1000 - (Date.now() % 1000));
};

henCapNhatDongHo();
capNhatLoiChao();
setInterval(capNhatLoiChao, 60 * 1000);
