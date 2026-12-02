/* =========================================================
   EPT · 4 años — Interacciones
   Todo el contenido que cambia (años, catálogo, glosario)
   está en los arreglos de datos de abajo: para editar un
   texto, cámbialo aquí sin tocar el HTML.
   ========================================================= */

/* ---------- DATOS: los 4 años ---------- */
const YEARS = {
  1: {
    color: "var(--y1)",
    emoji: "🧵",
    level: "1.er año · Creación",
    title: "Habilidades técnicas, talleres y presupuesto",
    intro: "Antes de hablar de negocios grandes, empezamos haciendo cosas con las manos y entendiendo cuánto cuesta producirlas.",
    topics: [
      ["Proyectos productivos", "Tejido, carpintería básica, bisutería, repostería, costura y reciclaje creativo."],
      ["Seguridad e higiene en el taller", "Normas de seguridad, uso correcto de herramientas y ergonomía."],
      ["Costos fijos y variables", "Calcular materiales + mano de obra y poner un precio que no haga perder dinero."],
    ],
    tools: ["Agujas y lanas", "Herramientas de carpintería", "Moldes de repostería", "Material reciclado", "Calculadora"],
    projects: ["Llaveros tejidos", "Eco-macetas", "Galletas decoradas", "Pulseras de mostacillas"],
    achievement: "🏅 Logro: crear un producto propio y calcular su punto de equilibrio.",
  },
  2: {
    color: "var(--y2)",
    emoji: "🎨",
    level: "2.do año · Diseño",
    title: "Ofimática, diseño gráfico y prototipado",
    intro: "Damos el salto de lo manual a lo digital para presentar nuestras ideas de forma profesional.",
    topics: [
      ["Herramientas digitales", "Excel para inventarios y presupuestos, Word para informes y presentaciones de impacto."],
      ["Diseño publicitario", "Logotipos, isotipos, eslóganes, etiquetas, empaques (packaging) y afiches."],
      ["Design Thinking completo", "Las 5 fases aplicadas a problemas reales del colegio y la comunidad."],
    ],
    tools: ["Excel / Hojas de cálculo", "Word / Docs", "Canva", "Photoshop básico", "Editor de video"],
    projects: ["Logo y etiqueta de marca", "Afiche publicitario", "Prototipo de empaque", "Mapa de empatía"],
    achievement: "🏅 Logro: darle a nuestro producto una marca y una imagen profesional.",
  },
  3: {
    color: "var(--y3)",
    emoji: "📊",
    level: "3.er año · Negocio",
    title: "Modelos de negocio y gestión",
    intro: "El proyecto deja de ser una tarea y se convierte en una microempresa estructurada.",
    topics: [
      ["Lean Canvas (9 bloques)", "Clientes, problema, solución, propuesta de valor, canales, ingresos, costos, métricas y ventaja injusta."],
      ["Validación con PMV", "Un Producto Mínimo Viable para probar si la gente realmente lo compraría antes de gastar mucho."],
      ["Habilidades blandas y liderazgo", "Trabajo en equipo, roles de empresa (gerente, marketing, finanzas, producción) y resolución de conflictos."],
    ],
    tools: ["Lean Canvas", "Encuestas", "Organigrama", "Hoja de presupuesto", "PMV"],
    projects: ["Lean Canvas del equipo", "Prueba de venta en recreo", "Encuesta a clientes", "Reparto de roles"],
    achievement: "🏅 Logro: organizar el proyecto como una microempresa con roles y modelo de negocio.",
  },
  4: {
    color: "var(--y4)",
    emoji: "🚀",
    level: "4.to año · Marketing",
    title: "Marketing digital, ventas y formalización",
    intro: "El nivel final: salir al mercado real y hacer crecer la marca.",
    topics: [
      ["4P y embudo AIDA", "Producto, Precio, Plaza, Promoción; y Atención → Interés → Deseo → Acción."],
      ["Catálogos virtuales y e-commerce", "WhatsApp Business, redes sociales y páginas web con fichas de producto y llamados a la acción."],
      ["Pitch y formalización", "Presentar el negocio en 1 a 3 minutos; nociones de RUC, boletas, SUNAT e INDECOPI."],
    ],
    tools: ["WhatsApp Business", "Instagram / TikTok", "Página web", "Catálogo digital", "Guion de pitch"],
    projects: ["Catálogo en WhatsApp", "Campaña en redes", "Pitch frente a jurado", "Feria Crea y Emprende"],
    achievement: "🏅 Logro: vender nuestro producto y defender el emprendimiento frente a un jurado.",
  },
};

