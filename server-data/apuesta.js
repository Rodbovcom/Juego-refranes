// LA APUESTA (privado: este archivo NO se publica, solo lo usa el servidor).
//
// Una frase célebre por día. Campos:
//   frase: la frase tal cual se mostrará al final (tildes y signos incluidos).
//   autor: quién la dijo o escribió. Se revela al terminar.
//   pista: se ve desde el principio (época, oficio…). Que ayude, pero sin regalar el nombre.
//   nota:  el contexto, que se muestra al terminar.
//   letras (opcional): consonantes que se destapan al empezar, p. ej. "RS". Si no se pone,
//          el servidor destapa solo las consonantes más frecuentes (más o menos un tercio).
//
// Comprueba siempre la atribución: muchas frases famosas circulan con el autor equivocado.
// Añade las nuevas al final. Cuida comillas dobles y comas.

export const INICIO = Date.UTC(2026, 10, 8); // 8 de noviembre de 2026 = apuesta n.º 1 (el mes va de 0 a 11)

export const FRASES = [
  { frase: "Pienso, luego existo.", autor: "René Descartes", pista: "Filósofo francés, siglo XVII",
    nota: "Aparece en el «Discurso del método» (1637): lo único de lo que no se puede dudar es de que uno mismo está pensando." },
  { frase: "Dadme un punto de apoyo y moveré el mundo.", autor: "Arquímedes", pista: "Matemático griego, siglo III a. C.",
    nota: "Se le atribuye para explicar el principio de la palanca. La recogieron autores posteriores, como Papo de Alejandría." },
  { frase: "Puedo resistir todo, excepto la tentación.", autor: "Oscar Wilde", pista: "Escritor irlandés, siglo XIX",
    nota: "La dice un personaje de su comedia «El abanico de lady Windermere» (1892)." },
  { frase: "Solo sé que no sé nada.", autor: "Sócrates", pista: "Filósofo griego, siglo V a. C.",
    nota: "Es la forma popular de una idea que Platón pone en boca de Sócrates en la «Apología»: reconocer la propia ignorancia es el principio de la sabiduría." },
  { frase: "El que lee mucho y anda mucho, ve mucho y sabe mucho.", autor: "Miguel de Cervantes", pista: "Escritor español, siglos XVI-XVII",
    nota: "Lo dice don Quijote en la segunda parte de la novela (1615)." },
  { frase: "Ser o no ser, esa es la cuestión.", autor: "William Shakespeare", pista: "Dramaturgo inglés, siglos XVI-XVII",
    nota: "Comienzo del monólogo del príncipe en «Hamlet», escrita hacia 1600." },
  { frase: "Nadie se baña dos veces en el mismo río.", autor: "Heráclito", pista: "Filósofo griego, siglos VI-V a. C.",
    nota: "Resume su idea de que todo fluye: ni el río ni la persona son los mismos al día siguiente. La conocemos por citas de Platón y de otros autores." },
  { frase: "Vine, vi, vencí.", autor: "Julio César", pista: "General y político romano, siglo I a. C.",
    nota: "Según Plutarco y Suetonio, así resumió su rapidísima victoria en Zela (47 a. C.). En latín: «Veni, vidi, vici»." },
  { frase: "Caminante, no hay camino, se hace camino al andar.", autor: "Antonio Machado", pista: "Poeta español, siglos XIX-XX",
    nota: "Versos de «Proverbios y cantares», incluidos en «Campos de Castilla» (1912)." },
  { frase: "Lo que no me mata me hace más fuerte.", autor: "Friedrich Nietzsche", pista: "Filósofo alemán, siglo XIX",
    nota: "Aparece en «El crepúsculo de los ídolos» (1888). Hoy se suele repetir como «lo que no te mata…»." },
  { frase: "El hombre es la medida de todas las cosas.", autor: "Protágoras", pista: "Sofista griego, siglo V a. C.",
    nota: "La conocemos porque Platón la cita en el «Teeteto». Viene a decir que el conocimiento depende de quien observa." },
  { frase: "Y sin embargo, se mueve.", autor: "Galileo Galilei", pista: "Astrónomo italiano, siglos XVI-XVII",
    nota: "Se cuenta que lo murmuró tras retractarse ante la Inquisición en 1633, aunque los historiadores creen que es una leyenda posterior." },
  { frase: "Pan y circo.", autor: "Juvenal", pista: "Poeta satírico romano, siglos I-II",
    nota: "En sus «Sátiras» criticaba que el pueblo romano ya solo pedía dos cosas: «panem et circenses»." },
  { frase: "Que toda la vida es sueño, y los sueños, sueños son.", autor: "Pedro Calderón de la Barca", pista: "Dramaturgo español, siglo XVII",
    nota: "Final del famoso monólogo de Segismundo en «La vida es sueño» (1635)." },
  { frase: "Saber es poder.", autor: "Francis Bacon", pista: "Filósofo inglés, siglos XVI-XVII",
    nota: "Procede de sus «Meditationes Sacrae» (1597), donde escribió en latín «ipsa scientia potestas est»." },
  { frase: "El hombre es un lobo para el hombre.", autor: "Plauto", pista: "Comediógrafo romano, siglos III-II a. C.",
    nota: "Sale de su comedia «Asinaria». Siglos después la popularizó el filósofo inglés Thomas Hobbes." },
  { frase: "No es pobre el que tiene poco, sino el que mucho desea.", autor: "Séneca", pista: "Filósofo romano nacido en Córdoba, siglo I",
    nota: "De sus «Cartas a Lucilio»: la verdadera pobreza está en la ambición, no en lo que uno tiene." },
  { frase: "Atrévete a saber.", autor: "Immanuel Kant", pista: "Filósofo alemán, siglo XVIII",
    nota: "Kant la propuso en 1784 como lema de la Ilustración, tomando el «Sapere aude» del poeta romano Horacio." },
  { frase: "La historia es maestra de la vida.", autor: "Cicerón", pista: "Orador y político romano, siglo I a. C.",
    nota: "Aparece en «De oratore», donde defiende que el pasado enseña a vivir el presente («historia magistra vitae»)." },
  { frase: "Aprovecha el día.", autor: "Horacio", pista: "Poeta romano, siglo I a. C.",
    nota: "Es el famoso «Carpe diem» de sus «Odas»: disfruta del presente y no confíes demasiado en el mañana." },
  { frase: "A lo único que debemos temer es al miedo mismo.", autor: "Franklin D. Roosevelt", pista: "Presidente de Estados Unidos, siglo XX",
    nota: "Lo dijo en su discurso de investidura de 1933, en plena Gran Depresión." },
];
