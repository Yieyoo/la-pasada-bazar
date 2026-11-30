// ===== La Pasada Bazar · catálogo y WhatsApp =====

// 1) Pon aquí el WhatsApp de Fer: 52 + 10 dígitos, sin espacios (ej. 525512345678)
const WHATSAPP = '52XXXXXXXXXX';

// 2) Catálogo: agrega, quita o cambia piezas aquí
const PRODUCTOS = [
  { nombre: 'Bolsa de hombro cocodrilo azul', cat: 'Bolsas',   marca: 'SEGUNDA OPORTUNIDAD', detalle: 'Todo funciona, cierres al 100%', precio: 'Consultar precio', img: 'img/bolsa-cocodrilo-azul.jpg', etiqueta: 'Segunda oportunidad' },
  { nombre: 'Bolsa de mano negra',            cat: 'Bolsas',   marca: 'KATE SPADE',          detalle: 'Con correa larga',               precio: 'Consultar precio', img: 'img/bolsa-negra.jpg' },
  { nombre: 'Crossbody nude',                 cat: 'Bolsas',   marca: 'KATE SPADE',          detalle: 'Sin descarapelar',               precio: 'Consultar precio', img: 'img/crossbody-nude.jpg' },
  { nombre: 'Mochila rosa palo',              cat: 'Bolsas',   marca: 'KATE SPADE',          detalle: 'Cierres al 100%',                precio: 'Consultar precio', img: 'img/mochila-rosa.jpg', etiqueta: 'Favorita' },
  { nombre: 'Crossbody rosa',                 cat: 'Bolsas',   marca: 'KATE SPADE',          detalle: 'Todo funciona',                  precio: 'Consultar precio', img: 'img/crossbody-rosa.jpg' },
  { nombre: 'Bolsa floral con cadena',        cat: 'Bolsas',   marca: 'KATE SPADE',          detalle: 'Estampado de flores',            precio: 'Consultar precio', img: 'img/bolsa-floral.jpg' },
  { nombre: 'Bolso color hueso',              cat: 'Bolsas',   marca: 'STEVE MADDEN',        detalle: 'Con cadena plateada',            precio: '$990',             img: 'img/bolso-hueso.jpg', etiqueta: 'Nuevo' },
  { nombre: 'Cartera pequeña azul',           cat: 'Carteras', marca: 'NANETTE LEPORE',      detalle: 'Compacta, con broche',           precio: '$450',             img: 'img/cartera-azul.jpg' },
  { nombre: 'Muñequera azul',                 cat: 'Carteras', marca: 'STEVE MADDEN',        detalle: 'Entrega inmediata',              precio: '$490',             img: 'img/munequera-azul.jpg', etiqueta: 'Con etiqueta' },
  { nombre: 'Muñequera color hueso',          cat: 'Carteras', marca: 'STEVE MADDEN',        detalle: 'Entrega inmediata',              precio: '$490',             img: 'img/munequera-hueso.jpg', etiqueta: 'Con etiqueta' },
  { nombre: 'Vestido negro con botones',      cat: 'Ropa',     marca: 'VESTIDO',             detalle: 'Talla S/M · está intacto',       precio: '$100',             img: 'img/vestido-negro.jpg' }
];

const CATEGORIAS = ['Todo', 'Bolsas', 'Carteras', 'Ropa'];

// ---------- No hace falta tocar nada de aquí para abajo ----------

const waLink = (texto) =>
  'https://wa.me/' + WHATSAPP + (texto ? '?text=' + encodeURIComponent(texto) : '');

// Todos los botones generales de WhatsApp
document.querySelectorAll('.js-wa').forEach((a) => {
  a.href = waLink('Hola, vi su página y me interesa una pieza');
  a.target = '_blank';
  a.rel = 'noopener';
});
const waLabel = document.querySelector('.js-wa-label');
if (waLabel && !WHATSAPP.includes('X')) waLabel.textContent = 'WhatsApp: ' + WHATSAPP.slice(2);

// Menú en celular
const burger = document.querySelector('.burger');
const mnav = document.getElementById('menu-movil');
burger.addEventListener('click', () => {
  const abierto = !mnav.hidden;
  mnav.hidden = abierto;
  burger.setAttribute('aria-expanded', String(!abierto));
});
mnav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  mnav.hidden = true;
  burger.setAttribute('aria-expanded', 'false');
}));

// Catálogo con filtros
const chips = document.querySelector('.chips');
const grid = document.querySelector('.grid-products');
let actual = 'Todo';

function pintarChips() {
  chips.innerHTML = '';
  CATEGORIAS.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (c === actual ? ' is-active' : '');
    b.textContent = c;
    b.setAttribute('aria-pressed', String(c === actual));
    b.addEventListener('click', () => { actual = c; pintarChips(); pintarProductos(); });
    chips.appendChild(b);
  });
}

function pintarProductos() {
  grid.innerHTML = '';
  PRODUCTOS
    .filter((p) => actual === 'Todo' || p.cat === actual)
    .forEach((p) => {
      const art = document.createElement('article');
      art.className = 'product';
      art.innerHTML = `
        <div class="product__media">
          <img src="${p.img}" alt="${p.nombre}" loading="lazy">
          ${p.etiqueta ? `<span class="product__tag">${p.etiqueta}</span>` : ''}
        </div>
        <div class="product__brand">${p.marca}</div>
        <h3 class="product__name">${p.nombre}</h3>
        <div class="product__detail">${p.detalle}</div>
        <div class="product__foot">
          <span class="product__price">${p.precio}</span>
          <a class="btn btn--accent" target="_blank" rel="noopener"
             href="${waLink('Hola, me interesa: ' + p.nombre + ' (' + p.marca + ')')}">La quiero</a>
        </div>`;
      grid.appendChild(art);
    });
}

pintarChips();
pintarProductos();
