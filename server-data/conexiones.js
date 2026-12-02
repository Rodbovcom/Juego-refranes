// CONEXIONES REFRANERAS (privado: este archivo NO se publica, solo lo usa el servidor).
//
// Cada día es un bloque { grupos: [...] } con 5 grupos de 4 palabras:
//   - nivel 1 a 4: refranes auténticos (1 = el más fácil, 4 = el más difícil).
//   - nivel 5: el refrán cruzado de Rodrigo (el grupo sorpresa). Lleva "nota".
// Reglas: 20 palabras distintas por día (sin repetir ninguna, tampoco con/sin tilde).
// Lo divertido son las trampas: palabras que parecen de un grupo y son de otro.
//
// El orden importa: el primer bloque sale el día INICIO, el segundo al día siguiente...
// Al llegar al final, vuelve a empezar. Añade bloques nuevos siempre al final.
// Cuida las comillas dobles y las comas: una coma de más o de menos rompe el servidor.

export const INICIO = Date.UTC(2026, 10, 3); // 3 de noviembre de 2026 (el mes va de 0 a 11)

export const CONEXIONES = [
  {
    grupos: [
      { nivel: 1, refran: "Perro ladrador, poco mordedor", palabras: ["PERRO", "LADRADOR", "POCO", "MORDEDOR"] },
      { nivel: 2, refran: "En boca cerrada no entran moscas", palabras: ["BOCA", "CERRADA", "ENTRAN", "MOSCAS"] },
      { nivel: 3, refran: "Agua que no has de beber, déjala correr", palabras: ["AGUA", "BEBER", "DÉJALA", "CORRER"] },
      { nivel: 4, refran: "A caballo regalado no le mires el diente", palabras: ["CABALLO", "REGALADO", "MIRES", "DIENTE"] },
      { nivel: 5, refran: "Un clavo saca otro calvo", palabras: ["CLAVO", "SACA", "OTRO", "CALVO"],
        nota: "El original dice «otro clavo». Rodrigo lo leyó deprisa y cambió dos letras de sitio." },
    ],
  },
  {
    grupos: [
      { nivel: 1, refran: "Más vale pájaro en mano que ciento volando", palabras: ["PÁJARO", "MANO", "CIENTO", "VOLANDO"] },
      { nivel: 2, refran: "Dime con quién andas y te diré quién eres", palabras: ["DIME", "ANDAS", "DIRÉ", "ERES"] },
      { nivel: 3, refran: "A quien madruga, Dios le ayuda", palabras: ["QUIEN", "MADRUGA", "DIOS", "AYUDA"] },
      { nivel: 4, refran: "Camarón que se duerme, se lo lleva la corriente", palabras: ["CAMARÓN", "DUERME", "LLEVA", "CORRIENTE"] },
      { nivel: 5, refran: "No por mucho madrugar, amanece más soleado", palabras: ["MUCHO", "MADRUGAR", "AMANECE", "SOLEADO"],
        nota: "El original dice «amanece más temprano». Rodrigo no pide milagros: que salga el sol, por lo menos." },
    ],
  },
  {
    grupos: [
      { nivel: 1, refran: "En casa del herrero, cuchillo de palo", palabras: ["CASA", "HERRERO", "CUCHILLO", "PALO"] },
      { nivel: 2, refran: "Cría cuervos y te sacarán los ojos", palabras: ["CRÍA", "CUERVOS", "SACARÁN", "OJOS"] },
      { nivel: 3, refran: "Quien siembra vientos recoge tempestades", palabras: ["SIEMBRA", "VIENTOS", "RECOGE", "TEMPESTADES"] },
      { nivel: 4, refran: "Cada oveja con su pareja", palabras: ["CADA", "OVEJA", "CON", "PAREJA"] },
      { nivel: 5, refran: "Cuando una puerta se cierra, otra se atasca", palabras: ["PUERTA", "CIERRA", "OTRA", "ATASCA"],
        nota: "El original dice «otra se abre». Rodrigo es realista: la siguiente se atasca justo cuando llevas las bolsas." },
    ],
  },
  {
    grupos: [
      { nivel: 1, refran: "Del dicho al hecho hay mucho trecho", palabras: ["DICHO", "HECHO", "MUCHO", "TRECHO"] },
      { nivel: 2, refran: "Más vale maña que fuerza", palabras: ["MÁS", "VALE", "MAÑA", "FUERZA"] },
      { nivel: 3, refran: "Ande yo caliente, ríase la gente", palabras: ["ANDE", "CALIENTE", "RÍASE", "GENTE"] },
      { nivel: 4, refran: "Quien bien te quiere te hará llorar", palabras: ["BIEN", "QUIERE", "HARÁ", "LLORAR"] },
      { nivel: 5, refran: "Más sabe el diablo por pesado que por viejo", palabras: ["SABE", "DIABLO", "PESADO", "VIEJO"],
        nota: "El original dice «por diablo». Rodrigo ha descubierto el secreto del saber: repetirlo hasta que le des la razón." },
    ],
  },
  {
    grupos: [
      { nivel: 1, refran: "Gato escaldado, del agua fría huye", palabras: ["GATO", "ESCALDADO", "FRÍA", "HUYE"] },
      { nivel: 2, refran: "Donde las dan, las toman", palabras: ["DONDE", "LAS", "DAN", "TOMAN"] },
      { nivel: 3, refran: "Cada loco con su tema", palabras: ["CADA", "LOCO", "SU", "TEMA"] },
      { nivel: 4, refran: "Las palabras se las lleva el viento", palabras: ["PALABRAS", "SE", "LLEVA", "VIENTO"] },
      { nivel: 5, refran: "A buen entendedor, pocas reuniones", palabras: ["BUEN", "ENTENDEDOR", "POCAS", "REUNIONES"],
        nota: "El original dice «pocas palabras». Quien entiende a la primera no necesita nueve reuniones, pero la agenda se llena igual." },
    ],
  },
  {
    grupos: [
      { nivel: 1, refran: "Barriga llena, corazón contento", palabras: ["BARRIGA", "LLENA", "CORAZÓN", "CONTENTO"] },
      { nivel: 2, refran: "Al mal tiempo, buena cara", palabras: ["MAL", "TIEMPO", "BUENA", "CARA"] },
      { nivel: 3, refran: "Hombre prevenido vale por dos", palabras: ["HOMBRE", "PREVENIDO", "VALE", "DOS"] },
      { nivel: 4, refran: "Las penas con pan son menos", palabras: ["PENAS", "CON", "SON", "MENOS"] },
      { nivel: 5, refran: "A falta de pan, buenas son las croquetas", palabras: ["FALTA", "PAN", "BUENAS", "CROQUETAS"],
        nota: "El original dice «buenas son tortas». Cualquier crisis se supera mejor con croquetas, a poder ser del táper ajeno." },
    ],
  },
  {
    grupos: [
      { nivel: 1, refran: "Comer y rascar, todo es empezar", palabras: ["COMER", "RASCAR", "TODO", "EMPEZAR"] },
      { nivel: 2, refran: "El pez grande se come al chico", palabras: ["PEZ", "GRANDE", "COME", "CHICO"] },
      { nivel: 3, refran: "Quien tiene boca se equivoca", palabras: ["QUIEN", "BOCA", "SE", "EQUIVOCA"] },
      { nivel: 4, refran: "A Dios rogando y con el mazo dando", palabras: ["ROGANDO", "CON", "MAZO", "DANDO"] },
      { nivel: 5, refran: "Dios da pan a quien no tiene embutido", palabras: ["DIOS", "PAN", "TIENE", "EMBUTIDO"],
        nota: "El original dice «a quien no tiene dientes». El drama real: pan hay de sobra, lo que falta es algo que meterle." },
    ],
  },
];
