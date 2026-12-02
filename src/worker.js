import { retoDelDia, normalize, fraseConHueco, colorear, diaIndex, FECHA_INICIO } from '../server-data/lib.js';
import { CONEXIONES, INICIO as INICIO_CONEX } from '../server-data/conexiones.js';
import { DUELOS, INICIO as INICIO_DUELO } from '../server-data/duelos.js';
import { FRASES, INICIO as INICIO_APUESTA } from '../server-data/apuesta.js';
import { PALABRAS, CALENDARIO, INICIO as INICIO_ESCALERA } from '../server-data/escalera.js';
import { CALENDARIO as CALENDARIO_CIFRAS, INICIO as INICIO_CIFRAS } from '../server-data/cifras.js';
import { TEMPORADA } from '../server-data/historia.js';
import { TEMPORADA_2 } from '../server-data/temporada2.js';
import { BANCO as BANCO_CHOUSCO, MEDIO as MEDIO_CHOUSCO, DIFICIL as DIFICIL_CHOUSCO, INICIO as INICIO_CHOUSCO } from '../server-data/chousco.js';

const MAX_INTENTOS = 5;
const COOKIE = 'rc_partida';
const COOKIE_CONEX = 'rc_conexiones';
const MAX_ERRORES = 4;
const COOKIE_DUELO = 'rc_duelo';
const COOKIE_APUESTA = 'rc_apuesta';
const SALDO_INICIAL = 1000;
const PRECIO_VOCAL = 125;
const PRECIO_CONSONANTE = 75;
const MULTA_FALLO = 250;
const MAX_FALLOS = 3;
const PRECIO_COMODIN = 300; // iniciales del autor
const COOKIE_ESCALERA = 'rc_escalera';
const LIMITE_ESCALERA_MS = 60000; // un minuto
const PISTA_ESCALERA_MS = 10000;  // lo que cuesta cada pista
const MARGEN_ESCALERA_MS = 2000;  // margen por la red
const COOKIE_CIFRAS = 'rc_cifras';
const LIMITE_CIFRAS_MS = 60000;   // un minuto
const MARGEN_CIFRAS_MS = 2000;
const COOKIE_CHOUSCO = 'rc_chousco';
const LIMITE_CHOUSCO_MS = 120000; // dos minutos
const MARGEN_CHOUSCO_MS = 2000;
const LETRAS_CHOUSCO = 5;
const PUNTOS = { acierto: 5, ayuda: 2, fallo: 2 }; // acierto +5, cada ayuda −2, fallo −2, en blanco 0
const MAX_AYUDAS = 2;
const COOKIE_HISTORIA = 'rc_historia';
const VIDA_COOKIE_HISTORIA = 60 * 60 * 24 * 120; // 120 días: la partida dura toda la temporada
const PERFILES = { fuerza: 'Honorable pendenciero', astucia: 'Buscavidas', inteligencia: 'Pensador desvelado' };
const BONUS_PERFIL = 0.15; // lo que mejora la probabilidad buena si la opción es de tu perfil
const RONDAS = 3;
const LIMITE_MS = 19000; // tiempo para responder
const MARGEN_MS = 3000;  // margen por la red
const PAUSA_MS = 2200;   // lo que dura la animación entre rondas
const escrituraMs = (texto) => Math.min(2500, texto.length * 28); // el insulto aparece letra a letra; el reloj empieza después

// Clave para firmar la cookie de la partida. Recomendado: crear en Cloudflare la variable
// secreta SECRETO (Worker > Settings > Variables and Secrets). Si no existe, se usa esta,
// que solo es segura mientras el repositorio siga siendo privado.
const SECRETO_POR_DEFECTO = 'cambia-esto-por-una-frase-larga-y-aleatoria';

function json(datos, status = 200, extra = {}) {
  return new Response(JSON.stringify(datos), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extra,
    },
  });
}

// ---------- Cookie firmada con la partida del día (los intentos los guarda el servidor) ----------
const b64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const deB64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function clave(env) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(env.SECRETO || SECRETO_POR_DEFECTO),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function leerCookie(request, env, nombre) {
  const valor = (request.headers.get('Cookie') || '').split(/;\s*/).find((c) => c.startsWith(nombre + '='));
  if (!valor) return null;
  try {
    const [datos, firma] = valor.slice(nombre.length + 1).split('.');
    const ok = await crypto.subtle.verify('HMAC', await clave(env), deB64(firma), new TextEncoder().encode(datos));
    return ok ? JSON.parse(new TextDecoder().decode(deB64(datos))) : null;
  } catch {
    return null;
  }
}