/* ---------- DATOS: catálogo ---------- */
const PRODUCTS = [
  {
    name: "EcoMaceta", emoji: "🪴", cat: "eco", bg: "#e6f6ee", price: 8, year: "1.er año",
    value: "Decora tu espacio y ayuda al planeta por menos de S/ 10.",
    p4: {
      Producto: "Maceta de botella reciclada pintada a mano, con suculenta.",
      Precio: "S/ 8 c/u · combo de 3 por S/ 20.",
      Plaza: "Feria escolar y entregas en el colegio.",
      Promoción: "Afiches y estados de WhatsApp.",
    },
  },
  {
    name: "Snack Power", emoji: "🥜", cat: "alimentos", bg: "#fff1db", price: 3.5, year: "1.er año",
    value: "Energía saludable para el recreo, sin azúcar añadida.",
    p4: {
      Producto: "Mix de frutos secos, avena y pasas en bolsita de 80 g.",
      Precio: "S/ 3.50 la bolsita.",
      Plaza: "Venta en recreo y kiosko escolar.",
      Promoción: "Degustación gratis el primer día.",
    },
  },
  {
    name: "Llaveros Amigurumi", emoji: "🧸", cat: "textil", bg: "#fde7f3", price: 6, year: "1.er año",
    value: "Personajes tejidos a mano, únicos e irrepetibles.",
    p4: {
      Producto: "Llavero tejido a crochet con forma de animalito.",
      Precio: "S/ 6 c/u.",
      Plaza: "Pedidos por Instagram y feria.",
      Promoción: "Sorteo entre seguidores.",
    },
  },
  {
    name: "Polos Estampados", emoji: "👕", cat: "textil", bg: "#e7edff", price: 25, year: "2.do año",
    value: "Tu diseño, tu polo: estampados con frases del colegio.",
    p4: {
      Producto: "Polo de algodón con diseño hecho en Canva y estampado.",
      Precio: "S/ 25 · promoción por promoción escolar.",
      Plaza: "Pedidos por WhatsApp con entrega en el aula.",
      Promoción: "Modelos usados por los mismos estudiantes.",
    },
  },
  {
    name: "Agenda Personalizada", emoji: "📒", cat: "papeleria", bg: "#fff6cc", price: 15, year: "2.do año",
    value: "Organiza tu año con una agenda hecha a tu medida.",
    p4: {
      Producto: "Agenda con portada personalizada y calendario escolar.",
      Precio: "S/ 15 c/u.",
      Plaza: "Catálogo digital y entregas en el colegio.",
      Promoción: "Descuento por pedidos en grupo.",
    },
  },
  {
    name: "Bolsas Eco-Tote", emoji: "👜", cat: "eco", bg: "#e6f6ee", price: 12, year: "3.er año",
    value: "Di no a las bolsas plásticas con estilo.",
    p4: {
      Producto: "Bolsa de tela reutilizable con diseño del equipo.",
      Precio: "S/ 12 c/u.",
      Plaza: "Bodegas del barrio y feria escolar.",
      Promoción: "Alianza con bodegas cercanas.",
    },
  },
  {
    name: "Cupcakes de la Casa", emoji: "🧁", cat: "alimentos", bg: "#fde7f3", price: 4, year: "3.er año",
    value: "El postre del recreo, hecho con receta casera.",
    p4: {
      Producto: "Cupcakes decorados de vainilla y chocolate.",
      Precio: "S/ 4 c/u · caja de 6 por S/ 20.",
      Plaza: "Pedidos anticipados y venta en recreo.",
      Promoción: "Fotos en redes y tarjeta de cliente frecuente.",
    },
  },
  {
    name: "Stickers del Cole", emoji: "✨", cat: "papeleria", bg: "#e7edff", price: 2, year: "4.to año",
    value: "Stickers con frases y memes del colegio, diseñados por nosotros.",
    p4: {
      Producto: "Plancha de 6 stickers resistentes al agua.",
      Precio: "S/ 2 la plancha.",
      Plaza: "Catálogo en WhatsApp Business y página web.",
      Promoción: "Campaña AIDA en TikTok e Instagram.",
    },
  },
];

