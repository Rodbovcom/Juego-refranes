/* MENÚ LATERAL Y PIEZAS COMUNES de todos los juegos.
   Cada página lo carga con: <script src="/menu.js" defer> (al final del body)

   - JUEGOS: lista del menú y de la portada. "inicio" debe coincidir con la fecha del reto n.º 1
     de cada juego (en el servidor o en el propio juego); se usa para saber qué has jugado hoy.
   - TEMAS: iconos festivos por fechas, para todos los juegos.
   - ANALYTICS_TOKEN: pega aquí el token de Cloudflare Web Analytics (ver README). Vacío = desactivado. */
(function () {
  const ANALYTICS_TOKEN = '3c06da7141cc420e84c579b0d9c602f9';

  const JUEGOS = [
    { id: 'rodrigo', url: '/rodrigo', icono: '🧩', nombre: '¿Qué diría Rodrigo aquí?', desc: 'Adivina la palabra cambiada', inicio: '2026-10-21', stats: 'rc_stats',
      resumen: (r) => (r.w ? `🧩 ${r.a}/5` : '🧩 X/5') },
    { id: 'chousco', url: '/chousco', icono: '⭕', nombre: 'El chousco', desc: 'Cinco definiciones en dos minutos', inicio: '2026-11-11', stats: 'ch_stats',
      resumen: (r) => `⭕ ${r.p}/25` },
    { id: 'conexiones', url: '/conexiones', icono: '🔗', nombre: 'Conexiones refraneras', desc: 'Agrupa las palabras en refranes', inicio: '2026-11-03', stats: 'rcx_stats',
      resumen: (r) => (r.w ? `🔗 ${r.e === 0 ? 'sin fallos' : r.e + (r.e === 1 ? ' fallo' : ' fallos')}` : '🔗 sin completar') },
    { id: 'escalera', url: '/escalera', icono: '🪜', nombre: 'La escalera', desc: 'De una palabra a otra en un minuto', inicio: '2026-11-09', stats: 'es_stats',
      resumen: (r) => (r.w ? `🪜 ${r.p} pasos (par ${r.par}) · ${String(r.s).replace('.', ',')} s` : '🪜 ⏱️ sin tiempo') },
    { id: 'cifras', url: '/cifras', icono: '🔢', nombre: 'Cifras', desc: 'Llega al número exacto en un minuto', inicio: '2026-11-11', stats: 'ci_stats',
      resumen: (r) => (r.x ? `🔢 ¡exacto! ${String(r.s).replace('.', ',')} s` : `🔢 a ${r.d} del objetivo`) },
    { id: 'duelo', url: '/duelo', icono: '⚔️', nombre: 'A espada y refrán', desc: 'Duelo de insultos contra Rodrigo', inicio: '2026-11-05', stats: 'ed_stats',
      resumen: (r) => `⚔️ ${r.a}/3` },
    { id: 'apuesta', url: '/apuesta', icono: '💰', nombre: 'La apuesta', desc: 'Descubre la frase célebre sin arruinarte', inicio: '2026-11-08', stats: 'ap_stats',
      resumen: (r) => `💰 ${r.w ? r.p : 0} choueuros` },
    // La historia por temporadas. "inicio" es una referencia fija para el registro de días: no lo cambies al abrir temporada.
    { id: 'historia', url: '/historia', icono: '📖', nombre: 'La historia', desc: 'Historia por temporadas, un turno al día', inicio: '2026-11-11', stats: 'hi_stats',
      resumen: (r) => (r.f ? `📖 ¡Llegué al final en ${r.f} días!` : `📖 ${r.u || 'etapa'} ${r.pos}/${r.n || 12} ${r.a > 0 ? '⬆️'.repeat(r.a) : r.a < 0 ? '⬇️'.repeat(-r.a) : '⏸️'}`) },
    // Juego retirado: no sale en el menú, pero sus días jugados siguen contando para la racha.
    { id: 'ruta', oculto: true, inicio: '2026-11-03', stats: 'rm_stats', resumen: () => '' },
  ];

  const TEMAS = [
    { nombre: 'calabazas', icono: '🎃', desde: [10, 20], hasta: [11, 5] },
    { nombre: 'navidad', icono: '🎄', desde: [12, 1], hasta: [1, 6] },
    { nombre: 'verano', icono: '☀️', desde: [8, 1], hasta: [8, 31] },
  ];

  // ---------- Fechas (hora peninsular) ----------
  const HORA_CAMBIO = 2; // los retos cambian a las 2:00 (igual que en server-data/lib.js)
  const hoyISO = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(Date.now() - HORA_CAMBIO * 3600000));
  const dias = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
  const sumarDias = (iso, n) => new Date(Date.parse(iso) + n * 86400000).toISOString().slice(0, 10);
  const numeroHoy = (j) => Math.max(1, dias(j.inicio, hoyISO()) + 1);
  const leer = (clave) => { try { return JSON.parse(localStorage.getItem(clave)) || {}; } catch (e) { return {}; } };

  function temaActual() {
    const forzado = new URLSearchParams(location.search).get('tema');
    if (forzado) return TEMAS.find((t) => t.nombre === forzado) || null;
    const [, m, d] = hoyISO().split('-').map(Number);
    const hoy = m * 100 + d;
    return TEMAS.find((t) => { const a = t.desde[0] * 100 + t.desde[1], b = t.hasta[0] * 100 + t.hasta[1]; return a <= b ? hoy >= a && hoy <= b : hoy >= a || hoy <= b; }) || null;
  }

  // Lo jugado hoy en cada juego y la racha global (días seguidos jugando al menos a uno).
  function resumenDelDia() {
    return JUEGOS.filter((j) => !j.oculto).map((j) => { const r = leer(j.stats)[numeroHoy(j)]; return { ...j, jugado: !!r, texto: r ? j.resumen(r) : null }; });
  }
  function rachaGlobal() {
    const fechas = new Set();
    JUEGOS.forEach((j) => Object.keys(leer(j.stats)).forEach((n) => fechas.add(sumarDias(j.inicio, Number(n) - 1))));
    let d = hoyISO();
    if (!fechas.has(d)) d = sumarDias(d, -1);
    let racha = 0;
    while (fechas.has(d)) { racha++; d = sumarDias(d, -1); }
    return racha;
  }
  window.JUEGOS_COMUN = { JUEGOS, TEMAS, temaActual, resumenDelDia, rachaGlobal, numeroHoy, hoyISO };

  // ---------- Estilos ----------
  const css = `
  .mnu-btn{position:absolute;top:4px;left:0;width:36px;height:36px;padding:0;border-radius:50%;background:var(--key);color:var(--ink);font-size:18px;line-height:1}
  .mnu-fondo{position:fixed;inset:0;background:#0008;opacity:0;pointer-events:none;transition:opacity .2s;z-index:40}
  .mnu-panel{position:fixed;top:0;left:0;bottom:0;width:min(82vw,300px);background:var(--card);color:var(--ink);border-right:1px solid var(--line);
    transform:translateX(-100%);transition:transform .25s ease;z-index:41;padding:calc(18px + env(safe-area-inset-top,0px)) 14px 18px;display:flex;flex-direction:column;gap:6px;overflow:auto}
  .mnu-abierto .mnu-fondo{opacity:1;pointer-events:auto}.mnu-abierto .mnu-panel{transform:none}
  .mnu-titulo{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:800;margin:4px 6px 4px}
  .mnu-racha{margin:0 6px 10px;font-size:13px;color:var(--muted);font-weight:700}
  .mnu-item{display:flex;gap:12px;align-items:center;padding:11px 12px;border-radius:12px;text-decoration:none;color:var(--ink)}
  .mnu-item:hover{background:var(--key)}.mnu-item.actual{background:var(--badgebg);color:var(--badgeink)}
  .mnu-item span{font-size:24px;width:28px;text-align:center}.mnu-item b{display:block;font-size:15px}.mnu-item small{color:var(--muted);font-size:12px}
  .mnu-item i{margin-left:auto;font-style:normal;font-size:14px}
  .mnu-cerrar{align-self:flex-end;background:transparent;color:var(--muted);font-size:20px;padding:4px 8px}
  .fest-ico{font-size:.7em;vertical-align:middle;margin-left:.15em}
  @media(prefers-reduced-motion:reduce){.mnu-fondo,.mnu-panel{transition:none}}`;
  const estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.appendChild(estilo);

  // ---------- Tema festivo (cada juego decide en su CSS qué hace con body.fest y --icono) ----------
  const tema = temaActual();
  if (tema) {
    document.documentElement.style.setProperty('--icono', JSON.stringify(tema.icono));
    document.body.classList.add('fest');
    const h1 = document.querySelector('h1');
    if (h1 && !h1.querySelector('.fest-ico')) h1.insertAdjacentHTML('beforeend', ` <span class="fest-ico" aria-hidden="true">${tema.icono}</span>`);
  }

  // ---------- Menú ----------
  const ruta = (location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/') || '/').replace(/\/$/, '') || '/';
  const hoy = resumenDelDia();
  const racha = rachaGlobal();
  const fondo = document.createElement('div');
  fondo.className = 'mnu-fondo';
  const panel = document.createElement('nav');
  panel.className = 'mnu-panel';
  panel.setAttribute('aria-label', 'Juegos');
  const item = (url, icono, nombre, desc, marca) => `<a class="mnu-item${url === ruta ? ' actual' : ''}" href="${url}"${url === ruta ? ' aria-current="page"' : ''}><span>${icono}</span><div><b>${nombre}</b><small>${desc}</small></div>${marca || ''}</a>`;
  panel.innerHTML = '<button type="button" class="mnu-cerrar" aria-label="Cerrar menú">✕</button><div class="mnu-titulo">Juegos diarios</div>' +
    `<div class="mnu-racha">${racha ? `🔥 Racha: ${racha === 1 ? '1 día' : racha + ' días seguidos'}` : 'Juega hoy para empezar tu racha 🔥'}</div>` +
    item('/', '🏠', 'Inicio', 'Tus juegos de hoy') +
    hoy.map((j) => item(j.url, j.icono, j.nombre, j.desc, j.jugado ? '<i title="Jugado hoy">✅</i>' : '')).join('');
  document.body.append(fondo, panel);

  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'mnu-btn';
  boton.setAttribute('aria-label', 'Abrir menú de juegos');
  boton.textContent = '☰';
  const cabecera = document.querySelector('header');
  if (cabecera) { cabecera.style.position = 'relative'; cabecera.prepend(boton); }
  const abrir = () => document.body.classList.add('mnu-abierto');
  const cerrar = () => document.body.classList.remove('mnu-abierto');
  boton.addEventListener('click', abrir);
  fondo.addEventListener('click', cerrar);
  panel.querySelector('.mnu-cerrar').addEventListener('click', cerrar);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });

  // ---------- Estadísticas de visitas (Cloudflare Web Analytics) ----------
  if (ANALYTICS_TOKEN) {
    const s = document.createElement('script');
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: ANALYTICS_TOKEN }));
    document.body.appendChild(s);
  }
})();
