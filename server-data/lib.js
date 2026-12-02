import { PUZZLES } from './puzzles.js';

// Día 1 del juego: 21 de octubre de 2026 (el mes va de 0 a 11, así que 9 = octubre).
export const FECHA_INICIO = Date.UTC(2026, 9, 21);

// Quita tildes (pero conserva la Ñ), pasa a mayúsculas y deja solo letras.
export function normalize(s) {
  return String(s)
    .normalize('NFD')
    .replace(/n\u0303/gi, 'ñ') // la Ñ es una letra propia: se conserva
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-ZÑ]/g, '');
}

// Hora a la que cambian los retos de todos los juegos (hora peninsular). Entre las 0:00 y esa hora
// sigue contando como el día anterior.
export const HORA_CAMBIO = 2;

// Número de días desde FECHA_INICIO, usando siempre la fecha de Madrid (desplazada HORA_CAMBIO horas).
export function diaIndex(ahora = new Date()) {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(new Date(ahora.getTime() - HORA_CAMBIO * 3600000))
    .split('-')
    .map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - FECHA_INICIO) / 86400000);
}

export function retoDelDia(ahora = new Date()) {
  const i = diaIndex(ahora);
  const n = PUZZLES.length;
  const puzzle = PUZZLES[((i % n) + n) % n];
  return { numero: Math.max(i + 1, 1), puzzle, respuesta: normalize(puzzle.respuesta) };
}

function escaparHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Frase lista para mostrar, con el hueco del tamaño de la respuesta.
export function fraseConHueco(puzzle, longitud) {
  const hueco = '<span class="blank">' + '_'.repeat(longitud) + '</span>';
  return escaparHtml(puzzle.frase).replace('[HUECO]', hueco);
}

// verde = letra y posición correctas, azul = letra en otra posición, gris = no aparece.
export function colorear(intento, respuesta) {
  const restantes = {};
  [...respuesta].forEach((ch) => (restantes[ch] = (restantes[ch] || 0) + 1));
  const estados = Array(intento.length).fill('gray');
  [...intento].forEach((ch, i) => {
    if (ch === respuesta[i]) {
      estados[i] = 'green';
      restantes[ch]--;
    }
  });
  [...intento].forEach((ch, i) => {
    if (estados[i] !== 'green' && restantes[ch] > 0) {
      estados[i] = 'blue';
      restantes[ch]--;
    }
  });
  return estados;
}
