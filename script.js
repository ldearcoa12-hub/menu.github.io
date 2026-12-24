// ===== 1. CAMBIA ESTOS DATOS =====
const RESTAURANTE = "La Muralla";
const WHATSAPP = "573001234567"; // 57 + tu número, sin espacios ni "+"

// ===== 2. TU CARTA (precios en pesos, sin puntos) =====
const PLATOS = [
  {categoria:"Entradas", nombre:"Carimañolas", desc:"Tres unidades de yuca rellenas de carne.", precio:15000, img:"images/carimanolas.jpg", icono:"🥟"},
  {categoria:"Entradas", nombre:"Ceviche de camarón", desc:"Con limón, cebolla morada y patacones.", precio:28000, img:"images/ceviche.jpg", icono:"🍤"},
  {categoria:"Platos fuertes", nombre:"Pescado frito", desc:"Con arroz con coco, patacón y ensalada.", precio:45000, img:"images/pescado.jpg", icono:"🐟"},
  {categoria:"Platos fuertes", nombre:"Arroz con mariscos", desc:"Camarón, calamar y mejillones.", precio:48000, img:"images/arroz.jpg", icono:"🥘"},
  {categoria:"Bebidas", nombre:"Limonada de coco", desc:"Cremosa y bien fría.", precio:12000, img:"images/limonada.jpg", icono:"🥥"},
  {categoria:"Postres", nombre:"Enyucado", desc:"Torta de yuca, coco y anís.", precio:10000, img:"images/enyucado.jpg", icono:"🍰"}
];

// ===== 3. FUNCIONAMIENTO =====
const $ = id => document.getElementById(id);
const pesos = n => "$" + n.toLocaleString("es-CO");
const cantidades = PLATOS.map(() => 0);

$("nombre").textContent = RESTAURANTE;

[...new Set(PLATOS.map(p => p.categoria))].forEach((cat, c) => {
  $("categorias").innerHTML += `<a href="#cat${c}">${cat}</a>`;
  const tarjetas = PLATOS.map((p, i) => p.categoria !== cat ? "" : `
    <article class="plato">
      <div class="foto"><img src="${p.img}" alt="${p.nombre}" onerror="this.replaceWith('${p.icono}')"></div>
      <div class="info">
        <h3>${p.nombre}</h3>
        <p>${p.desc}</p>
        <span class="precio">${pesos(p.precio)}</span>
        <div class="cantidad">
          <button data-i="${i}" data-d="-1" aria-label="Quitar ${p.nombre}">−</button>
          <output id="c${i}">0</output>
          <button data-i="${i}" data-d="1" aria-label="Agregar ${p.nombre}">+</button>
        </div>
      </div>
    </article>`).join("");
  $("menu").innerHTML += `<section id="cat${c}"><h2>${cat}</h2><div class="platos">${tarjetas}</div></section>`;
});

const elegidos = () => PLATOS.map((p, i) => ({...p, cant: cantidades[i]})).filter(p => p.cant > 0);
const total = () => elegidos().reduce((s, p) => s + p.precio * p.cant, 0);

$("menu").addEventListener("click", e => {
  const boton = e.target.closest("button[data-i]");
  if (!boton) return;
  const i = +boton.dataset.i;
  cantidades[i] = Math.max(0, cantidades[i] + Number(boton.dataset.d));
  $("c" + i).textContent = cantidades[i];
  const unidades = cantidades.reduce((a, b) => a + b, 0);
  $("abrir").hidden = unidades === 0;
  $("abrir").textContent = `Ver pedido (${unidades}) ${pesos(total())}`;
});

$("abrir").onclick = () => {
  $("lista").innerHTML = elegidos().map(p =>
    `<li><span>${p.cant} × ${p.nombre}</span><span>${pesos(p.precio * p.cant)}</span></li>`).join("");
  $("total").textContent = pesos(total());
  $("pedido").showModal();
};
$("cerrar").onclick = () => $("pedido").close();

$("formulario").addEventListener("submit", e => {
  e.preventDefault();
  const lineas = elegidos().map(p => `• ${p.cant} x ${p.nombre}: ${pesos(p.precio * p.cant)}`);
  const mensaje = [
    `*Pedido para ${RESTAURANTE}*`, ...lineas, `*Total: ${pesos(total())}*`, "",
    `Nombre: ${$("cliente").value}`,
    `Mesa o dirección: ${$("lugar").value}`,
    `Notas: ${$("notas").value || "Ninguna"}`
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`, "_blank");
});
