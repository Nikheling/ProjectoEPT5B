/* =========================================================
   Página 5 · Marketing: 4P y AIDA
   Precios y punto de equilibrio: los mismos de "Los números del negocio".
   Las acciones de promoción son ejemplos.
   ========================================================= */
(() => {
  const $ = (s) => document.querySelector(s);
  const icon = (id, cls = 'w-8 h-8') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}" class="doodle"/></svg>`;
  const PRECIO = 2, EQUILIBRIO = 14; // de la página 4

  /* ---------- 1 · Las 4P ---------- */
  const CUATRO_P = [
    { p: 'Producto', doodle: 'd-trufa', que: 'Qué vendes y cómo se presenta.',
      trufa: ['Trufa de galleta y manjarblanco, bañada en chocolate y cubierta de pecana.', 'Suelta en su pirotín o en cajita de 6 con mensaje escrito a mano.'] },
    { p: 'Precio', doodle: 'd-moneda', que: 'Cuánto cobras, calculado desde tus costos.',
      trufa: ['Trufa suelta: S/ 2.00 (cuesta S/ 1.27 hacerla).', 'Cajita de 6: S/ 11.00, ahorras S/ 1.'], enlace: true },
    { p: 'Plaza', doodle: 'd-barrio', que: 'Dónde y cómo llega el producto al cliente.',
      trufa: ['En el recreo, en el colegio.', 'En ferias escolares.', 'Pedidos por WhatsApp con 1 día de anticipación.'] },
    { p: 'Promoción', doodle: 'd-megafono', que: 'Cómo haces que la gente se entere y quiera comprar.',
      trufa: ['Degustación: trocitos para probar.', 'Cartel en el recreo (arma uno abajo).', 'Fotos en los estados de WhatsApp.'] },
  ];
  let pSel = 0;
  function pintar4P() {
    $('#p-tabs').innerHTML = CUATRO_P.map((x, i) => `
      <button class="p-tab shape flex flex-col items-center gap-1 py-3 px-1" style="--fill:#f6f6ea; --r:18px" role="tab" aria-selected="${i === pSel}" data-i="${i}">
        ${icon(x.doodle, 'w-9 h-9 md:w-12 md:h-12')}
        <span class="font-marker font-bold text-lg md:text-3xl leading-none">${x.p}</span>
      </button>`).join('');
    const x = CUATRO_P[pSel];
    $('#p-panel').innerHTML = `
      <div class="grid md:grid-cols-[auto_1fr] gap-5 items-center">
        <div class="justify-self-center">${icon(x.doodle, 'w-28 h-28 boil')}</div>
        <div>
          <p class="font-hand text-lg text-olive">P ${pSel + 1} de 4</p>
          <h3 class="font-marker font-bold text-4xl leading-none">${x.p}</h3>
          <p class="mt-1">${x.que}</p>
          <div class="shape mt-4 p-4 flex gap-3 items-start" style="--fill:#EBEBD8">
            ${icon('d-trufa-feliz', 'w-12 h-12 shrink-0')}
            <div><b class="font-hand text-lg">En nuestras trufas:</b>
              <ul class="list-disc pl-5">${x.trufa.map((t) => `<li>${t}</li>`).join('')}</ul>
              ${x.enlace ? '<a href="numeros.html#precio" class="font-hand text-lg underline">Ver cómo calculamos el precio →</a>' : ''}
            </div>
          </div>
        </div>
      </div>`;
  }
  $('#p-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { pSel = +b.dataset.i; pintar4P(); } });
  pintar4P();

  /* ---------- 2 · Arma tu mezcla ---------- */
  // puntos: 2 = encaja perfecto, 1 = podría funcionar, 0 = no encaja con este cliente
  const MEZCLA = [
    { p: 'Producto', doodle: 'd-trufa', opciones: [
      ['Una trufa suelta en pirotín', 1, 'Rica, pero para un regalo se ve muy poco.'],
      ['Cajita de 6 con mensaje', 2, 'Lista para regalar y con toque personal.'],
      ['Bolsa de 20 trufas', 0, 'Demasiadas para un regalo y se sale del presupuesto.'] ] },
    { p: 'Precio', doodle: 'd-moneda', opciones: [
      ['S/ 1.50 la trufa', 0, 'Más barato que su costo (S/ 1.27 + empaque): perdemos dinero.'],
      ['S/ 11.00 la cajita', 2, 'Cubre los costos y entra en sus S/ 15.'],
      ['S/ 25.00 la cajita', 0, 'No le alcanza: tiene unos S/ 15.'] ] },
    { p: 'Plaza', doodle: 'd-barrio', opciones: [
      ['Solo en la feria de fin de año', 0, 'El cumpleaños no va a esperar a la feria.'],
      ['Recreo y pedidos por WhatsApp', 2, 'La encuentra en el colegio o la pide desde su casa.'],
      ['Una tienda en el centro comercial', 0, 'Cara de alquilar y lejos de nuestros clientes.'] ] },
    { p: 'Promoción', doodle: 'd-megafono', opciones: [
      ['Ninguna: que se vendan solas', 0, 'Si nadie las conoce, nadie las compra.'],
      ['Degustación y estados de WhatsApp', 2, 'Barato y llega justo a nuestros compañeros.'],
      ['Un comercial en la televisión', 0, 'Carísimo para un emprendimiento escolar.'] ] },
  ];
  const elegidas = {};
  $('#mezcla-grid').innerHTML = MEZCLA.map((m, k) => `
    <fieldset class="shape p-4" style="--fill:#f6f6ea; --r:20px" data-k="${k}">
      <legend class="sr-only">${m.p}</legend>
      <div class="flex items-center gap-2 mb-2">${icon(m.doodle, 'w-10 h-10')}<span class="font-marker font-bold text-3xl leading-none">${m.p}</span></div>
      <div class="flex flex-col gap-2">
        ${m.opciones.map(([t], j) => `<button class="opcion btn-sketch justify-start text-left px-3 py-1.5 font-hand text-lg" style="--fill:#EBEBD8" aria-pressed="false" data-j="${j}">${t}</button>`).join('')}
      </div>
    </fieldset>`).join('');

  $('#mezcla-grid').addEventListener('click', (e) => {
    const b = e.target.closest('.opcion');
    if (!b) return;
    const caja = b.closest('[data-k]');
    caja.querySelectorAll('.opcion').forEach((o) => o.setAttribute('aria-pressed', o === b));
    elegidas[caja.dataset.k] = +b.dataset.j;
    if (Object.keys(elegidas).length === MEZCLA.length) pintarMezcla();
  });

  function pintarMezcla() {
    const res = $('#mezcla-res');
    const pts = MEZCLA.reduce((s, m, k) => s + m.opciones[elegidas[k]][1], 0);
    const cara = pts === 8 ? 'feliz' : pts >= 5 ? 'pensando' : 'triste';
    const titulo = pts === 8 ? '¡Mezcla perfecta! Le vendiste el regalo.' : pts >= 5 ? 'Casi: hay algo que no encaja.' : 'Así no compra: revisa tus P.';
    res.hidden = false;
    res.innerHTML = `
      <div class="tile t-olive p-5 md:p-6 pop" style="--r:24px">
        <div class="flex flex-wrap items-center gap-4">
          <svg class="w-24 h-24 boil saltito" aria-hidden="true"><use href="#d-trufa-${cara}" class="doodle"/></svg>
          <div class="flex-1 min-w-[200px]">
            <p class="font-marker font-bold text-4xl leading-none">${titulo}</p>
            <p class="font-hand text-xl">${pts} de 8 puntos</p>
          </div>
        </div>
        <ul class="mt-3 grid md:grid-cols-2 gap-2">
          ${MEZCLA.map((m, k) => { const [t, p, por] = m.opciones[elegidas[k]]; return `
            <li class="shape p-3 text-ink" style="--fill:${p === 2 ? '#9BA685' : '#f6f6ea'}">
              <b class="font-marker text-xl">${p === 2 ? '✓' : p === 1 ? '~' : '✗'} ${m.p}:</b> ${t}<br><span class="text-[0.95rem]">${por}</span>
            </li>`; }).join('')}
        </ul>
      </div>`;
  }

  /* ---------- 3 · Embudo AIDA ---------- */
  const AIDA = [
    { letra: 'A', nombre: 'Atención', doodle: 'd-eye', cara: 'sorpresa', n: 100, ancho: 100,
      que: 'Que la persona se fije en ti.', pregunta: '¿Te vieron?',
      hicimos: ['Cartel llamativo en el recreo.', 'La trufa gigante dibujada.', 'Olor a chocolate en la mesa.'] },
    { letra: 'I', nombre: 'Interés', doodle: 'd-bulb', cara: 'pensando', n: 60, ancho: 82,
      que: 'Que quiera saber más.', pregunta: '¿Se acercaron a preguntar?',
      hicimos: ['Contar que son hechas a mano por nosotros.', 'Explicar qué lleva: galleta, manjarblanco y pecanas.'] },
    { letra: 'D', nombre: 'Deseo', doodle: 'd-heart', cara: 'guino', n: 30, ancho: 64,
      que: 'Que sienta ganas de tenerlo.', pregunta: '¿Les dieron ganas?',
      hicimos: ['Degustación: un trocito para probar.', 'Mostrar la cajita lista para regalar.'] },
    { letra: 'A', nombre: 'Acción', doodle: 'd-cart', cara: 'feliz', n: 12, ancho: 46,
      que: 'Que compre. Hazlo fácil.', pregunta: '¿Compraron?',
      hicimos: ['“Pídela hoy”: pago en efectivo o Yape.', 'Separar cajitas por WhatsApp.'] },
  ];
  let abierto = -1; // nivel con su información abierta (-1 = ninguno)
  const embudo = $('#embudo');
  embudo.innerHTML = AIDA.map((x, i) => `
    <div class="paso">
      <div class="nivel shape p-3 md:p-4" style="--w:${x.ancho}; --r:26px; --fill:${['#f6f6ea', '#EBEBD8', '#c9cfb8', '#9BA685'][i]}" role="button" tabindex="0" data-i="${i}" aria-expanded="false" aria-controls="info-${i}" aria-label="${x.nombre}: ver qué hacer en este paso">
        <div class="flex items-center gap-2 md:gap-3">
          <span class="font-marker font-bold text-5xl leading-none w-8 text-center">${x.letra}</span>
          <div class="flex-1 min-w-0">
            <p class="font-marker font-bold text-2xl md:text-3xl leading-none truncate">${x.nombre}</p>
            <p class="personas flex flex-wrap gap-0.5 mt-1" aria-hidden="true"></p>
          </div>
          <label class="flex flex-col items-center font-hand text-sm leading-none">
            <input class="num font-marker text-xl" type="number" min="0" max="999" value="${x.n}" data-n="${i}" aria-label="Personas en ${x.nombre}">
            <span class="pct mt-1"></span>
          </label>
        </div>
      </div>
      <div id="info-${i}" class="info tile t-sage p-4 md:p-5 mt-2" style="--r:22px" hidden>
        <div class="flex items-center gap-3">
          <svg class="w-16 h-16 md:w-20 md:h-20 shrink-0 boil" aria-hidden="true"><use href="#d-trufa-${x.cara}" class="doodle"/></svg>
          <div class="flex-1">
            <p class="font-hand text-lg">Paso ${i + 1} de 4 · ${x.letra}</p>
            <h3 class="font-marker font-bold text-3xl md:text-4xl leading-none">${x.nombre}</h3>
            <p class="font-marker text-2xl text-deep">${x.pregunta}</p>
          </div>
        </div>
        <p class="mt-2">${x.que}</p>
        <div class="shape mt-3 p-3" style="--fill:#f6f6ea">
          <b class="font-hand text-lg">Con las trufas (ejemplo):</b>
          <ul class="list-disc pl-5">${x.hicimos.map((h) => `<li>${h}</li>`).join('')}</ul>
        </div>
        <button type="button" class="minimizar btn-sketch mt-3 px-4 py-0.5 font-hand text-lg" style="--fill:#f6f6ea" data-cerrar="${i}">Minimizar ↑</button>
      </div>
    </div>`).join('');

  function pintarAida() {
    const ns = AIDA.map((x) => x.n);
    embudo.querySelectorAll('.nivel').forEach((el, i) => {
      el.classList.toggle('activo', i === abierto);
      el.setAttribute('aria-expanded', i === abierto);
      embudo.querySelector(`#info-${i}`).hidden = i !== abierto;
      // un muñequito por cada 10 personas (mínimo 1 si hay alguien)
      const cuantos = Math.min(12, ns[i] > 0 ? Math.max(1, Math.round(ns[i] / 10)) : 0);
      el.querySelector('.personas').innerHTML = Array.from({ length: cuantos }, () => icon('d-persona', 'w-4 h-4 md:w-5 md:h-5')).join('');
      el.querySelector('.pct').textContent = i === 0 ? 'personas' : `${ns[i - 1] ? Math.round((ns[i] / ns[i - 1]) * 100) : 0}% pasan`;
    });

    const compran = ns[3], ingresos = compran * PRECIO, conv = ns[0] ? Math.round((compran / ns[0]) * 100) : 0;
    const llega = compran >= EQUILIBRIO;
    $('#aida-res').innerHTML = `
      <div class="flex items-center gap-3">
        <svg class="w-16 h-16 shrink-0 boil" aria-hidden="true"><use href="#d-trufa-${llega ? 'feliz' : 'nerviosa'}" class="doodle"/></svg>
        <div>
          <p class="font-hand text-lg">De ${ns[0]} que vieron, compran ${compran} (${conv}%)</p>
          <p class="font-marker font-bold text-4xl leading-none">${compran} × S/ 2.00 = S/ ${ingresos.toFixed(2)}</p>
        </div>
      </div>
      <p class="font-hand text-lg mt-2">${llega
        ? `¡Pasamos el punto de equilibrio (${EQUILIBRIO} trufas)! El marketing también mueve los números.`
        : `Faltan ${EQUILIBRIO - compran} para el punto de equilibrio (${EQUILIBRIO} trufas). ¿Qué paso del embudo mejorarías?`}</p>
      <a href="numeros.html#equilibrio" class="font-hand text-lg underline">Ver el punto de equilibrio →</a>`;
  }

  // Vuelta 3D de 360° mirando a la cámara, en solo 3 cuadros
  function girar(el) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.classList.remove('gira');
    void el.offsetWidth; // reinicia la animación si se toca otra vez
    el.classList.add('gira');
  }
  embudo.addEventListener('animationend', (e) => e.target.classList.remove('gira'));
  const tocarNivel = (el) => {
    const i = +el.dataset.i;
    abierto = abierto === i ? -1 : i;
    girar(el);
    pintarAida();
    if (abierto === i) embudo.querySelector(`#info-${i}`).classList.add('pop');
  };
  embudo.addEventListener('click', (e) => {
    if (e.target.closest('input')) return;
    const cerrar = e.target.closest('[data-cerrar]');
    if (cerrar) {
      const nivel = embudo.querySelector(`.nivel[data-i="${cerrar.dataset.cerrar}"]`);
      abierto = -1; pintarAida(); nivel.focus();
      return;
    }
    const el = e.target.closest('.nivel');
    if (el) tocarNivel(el);
  });
  embudo.addEventListener('keydown', (e) => {
    const el = e.target.closest('.nivel');
    if (el && e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tocarNivel(el); }
  });
  embudo.addEventListener('input', (e) => {
    const i = e.target.dataset.n;
    if (i === undefined) return;
    AIDA[i].n = Math.max(0, Math.min(999, parseInt(e.target.value, 10) || 0));
    pintarAida();
  });
  // Al salir del número: nadie puede pasar más gente de la que llegó
  embudo.addEventListener('focusout', (e) => {
    if (e.target.dataset.n === undefined) return;
    for (let i = 1; i < AIDA.length; i++) AIDA[i].n = Math.min(AIDA[i].n, AIDA[i - 1].n);
    embudo.querySelectorAll('[data-n]').forEach((inp) => { inp.value = AIDA[inp.dataset.n].n; });
    pintarAida();
  });
  pintarAida();

  /* ---------- 4 · Arma tu cartel ---------- */
  // Cada frase trae sus doodles; si escribes la tuya, se usan los de "propia"
  const CARTEL = [
    { id: 'a', letra: 'Atención', destino: '#c-a',
      frases: ['¡Alto! ¿Ya probaste esto?', 'El regalo más rico del salón', 'Trufas que se acaban en el recreo'],
      deco: [['d-megafono', 'd-eye'], ['d-gift', 'd-heart'], ['d-clock', 'd-megafono']], propia: ['d-megafono', 'd-brillo'] },
    { id: 'i', letra: 'Interés', destino: '#c-i',
      frases: ['Hechas a mano con galleta, manjarblanco y pecanas.', 'Bañadas en chocolate, una por una.', 'Receta propia del 5.° B.'],
      deco: [['d-manos', 'd-galleta'], ['d-banomaria', 'd-choco'], ['d-book', 'd-estrella']], propia: ['d-bulb', 'd-pecana'] },
    { id: 'd', letra: 'Deseo', destino: '#c-d',
      frases: ['Cajita de 6 con mensaje para quien tú quieras', 'Pruebas una y vas a querer otra', 'Solo 26 por tanda: cuando se acaban, se acaban'],
      deco: [['d-gift', 'd-heart'], ['d-trufa', 'd-heart'], ['d-clock', 'd-estrella']], propia: ['d-heart', 'd-trufa'] },
    { id: 'acc', letra: 'Acción', destino: '#c-acc',
      frases: ['Pídela hoy por WhatsApp', 'Búscanos en el recreo · S/ 2.00', 'Separa tu cajita con Yape'],
      deco: [['d-celular', 'd-cart'], ['d-moneda', 'd-barrio'], ['d-celular', 'd-moneda']], propia: ['d-cart', 'd-moneda'] },
  ];
  $('#cartel-form').innerHTML = CARTEL.map((c) => `
    <div class="shape p-4" style="--fill:#f6f6ea; --r:18px">
      <p class="font-marker font-bold text-2xl leading-none mb-2">${c.letra}</p>
      <div class="flex flex-wrap gap-2">
        ${c.frases.map((f, j) => `<button class="opcion btn-sketch px-3 py-1 font-hand text-base text-left" style="--fill:#EBEBD8" aria-pressed="${j === 0}" data-c="${c.id}" data-f="${j}">${icon(c.deco[j][0], 'w-6 h-6 shrink-0')} ${f}</button>`).join('')}
      </div>
      <label class="block mt-2 font-hand text-base">o escribe la tuya:
        <input class="letra-input text-base" maxlength="60" data-c="${c.id}" placeholder="Tu frase…">
      </label>
    </div>`).join('');

  // Coloca los dos doodles de cada letra a los lados del cartel
  const ponerDeco = (c, ids) => {
    $(`#deco-${c.id}`).innerHTML = ids.map((id, k) =>
      `<span class="deco-item deco-${c.id}-${k} pop"><svg class="w-full h-full boil" aria-hidden="true"><use href="#${id}" class="doodle"/></svg></span>`).join('');
  };
  const ponerTexto = (c, txt) => { $(c.destino).textContent = txt; };
  CARTEL.forEach((c) => { ponerTexto(c, c.frases[0]); ponerDeco(c, c.deco[0]); });
  $('#cartel-form').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    const c = CARTEL.find((x) => x.id === b.dataset.c);
    b.parentElement.querySelectorAll('[data-f]').forEach((o) => o.setAttribute('aria-pressed', o === b));
    b.closest('.shape').querySelector('.letra-input').value = '';
    ponerTexto(c, c.frases[+b.dataset.f]);
    ponerDeco(c, c.deco[+b.dataset.f]);
  });
  $('#cartel-form').addEventListener('input', (e) => {
    const c = CARTEL.find((x) => x.id === e.target.dataset.c);
    if (!c || !e.target.classList.contains('letra-input')) return;
    const txt = e.target.value.trim();
    e.target.closest('.shape').querySelectorAll('[data-f]').forEach((o) => o.setAttribute('aria-pressed', !txt && o.dataset.f === '0'));
    ponerTexto(c, txt || c.frases[0]);
    const antes = $(`#deco-${c.id}`).dataset.modo;
    const modo = txt ? 'propia' : '0';
    if (antes !== modo) { ponerDeco(c, txt ? c.propia : c.deco[0]); $(`#deco-${c.id}`).dataset.modo = modo; }
  });

  /* ---------- 5 · ¿Qué letra es? ---------- */
  const PASOS = ['Atención', 'Interés', 'Deseo', 'Acción'];
  const QUIZ = [
    ['Un cartel de colores con una trufa gigante dibujada.', 0, 'Lo primero es que te vean.'],
    ['“Cada trufa lleva pecana de verdad y manjarblanco.”', 1, 'Da información para que quieran saber más.'],
    ['“Imagina la cara de tu amiga al abrir la cajita.”', 2, 'Hace sentir las ganas de tenerla.'],
    ['“Escríbenos al WhatsApp y separa la tuya.”', 3, 'Dice qué hacer para comprar.'],
    ['“¡Mira! Trocitos gratis para probar.”', 0, 'Llama la atención de quien pasa.'],
    ['“Paga con Yape y recógela mañana.”', 3, 'Hace fácil el último paso: comprar.'],
  ];
  let qi = 0, qok = 0;
  const quiz = $('#quiz');
  function pintarQuiz() {
    if (qi >= QUIZ.length) {
      const cara = qok === QUIZ.length ? 'feliz' : qok >= 4 ? 'guino' : 'pensando';
      quiz.innerHTML = `
        <div class="text-center py-3">
          <svg class="w-24 h-24 mx-auto boil saltito" aria-hidden="true"><use href="#d-trufa-${cara}" class="doodle"/></svg>
          <p class="font-marker font-bold text-5xl leading-none mt-2">${qok} de ${QUIZ.length}</p>
          <p class="font-hand text-xl mt-1">${qok === QUIZ.length ? '¡Ya piensas como marketero!' : 'Pista: A llama, I informa, D antoja, A cierra la venta.'}</p>
          <button id="quiz-otra" class="btn-sketch mt-4 px-5 py-1 font-marker text-2xl" style="--fill:#EBEBD8">Jugar otra vez</button>
        </div>`;
      $('#quiz-otra').addEventListener('click', () => { qi = 0; qok = 0; pintarQuiz(); });
      return;
    }
    const [frase] = QUIZ[qi];
    quiz.innerHTML = `
      <p class="font-hand text-lg text-olive">Frase ${qi + 1} de ${QUIZ.length}</p>
      <p class="font-marker text-3xl md:text-4xl leading-tight">${frase}</p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
        ${PASOS.map((p, j) => `<button class="resp shape px-3 py-2 font-marker text-2xl" style="--fill:#EBEBD8" data-j="${j}">${p}</button>`).join('')}
      </div>
      <div id="quiz-res" class="mt-4"></div>`;
  }
  quiz.addEventListener('click', (e) => {
    const b = e.target.closest('.resp');
    if (!b || b.disabled) return;
    const [, bien, porque] = QUIZ[qi];
    const ok = +b.dataset.j === bien;
    if (ok) qok++;
    quiz.querySelectorAll('.resp').forEach((r) => {
      r.disabled = true;
      if (+r.dataset.j === bien) r.classList.add('is-right');
      else if (r === b) r.classList.add('is-wrong');
    });
    $('#quiz-res').innerHTML = `
      <div class="flex items-center gap-3 pop">
        <svg class="w-14 h-14 shrink-0" aria-hidden="true"><use href="#d-trufa-${ok ? 'feliz' : 'triste'}" class="doodle"/></svg>
        <p><b class="font-marker text-2xl">${ok ? '¡Bien!' : `Era ${PASOS[bien]}.`}</b> ${porque}</p>
      </div>
      <button id="quiz-sig" class="btn-sketch mt-3 px-5 py-1 font-marker text-2xl" style="--fill:#EBEBD8">${qi < QUIZ.length - 1 ? 'Siguiente →' : 'Ver resultado →'}</button>`;
    $('#quiz-sig').addEventListener('click', () => { qi++; pintarQuiz(); });
  });
  pintarQuiz();
})();
