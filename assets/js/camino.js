/* =========================================================
   El camino de 4 años · contenido + receta interactiva
   Para editar textos, cambia los datos de YEARS o RECETA.
   ========================================================= */
(() => {
  /* ---------- Los 4 años (mismo molde para todos) ---------- */
  const YEARS = [
    {
      n: 1, nivel: 'Crear', doodle: 'd-trufa', fill: '#9BA685',
      antes: 'Hacíamos cosas a mano, pero sin medir cuánto costaban ni seguir normas de higiene.',
      aprendimos: [
        ['Proyectos productivos', 'Tejido, carpintería básica, bisutería, repostería, costura y reciclaje creativo.'],
        ['Seguridad e higiene en el taller', 'Normas de seguridad, uso correcto de herramientas y ergonomía.'],
        ['Costos fijos y variables', 'Materiales + mano de obra, un precio que no haga perder dinero y el punto de equilibrio.'],
      ],
      herramientas: ['Utensilios de cocina', 'Herramientas de taller', 'Calculadora', 'Material reciclado'],
      proyecto: 'Fabricamos nuestras trufas de pecana: receta, higiene y costos.',
      frase: 'Si no sabes cuánto te cuesta, no sabes cuánto cobrar.',
      receta: true,
    },
    {
      n: 2, nivel: 'Diseñar', doodle: 'd-pencil', fill: '#EBEBD8',
      antes: 'Presentábamos los trabajos a mano, sin pensar en cómo se veían ni en quién los usaría.',
      aprendimos: [
        ['Herramientas digitales', 'Excel para inventarios y presupuestos, Word para informes y presentaciones de impacto.'],
        ['Diseño publicitario', 'Logotipos, isotipos, eslóganes, etiquetas, empaques y afiches (Canva, Photoshop básico, video).'],
        ['Design Thinking', 'Las 5 fases aplicadas a problemas del colegio y la comunidad: mapa de empatía, entrevistas y Malla Receptora.'],
      ],
      herramientas: ['Excel', 'Word', 'Canva', 'Photoshop básico', 'Editor de video'],
      proyecto: 'Le damos marca a las trufas: nombre, logo, etiqueta y empaque.',
      frase: 'Lo que no se ve bien, no se vende.',
      pronto: { texto: 'La marca de nuestras trufas', goto: 'herramientas' },
    },
    {
      n: 3, nivel: 'Gestionar', doodle: 'd-gear', fill: '#9BA685',
      antes: 'Teníamos ideas, pero sin un plan para convertirlas en un negocio.',
      aprendimos: [
        ['Lean Canvas (9 bloques)', 'Clientes, problema, solución, propuesta de valor, canales, ingresos, costos, métricas y ventaja injusta.'],
        ['Validación con PMV', 'Un Producto Mínimo Viable para probar si la gente lo compraría antes de gastar mucho.'],
        ['Habilidades blandas y liderazgo', 'Trabajo en equipo, roles de empresa (gerente, marketing, finanzas, producción) y resolución de conflictos.'],
      ],
      herramientas: ['Lean Canvas', 'Encuestas', 'Organigrama', 'Presupuesto'],
      proyecto: 'Organizamos las trufas como emprendimiento: su Lean Canvas y su PMV.',
      frase: 'Una idea sin plan es solo un deseo.',
      pronto: { texto: 'El Lean Canvas de las trufas', goto: 'herramientas' },
    },
    {
      n: 4, nivel: 'Vender', doodle: 'd-cart', fill: '#EBEBD8',
      antes: 'Sabíamos hacer y diseñar el producto, pero no cómo venderlo.',
      aprendimos: [
        ['4P y embudo AIDA', 'Producto, Precio, Plaza y Promoción; Atención → Interés → Deseo → Acción.'],
        ['Catálogos virtuales y e-commerce', 'WhatsApp Business, redes sociales y páginas web con fichas de producto.'],
        ['Pitch y formalización', 'Presentar el negocio en 1 a 3 minutos; RUC, boletas, SUNAT e INDECOPI.'],
      ],
      herramientas: ['WhatsApp Business', 'Redes sociales', 'Página web', 'Guion de pitch'],
      proyecto: 'Salimos a vender las trufas: AIDA, vitrina virtual y pitch.',
      frase: 'El cliente no compra un producto: compra una solución.',
      pronto: { texto: 'Cómo vender nuestras trufas', goto: 'marketing' },
    },
  ];

  /* ---------- Receta: Trufas de pecana ----------
     Base estimada: 200 g de galleta + 200 g de manjarblanco ≈ 26 trufas de ~15 g. */
  const BASE = 26;
  const INGREDIENTES = [
    { doodle: 'd-galleta',  nombre: 'Galleta de vainilla',   cant: 200, unidad: 'g' },
    { doodle: 'd-manjar',   nombre: 'Manjarblanco',          cant: 200, unidad: 'g' },
    { doodle: 'd-choco',    nombre: 'Chocolate en tabletas', cant: 175, unidad: 'g' },
    { doodle: 'd-pecana',   nombre: 'Pecanas',               cant: 100, unidad: 'g' },
    { doodle: 'd-pirotin',  nombre: 'Pirotines',             cant: 26,  unidad: 'und', porTrufa: true },
    { doodle: 'd-banomaria', nombre: 'Agua caliente',        texto: 'para el baño María' },
  ];
  const PASOS = [
    { doodle: 'd-manos', titulo: 'Higiene primero', texto: 'Manos lavadas, cabello recogido y mesa limpia. En la cocina, la higiene es parte del producto.', sello: 'Seguridad e higiene · 1.er año' },
    { doodle: 'd-galleta', titulo: 'Moler las galletas', texto: 'Muele las galletas de vainilla hasta que queden como arena fina. Sin grumos grandes.' },
    { doodle: 'd-bowl', titulo: 'Mezclar con manjarblanco', texto: 'Junta la galleta molida con el manjarblanco y mezcla hasta tener una masa que se pueda moldear.' },
    { doodle: 'd-bolita', titulo: 'Formar las bolitas', texto: 'Haz bolitas del mismo tamaño (como una canica grande) y refrigéralas para que no se deshagan.', minutos: 15 },
    { doodle: 'd-banomaria', titulo: 'Derretir el chocolate a baño María', texto: 'Pon un bowl con el chocolate sobre una olla con agua caliente, sin que el bowl toque el agua. Mueve hasta que quede liso.', consejo: 'Ni una gota de agua dentro del chocolate: se pone grumoso.' },
    { doodle: 'd-cuchillo', titulo: 'Picar las pecanas', texto: 'Pica las pecanas en trocitos pequeños para que se peguen bien al chocolate.', consejo: 'Cuchillo siempre hacia afuera y dedos recogidos.' },
    { doodle: 'd-choco', titulo: 'Bañar y cubrir', texto: 'Baña cada bolita en el chocolate derretido y pásala por las pecanas picadas.' },
    { doodle: 'd-pirotin', titulo: 'Al pirotín y a enfriar', texto: 'Coloca cada trufa en su pirotín y déjala enfriar hasta que el chocolate endurezca.', minutos: 20 },
    { doodle: 'd-gift', titulo: 'Presentar y empacar', texto: 'Ordena las trufas en una cajita con su etiqueta. Aquí empieza el siguiente nivel: el diseño.', sello: 'Diseño de empaque · 2.do año' },
  ];

  /* ---------- Dibujo de los capítulos ---------- */
  const $ = (s, c = document) => c.querySelector(s);
  const icon = (id, cls = 'w-8 h-8') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}" class="doodle"/></svg>`;

  $('#chapters').innerHTML = YEARS.map((y) => `
    <section id="anio-${y.n}" class="relative pl-16 md:pl-24" aria-labelledby="t-anio-${y.n}">
      <div class="chapter-dot shape grid place-items-center" style="--r:999px; --fill:${y.fill}">${icon(y.doodle, 'w-7 h-7 md:w-10 md:h-10 boil')}</div>
      <p class="font-hand text-lg text-olive">${y.n}.${['er', 'do', 'er', 'to'][y.n - 1]} año · Nivel ${y.n}</p>
      <h2 id="t-anio-${y.n}" class="font-marker font-bold text-5xl leading-none mb-5">${y.nivel}</h2>

      <div class="grid md:grid-cols-2 gap-4">
        <div class="tile t-paper no-pattern p-5" style="--r:22px">
          <p class="font-hand text-sm uppercase tracking-wider text-olive">Lo que sabíamos antes</p>
          <p class="font-hand text-xl leading-snug mt-1">${y.antes}</p>
        </div>
        <div class="tile t-olive p-5" style="--r:22px">
          <p class="font-hand text-sm uppercase tracking-wider text-paper/80">El proyecto sube de nivel</p>
          <p class="flex items-center gap-3 mt-1">${icon('d-trufa', 'w-10 h-10 shrink-0 boil')}<span class="font-marker text-2xl leading-tight">${y.proyecto}</span></p>
        </div>
        <div class="tile t-paper no-pattern p-5 md:col-span-2" style="--r:22px">
          <p class="font-hand text-sm uppercase tracking-wider text-olive">Lo que aprendimos</p>
          <ul class="mt-2 grid md:grid-cols-3 gap-3">
            ${y.aprendimos.map(([t, d]) => `<li class="shape p-3" style="--fill:#EBEBD8"><b class="block">${t}</b><span class="text-sm">${d}</span></li>`).join('')}
          </ul>
          <p class="mt-4 flex flex-wrap gap-2 text-sm">${y.herramientas.map((h) => `<span class="shape px-3 py-0.5" style="--r:999px">${h}</span>`).join('')}</p>
        </div>
      </div>

      ${y.receta ? '<div id="receta" class="mt-6"></div>' : ''}
      ${y.pronto ? `<a data-goto="${y.pronto.goto}" href="#" class="mt-4 inline-flex btn-sketch px-4 py-1.5 font-hand text-lg" style="--fill:#f6f6ea">${icon('d-spark', 'w-5 h-5')} ${y.pronto.texto} →</a>` : ''}

      <blockquote class="mt-6 font-marker text-3xl md:text-4xl leading-tight text-deep">
        <span class="font-hand text-base text-olive block">La frase del año</span>“${y.frase}”
      </blockquote>
    </section>`).join('');

  /* ---------- Receta interactiva ---------- */
  const receta = $('#receta');
  receta.innerHTML = `
    <div class="tile t-sage p-5 md:p-7" style="--r:26px">
      <p class="font-hand text-lg">El proyecto del 1.er año, paso a paso</p>
      <h3 class="font-marker font-bold text-4xl md:text-5xl leading-none">Receta: Trufas de pecana</h3>

      <div class="mt-5 grid lg:grid-cols-[1fr_1.4fr] gap-5">
        <!-- Ingredientes -->
        <div class="shape p-4" style="--fill:#f6f6ea; --r:20px">
          <label for="cuantas" class="font-marker text-2xl block leading-none">¿Cuántas trufas quieres hacer?</label>
          <div class="flex items-center gap-3 mt-2">
            <input id="cuantas" type="range" min="10" max="60" value="${BASE}" class="flex-1">
            <output id="cuantas-out" class="font-marker text-4xl w-14 text-right">${BASE}</output>
          </div>
          <ul id="ingredientes" class="mt-3 space-y-2"></ul>
          <p class="mt-3 text-xs text-ink/70">Cantidades estimadas para trufas de unos 15 g cada una.</p>
        </div>

        <!-- Paso a paso -->
        <div>
          <ol id="dots" class="flex flex-wrap gap-1.5 mb-3" aria-label="Pasos"></ol>
          <article id="paso" class="shape p-5 min-h-[300px] flex flex-col" style="--fill:#f6f6ea; --r:20px" aria-live="polite"></article>
          <div class="flex items-center justify-between mt-4">
            <button id="prev" class="btn-sketch px-4 py-1 font-marker text-2xl" style="--fill:#f6f6ea">← anterior</button>
            <button id="next" class="btn-sketch px-4 py-1 font-marker text-2xl" style="--fill:#f6f6ea">siguiente →</button>
          </div>
        </div>
      </div>
      <div id="listo" class="hidden mt-5 shape p-4 text-center" style="--fill:#637545; color:#f6f6ea"></div>
    </div>`;

  // Ingredientes que se recalculan
  const slider = $('#cuantas'), out = $('#cuantas-out'), lista = $('#ingredientes');
  function pintarIngredientes() {
    const n = +slider.value;
    out.textContent = n;
    lista.innerHTML = INGREDIENTES.map((i) => {
      let cant = i.texto;
      if (!cant) {
        const v = i.porTrufa ? n : Math.max(5, Math.round((i.cant / BASE) * n / 5) * 5);
        cant = `<b>${v}</b> ${i.unidad}`;
      }
      return `<li class="flex items-center gap-3">${icon(i.doodle, 'w-9 h-9 shrink-0')}<span class="flex-1">${i.nombre}</span><span class="text-right">${cant}</span></li>`;
    }).join('');
  }
  slider.addEventListener('input', pintarIngredientes);
  pintarIngredientes();

  // Pasos
  const hechos = new Set(JSON.parse(localStorage.getItem('ept-receta') || '[]'));
  let actual = 0;
  let timer = null, restante = 0;
  const pasoEl = $('#paso'), dots = $('#dots');

  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  function pintarDots() {
    dots.innerHTML = PASOS.map((p, i) => `
      <li><button class="dot shape grid place-items-center font-bold text-sm ${hechos.has(i) ? 'is-done' : ''}"
        style="--r:999px" ${i === actual ? 'aria-current="step"' : ''} data-i="${i}"
        aria-label="Paso ${i + 1}: ${p.titulo}${hechos.has(i) ? ' (hecho)' : ''}"
        ><span class="${i === actual ? 'text-card' : ''}">${hechos.has(i) ? '✓' : i + 1}</span></button></li>`).join('');
  }

  function pintarPaso() {
    clearInterval(timer); timer = null;
    const p = PASOS[actual];
    restante = (p.minutos || 0) * 60;
    pasoEl.innerHTML = `
      <div class="flex flex-col sm:flex-row gap-4 flex-1">
        <div class="shrink-0 self-center sm:self-start">${icon(p.doodle, 'w-24 h-24 boil')}</div>
        <div class="flex-1">
          <p class="font-hand text-olive">Paso ${actual + 1} de ${PASOS.length}</p>
          <h4 class="font-marker font-bold text-3xl leading-none">${p.titulo}</h4>
          <p class="mt-2 text-[1.05rem]">${p.texto}</p>
          ${p.consejo ? `<p class="mt-3 font-hand text-lg flex items-start gap-2">${icon('d-bulb', 'w-7 h-7 shrink-0')}<span><b>Consejo:</b> ${p.consejo}</span></p>` : ''}
          ${p.sello ? `<p class="mt-3 inline-block shape px-3 py-0.5 font-hand text-base pop" style="--r:999px; --fill:#9BA685">Sello EPT: ${p.sello}</p>` : ''}
          ${p.minutos ? `<div class="mt-3 flex items-center gap-3">${icon('d-clock', 'w-9 h-9')}
              <span id="crono" class="font-marker text-3xl tabular-nums">${mmss(restante)}</span>
              <button id="crono-btn" class="btn-sketch px-3 py-0.5 font-hand text-lg" style="--fill:#f6f6ea">Iniciar</button></div>` : ''}
        </div>
      </div>
      <label class="mt-4 flex items-center gap-3 cursor-pointer select-none self-start">
        <input type="checkbox" id="hecho" class="w-6 h-6 accent-[#637545]" ${hechos.has(actual) ? 'checked' : ''}>
        <span class="font-marker text-2xl">¡Hecho!</span>
      </label>`;

    $('#hecho').addEventListener('change', (e) => {
      e.target.checked ? hechos.add(actual) : hechos.delete(actual);
      localStorage.setItem('ept-receta', JSON.stringify([...hechos]));
      pintarDots();
      revisarListo();
      if (e.target.checked && actual < PASOS.length - 1) setTimeout(() => ir(actual + 1), 350);
    });

    const btn = $('#crono-btn');
    if (btn) btn.addEventListener('click', () => {
      if (timer) { clearInterval(timer); timer = null; btn.textContent = 'Seguir'; return; }
      btn.textContent = 'Pausar';
      timer = setInterval(() => {
        restante = Math.max(0, restante - 1);
        $('#crono').textContent = mmss(restante);
        if (!restante) { clearInterval(timer); timer = null; btn.textContent = '¡Listo!'; window.EPT.toast('¡Tiempo! Sigue con el siguiente paso', 'd-clock'); }
      }, 1000);
    });

    $('#prev').disabled = actual === 0;
    $('#next').disabled = actual === PASOS.length - 1;
    pintarDots();
  }

  function revisarListo() {
    const listo = $('#listo');
    if (hechos.size === PASOS.length) {
      listo.classList.remove('hidden');
      listo.innerHTML = `<p class="font-marker text-4xl leading-none pop flex items-center justify-center gap-2">${icon('d-trufa', 'w-12 h-12 boil')} ¡Trufas listas!</p>
        <p class="font-hand text-lg mt-1">Nivel 1 completado. Ahora el proyecto sube al <a href="#anio-2" class="underline">Nivel 2: Diseñar</a>.</p>`;
    } else listo.classList.add('hidden');
  }

  function ir(i) { actual = Math.max(0, Math.min(PASOS.length - 1, i)); pintarPaso(); }
  $('#prev').addEventListener('click', () => ir(actual - 1));
  $('#next').addEventListener('click', () => ir(actual + 1));
  dots.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) ir(+b.dataset.i); });

  pintarPaso();
  revisarListo();
})();