/* ---------- DATOS: glosario ---------- */
const GLOSSARY = [
  ["⚖️", "Punto de Equilibrio", "Cantidad que debes vender para no ganar ni perder: ahí los ingresos cubren todos los costos."],
  ["💡", "Design Thinking", "Método para resolver problemas poniéndote en el lugar del usuario, en 5 fases."],
  ["🧩", "Lean Canvas", "Hoja de 9 bloques que resume todo tu modelo de negocio en una sola página."],
  ["🧪", "PMV", "Producto Mínimo Viable: la versión más simple de tu producto para probar si la gente lo quiere."],
  ["📣", "4P", "Producto, Precio, Plaza y Promoción: las cuatro decisiones básicas del marketing."],
  ["🔻", "AIDA", "Atención, Interés, Deseo y Acción: el camino que recorre un cliente hasta comprar."],
  ["⭐", "Propuesta de Valor", "La razón principal por la que un cliente te elige a ti y no a otro."],
  ["🎤", "Elevator Pitch", "Presentación corta (1 a 3 minutos) para convencer a alguien de tu idea."],
  ["🛡️", "Ventaja Injusta", "Algo que tienes y que la competencia no puede copiar ni comprar fácilmente."],
];

/* ---------- Pasos del pitch (segundo en que empieza cada paso) ---------- */
const PITCH_STEPS = [
  [0,  "👋 Saluda y di el nombre de tu emprendimiento."],
  [8,  "😟 Cuenta el problema que resuelves."],
  [20, "💡 Presenta tu producto o solución."],
  [35, "⭐ Explica por qué eres diferente (tu propuesta de valor)."],
  [45, "💲 Di el precio y dónde se puede comprar."],
  [53, "🙌 Cierra con una frase memorable y agradece."],
];

/* =========================================================
   Utilidades
   ========================================================= */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const soles = (n) => "S/ " + Number(n).toFixed(2);

/* =========================================================
   Menú en celular
   ========================================================= */
const toggle = $(".nav__toggle");
const menu = $("#menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
$$("#menu a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", false);
  })
);

/* =========================================================
   Pestañas de los 4 años
   ========================================================= */
const yearCard = $("#year-card");

function renderYear(n) {
  const y = YEARS[n];
  yearCard.style.setProperty("--c", y.color);
  yearCard.innerHTML = `
    <div class="year-card__top">
      <div class="year-card__emoji">${y.emoji}</div>
      <div>
        <p>${y.level}</p>
        <h3>${y.title}</h3>
      </div>
    </div>
    <p class="year-card__intro">${y.intro}</p>
    <div class="year-card__cols">
      <div>
        <h4>Lo que aprendimos</h4>
        <ul class="topics">
          ${y.topics.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join("")}
        </ul>
      </div>
      <div>
        <h4>Herramientas</h4>
        <div class="tags">${y.tools.map((t) => `<span>${t}</span>`).join("")}</div>
        <h4>Proyectos de ejemplo</h4>
        <div class="tags">${y.projects.map((t) => `<span>${t}</span>`).join("")}</div>
      </div>
    </div>
    <div class="achievement">${y.achievement}</div>
  `;
  // Reinicia la animación de entrada
  yearCard.style.animation = "none";
  yearCard.offsetHeight;
  yearCard.style.animation = "";
}

$$(".tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    $$(".tab").forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    renderYear(tab.dataset.year);
  })
);
renderYear(1);

/* =========================================================
   Calculadora de punto de equilibrio
   ========================================================= */
const cf = $("#cf"), cv = $("#cv"), pv = $("#pv");
const result = $("#calc-result");
const bar = $("#calc-bar");

function calcular() {
  const fijos = parseFloat(cf.value) || 0;
  const variable = parseFloat(cv.value) || 0;
  const precio = parseFloat(pv.value) || 0;
  const margen = precio - variable;

  if (margen <= 0) {
    result.classList.add("is-error");
    result.innerHTML = `<p><strong>¡Cuidado!</strong> Con ese precio pierdes dinero en cada venta.
      El precio debe ser mayor que el costo de cada unidad (${soles(variable)}).</p>`;
    bar.style.width = "0";
    return;
  }

  const unidades = Math.ceil(fijos / margen);
  const porcentajeMargen = Math.round((margen / precio) * 100);
  result.classList.remove("is-error");
  result.innerHTML = `
    <div class="big">${unidades} unidades</div>
    <p>Necesitas vender <strong>${unidades}</strong> productos al mes para cubrir tus costos.
       Desde la unidad ${unidades + 1}, ¡empiezas a ganar!</p>
    <p>Ganas <strong>${soles(margen)}</strong> por cada venta (${porcentajeMargen}% del precio).</p>
  `;
  bar.style.width = Math.max(4, Math.min(100, porcentajeMargen)) + "%";
}
[cf, cv, pv].forEach((i) => i.addEventListener("input", calcular));
calcular();

