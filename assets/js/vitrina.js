/* =========================================================
   Página 6 · Vitrina virtual
   Precios y costos: los mismos de "Los números del negocio" (estimados).
   El pedido por WhatsApp es una simulación: no hay número real.
   ========================================================= */
(() => {
  const $ = (s) => document.querySelector(s);
  const icon = (id, cls = 'w-8 h-8') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}" class="doodle"/></svg>`;
  const soles = (n) => 'S/ ' + n.toFixed(2);
  const COSTO_TRUFA = 33 / 26; // de la página 4 (con mano de obra)

  /* ---------- Productos ---------- */
  const PRODUCTOS = [
    { id: 'suelta', nombre: 'Trufa suelta', doodle: 'd-trufa', precio: 2, costo: COSTO_TRUFA, unidad: 'trufa',
      corto: 'Una trufa en su pirotín, para el antojo del recreo.',
      p4: { Producto: 'Trufa de pecana en pirotín.', Precio: 'S/ 2.00', Plaza: 'Recreo y ferias.', Promoción: 'Degustación y cartel.' } },
    { id: 'cajita', nombre: 'Cajita de 6', doodle: 'd-gift', precio: 11, costo: 6 * COSTO_TRUFA + 1, unidad: 'cajita',
      corto: '6 trufas en cajita con un mensaje escrito a mano. Lista para regalar.',
      p4: { Producto: '6 trufas + cajita + mensaje.', Precio: 'S/ 11.00 (ahorras S/ 1)', Plaza: 'Recreo y WhatsApp.', Promoción: 'Estados de WhatsApp.' } },
    { id: 'encargo', nombre: 'Pedido por encargo', doodle: 'd-celular', precio: 2, costo: COSTO_TRUFA, unidad: 'trufa',
      corto: 'Para cumpleaños o reuniones: desde 12 trufas, con 1 día de anticipación.',
      p4: { Producto: 'Trufas sueltas en cantidad.', Precio: 'S/ 2.00 c/u', Plaza: 'Pedido por WhatsApp.', Promoción: 'Boca a boca.' } },
  ];
  const INGREDIENTES = [['d-galleta', 'Galleta de vainilla'], ['d-manjar', 'Manjarblanco'], ['d-choco', 'Chocolate'], ['d-pecana', 'Pecanas'], ['d-pirotin', 'Pirotín']];

  /* ---------- 1 · Estante ---------- */
  $('#estante-grid').innerHTML = PRODUCTOS.map((p, k) => `
    <article class="tile ${['t-paper', 't-sage', 't-paper'][k]} p-5 pt-7 relative flex flex-col items-center text-center" style="--r:24px">
      <span class="etiqueta-precio shape px-3 py-1 font-marker font-bold text-2xl" style="--fill:#f6f6ea; --r:10px">${p.id === 'encargo' ? 'S/ 2 c/u' : soles(p.precio)}</span>
      <svg class="w-28 h-28 boil" aria-hidden="true"><use href="#${p.doodle}" class="doodle"/></svg>
      <h3 class="font-marker font-bold text-3xl leading-none mt-2">${p.nombre}</h3>
      <p class="mt-1 flex-1">${p.corto}</p>
      <div class="flex gap-2 mt-4">
        <button class="btn-sketch px-4 py-1 font-hand text-lg" style="--fill:#f6f6ea" data-ficha="${p.id}">Ver ficha</button>
        <button class="btn-sketch px-4 py-1 font-hand text-lg" style="--fill:#455230; color:#f6f6ea" data-agregar="${p.id}">+ Agregar</button>
      </div>
    </article>`).join('');

  /* ---------- Ficha del producto (ventana) ---------- */
  const dialogo = $('#ficha');
  let fichaActual = null;
  function abrirFicha(id) {
    const p = PRODUCTOS.find((x) => x.id === id);
    fichaActual = id;
    const gana = p.precio - p.costo;
    $('#ficha-cuerpo').innerHTML = `
      <div class="flex items-center gap-4">
        ${icon(p.doodle, 'w-20 h-20 shrink-0 boil')}
        <div>
          <p class="font-hand text-lg text-olive">Ficha EPT del producto</p>
          <h3 id="ficha-titulo" class="font-marker font-bold text-4xl leading-none">${p.nombre}</h3>
          <p>${p.corto}</p>
        </div>
      </div>
      <p class="mt-4 shape p-3 font-marker text-2xl leading-tight" style="--fill:#9BA685">Propuesta de valor: trufas hechas a mano con pecanas, a precio de estudiante y listas para regalar.</p>
      <h4 class="font-marker font-bold text-2xl mt-4">Ingredientes</h4>
      <ul class="flex flex-wrap gap-2 mt-1">${INGREDIENTES.map(([d, n]) => `<li class="shape flex items-center gap-1.5 px-3 py-1 font-hand text-base" style="--r:999px; --fill:#EBEBD8">${icon(d, 'w-6 h-6')} ${n}</li>`).join('')}</ul>
      <div class="shape mt-4 p-3 flex gap-3 items-start" style="--fill:#EBEBD8">
        ${icon('d-alerta', 'w-10 h-10 shrink-0')}
        <p><b class="font-marker text-xl">Alérgenos:</b> contiene <b>frutos secos</b> (pecanas), <b>gluten</b> (galleta) y <b>lácteos</b> (manjarblanco). Guardar en lugar fresco; en días de calor, mejor en refrigeración.</p>
      </div>
      <h4 class="font-marker font-bold text-2xl mt-4">Las 4P</h4>
      <dl class="grid grid-cols-2 gap-2 mt-1">${Object.entries(p.p4).map(([k, v]) => `<div class="shape p-2" style="--fill:#f6f6ea"><dt class="font-marker text-xl leading-none">${k}</dt><dd class="text-sm">${v}</dd></div>`).join('')}</dl>
      <h4 class="font-marker font-bold text-2xl mt-4">Los números <small class="font-hand text-base">(por ${p.unidad}, estimados)</small></h4>
      <div class="grid grid-cols-3 gap-2 mt-1 text-center">
        <div class="shape p-2" style="--fill:#f6f6ea"><span class="font-hand text-sm block">Cuesta hacerla</span><b class="font-marker text-2xl">${soles(p.costo)}</b></div>
        <div class="shape p-2" style="--fill:#f6f6ea"><span class="font-hand text-sm block">Precio</span><b class="font-marker text-2xl">${soles(p.precio)}</b></div>
        <div class="shape p-2" style="--fill:#9BA685"><span class="font-hand text-sm block">Ganancia</span><b class="font-marker text-2xl">${soles(gana)}</b></div>
      </div>
      <a href="numeros.html" class="inline-block mt-2 font-hand text-lg underline">¿De dónde salen estos números? →</a>`;
    dialogo.showModal();
  }
  dialogo.addEventListener('close', () => { if (dialogo.returnValue === 'agregar' && fichaActual) agregar(fichaActual); });
  dialogo.addEventListener('click', (e) => { if (e.target === dialogo) dialogo.close('cerrar'); }); // clic fuera = cerrar

  /* ---------- 2 · Pedido ---------- */
  const cant = { suelta: 0, cajita: 0, encargo: 0 };
  const MIN_ENCARGO = 12;

  function agregar(id) {
    cant[id] += id === 'encargo' && cant.encargo === 0 ? MIN_ENCARGO : 1;
    if (id === 'encargo') document.querySelector('input[name=recojo][value=encargo]').checked = true;
    pintarPedido();
    window.EPT.toast(`Agregado: ${PRODUCTOS.find((p) => p.id === id).nombre}`, 'd-cart');
  }
  document.addEventListener('click', (e) => {
    const f = e.target.closest('[data-ficha]');
    if (f) abrirFicha(f.dataset.ficha);
    const a = e.target.closest('[data-agregar]');
    if (a) agregar(a.dataset.agregar);
  });

  $('#carrito').innerHTML = PRODUCTOS.map((p) => `
    <div class="shape p-3 flex items-center gap-3" style="--fill:#f6f6ea; --r:18px">
      ${icon(p.doodle, 'w-10 h-10 shrink-0')}
      <div class="flex-1 min-w-0">
        <p class="font-marker font-bold text-2xl leading-none">${p.nombre}</p>
        <p class="font-hand text-base opacity-80">${p.id === 'encargo' ? 'S/ 2.00 c/u · desde 12' : soles(p.precio)}</p>
      </div>
      <div class="cuenta flex items-center gap-2">
        <button class="btn-sketch font-marker text-2xl" style="--fill:#EBEBD8" data-menos="${p.id}" aria-label="Quitar ${p.nombre}">−</button>
        <b class="font-marker text-3xl w-8 text-center" data-cant="${p.id}">0</b>
        <button class="btn-sketch font-marker text-2xl" style="--fill:#EBEBD8" data-mas="${p.id}" aria-label="Agregar ${p.nombre}">+</button>
      </div>
    </div>`).join('');

  $('#carrito').addEventListener('click', (e) => {
    const mas = e.target.closest('[data-mas]'), menos = e.target.closest('[data-menos]');
    if (mas) { const id = mas.dataset.mas; cant[id] += id === 'encargo' && cant.encargo === 0 ? MIN_ENCARGO : 1; if (id === 'encargo') document.querySelector('input[name=recojo][value=encargo]').checked = true; }
    if (menos) { const id = menos.dataset.menos; cant[id] = Math.max(0, cant[id] - 1); }
    if (mas || menos) pintarPedido();
  });
  document.querySelectorAll('input[name=recojo], #dia').forEach((el) => el.addEventListener('change', pintarPedido));

  let ultimoMensaje = '';
  function pintarPedido() {
    PRODUCTOS.forEach((p) => { $(`[data-cant="${p.id}"]`).textContent = cant[p.id]; });
    const encargo = document.querySelector('input[name=recojo]:checked').value === 'encargo';
    const lineas = [];
    if (cant.cajita) lineas.push(`• ${cant.cajita} cajita${cant.cajita > 1 ? 's' : ''} de 6 (${soles(cant.cajita * 11)})`);
    const sueltas = cant.suelta + cant.encargo;
    if (sueltas) lineas.push(`• ${sueltas} trufa${sueltas > 1 ? 's' : ''} suelta${sueltas > 1 ? 's' : ''} (${soles(sueltas * 2)})`);
    const total = cant.cajita * 11 + sueltas * 2;
    const totalTrufas = cant.cajita * 6 + sueltas;

    const aviso = $('#aviso');
    if (encargo && totalTrufas > 0 && totalTrufas < MIN_ENCARGO) {
      aviso.hidden = false;
      aviso.querySelector('span').textContent = `Los encargos son desde ${MIN_ENCARGO} trufas. Te faltan ${MIN_ENCARGO - totalTrufas}.`;
    } else aviso.hidden = true;

    if (!lineas.length) {
      ultimoMensaje = '';
      $('#mensaje').textContent = 'Agrega productos para armar tu mensaje…';
      $('#mensaje').classList.add('opacity-60');
      return;
    }
    $('#mensaje').classList.remove('opacity-60');
    ultimoMensaje = `Hola, quiero pedir:\n${lineas.join('\n')}\nTotal: ${soles(total)}\nRecojo: ${encargo ? `por encargo para el ${$('#dia').value}` : 'hoy, en el recreo'}.\n¡Gracias!`;
    $('#mensaje').textContent = ultimoMensaje;
  }
  $('#copiar').addEventListener('click', async () => {
    if (!ultimoMensaje) { window.EPT.toast('Primero agrega algo al pedido', 'd-cart'); return; }
    try { await navigator.clipboard.writeText(ultimoMensaje); window.EPT.toast('Mensaje copiado (simulación)', 'd-chat'); }
    catch { window.EPT.toast('No se pudo copiar en este navegador', 'd-alerta'); }
  });
  pintarPedido();

  /* ---------- 3 · Atención al cliente ---------- */
  const CHAT = [
    { cliente: '¿Tienen sin pecana? Soy alérgico a los frutos secos.',
      buena: 'Gracias por avisar. Todas llevan pecana, así que no te las podemos recomendar. ¡Cuídate!',
      mala: 'Solo quítale las pecanas de encima y listo.',
      porque: 'Con una alergia no se arriesga: ser honesto también es cuidar al cliente.' },
    { cliente: '¿Me separas una cajita para el viernes?',
      buena: '¡Claro! Te la separo para el viernes en el recreo. ¿A nombre de quién?',
      mala: 'Ven el viernes y vemos si queda.',
      porque: 'Confirmar el pedido da confianza y asegura la venta.' },
    { cliente: 'Está muy caro, en la tienda hay chocolates más baratos.',
      buena: 'Te entiendo. Las nuestras son hechas a mano con pecanas; si llevas la cajita de 6, ahorras S/ 1.',
      mala: 'Entonces cómprate en la tienda.',
      porque: 'Explica el valor del producto y ofrece una opción, sin pelear.' },
    { cliente: 'La trufa que compré ayer llegó aplastada.',
      buena: 'Disculpa, qué pena. Te la cambiamos hoy y vamos a cuidar mejor el empaque.',
      mala: 'A veces llegan así, no podemos hacer nada.',
      porque: 'Un reclamo bien atendido convierte a un cliente molesto en uno que vuelve.' },
  ];
  let ci = 0, cok = 0;
  const chat = $('#chat');
  function pintarChat() {
    if (ci >= CHAT.length) {
      chat.innerHTML = `
        <div class="text-center py-3">
          ${icon(cok === CHAT.length ? 'd-trophy' : 'd-estrella', 'w-24 h-24 mx-auto boil')}
          <p class="font-marker font-bold text-5xl leading-none mt-2">${cok} de ${CHAT.length} clientes felices</p>
          <p class="font-hand text-xl mt-1">${cok === CHAT.length ? '¡Atención de primera!' : 'Truco: escucha, sé honesto y ofrece una solución.'}</p>
          <button id="chat-otra" class="btn-sketch mt-4 px-5 py-1 font-marker text-2xl" style="--fill:#EBEBD8">Otra vez</button>
        </div>`;
      $('#chat-otra').addEventListener('click', () => { ci = 0; cok = 0; pintarChat(); });
      return;
    }
    const c = CHAT[ci];
    // el orden de las respuestas cambia para que no siempre sea la primera
    const opciones = ci % 2 ? [['mala', c.mala], ['buena', c.buena]] : [['buena', c.buena], ['mala', c.mala]];
    chat.innerHTML = `
      <p class="font-hand text-lg">Mensaje ${ci + 1} de ${CHAT.length}</p>
      <div class="flex items-end gap-2 mt-1">
        ${icon('d-persona', 'w-12 h-12 shrink-0')}
        <p class="burbuja burbuja-cliente text-lg max-w-[85%]">${c.cliente}</p>
      </div>
      <p class="font-hand text-lg mt-4">Tu respuesta:</p>
      <div class="grid gap-2 mt-1">
        ${opciones.map(([tipo, txt]) => `<button class="resp-chat shape text-left px-4 py-3" style="--fill:#f6f6ea" data-tipo="${tipo}">${txt}</button>`).join('')}
      </div>
      <div id="chat-res" class="mt-4"></div>`;
  }
  chat.addEventListener('click', (e) => {
    const b = e.target.closest('.resp-chat');
    if (!b || b.disabled) return;
    const ok = b.dataset.tipo === 'buena';
    if (ok) cok++;
    chat.querySelectorAll('.resp-chat').forEach((r) => {
      r.disabled = true;
      if (r.dataset.tipo === 'buena') r.classList.add('is-right');
      else if (r === b) r.classList.add('is-wrong');
    });
    $('#chat-res').innerHTML = `
      <div class="flex items-center gap-3 pop">
        ${icon(ok ? 'd-cara-feliz' : 'd-cara-triste', 'w-14 h-14 shrink-0')}
        <p><b class="font-marker text-2xl">${ok ? '¡Cliente feliz!' : 'Cliente molesto.'}</b> ${CHAT[ci].porque}</p>
      </div>
      <button id="chat-sig" class="btn-sketch mt-3 px-5 py-1 font-marker text-2xl" style="--fill:#EBEBD8">${ci < CHAT.length - 1 ? 'Siguiente mensaje →' : 'Ver resultado →'}</button>`;
    $('#chat-sig').addEventListener('click', () => { ci++; pintarChat(); });
  });
  pintarChat();
})();
