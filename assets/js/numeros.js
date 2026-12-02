/* =========================================================
   Página 4 · Los números del negocio
   Precios ESTIMADOS (tanda base = 26 trufas, receta de "El camino de 4 años").
   Para cambiar un precio de ejemplo, edita INSUMOS o MANO_OBRA.
   ========================================================= */
(() => {
  const $ = (s) => document.querySelector(s);
  const soles = (n) => (n < 0 ? '−' : '') + 'S/ ' + Math.abs(n).toFixed(2);
  const usar = (el, id) => el.querySelector('use').setAttribute('href', '#' + id);
  const BASE = 26;

  const INSUMOS = [
    { id: 'galleta',  doodle: 'd-galleta', nombre: 'Galleta de vainilla',   cant: 200, unidad: 'g', precio: 3.0 },
    { id: 'manjar',   doodle: 'd-manjar',  nombre: 'Manjarblanco',          cant: 200, unidad: 'g', precio: 4.5 },
    { id: 'choco',    doodle: 'd-choco',   nombre: 'Chocolate en tabletas', cant: 175, unidad: 'g', precio: 7.0 },
    { id: 'pecanas',  doodle: 'd-pecana',  nombre: 'Pecanas',               cant: 100, unidad: 'g', precio: 6.5 },
    { id: 'pirotin',  doodle: 'd-pirotin', nombre: 'Pirotines',             cant: 26,  unidad: 'u', precio: 2.0 },
  ];
  // Mano de obra: horas de trabajo por tanda de 26 × pago por hora
  const MANO_OBRA = { horas: 2, pagoHora: 5 };

  const estado = { n: BASE, precio: 2 };

  /* ---------- 1 · Lista de compras ---------- */
  const ticket = $('#ticket');
  ticket.innerHTML = INSUMOS.map((i) => `
    <div class="ticket-fila">
      <svg class="w-8 h-8" aria-hidden="true"><use href="#${i.doodle}" class="doodle"/></svg>
      <span>${i.nombre}</span>
      <span class="font-hand text-base opacity-70" data-cant="${i.id}"></span>
      <span class="font-hand text-lg">S/ <input class="num" type="number" min="0" step="0.1" value="${i.precio.toFixed(2)}" data-precio="${i.id}" aria-label="Precio de ${i.nombre} por tanda de 26"></span>
    </div>`).join('') + `
    <div class="ticket-fila bg-[#9BA685]/25 rounded-lg px-1">
      <svg class="w-8 h-8" aria-hidden="true"><use href="#d-manos" class="doodle"/></svg>
      <span><b>Mano de obra</b> <small class="font-hand text-base">(<span id="mo-horas"></span> h × S/ <input id="mo-pago" class="num !w-[3em]" type="number" min="0" step="0.5" value="${MANO_OBRA.pagoHora}" aria-label="Pago por hora">)</small></span>
      <span></span>
      <b class="font-hand text-lg" id="mo-total"></b>
    </div>`;

  const costoTanda = () => {
    const f = estado.n / BASE;
    const insumos = INSUMOS.reduce((s, i) => s + i.precio * f, 0);
    const mano = MANO_OBRA.horas * f * MANO_OBRA.pagoHora;
    return { insumos, mano, total: insumos + mano };
  };
  const costoUnit = () => {
    const insumos = INSUMOS.reduce((s, i) => s + i.precio, 0);
    return (insumos + MANO_OBRA.horas * MANO_OBRA.pagoHora) / BASE;
  };

  function pintarTicket() {
    const f = estado.n / BASE;
    INSUMOS.forEach((i) => {
      const cant = Math.round(i.cant * f);
      ticket.querySelector(`[data-cant="${i.id}"]`).textContent = i.unidad === 'u' ? `${cant} u` : `${cant} g`;
      const inp = ticket.querySelector(`[data-precio="${i.id}"]`);
      if (document.activeElement !== inp) inp.value = (i.precio * f).toFixed(2);
    });
    const c = costoTanda();
    $('#mo-horas').textContent = (MANO_OBRA.horas * f).toFixed(1);
    $('#mo-total').textContent = soles(c.mano);
    $('#t-total').textContent = soles(c.total);
    $('#t-n').textContent = $('#t-n2').textContent = estado.n;
    $('#t-unit').textContent = soles(costoUnit());
  }

  $('#t-slider').addEventListener('input', (e) => { estado.n = +e.target.value; pintarTicket(); });
  ticket.addEventListener('input', (e) => {
    const id = e.target.dataset.precio;
    const v = Math.max(0, parseFloat(e.target.value) || 0);
    if (id) {
      // El precio escrito es para la tanda que se ve; se guarda como precio para 26
      INSUMOS.find((i) => i.id === id).precio = v * BASE / estado.n;
    } else if (e.target.id === 'mo-pago') {
      MANO_OBRA.pagoHora = v;
    }
    pintarTicket(); pintarPrecio(); pintarEquilibrio();
  });
  ticket.addEventListener('focusout', pintarTicket);

  /* ---------- 2 · ¿Fijo o variable? ---------- */
  const GASTOS = [
    { doodle: 'd-galleta', nombre: 'Galleta de vainilla', tipo: 'variable', porque: 'Si haces el doble de trufas, compras el doble de galleta.' },
    { doodle: 'd-banomaria', nombre: 'Gas del mes', tipo: 'fijo', porque: 'El balón se paga igual, hagas pocas o muchas trufas en el mes.' },
    { doodle: 'd-pirotin', nombre: 'Pirotines', tipo: 'variable', porque: 'Va uno por cada trufa.' },
    { doodle: 'd-barrio', nombre: 'Stand en la feria', tipo: 'fijo', porque: 'Se paga una vez, vendas 5 o 50 trufas.' },
    { doodle: 'd-manos', nombre: 'Mano de obra por tanda', tipo: 'variable', porque: 'Más trufas = más horas de trabajo.' },
    { doodle: 'd-cart', nombre: 'Pasajes para comprar', tipo: 'fijo', porque: 'El viaje cuesta lo mismo si compras para 10 o para 50.' },
    { doodle: 'd-pecana', nombre: 'Pecanas', tipo: 'variable', porque: 'Cada trufa lleva su cubierta de pecana.' },
    { doodle: 'd-gift', nombre: 'Cajita de regalo', tipo: 'variable', porque: 'Una por cada cajita que vendes.' },
  ];
  let respondidas = 0, aciertos = 0;
  const fvGrid = $('#fv-grid');
  fvGrid.innerHTML = GASTOS.map((g, k) => `
    <div class="carta shape p-4 flex flex-col" style="--fill:#f6f6ea; --r:20px" data-k="${k}">
      <div class="flex items-center gap-3">
        <svg class="w-12 h-12 shrink-0" aria-hidden="true"><use href="#${g.doodle}" class="doodle"/></svg>
        <span class="font-marker font-bold text-2xl leading-none">${g.nombre}</span>
      </div>
      <div class="fv-botones flex gap-2 mt-3">
        <button class="btn-sketch flex-1 py-0.5 font-hand text-lg" style="--fill:#EBEBD8" data-r="fijo">Fijo</button>
        <button class="btn-sketch flex-1 py-0.5 font-hand text-lg" style="--fill:#EBEBD8" data-r="variable">Variable</button>
      </div>
      <div class="fv-res mt-2" hidden></div>
    </div>`).join('');

  fvGrid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-r]');
    if (!b) return;
    const carta = b.closest('.carta');
    const g = GASTOS[+carta.dataset.k];
    const ok = b.dataset.r === g.tipo;
    respondidas++; if (ok) aciertos++;
    carta.classList.add(ok ? 'ok' : 'mal');
    carta.querySelector('.fv-botones').remove();
    const res = carta.querySelector('.fv-res');
    res.hidden = false;
    res.innerHTML = `
      <div class="flex gap-2 items-start pop">
        <svg class="w-12 h-12 shrink-0" aria-hidden="true"><use href="#d-trufa-${ok ? 'feliz' : 'triste'}" class="doodle"/></svg>
        <p><b class="font-marker text-xl">${ok ? '¡Bien!' : 'Era'} ${g.tipo}.</b> ${g.porque}</p>
      </div>`;
    $('#fv-marcador').textContent = `${aciertos} de ${GASTOS.length}`;
    if (respondidas === GASTOS.length) {
      const cara = aciertos === GASTOS.length ? 'feliz' : aciertos >= 5 ? 'guino' : 'pensando';
      const fin = $('#fv-final');
      fin.hidden = false;
      fin.innerHTML = `
        <div class="tile t-olive p-5 flex flex-wrap items-center gap-4 pop" style="--r:22px">
          <svg class="w-20 h-20 boil saltito" aria-hidden="true"><use href="#d-trufa-${cara}" class="doodle"/></svg>
          <div class="flex-1 min-w-[200px]">
            <p class="font-marker font-bold text-4xl leading-none">${aciertos} de ${GASTOS.length}</p>
            <p class="font-hand text-xl">${aciertos === GASTOS.length ? '¡Perfecto! Ya separas costos como en el negocio.' : 'Truco: pregúntate “¿si hago más trufas, este gasto sube?”'}</p>
          </div>
          <button id="fv-otra" class="btn-sketch px-4 py-1 font-marker text-2xl" style="--fill:#EBEBD8">Otra vez</button>
        </div>`;
      $('#fv-otra').addEventListener('click', () => location.reload());
    }
  });

  /* ---------- 3 · Ponle precio ---------- */
  function pintarPrecio() {
    const p = estado.precio, cu = costoUnit(), gana = p - cu;
    let cara, msg;
    if (gana < 0) { cara = 'triste'; msg = `¡Pierdes ${soles(-gana)} por cada trufa!`; }
    else if (gana < 0.3) { cara = 'nerviosa'; msg = 'Ganas muy poco: cualquier gasto extra te hace perder.'; }
    else if (p > 3.2) { cara = 'sorpresa'; msg = '¿Quién paga tanto? Compara con lo que cobran otros.'; }
    else { cara = 'feliz'; msg = `¡Buen precio! Ganas ${soles(gana)} por trufa.`; }
    usar($('#p-cara'), 'd-trufa-' + cara);
    $('#p-precio').textContent = soles(p);
    $('#p-msg').textContent = msg;
    $('#p-costo').textContent = soles(cu);
    $('#p-gana').textContent = soles(gana);
    $('#p-tanda').textContent = soles(gana * BASE);
  }
  $('#p-slider').addEventListener('input', (e) => { estado.precio = +e.target.value; pintarPrecio(); pintarEquilibrio(); });

  /* ---------- 4 · Punto de equilibrio + gráfico ---------- */
  const fijos = () => (parseFloat($('#e-gas').value) || 0) + (parseFloat($('#e-pasajes').value) || 0);
  ['#e-gas', '#e-pasajes'].forEach((s) => $(s).addEventListener('input', pintarEquilibrio));

  let grafico;
  // Línea punteada vertical en el punto de equilibrio
  const lineaPE = {
    id: 'lineaPE',
    afterDatasetsDraw(chart, _, opts) {
      if (opts.x == null) return;
      const { ctx, chartArea, scales } = chart;
      const x = scales.x.getPixelForValue(opts.x);
      if (x < chartArea.left || x > chartArea.right) return;
      ctx.save();
      ctx.setLineDash([6, 6]); ctx.lineWidth = 2; ctx.strokeStyle = '#1f2416';
      ctx.beginPath(); ctx.moveTo(x, chartArea.top); ctx.lineTo(x, chartArea.bottom); ctx.stroke();
      ctx.setLineDash([]); ctx.fillStyle = '#1f2416';
      ctx.font = '700 20px Caveat, cursive'; ctx.textAlign = x > chartArea.right - 120 ? 'right' : 'left';
      ctx.fillText(`¡aquí! ${opts.x} trufas`, x + (ctx.textAlign === 'left' ? 8 : -8), chartArea.top + 18);
      // Nombre de cada zona
      ctx.font = '700 18px Caveat, cursive'; ctx.textAlign = 'center';
      ctx.fillStyle = '#637545';
      const ancho = chartArea.right - chartArea.left > 420;
      if (ancho && x - chartArea.left > 130) ctx.fillText('zona de pérdida', (chartArea.left + x) / 2, chartArea.bottom - 12);
      ctx.fillStyle = '#455230';
      if (ancho && chartArea.right - x > 160) ctx.fillText('zona de ganancia', (x + chartArea.right) / 2 + 20, chartArea.top + 48);
      ctx.restore();
    },
  };

  function pintarEquilibrio() {
    const F = fijos(), cv = costoUnit(), p = estado.precio, margen = p - cv;
    $('#e-fijos').textContent = soles(F);
    $('#e-cv').textContent = soles(cv);
    $('#e-precio').textContent = soles(p);

    let pe = null;
    if (margen <= 0) {
      usar($('#e-cara'), 'd-trufa-triste');
      $('#e-pre').textContent = 'Con este precio';
      $('#e-pe').textContent = 'nunca';
      $('#e-post').textContent = 'llegas: cada trufa cuesta más de lo que cobras. Sube el precio en el paso 3.';
    } else {
      pe = Math.ceil(F / margen);
      usar($('#e-cara'), pe <= 30 ? 'd-trufa-feliz' : 'd-trufa-nerviosa');
      $('#e-pre').textContent = 'Hay que vender al mes';
      $('#e-pe').textContent = `${pe} trufas`;
      $('#e-post').textContent = `Desde la trufa ${pe + 1}, todo es ganancia (${soles(margen)} por trufa).`;
    }

    const max = Math.max(30, Math.ceil(((pe || 15) * 2) / 5) * 5);
    const xs = Array.from({ length: max + 1 }, (_, i) => i);
    const ingresos = xs.map((x) => +(p * x).toFixed(2));
    const costos = xs.map((x) => +(F + cv * x).toFixed(2));

    if (!window.Chart) return; // sin internet: se ve todo menos el gráfico
    if (grafico) {
      grafico.data.labels = xs;
      grafico.data.datasets[0].data = ingresos;
      grafico.data.datasets[1].data = costos;
      grafico.options.plugins.lineaPE.x = pe;
      grafico.update('none');
      return;
    }
    Chart.defaults.font.family = "'Patrick Hand', cursive";
    Chart.defaults.font.size = 15;
    Chart.defaults.color = '#1f2416';
    grafico = new Chart($('#grafico'), {
      type: 'line',
      data: {
        labels: xs,
        datasets: [
          { label: 'Ingresos', data: ingresos, borderColor: '#455230', borderWidth: 4, pointRadius: 0, tension: 0,
            fill: { target: 1, above: 'rgba(69,82,48,.45)', below: 'rgba(155,166,133,.3)' } },
          { label: 'Costos totales', data: costos, borderColor: '#9BA685', borderWidth: 4, pointRadius: 0, tension: 0, borderDash: [10, 6] },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: false,
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { title: { display: true, text: 'Trufas vendidas en el mes' }, ticks: { maxTicksLimit: 8 }, grid: { color: 'rgba(31,36,22,.08)' } },
          y: { title: { display: true, text: 'Soles (S/)' }, beginAtZero: true, grid: { color: 'rgba(31,36,22,.08)' } },
        },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { title: (it) => `${it[0].label} trufas`, label: (it) => `${it.dataset.label}: ${soles(it.parsed.y)}` } },
          lineaPE: { x: pe },
        },
      },
      plugins: [lineaPE],
    });
  }

  /* ---------- 5 · Errores ---------- */
  const ERRORES = [
    ['sorpresa', 'Olvidar el empaque', 'El pirotín y la cajita también cuestan. Si no los cuentas, la ganancia que calculas es falsa.'],
    ['guino', 'Regalar muchas muestras', 'Probar ayuda a vender, pero cada muestra regalada es una trufa que ya pagaste.'],
    ['triste', 'No cobrar tu tiempo', 'Sin la mano de obra, el precio sale bajo y terminas trabajando gratis.'],
    ['pensando', 'Copiar el precio del vecino', 'Sus costos no son los tuyos. Primero calcula, después compara.'],
  ];
  const eg = $('#errores-grid');
  eg.innerHTML = ERRORES.map(([cara, t, d]) => `
    <button class="flip" aria-label="${t}: ${d}">
      <div class="flip-in">
        <div class="flip-face shape" style="--fill:#f6f6ea; --r:22px">
          <svg class="w-20 h-20 boil" aria-hidden="true"><use href="#d-trufa-${cara}" class="doodle"/></svg>
          <span class="font-marker font-bold text-2xl md:text-3xl leading-none mt-2">${t}</span>
        </div>
        <div class="flip-face flip-back shape" style="--fill:#455230; --r:22px; color:#f6f6ea">
          <span class="text-[1rem] md:text-[1.05rem] leading-snug">${d}</span>
        </div>
      </div>
    </button>`).join('');
  eg.querySelectorAll('.flip').forEach((b) => b.addEventListener('click', () => b.classList.toggle('is-on')));

  /* ---------- Arranque ---------- */
  pintarTicket();
  pintarPrecio();
  pintarEquilibrio();
})();