/* =========================================================
   Lean Canvas: en PC todos los bloques abiertos
   ========================================================= */
const wide = window.matchMedia("(min-width: 960px)");
function syncCanvas() {
  $$(".cv").forEach((d, i) => {
    if (wide.matches) d.open = true;
    else d.open = i === 0;
  });
}
wide.addEventListener("change", syncCanvas);
syncCanvas();

/* =========================================================
   Catálogo con filtros + modal
   ========================================================= */
const grid = $("#product-grid");
const modal = $("#modal");
const modalBody = $("#modal-body");

function renderProducts(filter = "todos") {
  const list = PRODUCTS.filter((p) => filter === "todos" || p.cat === filter);
  grid.innerHTML = list
    .map(
      (p) => `
      <article class="product">
        <div class="product__img" style="background:${p.bg}">${p.emoji}</div>
        <div class="product__body">
          <h3>${p.name}</h3>
          <span class="product__price">${soles(p.price)}</span>
          <span class="product__year">${p.year}</span>
          <button class="btn btn--ghost" data-product="${PRODUCTS.indexOf(p)}">Ver Ficha EPT</button>
        </div>
      </article>`
    )
    .join("");
}

$$(".chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    $$(".chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    renderProducts(chip.dataset.filter);
  })
);

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-product]");
  if (!btn) return;
  const p = PRODUCTS[btn.dataset.product];
  modalBody.innerHTML = `
    <div class="modal__hero" style="background:${p.bg}">${p.emoji}</div>
    <div class="modal__content">
      <span class="badge badge--y4">Ficha EPT · ${p.year}</span>
      <h3>${p.name}</h3>
      <span class="product__price">Precio simulado: ${soles(p.price)}</span>
      <p class="modal__value">“${p.value}”</p>
      <div class="modal__p4">
        ${Object.entries(p.p4).map(([k, v]) => `<div><strong>${k}</strong>${v}</div>`).join("")}
      </div>
    </div>`;
  modal.showModal();
});

$(".modal__close").addEventListener("click", () => modal.close());
// Cerrar al tocar fuera de la ficha
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

renderProducts();

/* =========================================================
   Glosario: tarjetas que giran
   ========================================================= */
$("#glossary").innerHTML = GLOSSARY.map(
  ([icon, term, def]) => `
  <button class="flip" aria-label="${term}: ${def}">
    <div class="flip__inner">
      <div class="flip__face flip__front">
        <span>${icon}</span>
        <strong>${term}</strong>
        <small>Toca para ver</small>
      </div>
      <div class="flip__face flip__back">${def}</div>
    </div>
  </button>`
).join("");

$$(".flip").forEach((card) =>
  card.addEventListener("click", () => card.classList.toggle("is-flipped"))
);

/* =========================================================
   Cronómetro del Elevator Pitch
   ========================================================= */
const timeEl = $("#pitch-time");
const stepEl = $("#pitch-step");
const startBtn = $("#pitch-start");
const DURATION = 60;
let elapsed = 0;
let timer = null;

function paintPitch() {
  const left = DURATION - elapsed;
  timeEl.textContent = `00:${String(left).padStart(2, "0")}`.replace("00:60", "01:00");
  const step = [...PITCH_STEPS].reverse().find(([s]) => elapsed >= s);
  if (timer || elapsed > 0) stepEl.textContent = step[1];
}

function stopPitch() {
  clearInterval(timer);
  timer = null;
  startBtn.textContent = elapsed >= DURATION ? "Otra vez" : "Continuar";
}

startBtn.addEventListener("click", () => {
  if (timer) return stopPitch();
  if (elapsed >= DURATION) elapsed = 0;
  startBtn.textContent = "Pausar";
  paintPitch();
  timer = setInterval(() => {
    elapsed++;
    paintPitch();
    if (elapsed >= DURATION) {
      stopPitch();
      stepEl.textContent = "⏰ ¡Tiempo! ¿Lograste decir todo?";
    }
  }, 1000);
});

$("#pitch-reset").addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  elapsed = 0;
  timeEl.textContent = "01:00";
  stepEl.textContent = "Presiona “Empezar” cuando estés listo.";
  startBtn.textContent = "Empezar";
});
