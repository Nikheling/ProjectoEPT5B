/* =========================================================
   Página 3 · Caja de herramientas
   Design Thinking · Mapa de Empatía · Lean Canvas · Glosario
   Los ejemplos usan las trufas de pecana como caso.
   ========================================================= */
(() => {
  const $ = (s) => document.querySelector(s);
  const icon = (id, cls = 'w-8 h-8') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}" class="doodle"/></svg>`;

  /* ---------- Design Thinking ---------- */
  const FASES = [
    { nombre: 'Empatizar', doodle: 'd-heart',
      que: 'Entender a la persona que va a usar o comprar: qué necesita, qué le molesta, qué le gusta.',
      pregunta: '¿Qué le pasa de verdad a esta persona?',
      ejemplo: 'Preguntar a compañeros y familias qué dulces regalan, cuánto pagan y qué les gustaría encontrar.' },
    { nombre: 'Definir', doodle: 'd-diana',
      que: 'Escribir el problema real en una sola frase clara, sin dar todavía la solución.',
      pregunta: '¿Cuál es el problema, en una frase?',
      ejemplo: '“Los regalos dulces suelen ser caros o poco personales.”' },
    { nombre: 'Idear', doodle: 'd-bulb',
      que: 'Lluvia de ideas sin miedo: primero muchas ideas, después se eligen las mejores.',
      pregunta: '¿De cuántas formas podríamos resolverlo?',
      ejemplo: 'Trufas con pecanas, en cajita de regalo, con un mensaje escrito a mano, en tamaños para compartir.' },
    { nombre: 'Prototipar', doodle: 'd-prototipo',
      que: 'Hacer una versión rápida y barata de la idea para poder mostrarla y probarla.',
      pregunta: '¿Cómo lo probamos gastando poco?',
      ejemplo: 'Una primera tanda pequeña de trufas para probar sabor, tamaño y presentación.' },
    { nombre: 'Evaluar', doodle: 'd-malla',
      que: 'Mostrar el prototipo y recoger opiniones con la Malla Receptora para mejorar.',
      pregunta: '¿Qué funcionó y qué hay que cambiar?',
      malla: [
        ['Lo que gustó', 'El sabor de la pecana con el chocolate.'],
        ['Lo que mejorar', 'Que todas tengan el mismo tamaño.'],
        ['Preguntas', '¿Se pueden pedir con anticipación?'],
        ['Ideas nuevas', 'Una cajita de 6 para regalar.'],
      ] },
  ];
  let fase = 0;
  const fasesEl = $('#fases'), panel = $('#fase-panel');

  function pintarFases() {
    fasesEl.innerHTML = FASES.map((f, i) => `
      <button class="fase shape flex flex-col items-center gap-1 py-2 px-1" style="--r:18px; --fill:#f6f6ea"
        role="tab" aria-selected="${i === fase}" data-i="${i}">
        ${icon(f.doodle, 'w-8 h-8 md:w-11 md:h-11')}
        <span class="font-marker text-base md:text-2xl leading-none">${i + 1}. ${f.nombre}</span>
      </button>`).join('');
    const f = FASES[fase];
    panel.innerHTML = `
      <div class="grid md:grid-cols-[auto_1fr] gap-5 items-start">
        <div class="justify-self-center">${icon(f.doodle, 'w-28 h-28 boil')}</div>
        <div>
          <p class="font-hand text-lg text-olive">Fase ${fase + 1} de 5</p>
          <h3 class="font-marker font-bold text-4xl leading-none">${f.nombre}</h3>
          <p class="mt-2 text-[1.05rem]">${f.que}</p>
          <p class="mt-3 font-marker text-2xl text-deep">${f.pregunta}</p>
          ${f.ejemplo ? `<div class="shape mt-4 p-4 flex gap-3 items-start" style="--fill:#EBEBD8">${icon('d-trufa', 'w-10 h-10 shrink-0')}<p><b class="font-hand text-lg">Ejemplo con las trufas:</b><br>${f.ejemplo}</p></div>` : ''}
          ${f.malla ? `<p class="font-hand text-lg mt-4">Malla Receptora · ejemplo con las trufas:</p>
            <div class="grid grid-cols-2 gap-2 mt-1">${f.malla.map(([t, d]) => `<div class="shape p-3" style="--fill:#EBEBD8"><b class="font-marker text-xl block leading-none">${t}</b><span class="text-sm">${d}</span></div>`).join('')}</div>` : ''}
        </div>
      </div>
      <div class="flex justify-between mt-5">
        <button class="btn-sketch px-4 py-1 font-marker text-2xl" style="--fill:#f6f6ea" data-go="-1" ${fase === 0 ? 'disabled' : ''}>← anterior</button>
        <button class="btn-sketch px-4 py-1 font-marker text-2xl" style="--fill:#f6f6ea" data-go="1" ${fase === FASES.length - 1 ? 'disabled' : ''}>siguiente →</button>
      </div>`;
  }
  fasesEl.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { fase = +b.dataset.i; pintarFases(); } });
  panel.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b && !b.disabled) { fase += +b.dataset.go; pintarFases(); } });
  pintarFases();

  /* ---------- Mapa de Empatía ---------- */
  const ZONAS = [
    { id: 'piensa', titulo: 'Piensa', pista: '¿Qué tiene en la cabeza?', ejemplo: '“Quiero dar algo bonito, pero sin gastar mucho.”' },
    { id: 'dice', titulo: 'Dice', pista: '¿Qué comenta a otros?', ejemplo: '“Siempre termino regalando lo mismo.”' },
    { id: 'siente', titulo: 'Siente', pista: '¿Qué le preocupa o le alegra?', ejemplo: 'Preocupación por quedar mal; alegría cuando el regalo sorprende.' },
    { id: 'hace', titulo: 'Hace', pista: '¿Qué hace hoy para resolverlo?', ejemplo: 'Compra a último momento en la bodega o en el supermercado.' },
  ];
  $('#empatia-grid').innerHTML = `
    ${ZONAS.map((z) => `
      <button class="zona z-${z.id} shape p-4 text-left" style="--fill:#f6f6ea; --r:20px" aria-expanded="false" data-z="${z.id}">
        <span class="font-marker font-bold text-3xl leading-none block">${z.titulo}</span>
        <span class="font-hand text-lg block">${z.pista}</span>
        <span class="ej mt-2" hidden>${z.ejemplo}</span>
      </button>`).join('')}
    <div class="z-cabeza flex flex-col items-center justify-center text-center py-2">
      ${icon('d-cabeza', 'w-32 h-32 md:w-44 md:h-44 boil')}
      <p class="font-marker text-2xl leading-none mt-1">Una mamá que busca un regalo</p>
      <p class="font-hand text-base">cliente de ejemplo</p>
    </div>`;
  document.querySelectorAll('.zona').forEach((b) => b.addEventListener('click', () => {
    const abierto = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', !abierto);
    b.querySelector('.ej').hidden = abierto;
  }));

  /* ---------- Lean Canvas ---------- */
  const BLOQUES = [
    { id: 'problema',  n: 1, titulo: 'Problema',              pista: '¿Qué problema tienen tus clientes?' },
    { id: 'segmento',  n: 2, titulo: 'Segmento de clientes',  pista: '¿Para quién es?' },
    { id: 'propuesta', n: 3, titulo: 'Propuesta de valor única', pista: '¿Por qué te elegirían a ti?' },
    { id: 'solucion',  n: 4, titulo: 'Solución',              pista: '¿Qué ofreces para resolverlo?' },
    { id: 'canales',   n: 5, titulo: 'Canales',               pista: '¿Cómo llegas a tus clientes?' },
    { id: 'ingresos',  n: 6, titulo: 'Flujo de ingresos',     pista: '¿Cómo ganas dinero?' },
    { id: 'costos',    n: 7, titulo: 'Estructura de costos',  pista: '¿En qué gastas?' },
    { id: 'metricas',  n: 8, titulo: 'Métricas clave',        pista: '¿Qué números miras para saber si va bien?' },
    { id: 'ventaja',   n: 9, titulo: 'Ventaja injusta',       pista: '¿Qué tienes que no se copia fácil?' },
  ];
  // Precios: estimados para el ejemplo (tanda = 26 trufas, receta de "El camino de 4 años")
  const EJEMPLO = {
    problema: `• Los regalos dulces de tienda son caros o se ven iguales.
• Se compran a último momento, sin nada personal.
• Pocas opciones ricas a precio de estudiante.`,
    segmento: `• Compañeros que buscan un detalle (cumpleaños, amigo secreto).
• Docentes y familias del colegio.
• Primeros clientes: mamás que piden para fechas especiales.`,
    propuesta: 'Trufas de pecana hechas a mano, a precio de estudiante y listas para regalar en su cajita.',
    solucion: `• Trufas de galleta y manjarblanco bañadas en chocolate.
• Cubiertas con pecana y servidas en pirotín.
• Cajita de 6 con mensaje escrito a mano.`,
    canales: `• Venta directa en el colegio (recreo).
• Ferias escolares.
• Pedidos por WhatsApp con 1 día de anticipación.`,
    ingresos: `• Trufa suelta: S/ 2.00
• Cajita de 6: S/ 11.00 (ahorras S/ 1)
• Pedidos por encargo: desde 12 trufas
• Pago en efectivo o Yape/Plin
→ Si vendemos la tanda completa (26) suelta: S/ 52.00`,
    costos: `Variables (por tanda de 26 trufas):
• Galleta de vainilla 200 g: S/ 3.00
• Manjarblanco 200 g: S/ 4.50
• Chocolate en tabletas 175 g: S/ 7.00
• Pecanas 100 g: S/ 6.50
• Pirotines (26): S/ 2.00
• Mano de obra: 2 h × S/ 5 = S/ 10.00
→ Total: S/ 33.00 (≈ S/ 1.27 por trufa)
• Cajita de regalo: S/ 1.00 cada una
Fijos: gas para el baño María y pasajes para comprar (≈ S/ 10 al mes)`,
    metricas: `• Trufas vendidas por semana.
• Cajitas vs. trufas sueltas.
• Clientes que vuelven a pedir.
• Ganancia por tanda (meta: más de S/ 15, ya pagado nuestro tiempo).`,
    ventaja: `• Receta propia, probada y mejorada con la Malla Receptora.
• Las hacemos nosotros: nos conocen en el colegio.
• Presentación cuidada y mensaje personal.`,
  };
  const KEY = 'ept-lean-canvas';
  const guardado = JSON.parse(localStorage.getItem(KEY) || 'null');
  const datos = guardado || { ...EJEMPLO };

  $('#canvas').innerHTML = BLOQUES.map((b) => `
    <div class="b-${b.id} shape p-3 flex flex-col" style="--fill:${b.id === 'propuesta' ? '#9BA685' : '#f6f6ea'}; --r:16px">
      <label for="lc-${b.id}" class="font-marker font-bold text-2xl leading-none">${b.n} · ${b.titulo}</label>
      <span class="font-hand text-base opacity-70">${b.pista}</span>
      <textarea id="lc-${b.id}" data-b="${b.id}" class="mt-1 grow" placeholder="Escribe aquí…">${datos[b.id] || ''}</textarea>
    </div>`).join('');

  const areas = document.querySelectorAll('#canvas textarea');
  const guardar = () => {
    const obj = {};
    areas.forEach((t) => (obj[t.dataset.b] = t.value));
    localStorage.setItem(KEY, JSON.stringify(obj));
  };
  // Cada bloque crece con su texto (así nada queda cortado)
  const ajustar = (t) => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; };
  const ajustarTodo = () => areas.forEach(ajustar);
  areas.forEach((t) => t.addEventListener('input', () => { ajustar(t); guardar(); }));
  window.addEventListener('resize', ajustarTodo);
  document.fonts.ready.then(ajustarTodo);
  $('#lc-ejemplo').addEventListener('click', () => { areas.forEach((t) => (t.value = EJEMPLO[t.dataset.b])); ajustarTodo(); guardar(); window.EPT.toast('Ejemplo cargado', 'd-trufa'); });
  $('#lc-blanco').addEventListener('click', () => { areas.forEach((t) => (t.value = '')); ajustarTodo(); guardar(); areas[0].focus(); });
  $('#lc-imprimir').addEventListener('click', () => window.print());

  /* ---------- Glosario ---------- */
  const GLOSARIO = [
    ['d-diana', 'Punto de equilibrio', 'Cantidad que hay que vender para no ganar ni perder: los ingresos cubren todos los costos.'],
    ['d-casa', 'Costos fijos', 'Gastos que no cambian aunque vendas más o menos, como un alquiler.'],
    ['d-galleta', 'Costos variables', 'Gastos que suben con cada producto que haces, como los ingredientes.'],
    ['d-bulb', 'Design Thinking', 'Método de 5 fases para resolver problemas pensando en las personas.'],
    ['d-cabeza', 'Mapa de Empatía', 'Herramienta para entender qué piensa, dice, siente y hace el cliente.'],
    ['d-malla', 'Malla Receptora', 'Cuadro para recoger opiniones: lo que gustó, lo que mejorar, preguntas e ideas.'],
    ['d-prototipo', 'Prototipo', 'Versión rápida y barata de una idea para probarla antes de hacerla en serio.'],
    ['d-gear', 'PMV', 'Producto Mínimo Viable: lo más simple que puedes vender para ver si la gente lo quiere.'],
    ['d-book', 'Lean Canvas', 'Hoja de 9 bloques que resume todo un modelo de negocio.'],
    ['d-spark', 'Propuesta de valor', 'La razón principal por la que un cliente te elige a ti.'],
    ['d-trophy', 'Ventaja injusta', 'Algo que tienes y que la competencia no puede copiar ni comprar fácil.'],
    ['d-cart', '4P', 'Producto, Precio, Plaza y Promoción: las 4 decisiones del marketing.'],
    ['d-eye', 'AIDA', 'Atención, Interés, Deseo y Acción: el camino de un cliente hasta comprar.'],
    ['d-clock', 'Elevator pitch', 'Presentar tu idea en 1 a 3 minutos para convencer.'],
    ['d-maletin', 'RUC', 'Número que identifica a un negocio ante la SUNAT.'],
    ['d-sello', 'INDECOPI', 'Entidad donde se registra una marca para que nadie la copie.'],
  ];
  const grid = $('#glosario-grid');
  grid.innerHTML = GLOSARIO.map(([d, t, def]) => `
    <button class="flip" data-t="${t.toLowerCase()}" aria-label="${t}: ${def}">
      <div class="flip-in">
        <div class="flip-face shape" style="--fill:#f6f6ea; --r:20px">${icon(d, 'w-12 h-12')}<span class="font-marker font-bold text-2xl leading-none mt-2">${t}</span></div>
        <div class="flip-face flip-back shape text-sm md:text-base" style="--fill:#455230; --r:20px; color:#f6f6ea">${def}</div>
      </div>
    </button>`).join('');
  grid.querySelectorAll('.flip').forEach((b) => b.addEventListener('click', () => b.classList.toggle('is-on')));

  const sinTildes = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  $('#buscar').addEventListener('input', (e) => {
    const q = sinTildes(e.target.value.trim());
    let visibles = 0;
    grid.querySelectorAll('.flip').forEach((b) => {
      const ok = !q || sinTildes(b.getAttribute('aria-label')).includes(q);
      b.hidden = !ok;
      if (ok) visibles++;
    });
    $('#sin-resultados').hidden = visibles > 0;
  });
})();
