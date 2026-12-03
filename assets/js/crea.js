/* =========================================================
   Página 7 · Crea y Emprende
   Información general del concurso y de la formalización:
   no reemplaza las bases oficiales ni gob.pe.
   ========================================================= */
(() => {
  const $ = (s) => document.querySelector(s);
  const icon = (id, cls = 'w-8 h-8') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}" class="doodle"/></svg>`;
  const { PAGES, HABILIDADES } = window.EPT;

  /* ---------- Cómo nos preparó EPT ---------- */
  const PREPARO = [
    ['herramientas', 'd-bulb', 'La idea', 'Design Thinking y Lean Canvas'],
    ['camino', 'd-prototipo', 'El prototipo', 'Hicimos y probamos las trufas'],
    ['numeros', 'd-moneda', 'Los números', 'Costos, precio y equilibrio'],
    ['marketing', 'd-megafono', 'La venta', 'Las 4P y AIDA'],
  ];
  $('#preparo').innerHTML = PREPARO.map(([id, d, t, s]) => `
    <a href="${PAGES.find((p) => p.id === id).href}" class="shape p-3 flex flex-col items-center text-center hover:-translate-y-1 transition" style="--fill:#f6f6ea">
      ${icon(d, 'w-12 h-12')}
      <b class="font-marker text-2xl leading-none mt-1">${t}</b>
      <span class="text-sm">${s}</span>
    </a>`).join('');

  /* ---------- Cronómetro del pitch ---------- */
  const TRAMOS = [
    { desde: 0,  hasta: 10, nombre: 'Gancho',          d: 'd-spark',   ej: '¿Te ha pasado que en el recreo se te antoja algo dulce y lo único que hay son galletas de paquete, siempre las mismas?' },
    { desde: 10, hasta: 25, nombre: 'Problema',        d: 'd-diana',   ej: 'En el quiosco los dulces son casi todos iguales, muchos son caros para un estudiante y ninguno sirve como un regalo bonito para un amigo o para mamá.' },
    { desde: 25, hasta: 40, nombre: 'Solución',        d: 'd-bulb',    ej: 'Por eso hacemos trufas de pecana: galleta, manjarblanco y chocolate, hechas a mano. Cuestan dos soles cada una, y en cajita de seis con un mensaje escrito, listas para regalar.' },
    { desde: 40, hasta: 50, nombre: 'Por qué nosotros', d: 'd-manos',  ej: 'En EPT aprendimos a producirlas con higiene, a calcular sus costos y a ponerles un precio justo.' },
    { desde: 50, hasta: 60, nombre: 'Cierre',          d: 'd-megafono', ej: 'Pruébalas hoy en el recreo, y si te gustan, pide tu cajita por WhatsApp. ¡Un dulce hecho por estudiantes, para estudiantes!' },
  ];
  const TOTAL = 60, CIRC = 2 * Math.PI * 52;
  $('#tramos').innerHTML = TRAMOS.map((t, i) => `
    <li class="tramo shape p-3 flex gap-3 items-start" style="--fill:#f6f6ea" data-i="${i}">
      ${icon(t.d, 'w-10 h-10 shrink-0')}
      <div>
        <p class="font-marker font-bold text-2xl leading-none">${t.nombre} <span class="font-hand text-base font-normal opacity-70">${t.desde}–${t.hasta} s</span></p>
        <p class="text-sm mt-0.5">"${t.ej}"</p>
      </div>
    </li>`).join('');

  const prog = $('#anillo-prog'), seg = $('#seg'), btn = $('#crono-btn');
  let transcurrido = 0, inicio = 0, raf = 0, corriendo = false;
  function pintarCrono() {
    const t = Math.min(transcurrido, TOTAL);
    seg.textContent = Math.ceil(TOTAL - t);
    prog.style.strokeDashoffset = CIRC * (1 - t / TOTAL);
    const activo = corriendo || t > 0 ? TRAMOS.findIndex((x) => t >= x.desde && t < x.hasta) : -1;
    document.querySelectorAll('.tramo').forEach((el, i) => el.classList.toggle('activo', i === activo));
  }
  function tick(now) {
    transcurrido = (now - inicio) / 1000;
    if (transcurrido >= TOTAL) {
      transcurrido = TOTAL; corriendo = false; btn.textContent = 'Empezar';
      pintarCrono(); confeti(); window.EPT.toast('¡Tiempo! Un minuto exacto', 'd-clock');
      return;
    }
    pintarCrono();
    raf = requestAnimationFrame(tick);
  }
  btn.addEventListener('click', () => {
    if (corriendo) { corriendo = false; cancelAnimationFrame(raf); btn.textContent = 'Seguir'; return; }
    if (transcurrido >= TOTAL) transcurrido = 0;
    corriendo = true; btn.textContent = 'Pausa';
    inicio = performance.now() - transcurrido * 1000;
    raf = requestAnimationFrame(tick);
  });
  $('#crono-reset').addEventListener('click', () => {
    corriendo = false; cancelAnimationFrame(raf); transcurrido = 0; btn.textContent = 'Empezar'; pintarCrono();
  });
  prog.style.strokeDasharray = CIRC;
  pintarCrono();

  /* ---------- Arma tu pitch ---------- */
  $('#pitch-campos').innerHTML = TRAMOS.map((t, i) => `
    <label class="block">
      <span class="font-marker text-xl">${t.nombre}</span>
      <textarea rows="2" data-campo="${i}" placeholder="${t.ej}" class="w-full mt-1 shape p-2 resize-none bg-transparent focus:outline-none" style="--fill:#f6f6ea"></textarea>
    </label>`).join('');
  const PALABRAS_POR_SEG = 2; // ritmo tranquilo para exponer
  let textoGuion = '';
  function pintarGuion() {
    const partes = TRAMOS.map((t, i) => document.querySelector(`[data-campo="${i}"]`).value.trim() || t.ej);
    textoGuion = partes.join(' ');
    $('#guion').textContent = textoGuion;
    const palabras = textoGuion.split(/\s+/).filter(Boolean).length;
    const s = Math.round(palabras / PALABRAS_POR_SEG);
    $('#duracion').textContent = `≈ ${s} segundos (${palabras} palabras) · ` +
      (s > 70 ? 'muy largo, recorta un poco' : s < 45 ? 'muy corto, cuenta un poco más' : '¡justo para 1 minuto!');
  }
  $('#pitch-campos').addEventListener('input', pintarGuion);
  pintarGuion();

  $('#escuchar').addEventListener('click', () => {
    if (!('speechSynthesis' in window)) { window.EPT.toast('Este navegador no puede leer en voz alta', 'd-alerta'); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(textoGuion);
    u.lang = 'es-PE';
    const voz = speechSynthesis.getVoices().find((v) => v.lang.startsWith('es'));
    if (voz) u.voice = voz;
    speechSynthesis.speak(u);
  });
  $('#copiar-pitch').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(textoGuion); window.EPT.toast('Pitch copiado', 'd-check'); }
    catch { window.EPT.toast('No se pudo copiar en este navegador', 'd-alerta'); }
  });

  /* ---------- Camino de formalización ---------- */
  const RUTA = [
    { d: 'd-boleta', t: 'Sacar el RUC en SUNAT', txt: 'El RUC es el número que identifica al negocio. Un menor de edad necesita que un adulto (padre, madre o apoderado) haga el trámite o lo represente.' },
    { d: 'd-moneda', t: 'Elegir un régimen: el Nuevo RUS', txt: 'Es el régimen más simple para negocios pequeños: se paga una cuota fija al mes según cuánto se vende.' },
    { d: 'd-celular', t: 'Dar comprobantes de pago', txt: 'Con RUC se entregan boletas al cliente; hoy muchas se emiten de forma electrónica.' },
    { d: 'd-sello', t: 'Registrar la marca en INDECOPI', txt: 'Protege el nombre y el logo para que nadie más los use. Es opcional, pero útil si la marca crece.' },
    { d: 'd-casa', t: 'Permisos para vender alimentos', txt: 'Para vender comida al público se piden condiciones de higiene y, si hay local, la licencia de la municipalidad.' },
  ];
  $('#ruta').innerHTML = RUTA.map((r, i) => `
    <li class="parada relative">
      <span class="absolute -left-[42px] top-2 w-8 h-8 rounded-full bg-deep text-card font-marker text-xl flex items-center justify-center">${i + 1}</span>
      <button class="shape w-full text-left p-3 flex items-center gap-3" style="--fill:#f6f6ea" aria-expanded="false" aria-controls="ruta-${i}">
        ${icon(r.d, 'w-10 h-10 shrink-0')}
        <span class="font-marker font-bold text-2xl leading-none flex-1">${r.t}</span>
        <span class="font-hand text-lg" aria-hidden="true">ver</span>
      </button>
      <p id="ruta-${i}" class="px-3 pt-2" hidden>${r.txt}</p>
    </li>`).join('');
  $('#ruta').addEventListener('click', (e) => {
    const b = e.target.closest('button[aria-expanded]');
    if (!b) return;
    const abrir = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', abrir);
    b.lastElementChild.textContent = abrir ? 'cerrar' : 'ver';
    document.getElementById(b.getAttribute('aria-controls')).hidden = !abrir;
  });

  /* ---------- Final: mochila y diploma ---------- */
  const sellos = new Set(JSON.parse(localStorage.getItem('ept-sellos') || '[]'));
  const ganadas = PAGES.filter((p) => sellos.has(p.id)).flatMap((p) => HABILIDADES[p.id] || []);
  const total = Object.values(HABILIDADES).flat().length;
  const faltan = PAGES.filter((p) => !sellos.has(p.id));
  $('#mochila-cuenta').textContent = `Tu mochila: ${ganadas.length} de ${total} habilidades`;
  $('#mochila-falta').innerHTML = faltan.length
    ? 'Te faltó visitar: ' + faltan.map((p) => `<a class="underline" href="${p.href}">${p.title}</a>`).join(', ') + '.'
    : '¡Visitaste las 7 paradas! Tu mochila está llena.';
  $('#dip-habilidades').innerHTML = ganadas.map((h) => `<li class="habilidad ganada shape px-2 py-0.5 font-hand text-sm" style="--r:999px">${h}</li>`).join('');

  const nombre = $('#nombre');
  const pintarNombre = () => { $('#dip-nombre').textContent = nombre.value.trim() || 'Visitante'; };
  nombre.addEventListener('input', pintarNombre);
  pintarNombre();

  $('#imprimir').addEventListener('click', () => window.print());
  $('#celebrar').addEventListener('click', () => {
    confeti();
    window.EPT.toast(`¡Felicidades, ${nombre.value.trim() || 'visitante'}!`, 'd-trophy');
  });

  /* ---------- Confeti (canvas propio, liviano) ---------- */
  const lienzo = $('#confeti'), ctx = lienzo.getContext('2d');
  const COLORES = ['#455230', '#637545', '#9BA685', '#c9cfb8', '#1f2416'];
  let piezas = [], confetiRaf = 0;
  function confeti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lienzo.width = innerWidth; lienzo.height = innerHeight;
    for (let i = 0; i < 120; i++) {
      piezas.push({ x: Math.random() * lienzo.width, y: -20 - Math.random() * lienzo.height * .5,
        vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 3, r: Math.random() * Math.PI,
        vr: (Math.random() - .5) * .3, w: 6 + Math.random() * 6, c: COLORES[i % COLORES.length] });
    }
    if (!confetiRaf) confetiRaf = requestAnimationFrame(caer);
  }
  function caer() {
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    piezas = piezas.filter((p) => p.y < lienzo.height + 20);
    piezas.forEach((p) => {
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2);
      ctx.restore();
    });
    confetiRaf = piezas.length ? requestAnimationFrame(caer) : 0;
  }

  // Si se visitaron las 7 páginas, una celebración al llegar al final
  if (!faltan.length) {
    const obs = new IntersectionObserver((ent) => {
      if (ent[0].isIntersecting) { confeti(); obs.disconnect(); }
    }, { threshold: .4 });
    obs.observe($('#final'));
  }
})();
