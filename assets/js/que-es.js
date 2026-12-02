/* =========================================================
   Página 1 · Del taller al emprendimiento
   Para editar textos, cambia los datos de abajo.
   ========================================================= */
(() => {
  const $ = (s) => document.querySelector(s);

  /* ---------- Mitos vs. realidad ---------- */
  const MITOS = [
    ['“EPT es solo manualidades.”', 'Las manualidades son el inicio. Después vienen los costos, el diseño, el plan de negocio y las ventas.'],
    ['“Solo sirve si vas a tener un negocio.”', 'Organizarte, calcular, presentar ideas y trabajar en equipo sirve en cualquier trabajo.'],
    ['“Emprender es para adultos con dinero.”', 'Con un PMV pruebas una idea gastando poco. Nosotros empezamos con galletas y manjarblanco.'],
    ['“Si el producto es bueno, se vende solo.”', 'Si nadie lo conoce, nadie lo compra. Por eso aprendimos marketing: las 4P y AIDA.'],
  ];
  $('#mitos-grid').innerHTML = MITOS.map(([mito, real], i) => `
    <button class="flip" aria-label="Mito: ${mito} Realidad: ${real}">
      <div class="flip-in">
        <div class="flip-face shape" style="--fill:#f6f6ea; --r:22px">
          <span class="font-hand text-lg text-olive">Mito ${i + 1} ✗</span>
          <span class="font-marker text-3xl leading-tight">${mito}</span>
          <small class="font-hand text-base mt-2 opacity-70">toca para ver la realidad</small>
        </div>
        <div class="flip-face flip-back shape" style="--fill:#637545; --r:22px; color:#f6f6ea">
          <span class="font-hand text-lg opacity-80">Realidad ✓</span>
          <span class="text-[1.1rem] leading-snug">${real}</span>
        </div>
      </div>
    </button>`).join('');
  document.querySelectorAll('.flip').forEach((b) => b.addEventListener('click', () => b.classList.toggle('is-on')));

  /* ---------- EPT en la vida real ---------- */
  const DIARIA = [
    ['Organizar un cumpleaños con poco dinero', 'Presupuesto y costos', '1.er año'],
    ['Cocinar o usar herramientas sin accidentes', 'Seguridad e higiene', '1.er año'],
    ['Un problema en casa o en el barrio', 'Design Thinking', '2.do año'],
    ['Vender algo que ya no usas', 'AIDA y ficha de producto', '4.to año'],
  ];
  const TRABAJO = [
    ['Presentar un informe o un avance', 'Word, Excel y presentaciones', '2.do año'],
    ['Trabajar en equipo sin pelear', 'Roles y liderazgo', '3.er año'],
    ['Proponer una mejora en la empresa', 'Lean Canvas y PMV', '3.er año'],
    ['Una entrevista de trabajo', 'Elevator pitch', '4.to año'],
  ];
  const fila = ([sit, hab, anio], oscuro) => `
    <li class="shape p-3 grid grid-cols-[1fr_auto] gap-x-3 items-center" style="--fill:${oscuro ? '#637545' : '#f6f6ea'}">
      <span>${sit}</span>
      <span class="font-hand text-sm opacity-75 row-span-2 text-right">${anio}</span>
      <span class="font-marker text-xl leading-tight">→ ${hab}</span>
    </li>`;
  $('#vida-diaria').innerHTML = DIARIA.map((f) => fila(f, false)).join('');
  $('#vida-trabajo').innerHTML = TRABAJO.map((f) => fila(f, true)).join('');

  /* ---------- Quiz "¿Qué harías?" ---------- */
  const QUIZ = [
    {
      caso: 'Tu tía quiere vender tortas, pero no sabe cuánto cobrar.',
      opciones: ['Cobrar lo mismo que la vecina', 'Sumar ingredientes y gastos, y calcular desde cuántas tortas gana', 'Ponerle un precio alto por si acaso'],
      bien: 1, herramienta: 'Costos y punto de equilibrio', anio: '1.er año',
      porque: 'Saber cuánto cuesta hacer algo es la base para ponerle un precio que no haga perder dinero.',
    },
    {
      caso: 'En el colegio, los tachos de basura siempre se llenan antes del recreo.',
      opciones: ['Quejarse en el grupo del salón', 'Comprar más tachos sin preguntar nada', 'Preguntar a los alumnos por qué pasa y probar una solución'],
      bien: 2, herramienta: 'Design Thinking', anio: '2.do año',
      porque: 'Primero se entiende a las personas (empatizar) y luego se prueba una solución pequeña.',
    },
    {
      caso: 'Tu grupo de trabajo no se pone de acuerdo y nadie avanza.',
      opciones: ['Repartir roles según lo que cada uno hace mejor', 'Hacer todo tú solo', 'Esperar a que alguien decida'],
      bien: 0, herramienta: 'Roles y liderazgo', anio: '3.er año',
      porque: 'Como en una empresa: gerente, producción, finanzas y marketing. Cada uno sabe qué le toca.',
    },
    {
      caso: 'En una entrevista te dicen: “Háblame de ti en un minuto”.',
      opciones: ['Contar tu vida desde que naciste', 'Decir quién eres, qué sabes hacer y qué puedes aportar', 'Quedarte callado'],
      bien: 1, herramienta: 'Elevator pitch', anio: '4.to año',
      porque: 'Un pitch ordena la idea en poco tiempo: quién soy, qué ofrezco y por qué yo.',
    },
  ];
  let q = 0, aciertos = 0;
  const box = $('#quiz-box');

  function pintarQuiz() {
    if (q >= QUIZ.length) {
      box.innerHTML = `
        <div class="text-center py-4">
          <svg class="w-20 h-20 mx-auto boil" aria-hidden="true"><use href="#d-trophy" class="doodle"/></svg>
          <p class="font-marker font-bold text-5xl leading-none mt-2">${aciertos} de ${QUIZ.length}</p>
          <p class="font-hand text-xl mt-2">herramientas de EPT que usarías en la vida real.</p>
          <button id="quiz-otra" class="btn-sketch mt-5 px-5 py-1 font-marker text-2xl" style="--fill:#EBEBD8">Jugar otra vez</button>
        </div>`;
      $('#quiz-otra').addEventListener('click', () => { q = 0; aciertos = 0; pintarQuiz(); });
      return;
    }
    const it = QUIZ[q];
    box.innerHTML = `
      <p class="font-hand text-lg text-olive">Situación ${q + 1} de ${QUIZ.length}</p>
      <p class="font-marker text-3xl md:text-4xl leading-tight">${it.caso}</p>
      <div class="mt-4 grid gap-2.5">
        ${it.opciones.map((o, i) => `<button class="opt shape text-left px-4 py-3" style="--fill:#EBEBD8" data-i="${i}">${o}</button>`).join('')}
      </div>
      <div id="quiz-res" class="mt-4"></div>`;
    box.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => responder(+b.dataset.i)));
  }

  function responder(i) {
    const it = QUIZ[q];
    const ok = i === it.bien;
    if (ok) aciertos++;
    box.querySelectorAll('.opt').forEach((b) => {
      b.disabled = true;
      if (+b.dataset.i === it.bien) b.classList.add('is-right');
      else if (+b.dataset.i === i) b.classList.add('is-wrong');
    });
    $('#quiz-res').innerHTML = `
      <div class="shape p-4 pop" style="--fill:#637545; color:#f6f6ea">
        <p class="font-hand text-lg">${ok ? '¡Bien! Usaste:' : 'Mejor opción, porque usa:'}</p>
        <p class="font-marker text-3xl leading-none">${it.herramienta} <span class="font-hand text-lg opacity-80">· ${it.anio}</span></p>
        <p class="mt-1">${it.porque}</p>
      </div>
      <button id="quiz-sig" class="btn-sketch mt-4 px-5 py-1 font-marker text-2xl" style="--fill:#EBEBD8">${q < QUIZ.length - 1 ? 'Siguiente situación →' : 'Ver resultado →'}</button>`;
    $('#quiz-sig').addEventListener('click', () => { q++; pintarQuiz(); });
  }
  pintarQuiz();

  /* ---------- Integrantes: botón que muestra solo los nombres ---------- */
  const btn = $('#btn-integrantes'), lista = $('#lista-integrantes');
  btn.addEventListener('click', () => {
    const abrir = lista.hidden;
    lista.hidden = !abrir;
    btn.setAttribute('aria-expanded', abrir);
    btn.textContent = abrir ? 'Integrantes ↑' : 'Integrantes ↓';
    if (abrir) lista.classList.add('pop');
  });
})();
