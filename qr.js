const campo = document.getElementById("url");
const caja = document.getElementById("codigo");
campo.value = location.origin + "/";

function crear() {
  caja.innerHTML = "";
  new QRCode(caja, {text: campo.value, width: 260, height: 260, correctLevel: QRCode.CorrectLevel.H});
}
campo.addEventListener("input", crear);
crear();

document.getElementById("bajar").onclick = () => {
  // Agrega margen blanco para que el QR se lea bien impreso
  const lienzo = document.createElement("canvas");
  lienzo.width = lienzo.height = 1200;
  const ctx = lienzo.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 1200, 1200);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(caja.querySelector("canvas"), 100, 100, 1000, 1000);
  const enlace = document.createElement("a");
  enlace.download = "qr-carta.png";
  enlace.href = lienzo.toDataURL("image/png");
  enlace.click();
};
