/* =========================================================
   EPT 5.° B · Script compartido
   - Inyecta los filtros Squigglevision y la biblioteca de doodles.
   - Lista de páginas + navegación anterior / menú / siguiente.
   - "Elige tu proyecto" (hilo conductor) y "Pasaporte EPT" (sellos).
   Uso en cada página:  <body data-page="camino"> … <script src="assets/js/ept.js"></script>
   ========================================================= */
(() => {
  /* ---------- Páginas del sitio (orden = orden de recorrido) ---------- */
  const PAGES = [
    { id: 'que-es',       title: 'Del taller al emprendimiento', href: 'que-es.html' },
    { id: 'camino',       title: 'El camino de 4 años',     href: 'camino.html' },
    { id: 'herramientas', title: 'Caja de herramientas',    href: 'herramientas.html' },
    { id: 'numeros',      title: 'Los números del negocio', href: 'numeros.html' },
    { id: 'marketing',    title: 'Marketing: 4P y AIDA',    href: 'marketing.html' },
    { id: 'vitrina',      title: 'Vitrina virtual',         href: 'vitrina.html' },
    { id: 'crea',         title: 'Crea y Emprende',         href: 'crea-y-emprende.html' },
  ];
  // Páginas ya construidas; las demás muestran "en construcción"
  const READY = new Set(['que-es', 'camino', 'herramientas', 'numeros', 'marketing', 'vitrina', 'crea']);

  /* ---------- Proyectos para "Elige tu proyecto" ---------- */
  const PROYECTOS = {
    trufa: { nombre: 'Trufas de pecana', doodle: 'd-trufa', real: true },
  };

  /* ---------- Filtros + doodles (viewBox 0 0 64 64, trazo de marcador) ---------- */
  const SQ = [2, 9, 17, 28, 41].map((seed, i) =>
    `<filter id="sq${i}"><feTurbulence baseFrequency="0.025" numOctaves="3" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>`
  ).join('');

  const SYMBOLS = {
    'd-bulb': '<path d="M32 6C18 6 12 16 12 26c0 9 7 14 9 20h22c2-6 9-11 9-20C52 16 46 6 32 6z" fill="#EBEBD8"/><path d="M26 46V36l3-4 3 4 3-4 3 4v10M22 51h20M23 56h18M27 61h10"/><path d="M20 22c1-5 5-9 10-10" stroke="#9BA685"/>',
    'd-gear': '<circle cx="32" cy="32" r="14" fill="#9BA685"/><circle cx="32" cy="32" r="5"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M51 13l-6 6M19 45l-6 6" stroke-width="5"/>',
    'd-book': '<rect x="14" y="8" width="38" height="50" rx="4" fill="#EBEBD8"/><path d="M10 16h8M10 26h8M10 36h8M10 46h8M24 22h20M24 30h20M24 38h12"/>',
    'd-student': '<path d="M14 62c0-12 8-18 18-18s18 6 18 18" fill="#9BA685"/><circle cx="32" cy="32" r="12" fill="#EBEBD8"/><path d="M27 35c3 3 7 3 10 0M28 29v1M36 29v1"/><path d="M12 18l20-9 20 9-20 9z" fill="#455230"/><path d="M52 18v10"/>',
    'd-pencil': '<path d="M10 54l5-15 33-33 10 10-33 33z" fill="#9BA685"/><path d="M15 39l10 10M42 12l10 10"/>',
    'd-eye': '<path d="M4 32C16 14 48 14 60 32 48 50 16 50 4 32z" fill="#f6f6ea"/><circle cx="32" cy="32" r="8" fill="#455230"/>',
    'd-heart': '<path d="M32 56C10 40 6 28 10 18s18-10 22 2c4-12 18-12 22-2s0 22-22 38z" fill="#9BA685"/>',
    'd-cart': '<path d="M4 10h10l8 32h30l6-22H18" fill="#f6f6ea"/><circle cx="26" cy="52" r="5"/><circle cx="48" cy="52" r="5"/>',
    'd-trophy': '<path d="M18 8h28v14c0 10-6 18-14 18s-14-8-14-18z" fill="#9BA685"/><path d="M18 14H8c0 10 5 14 10 14M46 14h10c0 10-5 14-10 14M32 40v10M22 58h20l-3-8H25z"/>',
    'd-spark': '<path d="M32 6v14M32 44v14M6 32h14M44 32h14M14 14l8 8M42 42l8 8M50 14l-8 8M22 42l-8 8"/>',
    'd-arrow': '<path d="M4 40C30 6 64 4 92 22M80 12l12 10-14 6"/>',
    'd-clock': '<circle cx="32" cy="32" r="24" fill="#f6f6ea"/><path d="M32 16v16l10 7"/>',
    'd-gift': '<path d="M10 28h44v28H10z" fill="#f6f6ea"/><path d="M6 18h52v10H6z" fill="#9BA685"/><path d="M32 18v38M32 18c-6-12-20-10-14 0M32 18c6-12 20-10 14 0"/>',
    'd-check': '<path d="M12 34l12 12 28-28" stroke-width="5"/>',
    // --- Trufas de pecana ---
    'd-trufa': '<path d="M12 36h40l-6 22H18z" fill="#f6f6ea"/><path d="M19 36l3 22M27 36l1 22M37 36l-1 22M45 36l-3 22"/><circle cx="32" cy="28" r="16" fill="#455230"/><path d="M24 20c3-2 6-2 8 0M34 24c3-1 5 0 7 2M23 30c2 2 5 2 7 1" stroke="#9BA685" stroke-width="3"/>',
    'd-galleta': '<circle cx="32" cy="32" r="24" fill="#EBEBD8"/><path d="M14 22c2 2 4 2 6 0M44 18c2 2 4 2 6 0"/><circle cx="25" cy="28" r="2" fill="#1f2416"/><circle cx="38" cy="26" r="2" fill="#1f2416"/><circle cx="32" cy="40" r="2" fill="#1f2416"/><circle cx="42" cy="40" r="2" fill="#1f2416"/><circle cx="22" cy="40" r="2" fill="#1f2416"/>',
    'd-manjar': '<path d="M16 10h32v8H16z" fill="#637545"/><path d="M18 18h28v38a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z" fill="#f6f6ea"/><path d="M18 30h28v14H18z" fill="#9BA685"/><path d="M24 37h16"/>',
    'd-choco': '<rect x="10" y="10" width="44" height="44" rx="4" fill="#455230"/><path d="M10 25h44M10 40h44M25 10v44M40 10v44" stroke="#9BA685"/><path d="M40 54l14-14v14z" fill="#f6f6ea"/>',
    'd-pecana': '<path d="M32 8c12 0 18 10 18 24S44 56 32 56 14 46 14 32 20 8 32 8z" fill="#9BA685"/><path d="M32 10v44M22 20c4 2 6 6 6 10M42 20c-4 2-6 6-6 10M22 44c4-2 6-6 6-10M42 44c-4-2-6-6-6-10"/>',
    'd-pirotin': '<path d="M8 28h48l-7 26H15z" fill="#f6f6ea"/><path d="M16 28l4 26M24 28l2 26M32 28v26M40 28l-2 26M48 28l-4 26"/><path d="M8 28c4-4 8-4 12 0s8-4 12 0 8-4 12 0 8-4 12 0"/>',
    'd-banomaria': '<path d="M14 18h36c0 10-8 16-18 16S14 28 14 18z" fill="#455230"/><path d="M6 30h52v18a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8z" fill="#9BA685"/><path d="M2 36h4M58 36h4M24 12c-3-3 3-5 0-8M34 12c-3-3 3-5 0-8M44 12c-3-3 3-5 0-8"/><path d="M12 44c4-3 8 3 12 0s8 3 12 0 8 3 12 0" stroke="#f6f6ea"/>',
    'd-manos': '<path d="M18 58V32c0-3 5-3 5 0V16c0-3 5-3 5 0v12V12c0-3 5-3 5 0v16V16c0-3 5-3 5 0v20l4-6c2-3 6-1 5 2l-6 14c-3 7-8 12-16 12z" fill="#f6f6ea"/><circle cx="50" cy="12" r="5"/><circle cx="56" cy="24" r="3"/><circle cx="10" cy="20" r="4"/>',
    'd-bolita': '<circle cx="32" cy="34" r="20" fill="#9BA685"/><path d="M22 26c2-4 6-6 10-6"/><path d="M6 58h52"/>',
    'd-bowl': '<path d="M6 30h52c0 14-12 24-26 24S6 44 6 30z" fill="#f6f6ea"/><path d="M38 30L54 6" stroke-width="4"/><path d="M14 30c4-6 10-8 16-6 6 2 10 2 16-2" fill="#9BA685"/>',
    'd-cuchillo': '<path d="M6 44l34-34c6 6 6 14 0 20L22 48z" fill="#f6f6ea"/><path d="M22 48l-6 6c-3 3-8-2-5-5l6-6" fill="#637545"/><circle cx="54" cy="50" r="3" fill="#9BA685"/><circle cx="46" cy="56" r="3" fill="#9BA685"/>',
    // --- Herramientas ---
    'd-diana': '<circle cx="30" cy="34" r="24" fill="#f6f6ea"/><circle cx="30" cy="34" r="15" fill="#9BA685"/><circle cx="30" cy="34" r="6" fill="#f6f6ea"/><path d="M30 34L56 8M48 6l8 2 2 8"/>',
    'd-cabeza': '<path d="M20 60V48C13 44 10 37 10 29 10 16 20 6 33 6c12 0 21 9 21 20 0 4-1 7-3 10l5 8-6 2v6c0 3-2 5-5 5h-6v3" fill="#f6f6ea"/><path d="M26 22c3-4 9-5 13-1M30 30c2 2 5 2 7 0" stroke="#9BA685"/>',
    'd-prototipo': '<path d="M8 40l24-12 24 12-24 12z" fill="#9BA685"/><path d="M8 40v8l24 12 24-12v-8M32 52v8"/><path d="M20 24l12-14 12 14" stroke-dasharray="3 4"/>',
    'd-malla': '<rect x="6" y="6" width="52" height="52" rx="4" fill="#f6f6ea"/><path d="M32 6v52M6 32h52"/><path d="M14 16l4 4 6-8M40 18h10M45 13v10M16 44h0M44 40v6M44 50v1"/><path d="M12 44c2-3 6-3 8 0"/>',
    // --- Lugares ---
    'd-casa': '<path d="M14 28v28h36V28" fill="#f6f6ea"/><path d="M6 32L32 10l26 22"/><path d="M27 56V42h10v14" fill="#9BA685"/><rect x="18" y="34" width="8" height="8" fill="#9BA685"/><path d="M44 19v-9h6v14"/>',
    'd-maletin': '<rect x="6" y="20" width="52" height="34" rx="5" fill="#9BA685"/><path d="M24 20v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6M6 34h52"/><rect x="28" y="30" width="8" height="8" fill="#f6f6ea"/>',
    'd-barrio': '<path d="M4 34l12-10 12 10v22H4z" fill="#f6f6ea"/><path d="M28 30l14-12 14 12v26H28z" fill="#9BA685"/><path d="M12 56v-8h8v8M38 56V46h8v10M2 57h60M58 49v8"/><circle cx="58" cy="44" r="5" fill="#637545"/>',
    'd-sello': '<circle cx="32" cy="32" r="26"/><circle cx="32" cy="32" r="20" stroke-dasharray="3 4"/><path d="M22 33l7 7 14-15" stroke-width="4"/>',
    // --- Números ---
    'd-moneda': '<circle cx="32" cy="32" r="24" fill="#9BA685"/><circle cx="32" cy="32" r="17"/><path d="M37 24c-2-2-9-3-10 1s10 4 10 9-8 5-11 2M32 19v4M32 41v4"/>',
    'd-megafono': '<path d="M6 26h10l28-15v42L16 38H6z" fill="#9BA685"/><path d="M16 38l4 17h8l-3-15M51 24c4 4 4 12 0 16M57 17c8 8 8 22 0 30"/>',
    'd-persona': '<circle cx="32" cy="17" r="10" fill="#f6f6ea"/><path d="M14 60c0-17 8-27 18-27s18 10 18 27z" fill="#9BA685"/>',
    'd-brillo': '<path d="M32 4c3 17 11 25 28 28-17 3-25 11-28 28-3-17-11-25-28-28 17-3 25-11 28-28z" fill="#9BA685"/>',
    'd-celular': '<rect x="17" y="4" width="30" height="56" rx="6" fill="#f6f6ea"/><path d="M27 10h10M30 53h4"/><path d="M23 18h18v26H23z" fill="#9BA685"/><path d="M27 26h10M27 32h7"/>',
    'd-estrella': '<path d="M32 5l7 16 17 2-13 11 4 17-15-9-15 9 4-17L8 23l17-2z" fill="#9BA685"/>',
    'd-tienda': '<path d="M8 28h48v30H8z" fill="#f6f6ea"/><path d="M4 16h56l-4 12H8z" fill="#9BA685"/><path d="M14 16l-2 12M24 16l-1 12M34 16v12M44 16l1 12M54 16l2 12M6 16l6-10h40l6 10"/><path d="M14 36h14v22H14z" fill="#9BA685"/><rect x="34" y="36" width="16" height="12" fill="#EBEBD8"/>',
    'd-reinicio': '<path d="M50 22A21 21 0 1 0 53 36" stroke-width="5"/><path d="M52 8v15H37" stroke-width="5"/>',
    'd-chat':'<path d="M8 10h44a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H28L14 56V44H8a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6z" fill="#f6f6ea"/><path d="M14 22h32M14 31h20"/>',
    'd-micro': '<rect x="22" y="4" width="20" height="32" rx="10" fill="#9BA685"/><path d="M14 28c0 11 8 17 18 17s18-6 18-17M32 45v11M22 58h20M27 14h5M27 21h5"/>',
    'd-diploma': '<rect x="6" y="10" width="52" height="38" rx="3" fill="#f6f6ea"/><path d="M14 20h36M14 28h26M14 36h16"/><path d="M41 51l-3 10 8-4 8 4-3-10" fill="#637545"/><circle cx="46" cy="44" r="8" fill="#9BA685"/>',
    'd-alerta': '<path d="M32 6l28 50H4z" fill="#9BA685"/><path d="M32 24v15M32 47v1" stroke-width="5"/>',
    'd-cara-feliz': '<circle cx="32" cy="32" r="26" fill="#f6f6ea"/><path d="M21 28q3.5-4 7 0M36 28q3.5-4 7 0M20 38q12 12 24 0"/>',
    'd-cara-triste': '<circle cx="32" cy="32" r="26" fill="#EBEBD8"/><circle cx="24" cy="28" r="2.6" fill="#1f2416"/><circle cx="40" cy="28" r="2.6" fill="#1f2416"/><path d="M22 46q10-9 20 0M18 20l8-2M46 20l-8-2"/>',
    'd-boleta': '<path d="M14 6h36v52l-6-4-6 4-6-4-6 4-6-4-6 4z" fill="#f6f6ea"/><path d="M21 16h22M21 24h16M21 32h22M21 40h10M37 40h6"/>',
  };

  /* ---------- Trufas con expresiones (para darle vida a las páginas) ---------- */
  const TRUFA_CUERPO = '<path d="M12 40h40l-6 20H18z" fill="#f6f6ea"/><path d="M19 40l3 20M27 40l1 20M37 40l-1 20M45 40l-3 20"/><circle cx="32" cy="31" r="19" fill="#455230"/><path d="M22 18c3-2 6-2 8 0M35 15c3-1 5 0 7 2" stroke="#9BA685" stroke-width="3"/>';
  const C = 'stroke="#f6f6ea"';
  const CARAS = {
    feliz:    `<path d="M23 30q2.5-3 5 0M36 30q2.5-3 5 0" ${C}/><path d="M25 36q7 7 14 0" ${C}/><circle cx="21" cy="36" r="2" fill="#9BA685" stroke="none"/><circle cx="43" cy="36" r="2" fill="#9BA685" stroke="none"/>`,
    triste:   `<circle cx="25" cy="30" r="2" fill="#f6f6ea" stroke="none"/><circle cx="39" cy="30" r="2" fill="#f6f6ea" stroke="none"/><path d="M22 25l5-2M42 25l-5-2M26 41q6-5 12 0" ${C}/><path d="M24 34q-2 4 0 5q2-1 0-5z" fill="#9BA685" stroke="#9BA685" stroke-width="1.5"/>`,
    sorpresa: `<circle cx="25" cy="29" r="3.5" ${C}/><circle cx="39" cy="29" r="3.5" ${C}/><circle cx="32" cy="39" r="3.5" fill="#f6f6ea" stroke="none"/><path d="M21 22l6-1M43 22l-6-1" ${C}/>`,
    pensando: `<circle cx="27" cy="28" r="2" fill="#f6f6ea" stroke="none"/><circle cx="41" cy="28" r="2" fill="#f6f6ea" stroke="none"/><path d="M36 22q4-3 8 0M27 39q5-2 10 0" ${C}/><path d="M53 8q4-3 7 0t-3 5v2M57 19v1" stroke-width="2.5"/>`,
    guino:    `<path d="M22 30h6" ${C}/><circle cx="39" cy="29" r="2.2" fill="#f6f6ea" stroke="none"/><path d="M25 36q7 7 14 0M38 24l5-2" ${C}/>`,
    nerviosa: `<circle cx="25" cy="29" r="2" fill="#f6f6ea" stroke="none"/><circle cx="39" cy="29" r="2" fill="#f6f6ea" stroke="none"/><path d="M24 39l3-2 3 2 3-2 3 2 3-2" ${C}/><path d="M50 18q-3 5 0 7q3-2 0-7z" fill="#f6f6ea" stroke-width="1.5"/>`,
  };
  Object.entries(CARAS).forEach(([cara, ojosBoca]) => { SYMBOLS['d-trufa-' + cara] = TRUFA_CUERPO + ojosBoca; });

  const defs = document.createElement('div');
  defs.innerHTML =
    `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${SQ}` +
    Object.entries(SYMBOLS).map(([id, body]) => `<symbol id="${id}" viewBox="0 0 ${id === 'd-arrow' ? '100 50' : '64 64'}" fill="none">${body}</symbol>`).join('') +
    `</defs></svg>`;
  document.body.prepend(defs.firstChild);

  /* ---------- Aviso flotante ---------- */
  const toast = document.createElement('div');
  toast.className = 'toast shape px-4 py-2 font-hand text-lg text-ink';
  toast.setAttribute('role', 'status');
  document.body.append(toast);
  let toastTimer;
  // msg es texto propio del sitio; icon es el id de un doodle (opcional)
  function showToast(msg, icon) {
    toast.innerHTML = (icon ? `<svg class="w-7 h-7 inline-block align-middle mr-1.5" aria-hidden="true"><use href="#${icon}" class="doodle"/></svg>` : '') + msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2400);
  }

  /* ---------- Habilidades que se ganan al visitar cada página ---------- */
  const HABILIDADES = {
    'que-es':       ['Pensar como emprendedor', 'Trabajo en equipo'],
    camino:         ['Higiene y seguridad', 'Seguir un proceso'],
    herramientas:   ['Design Thinking', 'Empatía con el cliente', 'Lean Canvas'],
    numeros:        ['Calcular costos', 'Poner precio', 'Punto de equilibrio'],
    marketing:      ['Las 4P', 'AIDA', 'Persuadir'],
    vitrina:        ['Ficha de producto', 'Atención al cliente'],
    crea:           ['Elevator pitch', 'Formalizar un negocio'],
  };
  const visitadas = new Set(JSON.parse(localStorage.getItem('ept-sellos') || '[]'));

  /* ---------- Menú: orden de visita ---------- */
  const siguiente = PAGES.find((p) => !visitadas.has(p.id));
  document.querySelectorAll('.bento a[data-goto]').forEach((a) => {
    const [id, ancla] = a.dataset.goto.split('#');
    const n = PAGES.findIndex((p) => p.id === id) + 1;
    if (!n || a.hasAttribute('data-mochila')) return;
    const b = document.createElement('span');
    b.className = 'orden' + (!ancla && siguiente && siguiente.id === id ? ' es-siguiente' : '');
    b.textContent = ancla ? `parte del ${n}` : n;
    b.setAttribute('aria-label', ancla ? `Parte de la parada ${n}` : `Parada ${n} de ${PAGES.length}`);
    a.prepend(b);
    a.classList.add('con-orden');
  });

  /* ---------- Menú: mochila de habilidades (bloque de la personita) ---------- */
  const mochila = document.querySelector('[data-mochila]');
  if (mochila) {
    const todas = PAGES.flatMap((p) => HABILIDADES[p.id].map((h) => ({ h, pagina: p.id })));
    const ganadas = todas.filter((x) => visitadas.has(x.pagina)).length;
    const nube = mochila.querySelector('.nube');
    const chips = todas.map((x, i) => {
      const ok = visitadas.has(x.pagina);
      const rot = ((i * 37) % 9) - 4;
      return `<span class="habilidad shape floaty ${ok ? 'ganada' : ''}" style="--r:999px; --rot:${rot}deg; animation-delay:${(i % 6) * 0.4}s"
        title="${ok ? 'Ganada' : 'Se gana en: ' + PAGES.find((p) => p.id === x.pagina).title}">${ok ? '' : '? '}${x.h}</span>`;
    });
    const mitad = Math.ceil(chips.length / 2);
    nube.innerHTML = chips.slice(0, mitad).join('') +
      `<span class="basis-full flex justify-center my-1"><svg class="boil w-28 h-28 md:w-36 md:h-36" aria-hidden="true"><use href="#d-student" class="doodle"/></svg></span>` +
      chips.slice(mitad).join('');
    mochila.querySelector('.cuenta').textContent = `${ganadas} de ${todas.length} habilidades`;
    mochila.querySelector('.sigue').textContent = siguiente ? `Siguiente parada: ${siguiente.title} →` : '¡Recorrido completo!';
    mochila.dataset.goto = (siguiente || PAGES[0]).id;
  }

  /* ---------- Enlaces a páginas aún no construidas ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-goto]');
    if (!a) return;
    const page = PAGES.find((p) => p.id === a.dataset.goto.split('#')[0]);
    if (!page || !READY.has(page.id)) {
      e.preventDefault();
      showToast('Esta página está en construcción', 'd-pencil');
    }
  });
  document.querySelectorAll('a[data-goto]').forEach((a) => {
    const [id, ancla] = a.dataset.goto.split('#');
    const page = PAGES.find((p) => p.id === id);
    if (page) a.href = page.href + (ancla ? '#' + ancla : '');
  });

  /* ---------- Pasaporte EPT (sellos) ---------- */
  const SELLOS_KEY = 'ept-sellos';
  const sellos = new Set(JSON.parse(localStorage.getItem(SELLOS_KEY) || '[]'));
  const current = document.body.dataset.page;
  if (current && PAGES.some((p) => p.id === current)) {
    const primeraVez = !sellos.has(current);
    sellos.add(current);
    localStorage.setItem(SELLOS_KEY, JSON.stringify([...sellos]));
    // Primera visita: aviso de las habilidades ganadas
    if (primeraVez && HABILIDADES[current]) {
      setTimeout(() => showToast('¡Nueva habilidad! ' + HABILIDADES[current].join(' · '), 'd-trufa-feliz'), 900);
    }
  }
  // En el menú: marcar los bloques visitados
  document.querySelectorAll('[data-goto]').forEach((el) => {
    if (sellos.has(el.dataset.goto.split('#')[0]) && el.closest('.bento') && !el.hasAttribute('data-mochila')) {
      const s = document.createElement('span');
      s.className = 'stamp boil';
      s.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#d-sello" class="doodle"/></svg>';
      s.title = 'Visitado';
      el.append(s);
    }
  });

  /* ---------- Proyecto elegido (hilo conductor) ---------- */
  const PROY_KEY = 'ept-proyecto';
  let proyecto = localStorage.getItem(PROY_KEY);
  if (!PROYECTOS[proyecto]) proyecto = 'trufa';
  document.querySelectorAll('[data-proyecto-chip]').forEach((chip) => {
    const p = PROYECTOS[proyecto];
    chip.innerHTML =
      `<svg class="w-7 h-7 boil" aria-hidden="true"><use href="#${p.doodle}" class="doodle"/></svg>` +
      `<span class="text-left leading-tight"><small class="block font-hand text-sm opacity-70">Tu proyecto</small><b class="font-marker text-xl">${p.nombre}</b></span>`;
    chip.addEventListener('click', () =>
      showToast(Object.keys(PROYECTOS).length > 1 ? 'Elige otro proyecto…' : 'Por ahora, nuestro proyecto real: las trufas de pecana', 'd-trufa')
    );
  });

  /* ---------- "Página X de N" ---------- */
  const idx = PAGES.findIndex((p) => p.id === current);
  document.querySelectorAll('[data-pagenum]').forEach((el) => {
    if (idx >= 0) el.textContent = `Página ${idx + 1} de ${PAGES.length}`;
  });

  /* ---------- Navegación al pie: ← anterior · Menú · siguiente → ---------- */
  document.querySelectorAll('[data-pagenav]').forEach((nav) => {
    const i = PAGES.findIndex((p) => p.id === current);
    const prev = PAGES[i - 1], next = PAGES[i + 1];
    const link = (p, label, align) => p
      ? `<a data-goto="${p.id}" href="${p.href}" class="group flex-1 ${align}"><small class="block font-hand text-base text-olive">${label}</small><span class="font-marker text-2xl group-hover:underline">${p.title}</span></a>`
      : '<span class="flex-1"></span>';
    nav.innerHTML =
      link(prev, '← anterior', 'text-left') +
      `<a href="menu.html" class="btn-sketch px-5 py-1.5 font-marker text-2xl shrink-0">Menú</a>` +
      link(next, 'siguiente →', 'text-right');
  });

  /* ---------- Botón "Reiniciar recorrido" (arriba a la derecha) ---------- */
  // Borra todo lo guardado (sellos, mochila, proyecto, receta, Lean Canvas)
  // para que el siguiente visitante empiece de cero.
  const reiniciar = document.createElement('button');
  reiniciar.type = 'button';
  reiniciar.className = 'btn-reinicio btn-sketch shrink-0';
  reiniciar.style.setProperty('--fill', '#f6f6ea');
  reiniciar.setAttribute('aria-label', 'Reiniciar recorrido');
  reiniciar.title = 'Reiniciar recorrido';
  reiniciar.innerHTML = '<svg class="w-5 h-5" aria-hidden="true"><use href="#d-reinicio" class="doodle"/></svg>';
  const chipHeader = document.querySelector('header [data-proyecto-chip]');
  if (chipHeader) {
    const grupo = document.createElement('span');
    grupo.className = 'flex items-center gap-2 shrink-0';
    chipHeader.replaceWith(grupo);
    grupo.append(chipHeader, reiniciar);
  } else {
    reiniciar.classList.add('btn-reinicio-fijo');
    document.body.append(reiniciar);
  }

  const confirmar = document.createElement('dialog');
  confirmar.className = 'dlg-reinicio';
  confirmar.innerHTML = `
    <form method="dialog" class="shape p-5 text-center" style="--fill:#f6f6ea; --r:22px">
      <svg class="w-14 h-14 mx-auto" aria-hidden="true"><use href="#d-reinicio" class="doodle"/></svg>
      <p class="font-marker font-bold text-3xl leading-none mt-2">¿Reiniciar el recorrido?</p>
      <p class="mt-2">Se borran los sellos, la mochila y lo que escribiste. Vuelves a la portada para empezar de cero.</p>
      <div class="flex justify-center gap-3 mt-4">
        <button value="si" class="btn-sketch px-4 py-1 font-marker text-2xl" style="--fill:#455230; color:#f6f6ea">Sí, reiniciar</button>
        <button value="no" class="btn-sketch px-4 py-1 font-marker text-2xl" style="--fill:#EBEBD8">Cancelar</button>
      </div>
    </form>`;
  document.body.append(confirmar);
  reiniciar.addEventListener('click', () => confirmar.showModal());
  confirmar.addEventListener('click', (e) => { if (e.target === confirmar) confirmar.close('no'); });
  confirmar.addEventListener('close', () => {
    if (confirmar.returnValue !== 'si') return;
    Object.keys(localStorage).filter((k) => k.startsWith('ept-')).forEach((k) => localStorage.removeItem(k));
    location.href = 'index.html';
  });

  window.EPT = { PAGES, READY, PROYECTOS, HABILIDADES, proyecto, toast: showToast };
})();