async function escribirCookie(env, nombre, contenido, maxAge = 172800) {
  const datos = b64(new TextEncoder().encode(JSON.stringify(contenido)));
  const firma = b64(await crypto.subtle.sign('HMAC', await clave(env), new TextEncoder().encode(datos)));
  return `${nombre}=${datos}.${firma}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
}

async function leerPartida(request, env, numero) {
  const p = await leerCookie(request, env, COOKIE);
  if (!p || p.n !== numero || !Array.isArray(p.g)) return { n: numero, g: [] }; // otro día: de cero
  return { n: numero, g: p.g.slice(0, MAX_INTENTOS).map(String) };
}

const cookiePartida = (env, partida) => escribirCookie(env, COOKIE, partida);

function estadoPartida(partida, reto) {
  const intentos = partida.g.map((guess) => ({ guess, states: colorear(guess, reto.respuesta) }));
  const correct = partida.g.includes(reto.respuesta);
  const finished = correct || partida.g.length >= MAX_INTENTOS;
  const salida = { intentos, correct, finished };
  if (finished) {
    salida.answer = reto.puzzle.respuesta;
    salida.note = reto.puzzle.nota;
  }
  return salida;
}

// Diccionario de palabras válidas (de public/dict). Si no se puede leer, no se valida.
async function esPalabraValida(env, origen, palabra) {
  try {
    const res = await env.ASSETS.fetch(new Request(`${origen}/dict/${palabra.length}.txt`));
    if (!res.ok) return true;
    return (await res.text()).split('\n').some((l) => l.trim() === palabra);
  } catch {
    return true;
  }
}

// ================= CONEXIONES REFRANERAS =================
function conexionDelDia(ahora = new Date()) {
  const i = diaIndex(ahora) - Math.round((INICIO_CONEX - FECHA_INICIO) / 86400000);
  const n = CONEXIONES.length;
  const dia = CONEXIONES[((i % n) + n) % n];
  const grupos = dia.grupos.map((g) => ({ ...g, claves: g.palabras.map(normalize) }));
  return { numero: Math.max(i + 1, 1), grupos };
}

// Mismo orden inicial para todos los jugadores de un día (barajado con semilla).
function barajar(lista, semilla) {
  const a = [...lista];
  let x = semilla * 2654435761 % 4294967296 || 1;
  for (let i = a.length - 1; i > 0; i--) {
    x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0;
    const j = x % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function leerConexion(request, env, numero) {
  const p = await leerCookie(request, env, COOKIE_CONEX);
  if (!p || p.n !== numero || !Array.isArray(p.h)) return { n: numero, h: [] };
  return { n: numero, h: p.h.slice(0, 12).filter(Array.isArray).map((g) => g.map(String)) };
}

const mismoConjunto = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
const grupoPublico = (g) => ({ nivel: g.nivel, refran: g.refran, palabras: g.palabras, ...(g.nota ? { nota: g.nota } : {}) });

function estadoConexion(partida, dia) {
  const resueltos = [];
  let errores = 0;
  const historial = [];
  for (const intento of partida.h) {
    const i = dia.grupos.findIndex((g) => mismoConjunto(g.claves, intento));
    if (i >= 0 && !resueltos.includes(i)) resueltos.push(i);
    else errores++;
    historial.push(intento.map((w) => (dia.grupos.find((g) => g.claves.includes(w)) || {}).nivel || 0));
  }
  const ganado = resueltos.length === dia.grupos.length;
  const finished = ganado || errores >= MAX_ERRORES;
  const pendientes = dia.grupos.filter((_, i) => !resueltos.includes(i)).flatMap((g) => g.palabras);
  const salida = {
    numero: dia.numero,
    palabras: barajar(pendientes, dia.numero),
    resueltos: resueltos.map((i) => grupoPublico(dia.grupos[i])),
    errores,
    maxErrores: MAX_ERRORES,
    finished,
    ganado,
  };
  if (finished) {
    salida.todos = [...resueltos, ...dia.grupos.map((_, i) => i).filter((i) => !resueltos.includes(i))].map((i) => grupoPublico(dia.grupos[i]));
    salida.historial = historial;
  }
  return salida;
}

async function intentoConexion(request, env) {
  let datos;
  try {
    datos = await request.json();
  } catch {
    return json({ error: 'Petición no válida.' }, 400);
  }
  const dia = conexionDelDia();
  if (Number(datos.numero) !== dia.numero) return json({ error: 'El reto ha cambiado. Recarga la página.' }, 409);
  const elegidas = Array.isArray(datos.palabras) ? [...new Set(datos.palabras.slice(0, 4).map((w) => normalize(String(w).slice(0, 40))))] : [];
  const todas = dia.grupos.flatMap((g) => g.claves);
  if (elegidas.length !== 4 || !elegidas.every((w) => todas.includes(w))) return json({ error: 'Elige cuatro palabras del tablero.' }, 400);

  const partida = await leerConexion(request, env, dia.numero);
  const antes = estadoConexion(partida, dia);
  if (antes.finished) return json({ error: 'Ya has jugado el reto de hoy.', ...antes }, 403);
  const yaResueltas = antes.resueltos.flatMap((g) => g.palabras.map(normalize));
  if (elegidas.some((w) => yaResueltas.includes(w))) return json({ error: 'Esa palabra ya está en un grupo resuelto.' }, 400);
  if (partida.h.some((h) => mismoConjunto(h, elegidas))) return json({ repetido: true, ...antes });

  const acierto = dia.grupos.find((g) => mismoConjunto(g.claves, elegidas));
  const unoMenos = !acierto && dia.grupos.some((g) => !yaResueltas.includes(g.claves[0]) && g.claves.filter((w) => elegidas.includes(w)).length === 3);
  partida.h.push(elegidas);
  const estado = estadoConexion(partida, dia);
  return json({ correcto: !!acierto, unoMenos, ...estado }, 200, { 'Set-Cookie': await escribirCookie(env, COOKIE_CONEX, partida) });
}

// ================= A ESPADA Y REFRÁN =================
function dueloDelDia(ahora = new Date()) {
  const k = diaIndex(ahora) - Math.round((INICIO_DUELO - FECHA_INICIO) / 86400000);
  const numero = Math.max(k + 1, 1);
  const total = DUELOS.length;
  const indices = DUELOS.map((_, i) => i);
  // Se recorre el banco en un orden barajado; al agotarlo, se baraja de otra forma.
  const elegidos = [];
  for (let g = Math.max(k, 0) * RONDAS; elegidos.length < RONDAS; g++) {
    const vuelta = Math.floor(g / total);
    const p = barajar(indices, 7919 + vuelta)[g % total];
    if (!elegidos.includes(p)) elegidos.push(p);
  }
  const rondas = elegidos.map((p, r) => {
    const otros = indices.filter((i) => !elegidos.includes(i));
    const falsas = barajar(otros, numero * 31 + r + 1).slice(0, 3);
    const opciones = barajar([p, ...falsas], numero * 17 + r + 5);
    return { insulto: DUELOS[p].insulto, opciones: opciones.map((i) => DUELOS[i].replica), correcta: opciones.indexOf(p) };
  });
  return { numero, rondas };
}

async function leerDuelo(request, env, numero) {
  const p = await leerCookie(request, env, COOKIE_DUELO);
  if (!p || p.n !== numero || !Array.isArray(p.r)) return { n: numero, r: [], t: null };
  return { n: numero, r: p.r.slice(0, RONDAS).map(Number), t: typeof p.t === 'number' ? p.t : null };
}

function estadoDuelo(partida, duelo, ahora) {
  const hechas = partida.r.map((elegida, i) => ({
    insulto: duelo.rondas[i].insulto,
    opciones: duelo.rondas[i].opciones,
    elegida,
    correcta: duelo.rondas[i].correcta,
    acierto: elegida === duelo.rondas[i].correcta,
  }));
  const aciertos = hechas.filter((h) => h.acierto).length;
  const finished = partida.r.length >= RONDAS;
  const salida = { numero: duelo.numero, total: RONDAS, limite: LIMITE_MS / 1000, rondas: hechas, aciertos, finished };
  if (!finished) {
    const r = duelo.rondas[partida.r.length];
    const restante = partida.t === null ? LIMITE_MS : Math.min(LIMITE_MS, LIMITE_MS - (ahora - partida.t));
    salida.actual = { ronda: partida.r.length, insulto: r.insulto, opciones: r.opciones, restante: Math.max(0, Math.round(restante / 100) / 10), espera: partida.t === null ? 0 : Math.max(0, partida.t - ahora) };
  }
  return salida;
}

async function retoDuelo(request, env) {
  const duelo = dueloDelDia();
  const partida = await leerDuelo(request, env, duelo.numero);
  const ahora = Date.now();
  let cambiado = false;
  // Si recargó y se le pasó el tiempo, esa ronda cuenta como fallo.
  if (partida.r.length < RONDAS && partida.t !== null && ahora - partida.t > LIMITE_MS + MARGEN_MS) {
    partida.r.push(-1);
    partida.t = partida.r.length < RONDAS ? ahora + escrituraMs(duelo.rondas[partida.r.length].insulto) : null;
    cambiado = true;
  }
  // El reloj de la ronda empieza cuando el servidor la entrega.
  if (partida.r.length < RONDAS && partida.t === null) {
    partida.t = ahora + escrituraMs(duelo.rondas[partida.r.length].insulto);
    cambiado = true;
  }
  const extra = cambiado ? { 'Set-Cookie': await escribirCookie(env, COOKIE_DUELO, partida) } : {};
  return json(estadoDuelo(partida, duelo, ahora), 200, extra);
}

async function respuestaDuelo(request, env) {
  let datos;
  try {
    datos = await request.json();
  } catch {
    return json({ error: 'Petición no válida.' }, 400);
  }
  const duelo = dueloDelDia();
  if (Number(datos.numero) !== duelo.numero) return json({ error: 'El duelo ha cambiado. Recarga la página.' }, 409);
  const partida = await leerDuelo(request, env, duelo.numero);
  const ahora = Date.now();
  if (partida.r.length >= RONDAS) return json({ error: 'Ya has jugado el duelo de hoy.', ...estadoDuelo(partida, duelo, ahora) }, 403);
  if (Number(datos.ronda) !== partida.r.length) return json({ error: 'Esa ronda ya está contestada.', ...estadoDuelo(partida, duelo, ahora) }, 409);

  let opcion = Number.isInteger(datos.opcion) && datos.opcion >= 0 && datos.opcion <= 3 ? datos.opcion : -1;
  const fueraDeTiempo = partida.t === null || ahora - partida.t > LIMITE_MS + MARGEN_MS;
  if (fueraDeTiempo) opcion = -1;
  partida.r.push(opcion);
  partida.t = partida.r.length < RONDAS ? ahora + PAUSA_MS + escrituraMs(duelo.rondas[partida.r.length].insulto) : null; // tras la animación y el insulto
  const ronda = duelo.rondas[partida.r.length - 1];
  const estado = estadoDuelo(partida, duelo, ahora);
  return json(
    { acierto: opcion === ronda.correcta, elegida: opcion, correcta: ronda.correcta, fueraDeTiempo, ...estado },
    200,
    { 'Set-Cookie': await escribirCookie(env, COOKIE_DUELO, partida) },
  );
}

// ================= LA APUESTA =================
const VOCALES = 'AEIOU';
const LETRAS_VALIDAS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
const letraDe = (ch) => normalize(ch); // '' si no es letra; quita tildes y conserva la Ñ

function apuestaDelDia(ahora = new Date()) {
  const k = diaIndex(ahora) - Math.round((INICIO_APUESTA - FECHA_INICIO) / 86400000);
  const n = FRASES.length;
  const f = FRASES[((k % n) + n) % n];
  const letrasFrase = [...f.frase].map(letraDe).filter(Boolean);
  let iniciales = f.letras ? [...normalize(f.letras)] : null;
  if (!iniciales) {
    // Destapa las consonantes más frecuentes hasta cubrir un tercio de las letras (máximo 4).
    const cuenta = {};
    letrasFrase.filter((l) => !VOCALES.includes(l)).forEach((l) => { cuenta[l] = (cuenta[l] || 0) + 1; });
    const orden = Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a] || a.localeCompare(b));
    iniciales = [];
    let cubiertas = 0;
    for (const l of orden) {
      if (iniciales.length >= 4 || cubiertas >= letrasFrase.length / 3) break;
      iniciales.push(l);
      cubiertas += cuenta[l];
    }
  }
  return { numero: Math.max(k + 1, 1), ...f, iniciales, letrasFrase };
}

async function leerApuesta(request, env, numero) {
  const p = await leerCookie(request, env, COOKIE_APUESTA);
  if (!p || p.n !== numero) return { n: numero, l: '', f: 0, s: false, c: false };
  return { n: numero, l: String(p.l || '').slice(0, 30), f: Math.min(MAX_FALLOS, Number(p.f) || 0), s: !!p.s, c: !!p.c };
}

// Iniciales de las palabras con mayúscula: «René Descartes» → «R. D.»
const inicialesDe = (autor) => autor.split(/\s+/).filter((p) => /^\p{Lu}/u.test(p)).map((p) => p[0] + '.').join(' ');
const precioLetra = (l) => (VOCALES.includes(l) ? PRECIO_VOCAL : PRECIO_CONSONANTE);

function estadoApuesta(partida, dia) {
  const compradas = [...partida.l];
  const gastado = compradas.reduce((t, l) => t + precioLetra(l), 0) + partida.f * MULTA_FALLO + (partida.c ? PRECIO_COMODIN : 0);
  const saldo = Math.max(0, SALDO_INICIAL - gastado);
  const finished = partida.s || partida.f >= MAX_FALLOS;
  const visibles = new Set([...dia.iniciales, ...compradas]);
  const mascara = finished ? dia.frase : [...dia.frase].map((ch) => { const l = letraDe(ch); return !l || visibles.has(l) ? ch : '_'; }).join('');
  const salida = {
    numero: dia.numero,
    mascara,
    pista: dia.pista,
    saldo,
    fallos: partida.f,
    maxFallos: MAX_FALLOS,
    precios: { vocal: PRECIO_VOCAL, consonante: PRECIO_CONSONANTE, fallo: MULTA_FALLO, comodin: PRECIO_COMODIN },
    comodin: partida.c ? inicialesDe(dia.autor) : null,
    iniciales: dia.iniciales,
    compradas: compradas.map((l) => ({ letra: l, veces: dia.letrasFrase.filter((x) => x === l).length })),
    finished,
    ganado: partida.s,
  };
  if (finished) {
    salida.puntos = partida.s ? saldo : 0;
    salida.frase = dia.frase;
    salida.autor = dia.autor;
    salida.nota = dia.nota;
  }
  return salida;
}

async function accionApuesta(request, env, tipo) {
  let datos;
  try {
    datos = await request.json();
  } catch {
    return json({ error: 'Petición no válida.' }, 400);
  }
  const dia = apuestaDelDia();
  if (Number(datos.numero) !== dia.numero) return json({ error: 'La apuesta ha cambiado. Recarga la página.' }, 409);
  const partida = await leerApuesta(request, env, dia.numero);
  const antes = estadoApuesta(partida, dia);
  if (antes.finished) return json({ error: 'Ya has jugado la apuesta de hoy.', ...antes }, 403);

  let extra = {};
  if (tipo === 'comodin') {
    if (partida.c) return json({ error: 'Ya has usado el comodín.', ...antes }, 400);
    if (antes.saldo < PRECIO_COMODIN) return json({ error: 'No te llegan los choueuros para el comodín.', ...antes }, 400);
    partida.c = true;
  } else if (tipo === 'letra') {
    const l = normalize(String(datos.letra || '').slice(0, 3));
    if (l.length !== 1 || !LETRAS_VALIDAS.includes(l)) return json({ error: 'Letra no válida.', ...antes }, 400);
    if (dia.iniciales.includes(l) || partida.l.includes(l)) return json({ error: 'Esa letra ya está destapada.', ...antes }, 400);
    if (antes.saldo < precioLetra(l)) return json({ error: 'No te llegan los choueuros para esa letra.', ...antes }, 400);
    partida.l += l;
    extra = { letra: l, veces: dia.letrasFrase.filter((x) => x === l).length };
  } else {
    const intento = normalize(String(datos.frase || '').slice(0, 300));
    if (!intento) return json({ error: 'Escribe la frase completa.', ...antes }, 400);
    const acierto = intento === normalize(dia.frase);
    if (acierto) partida.s = true;
    else partida.f += 1;
    extra = { acierto };
  }
  return json({ ...extra, ...estadoApuesta(partida, dia) }, 200, { 'Set-Cookie': await escribirCookie(env, COOKIE_APUESTA, partida) });
}

// ================= LA ESCALERA =================
let diccionario4 = null;
const dicc4 = () => (diccionario4 ||= new Set(PALABRAS.split(' ')));
const ABC = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
function vecinas(w, dicc) {
  const v = [];
  for (let i = 0; i < w.length; i++) for (const c of ABC) if (c !== w[i]) { const x = w.slice(0, i) + c + w.slice(i + 1); if (dicc.has(x)) v.push(x); }
  return v;
}
const unaLetra = (a, b) => a.length === b.length && [...a].filter((c, i) => c !== b[i]).length === 1;
// Camino más corto entre dos palabras (búsqueda desde los dos extremos, para gastar poco).
function caminoMasCorto(a, b) {
  if (a === b) return [a];
  const dicc = dicc4();
  const padresA = new Map([[a, null]]), padresB = new Map([[b, null]]);
  let fronA = [a], fronB = [b];
  for (let prof = 0; prof < 12 && fronA.length && fronB.length; prof++) {
    const expandeA = fronA.length <= fronB.length;
    const [fron, padres, otros] = expandeA ? [fronA, padresA, padresB] : [fronB, padresB, padresA];
    const nueva = [];
    for (const x of fron) for (const y of vecinas(x, dicc)) {
      if (padres.has(y)) continue;
      padres.set(y, x);
      if (otros.has(y)) {
        const ida = []; for (let z = y; z !== null; z = padresA.get(z)) ida.unshift(z);
        const vuelta = []; for (let z = padresB.get(y); z !== null; z = padresB.get(z)) vuelta.push(z);
        return [...ida, ...vuelta];
      }
      nueva.push(y);
    }
    if (expandeA) fronA = nueva; else fronB = nueva;
  }
  return null;
}

function escaleraDelDia(ahora = new Date()) {
  const k = diaIndex(ahora) - Math.round((INICIO_ESCALERA - FECHA_INICIO) / 86400000);
  const n = CALENDARIO.length;
  const [inicio, fin, camino] = CALENDARIO[((k % n) + n) % n];
  const c = camino.split(' ');
  return { numero: Math.max(k + 1, 1), inicio, fin, camino: c, par: c.length - 1 };
}

async function leerEscalera(request, env, numero) {
  const p = await leerCookie(request, env, COOKIE_ESCALERA);
  if (!p || p.n !== numero) return { n: numero, t: null, p: [], h: 0, e: 0, ms: 0 };
  return { n: numero, t: typeof p.t === 'number' ? p.t : null, p: Array.isArray(p.p) ? p.p.slice(0, 40).map(String) : [], h: Number(p.h) || 0, e: Number(p.e) || 0, ms: Number(p.ms) || 0 };
}
const limiteEscalera = (partida) => partida.t + LIMITE_ESCALERA_MS - partida.h * PISTA_ESCALERA_MS;

function estadoEscalera(partida, dia, ahora) {
  if (partida.t === null) return { numero: dia.numero, empezado: false, limite: LIMITE_ESCALERA_MS / 1000, longitud: 4, pistaSegundos: PISTA_ESCALERA_MS / 1000 };
  const salida = {
    numero: dia.numero, empezado: true, limite: LIMITE_ESCALERA_MS / 1000, pistaSegundos: PISTA_ESCALERA_MS / 1000,
    inicio: dia.inicio, fin: dia.fin, par: dia.par, pasos: partida.p, pistas: partida.h,
    restante: Math.max(0, Math.round((limiteEscalera(partida) - ahora) / 100) / 10),
    finished: partida.e > 0, ganado: partida.e === 1,
  };
  if (partida.e === 1) salida.segundos = Math.round(partida.ms / 100) / 10;
  if (partida.e > 0) {
    salida.camino = dia.camino;
    if (partida.e === 2) { const resto = caminoMasCorto(partida.p[partida.p.length - 1] || dia.inicio, dia.fin); salida.faltaban = resto ? resto.length - 1 : null; }
  }
  return salida;
}

async function responderEscalera(env, partida, dia, ahora, extra = {}, status = 200) {
  return json({ ...extra, ...estadoEscalera(partida, dia, ahora) }, status, { 'Set-Cookie': await escribirCookie(env, COOKIE_ESCALERA, partida) });
}

async function accionEscalera(request, env, tipo) {
  let datos = {};
  if (request.method === 'POST') { try { datos = await request.json(); } catch { return json({ error: 'Petición no válida.' }, 400); } }
  const dia = escaleraDelDia();
  const ahora = Date.now();
  if (tipo !== 'reto' && Number(datos.numero) !== dia.numero) return json({ error: 'La escalera ha cambiado. Recarga la página.' }, 409);
  const partida = await leerEscalera(request, env, dia.numero);
  // Si se acabó el tiempo, la partida termina, la pida quien la pida.
  const caducada = partida.t !== null && partida.e === 0 && ahora > limiteEscalera(partida) + MARGEN_ESCALERA_MS;
  if (caducada) partida.e = 2;
  if (tipo === 'reto') return caducada ? responderEscalera(env, partida, dia, ahora) : json(estadoEscalera(partida, dia, ahora));
  if (tipo === 'empezar') {
    if (partida.t === null) partida.t = ahora;
    return responderEscalera(env, partida, dia, ahora);
  }
  if (partida.t === null) return json({ error: 'Pulsa «Empezar» primero.' }, 400);
  if (partida.e > 0) return responderEscalera(env, partida, dia, ahora, caducada ? { tiempo: true } : { error: 'Ya has jugado la escalera de hoy.' }, caducada ? 200 : 403);
  const ultima = partida.p[partida.p.length - 1] || dia.inicio;

  if (tipo === 'paso') {
    const palabra = normalize(String(datos.palabra || '').slice(0, 10));
    if (palabra.length !== 4) return json({ error: 'Tienen que ser 4 letras.' }, 400);
    if (!unaLetra(ultima, palabra)) return json({ error: 'Cambia una sola letra, sin moverlas de sitio.' }, 400);
    if (palabra === dia.inicio || partida.p.includes(palabra)) return json({ error: 'Esa palabra ya está en tu escalera.' }, 400);
    if (!dicc4().has(palabra)) return json({ error: `«${palabra}» no está en el diccionario.` }, 400);
    partida.p.push(palabra);
    if (palabra === dia.fin) { partida.e = 1; partida.ms = ahora - partida.t + partida.h * PISTA_ESCALERA_MS; }
    return responderEscalera(env, partida, dia, ahora);
  }
  if (tipo === 'deshacer') {
    if (partida.p.length) partida.p.pop();
    return responderEscalera(env, partida, dia, ahora);
  }
  if (tipo === 'pista') {
    if (limiteEscalera(partida) - ahora <= PISTA_ESCALERA_MS) return json({ error: 'No te queda tiempo suficiente para una pista.' }, 400);
    const camino = caminoMasCorto(ultima, dia.fin);
    if (!camino || camino.length < 2) return json({ error: 'No hay pista disponible.' }, 400);
    partida.h += 1;
    const siguiente = camino[1];
    partida.p.push(siguiente);
    if (siguiente === dia.fin) { partida.e = 1; partida.ms = ahora - partida.t + partida.h * PISTA_ESCALERA_MS; }
    return responderEscalera(env, partida, dia, ahora, { pista: siguiente });
  }
  return json({ error: 'No encontrado.' }, 404);
}

// ================= CIFRAS =================
function cifrasDelDia(ahora = new Date()) {
  const k = diaIndex(ahora) - Math.round((INICIO_CIFRAS - FECHA_INICIO) / 86400000);
  const n = CALENDARIO_CIFRAS.length;
  const [numeros, objetivo, solucion] = CALENDARIO_CIFRAS[((k % n) + n) % n];
  return { numero: Math.max(k + 1, 1), numeros, objetivo, solucion };
}

async function leerCifras(request, env, numero) {
  const p = await leerCookie(request, env, COOKIE_CIFRAS);
  if (!p || p.n !== numero) return { n: numero, t: null, o: [], e: 0, ms: 0 };
  return { n: numero, t: typeof p.t === 'number' ? p.t : null, o: Array.isArray(p.o) ? p.o.slice(0, 5) : [], e: Number(p.e) || 0, ms: Number(p.ms) || 0 };
}

const SIMBOLO = { '+': '+', '-': '−', '*': '×', '/': '÷' };
// Rehace las operaciones desde los seis números. Cada operación usa dos números disponibles
// (por su posición) y añade el resultado al final. Devuelve null si alguna no es válida.
function aplicarCifras(numeros, ops) {
  const lista = numeros.map((v) => ({ v, usado: false }));
  const pasos = [];
  for (const [i, op, j] of ops) {
    const a = lista[i], b = lista[j];
    if (!a || !b || i === j || a.usado || b.usado) return null;
    let r;
    if (op === '+') r = a.v + b.v;
    else if (op === '-') r = a.v - b.v;
    else if (op === '*') r = a.v * b.v;
    else if (op === '/') r = b.v !== 0 && a.v % b.v === 0 ? a.v / b.v : NaN;
    else return null;
    if (!Number.isInteger(r) || r <= 0) return null;
    a.usado = b.usado = true;
    lista.push({ v: r, usado: false });
    pasos.push(`${a.v} ${SIMBOLO[op]} ${b.v} = ${r}`);
  }
  return { lista, pasos };
}

function estadoCifras(partida, dia, ahora) {
  if (partida.t === null) return { numero: dia.numero, empezado: false, limite: LIMITE_CIFRAS_MS / 1000 };
  const calc = aplicarCifras(dia.numeros, partida.o) || aplicarCifras(dia.numeros, []);
  const valores = calc.lista.map((x) => x.v);
  const mejor = valores.reduce((m, v) => (Math.abs(v - dia.objetivo) < Math.abs(m - dia.objetivo) ? v : m), valores[0]);
  const salida = {
    numero: dia.numero, empezado: true, limite: LIMITE_CIFRAS_MS / 1000,
    objetivo: dia.objetivo, lista: calc.lista, pasos: calc.pasos, mejor, distancia: Math.abs(mejor - dia.objetivo),
    restante: Math.max(0, Math.round((partida.t + LIMITE_CIFRAS_MS - ahora) / 100) / 10),
    finished: partida.e > 0, exacto: mejor === dia.objetivo,
  };
  if (partida.e > 0) {
    salida.solucion = dia.solucion;
    if (salida.exacto) salida.segundos = Math.round(partida.ms / 100) / 10;
  }
  return salida;
}

async function accionCifras(request, env, tipo) {
  let datos = {};
  if (request.method === 'POST') { try { datos = await request.json(); } catch { return json({ error: 'Petición no válida.' }, 400); } }
  const dia = cifrasDelDia();
  const ahora = Date.now();
  if (tipo !== 'reto' && Number(datos.numero) !== dia.numero) return json({ error: 'El reto ha cambiado. Recarga la página.' }, 409);
  const partida = await leerCifras(request, env, dia.numero);
  const responder = async (extra = {}, status = 200) =>
    json({ ...extra, ...estadoCifras(partida, dia, ahora) }, status, { 'Set-Cookie': await escribirCookie(env, COOKIE_CIFRAS, partida) });
  const caducada = partida.t !== null && partida.e === 0 && ahora > partida.t + LIMITE_CIFRAS_MS + MARGEN_CIFRAS_MS;
  if (caducada) partida.e = 2;
  if (tipo === 'reto') return caducada ? responder() : json(estadoCifras(partida, dia, ahora));
  if (tipo === 'empezar') { if (partida.t === null) partida.t = ahora; return responder(); }
  if (partida.t === null) return json({ error: 'Pulsa «Empezar» primero.' }, 400);
  if (partida.e > 0) return responder(caducada ? { tiempo: true } : { error: 'Ya has jugado las cifras de hoy.' }, caducada ? 200 : 403);

  if (tipo === 'op') {
    const op = [Number(datos.a), String(datos.op), Number(datos.b)];
    const prueba = aplicarCifras(dia.numeros, [...partida.o, op]);
    if (!prueba) return json({ error: 'Esa operación no vale: el resultado tiene que ser un número entero positivo.' }, 400);
    partida.o.push(op);
    if (prueba.lista[prueba.lista.length - 1].v === dia.objetivo) { partida.e = 1; partida.ms = ahora - partida.t; }
    return responder();
  }
  if (tipo === 'deshacer') { partida.o.pop(); return responder(); }
  if (tipo === 'plantarse') { partida.e = 1; partida.ms = ahora - partida.t; return responder(); }
  return json({ error: 'No encontrado.' }, 404);
}

// ================= EL CHOUSCO =================
// Cada día: 1 muy difícil, 2 de nivel medio y 2 fáciles, con letras distintas. Cada nivel se recorre
// en un orden barajado fijo, consumiendo las palabras de una en una: ninguna se repite hasta que se
// han usado todas las de su nivel. Se simula desde el día 1 (es rápido) y se guarda el último cálculo.
let cacheChousco = { k: -1, dia: null };
function calendarioChousco(k) {
  if (cacheChousco.k === k) return cacheChousco.dia;
  const niveles = [[DIFICIL_CHOUSCO, 3, 1, 911], [MEDIO_CHOUSCO, 2, 2, 577], [BANCO_CHOUSCO, 1, 2, 313]].map(([banco, nivel, cuantas, semilla]) => {
    const todas = Object.keys(banco).sort().flatMap((l) => banco[l].map((p) => ({ ...p, letra: l, nivel })));
    return { cuantas, cola: barajar(todas, semilla), pos: 0 };
  });
  let elegidas = [];
  for (let d = 0; d <= k; d++) {
    const usadas = [];
    elegidas = [];
    for (const nv of niveles) {
      const cola = nv.cola, n = cola.length;
      for (let c = 0; c < nv.cuantas; c++) {
        let off = 0;
        while (off < n && usadas.includes(cola[(nv.pos + off) % n].letra)) off++;
        // La elegida pasa a la posición actual (intercambio) para no saltarse ninguna palabra.
        const a = nv.pos % n, b = (nv.pos + off) % n;
        const p = cola[b]; cola[b] = cola[a]; cola[a] = p;
        nv.pos++;
        usadas.push(p.letra);
        elegidas.push(p);
      }
    }
  }
  const dia = elegidas.map((p) => ({ letra: p.letra, nivel: p.nivel, palabra: p.palabra, def: p.def, validas: [p.palabra, ...(p.alt || [])].map(normalize) }));
  dia.sort((x, y) => x.letra.localeCompare(y.letra, 'es'));
  cacheChousco = { k, dia };
  return dia;
}

function chouscoDelDia(ahora = new Date()) {
  const k = diaIndex(ahora) - Math.round((INICIO_CHOUSCO - FECHA_INICIO) / 86400000);
  const numero = Math.max(k + 1, 1);
  const palabras = calendarioChousco(Math.max(k, 0));
  return { numero, palabras };
}

async function leerChousco(request, env, numero) {
  const p = await leerCookie(request, env, COOKIE_CHOUSCO);
  const vacia = { n: numero, t: null, r: Array(LETRAS_CHOUSCO).fill(0), a: Array(LETRAS_CHOUSCO).fill(0), e: 0, ms: 0 };
  if (!p || p.n !== numero) return vacia;
  return { ...vacia, t: typeof p.t === 'number' ? p.t : null, r: Array.isArray(p.r) ? p.r.slice(0, LETRAS_CHOUSCO) : vacia.r, a: Array.isArray(p.a) ? p.a.slice(0, LETRAS_CHOUSCO) : vacia.a, e: Number(p.e) || 0, ms: Number(p.ms) || 0 };
}

// Patrón que se ve con las ayudas: la primera letra siempre; la 1.ª ayuda añade la longitud y la 2.ª letra, la 2.ª ayuda la última.
function patronChousco(palabra, ayudas) {
  const letras = [...normalize(palabra)];
  return letras.map((c, i) => (i === 0 || (ayudas >= 1 && i === 1) || (ayudas >= 2 && i === letras.length - 1) ? c : '_')).join(' ');
}
const puntosPalabra = (estado, ayudas) => (estado === 1 ? PUNTOS.acierto - PUNTOS.ayuda * ayudas : estado === 2 ? -PUNTOS.fallo : 0);

function estadoChousco(partida, dia, ahora) {
  const base = { numero: dia.numero, empezado: partida.t !== null, limite: LIMITE_CHOUSCO_MS / 1000, puntosMax: PUNTOS.acierto * LETRAS_CHOUSCO, maxAyudas: MAX_AYUDAS };
  if (partida.t === null) return base;
  const fin = partida.e > 0;
  return {
    ...base,
    restante: Math.max(0, Math.round((partida.t + LIMITE_CHOUSCO_MS - ahora) / 100) / 10),
    finished: fin,
    puntos: dia.palabras.reduce((s, _, i) => s + puntosPalabra(partida.r[i], partida.a[i]), 0),
    segundos: fin ? Math.round(partida.ms / 100) / 10 : undefined,
    letras: dia.palabras.map((p, i) => ({
      letra: p.letra, nivel: p.nivel, def: p.def, estado: partida.r[i], ayudas: partida.a[i],
      patron: partida.a[i] > 0 ? patronChousco(p.palabra, partida.a[i]) : null,
      puntos: puntosPalabra(partida.r[i], partida.a[i]),
      ...(fin || partida.r[i] !== 0 ? { palabra: p.palabra } : {}),
    })),
  };
}

async function accionChousco(request, env, tipo) {
  let datos = {};
  if (request.method === 'POST') { try { datos = await request.json(); } catch { return json({ error: 'Petición no válida.' }, 400); } }
  const dia = chouscoDelDia();
  const ahora = Date.now();
  if (tipo !== 'reto' && Number(datos.numero) !== dia.numero) return json({ error: 'El chousco ha cambiado. Recarga la página.' }, 409);
  const partida = await leerChousco(request, env, dia.numero);
  const responder = async (extra = {}, status = 200) =>
    json({ ...extra, ...estadoChousco(partida, dia, ahora) }, status, { 'Set-Cookie': await escribirCookie(env, COOKIE_CHOUSCO, partida) });
  const terminar = () => { partida.e = 1; partida.ms = Math.min(LIMITE_CHOUSCO_MS, ahora - partida.t); };
  const caducada = partida.t !== null && partida.e === 0 && ahora > partida.t + LIMITE_CHOUSCO_MS + MARGEN_CHOUSCO_MS;
  if (caducada) terminar();
  if (tipo === 'reto') return caducada ? responder() : json(estadoChousco(partida, dia, ahora));
  if (tipo === 'empezar') { if (partida.t === null) partida.t = ahora; return responder(); }
  if (partida.t === null) return json({ error: 'Pulsa «Empezar» primero.' }, 400);
  if (partida.e > 0) return responder(caducada ? { tiempo: true } : { error: 'Ya has jugado el chousco de hoy.' }, caducada ? 200 : 403);
  if (tipo === 'plantarse') { terminar(); return responder(); }

  const i = Number(datos.indice);
  if (!Number.isInteger(i) || i < 0 || i >= LETRAS_CHOUSCO) return json({ error: 'Letra no válida.' }, 400);
  if (partida.r[i] !== 0) return json({ error: 'Esa letra ya está contestada.' }, 400);
  if (tipo === 'ayuda') {
    if (partida.a[i] >= MAX_AYUDAS) return json({ error: 'Ya has usado las dos ayudas de esta letra.' }, 400);
    partida.a[i] += 1;
    return responder();
  }
  if (tipo === 'responder') {
    const resp = normalize(String(datos.respuesta || '').slice(0, 40));
    if (!resp) return json({ error: 'Escribe una respuesta o pasa palabra.' }, 400);
    const acierto = dia.palabras[i].validas.includes(resp);
    partida.r[i] = acierto ? 1 : 2;
    if (partida.r.every((x) => x !== 0)) terminar();
    return responder({ acierto });
  }
  return json({ error: 'No encontrado.' }, 404);
}

// ================= LA HISTORIA (temporadas) =================
// Se juega la temporada más reciente cuya fecha de inicio ya ha llegado. Las temporadas con
// "etapas" tienen una decisión por día; las que tienen "capitulos" tienen tres escenas por día.
const AVANCE_CAPITULO = (s) => (s >= 3 ? 2 : s >= 2 ? 1 : s >= -1 ? 0 : -1); // suma de las 3 notas → capítulos
const INICIO_MENU_HISTORIA = '2026-11-11'; // referencia fija para el registro de días del menú (no tocar)
const normalizarTemporada = (t) => t.capitulos
  ? { ...t, unidad: 'Capítulo', triple: true, capitulos: t.capitulos }
  : { ...t, unidad: 'Etapa', triple: false, capitulos: t.etapas.map((e) => ({ titulo: e.titulo, regreso: e.regreso, escenas: [{ texto: e.texto, opciones: e.opciones }] })) };
const TEMPORADAS = [TEMPORADA, TEMPORADA_2].map(normalizarTemporada);
const diaDeFecha = (iso) => diaIndex(new Date(Date.parse(iso + 'T12:00:00Z')));
function datosHistoria(ahora = new Date()) {
  const hoy = diaIndex(ahora);
  const abiertas = TEMPORADAS.filter((t) => diaDeFecha(t.inicio) <= hoy);
  const temp = abiertas.length ? abiertas[abiertas.length - 1] : TEMPORADAS[0];
  const siguiente = TEMPORADAS.find((t) => diaDeFecha(t.inicio) > hoy) || null;
  return { temp, hoy, diaTemporada: hoy - diaDeFecha(temp.inicio) + 1, diaMenu: hoy - diaDeFecha(INICIO_MENU_HISTORIA) + 1, abierta: abiertas.length > 0, total: temp.capitulos.length, siguiente };
}
async function leerHistoria(request, env, temp) {
  const p = await leerCookie(request, env, COOKIE_HISTORIA);
  // ce: escena actual del capítulo · cn: notas del capítulo en curso · ch: lo ocurrido en el capítulo
  if (!p || p.s !== temp.id) return { s: temp.id, j: crypto.randomUUID(), pf: null, pos: 1, d: 0, u: null, fin: 0, res: null, reg: false, ce: 0, cn: [], ch: [] };
  return { ce: 0, cn: [], ch: [], ...p };
}
// Recuento de jugadores por capítulo (necesita el espacio KV "HISTORIA"; si no existe, no hay comparativa).
async function recuentoHistoria(env, temp) {
  if (!env.HISTORIA) return null;
  const cache = caches.default, claveCache = new Request(`https://cache.interno/historia/${temp.id}`);
  const guardado = await cache.match(claveCache);
  if (guardado) return guardado.json();
  const jugadores = [];
  let cursor;
  do {
    const r = await env.HISTORIA.list({ prefix: `t${temp.id}:`, cursor });
    r.keys.forEach((k) => k.metadata && jugadores.push(k.metadata));
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor);
  await cache.put(claveCache, new Response(JSON.stringify(jugadores), { headers: { 'Cache-Control': 'max-age=120' } }));
  return jugadores;
}
function comparativaHistoria(jugadores, partida, total) {
  if (!jugadores) return null;
  const porEtapa = Array(total).fill(0);
  let llegados = 0, mejor = null;
  for (const j of jugadores) {
    if (j.f) { llegados++; mejor = mejor === null ? j.f : Math.min(mejor, j.f); } else if (j.p >= 1 && j.p <= total) porEtapa[j.p - 1]++;
  }
  const yo = partida.fin ? null : partida.pos;
  const enJuego = jugadores.filter((j) => !j.f);
  return {
    jugadores: jugadores.length, porEtapa, llegados, mejorDias: mejor,
    delante: yo ? enJuego.filter((j) => j.p > yo).length + llegados : null,
    igual: yo ? Math.max(0, enJuego.filter((j) => j.p === yo).length - (partida.pf ? 1 : 0)) : null,
    detras: yo ? enJuego.filter((j) => j.p < yo).length : null,
    puesto: partida.fin ? jugadores.filter((j) => j.f && j.f < partida.fin).length + 1 : null,
  };
}
function estadoHistoria(partida, info, jugadores) {
  const temp = info.temp;
  const jugadoHoy = partida.u === info.hoy;
  const salida = {
    temporada: { id: temp.id, nombre: temp.nombre, inicio: temp.inicio, abierta: info.abierta, dia: info.diaTemporada, diaMenu: info.diaMenu, etapas: info.total, unidad: temp.unidad, escenas: temp.triple ? 3 : 1 },
    siguiente: info.siguiente ? { id: info.siguiente.id, nombre: info.siguiente.nombre, inicio: info.siguiente.inicio } : null,
    perfiles: PERFILES,
    jugador: { perfil: partida.pf, pos: partida.pos, dias: partida.d, jugadoHoy, terminado: !!partida.fin, diasFinal: partida.fin || null },
    comparativa: comparativaHistoria(jugadores, partida, info.total),
  };
  if (jugadoHoy && partida.res && partida.res.sel) {
    const cap = temp.capitulos[partida.res.etapa - 1];
    const escenas = detalle(cap, partida.res.sel);
    salida.ultimo = { titulo: cap.titulo, avance: partida.res.avance, llegada: partida.res.llegada, unidad: temp.unidad, suma: partida.res.suma, escenas, opcion: escenas[0].opcion, texto: escenas[0].texto };
  }
  if (partida.fin) salida.final = temp.final;
  else if (info.abierta && partida.pf) {
    const c = temp.capitulos[partida.pos - 1];
    const e = c.escenas[partida.ce] || c.escenas[0];
    salida.etapa = {
      n: partida.pos, titulo: c.titulo, regreso: partida.reg && partida.ce === 0 ? c.regreso : null,
      escena: partida.ce + 1, escenas: c.escenas.length, hechas: detalle(c, partida.ch),
      texto: e.texto, opciones: e.opciones.map((o) => ({ texto: o.texto, perfil: o.perfil })),
    };
  }
  return salida;
}
async function guardarRecuento(env, partida, temp) {
  if (!env.HISTORIA || !partida.pf) return;
  await env.HISTORIA.put(`t${temp.id}:${partida.j}`, '1', { metadata: { p: partida.pos, f: partida.fin || 0 } });
  await caches.default.delete(new Request(`https://cache.interno/historia/${temp.id}`));
}
function tirarDado(opcion, perfil) {
  const res = opcion.resultados.map((r) => ({ ...r }));
  if (opcion.perfil && opcion.perfil === perfil && res.length > 1) {
    const extra = Math.min(BONUS_PERFIL, res[res.length - 1].p);
    res[0].p += extra; res[res.length - 1].p -= extra;
  }
  const azar = crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
  let acum = 0;
  for (let i = 0; i < res.length; i++) { acum += res[i].p; if (azar < acum) return { ...opcion.resultados[i], i }; }
  return { ...opcion.resultados[res.length - 1], i: res.length - 1 };
}
// Rehace los textos de lo elegido a partir de los índices guardados [opción, resultado].
const detalle = (capitulo, sel) => sel.map(([o, r], k) => {
  const op = capitulo.escenas[k].opciones[o];
  return { opcion: op.texto, texto: op.resultados[r].texto, nota: op.resultados[r].nota };
});
// Cierra el día: mueve al jugador según el avance y guarda el resumen.
function cerrarDia(partida, info, capitulo, avance, extra) {
  const temp = info.temp;
  const desde = partida.pos;
  partida.pos = Math.max(1, partida.pos + avance);
  partida.d += 1;
  partida.u = info.hoy;
  partida.reg = partida.pos < desde;
  if (partida.pos > info.total) { partida.pos = info.total; partida.fin = partida.d; }
  partida.res = { etapa: desde, avance: partida.pos - desde + (partida.fin ? 1 : 0), llegada: !!partida.fin, ...extra };
  partida.ce = 0; partida.cn = []; partida.ch = [];
}
async function accionHistoria(request, env, tipo) {
  let datos = {};
  if (request.method === 'POST') { try { datos = await request.json(); } catch { return json({ error: 'Petición no válida.' }, 400); } }
  const info = datosHistoria();
  const temp = info.temp;
  const partida = await leerHistoria(request, env, temp);
  const responder = async (extra = {}, status = 200) =>
    json({ ...extra, ...estadoHistoria(partida, info, await recuentoHistoria(env, temp)) }, status, { 'Set-Cookie': await escribirCookie(env, COOKIE_HISTORIA, partida, VIDA_COOKIE_HISTORIA) });
  if (tipo === 'estado') return responder();
  if (!info.abierta) return json({ error: 'La temporada todavía no ha empezado.' }, 400);
  if (partida.fin) return responder({ error: 'Ya has llegado al final de esta temporada.' }, 403);
  if (tipo === 'perfil') {
    if (partida.pf) return json({ error: 'Ya has elegido tu perfil.' }, 400);
    if (!PERFILES[datos.perfil]) return json({ error: 'Perfil no válido.' }, 400);
    partida.pf = datos.perfil;
    await guardarRecuento(env, partida, temp);
    return responder();
  }
  if (tipo === 'decidir') {
    if (!partida.pf) return json({ error: 'Elige primero tu perfil.' }, 400);
    if (partida.u === info.hoy) return responder({ error: 'Hoy ya has jugado. Vuelve mañana.' }, 403);
    const capitulo = temp.capitulos[partida.pos - 1];
    const escena = capitulo.escenas[partida.ce];
    const opcion = escena && escena.opciones[Number(datos.opcion)];
    if (!opcion) return json({ error: 'Opción no válida.' }, 400);
    const r = tirarDado(opcion, partida.pf);
    if (!temp.triple) {
      cerrarDia(partida, info, capitulo, r.avance, { sel: [[Number(datos.opcion), r.i]] });
    } else {
      partida.cn.push(r.nota);
      partida.ch.push([Number(datos.opcion), r.i]);
      partida.ce += 1;
      if (partida.ce >= capitulo.escenas.length) {
        const suma = partida.cn.reduce((a, b) => a + b, 0);
        cerrarDia(partida, info, capitulo, AVANCE_CAPITULO(suma), { sel: partida.ch, suma });
      } else {
        return responder({ paso: { opcion: opcion.texto, texto: r.texto, nota: r.nota } });
      }
    }
    await guardarRecuento(env, partida, temp);
    return responder();
  }
  return json({ error: 'No encontrado.' }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Reto de hoy + lo que este jugador ya ha intentado hoy. La respuesta solo va si ya terminó.
    if (url.pathname === '/api/reto' && request.method === 'GET') {
      const reto = retoDelDia();
      const partida = await leerPartida(request, env, reto.numero);
      return json({
        numero: reto.numero,
        length: reto.respuesta.length,
        phrase: fraseConHueco(reto.puzzle, reto.respuesta.length),
        ...estadoPartida(partida, reto),
      });
    }

    // Comprueba un intento. El número de intento lo lleva el servidor, no el navegador.
    if (url.pathname === '/api/intento' && request.method === 'POST') {
      let datos;
      try {
        datos = await request.json();
      } catch {
        return json({ error: 'Petición no válida.' }, 400);
      }
      const reto = retoDelDia();
      if (Number(datos.numero) !== reto.numero) {
        return json({ error: 'El reto ha cambiado. Recarga la página.' }, 409);
      }
      const intento = normalize(typeof datos.guess === 'string' ? datos.guess.slice(0, 40) : '');
      if (intento.length !== reto.respuesta.length) return json({ error: 'Petición no válida.' }, 400);

      const partida = await leerPartida(request, env, reto.numero);
      if (estadoPartida(partida, reto).finished) {
        return json({ error: 'Ya has jugado el reto de hoy.', ...estadoPartida(partida, reto) }, 403);
      }

      const correct = intento === reto.respuesta;
      // Las palabras que no existen no gastan intento.
      if (!correct && !(await esPalabraValida(env, url.origin, intento))) {
        return json({ invalid: true });
      }

      partida.g.push(intento);
      const estado = estadoPartida(partida, reto);
      const salida = { states: colorear(intento, reto.respuesta), correct, finished: estado.finished };
      if (estado.finished) {
        salida.answer = estado.answer;
        salida.note = estado.note;
      }
      return json(salida, 200, { 'Set-Cookie': await cookiePartida(env, partida) });
    }

    if (url.pathname === '/api/conexiones/reto' && request.method === 'GET') {
      const dia = conexionDelDia();
      return json(estadoConexion(await leerConexion(request, env, dia.numero), dia));
    }
    if (url.pathname === '/api/conexiones/intento' && request.method === 'POST') {
      return intentoConexion(request, env);
    }

    if (url.pathname === '/api/duelo/reto' && request.method === 'GET') return retoDuelo(request, env);
    if (url.pathname === '/api/duelo/respuesta' && request.method === 'POST') return respuestaDuelo(request, env);

    if (url.pathname === '/api/apuesta/reto' && request.method === 'GET') {
      const dia = apuestaDelDia();
      return json(estadoApuesta(await leerApuesta(request, env, dia.numero), dia));
    }
    if (url.pathname === '/api/apuesta/letra' && request.method === 'POST') return accionApuesta(request, env, 'letra');
    if (url.pathname === '/api/apuesta/resolver' && request.method === 'POST') return accionApuesta(request, env, 'resolver');
    if (url.pathname === '/api/apuesta/comodin' && request.method === 'POST') return accionApuesta(request, env, 'comodin');

    if (url.pathname === '/api/escalera/reto' && request.method === 'GET') return accionEscalera(request, env, 'reto');
    if (url.pathname === '/api/historia/estado' && request.method === 'GET') return accionHistoria(request, env, 'estado');
    if (url.pathname === '/api/historia/perfil' && request.method === 'POST') return accionHistoria(request, env, 'perfil');
    if (url.pathname === '/api/historia/decidir' && request.method === 'POST') return accionHistoria(request, env, 'decidir');
    if (url.pathname === '/api/chousco/reto' && request.method === 'GET') return accionChousco(request, env, 'reto');
    for (const accion of ['empezar', 'responder', 'ayuda', 'plantarse']) {
      if (url.pathname === '/api/chousco/' + accion && request.method === 'POST') return accionChousco(request, env, accion);
    }
    if (url.pathname === '/api/cifras/reto' && request.method === 'GET') return accionCifras(request, env, 'reto');
    for (const accion of ['empezar', 'op', 'deshacer', 'plantarse']) {
      if (url.pathname === '/api/cifras/' + accion && request.method === 'POST') return accionCifras(request, env, accion);
    }
    for (const accion of ['empezar', 'paso', 'deshacer', 'pista']) {
      if (url.pathname === '/api/escalera/' + accion && request.method === 'POST') return accionEscalera(request, env, accion);
    }

    if (url.pathname.startsWith('/api/')) return json({ error: 'No encontrado.' }, 404);
    return env.ASSETS.fetch(request);
  },
};
