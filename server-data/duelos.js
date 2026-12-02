// A ESPADA Y REFRÁN (privado: este archivo NO se publica, solo lo usa el servidor).
//
// Banco de pares insulto → réplica perfecta. Cada día se eligen 3 pares (los mismos para todos).
// Las réplicas falsas de cada ronda salen de otros pares del banco, así que todas suenan bien:
// la gracia es que solo una encaja con ESE insulto. Al escribir pares nuevos, procura que la
// réplica solo tenga sentido con su insulto.
//
// Puedes añadir, quitar o editar pares cuando quieras. Cuantos más haya, más tardan en repetirse.
// Cuida las comillas dobles y las comas: una coma de más o de menos rompe el servidor.

export const INICIO = Date.UTC(2026, 10, 5); // 5 de noviembre de 2026 = duelo n.º 1 (el mes va de 0 a 11)

export const DUELOS = [
  // --- Refranero ---
  { insulto: "¡A quien madruga, Dios le ayuda, y yo me he levantado a las seis!", replica: "Pues pídele que te ayude también con la espada." },
  { insulto: "¡Mi espada corta como el cuchillo del herrero!", replica: "¿El de palo? Entonces estoy tranquilo." },
  { insulto: "¡Soy perro ladrador y no paro de ladrar!", replica: "Gracias por avisar de que no muerdes." },
  { insulto: "¡Tengo un pájaro en la mano y cien volando!", replica: "Normal, con esa puntería se te escapan todos." },
  { insulto: "¡En boca cerrada no entran moscas!", replica: "Pues abre la tuya, que las espantas solo con el aliento." },
  { insulto: "¡Dime con quién andas y te diré quién eres!", replica: "Ando con mi espada, y está deseando presentarse." },
  { insulto: "¡Cría cuervos y te sacarán los ojos!", replica: "Por eso tú solo crías barriga." },
  { insulto: "¡Camarón que se duerme, se lo lleva la corriente!", replica: "Entonces deja de bostezar, que ya te veo flotando." },
  { insulto: "¡No hay mal que cien años dure!", replica: "Ni duelo tuyo que pase de tres estocadas." },
  { insulto: "¡Del dicho al hecho hay mucho trecho!", replica: "Y tú te lo has recorrido entero hablando." },
  { insulto: "¡Quien siembra vientos recoge tempestades!", replica: "Y quien te ve luchar recoge sus cosas y se va." },
  { insulto: "¡Más sabe el diablo por viejo que por diablo!", replica: "Pues tú debes de ser jovencísimo." },
  { insulto: "¡Al que a buen árbol se arrima, buena sombra le cobija!", replica: "Por eso llevas todo el duelo escondido detrás de esa columna." },
  { insulto: "¡Agua que no has de beber, déjala correr!", replica: "Y tú, que no vas a ganar, deberías hacer lo mismo." },
  { insulto: "¡A caballo regalado no le mires el diente!", replica: "Tranquilo, que tu esgrima no la quiero ni regalada." },
  { insulto: "¡Quien tiene un amigo tiene un tesoro!", replica: "Y quien te tiene de rival, la tarde libre." },
  { insulto: "¡Mucho ruido es lo que vas a oír cuando te tumbe!", replica: "Mucho ruido y pocas nueces: como todo lo tuyo." },

  // --- Los refranes cruzados de Rodrigo ---
  { insulto: "¡A buen entendedor, pocas reuniones!", replica: "Pues contigo necesitaría una al día, y con acta." },
  { insulto: "¡Un clavo saca otro calvo!", replica: "Cuidado, que con ese sombrero nadie sabe lo que escondes." },
  { insulto: "¡Dios da pan a quien no tiene embutido!", replica: "Y a ti te ha dado espada y ninguna idea de cómo usarla." },
  { insulto: "¡No por mucho madrugar amanece más soleado!", replica: "Ni por mucho entrenar te veo más espabilado." },
  { insulto: "¡Quien esPERA, manzana!", replica: "Y quien te escucha, macedonia de tonterías." },
  { insulto: "¡Más vale dos tazas de té que dos manchados!", replica: "A ti con una tila te sobraba, que tiemblas." },
  { insulto: "¡Quién dijo miedo habiendo espidifenes!", replica: "Yo no, pero tú vas a necesitar la caja entera." },
  { insulto: "¡Cuando una puerta se cierra, otra se atasca!", replica: "Como tus estocadas: empiezan fuertes y se quedan a medias." },

  // --- Originales ---
  { insulto: "¡Me muevo con la elegancia de un cisne!", replica: "Sí, ya he visto cómo pataleas por debajo." },
  { insulto: "¡Mis estocadas son rápidas como el rayo!", replica: "Y como el rayo, nunca caen dos veces en el mismo sitio." },
  { insulto: "¡He vencido a más rivales de los que puedes contar!", replica: "Si los contaste tú, serán tres." },
  { insulto: "¡Mi espada tiene más historia que el museo del Prado!", replica: "Ya, y se mueve igual de poco que los cuadros." },
  { insulto: "¡Soy como el wifi de la oficina: siempre conectado!", replica: "Y cuando hace falta de verdad, sin cobertura." },
  { insulto: "¡Tengo reflejos de gato!", replica: "De gato escaldado: huyes en cuanto ves el agua." },
  { insulto: "¡Te voy a dejar como un lunes por la mañana!", replica: "Tú ya pareces uno, y sin necesidad de duelo." },
  { insulto: "¡Tengo más trucos que una navaja suiza!", replica: "Y todos se abren justo cuando no toca." },
  { insulto: "¡Lucho con la frialdad de un témpano!", replica: "Ya se nota: estás clavado en el sitio." },
  { insulto: "¡Hasta mi sombra te tiene miedo!", replica: "Normal, que la pobre tiene que ir detrás de ti todo el día." },
  { insulto: "¡Mis enemigos tiemblan solo con oír mi nombre!", replica: "Será de risa, porque yo no lo había oído nunca." },
];
