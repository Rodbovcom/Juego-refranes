// EL CHOUSCO (privado: este archivo NO se publica, solo lo usa el servidor).
//
// Tres bancos de palabras con su definición, agrupadas por la letra por la que empiezan:
//   BANCO (fácil), MEDIO y DIFICIL. Cada día salen 5 letras distintas: 2 fáciles, 2 de nivel medio
//   y 1 muy difícil (las mismas para todos).
// Las respuestas se aceptan con o sin tildes. "alt" (opcional) admite otras respuestas válidas.
// Al escribir definiciones nuevas, que solo encajen con UNA palabra de esa letra.
// Cuida las comillas dobles y las comas: una coma de más o de menos rompe el servidor.

export const INICIO = Date.UTC(2026, 10, 11); // 11 de noviembre de 2026 = chousco n.º 1 (el mes va de 0 a 11)

// Nivel FÁCIL
export const BANCO = {
  A: [
    { palabra: "ABANICO", def: "Objeto que se abre y se agita delante de la cara para darse aire en verano." },
    { palabra: "ALMOHADA", def: "Donde apoyas la cabeza para dormir." },
    { palabra: "AGUACATE", def: "Fruto verde de piel rugosa con el que se hace el guacamole." },
    { palabra: "ARDILLA", def: "Roedor de cola muy peluda que vive en los árboles y guarda frutos secos." },
    { palabra: "ASCENSOR", def: "Cabina que sube y baja a la gente entre los pisos de un edificio." },
    { palabra: "ACEITUNA", def: "Fruto del olivo, verde o negro, que se toma de aperitivo." },
    { palabra: "ALFOMBRA", def: "Tejido grueso que cubre el suelo de una habitación." },
  ],
  B: [
    { palabra: "BALLENA", def: "El animal más grande que existe; vive en el mar y respira por un orificio en la cabeza." },
    { palabra: "BUFANDA", def: "Prenda larga que se enrolla al cuello para no pasar frío." },
    { palabra: "BRÚJULA", def: "Instrumento con una aguja imantada que siempre señala el norte." },
    { palabra: "BOCADILLO", def: "Pan partido y relleno de embutido, tortilla o lo que haya en la nevera." },
    { palabra: "BOMBERO", def: "Profesional que apaga incendios." },
    { palabra: "BIGOTE", def: "Pelo que crece justo encima del labio superior." },
    { palabra: "BOTIJO", def: "Recipiente de barro con asa y pitorro que mantiene fresca el agua." },
  ],
  C: [
    { palabra: "CARACOL", def: "Molusco lento que lleva la casa a cuestas." },
    { palabra: "CEPILLO", def: "Utensilio con cerdas que sirve para lavarse los dientes o peinarse." },
    { palabra: "CHURRO", def: "Masa frita y alargada que se moja en chocolate." },
    { palabra: "CREMALLERA", def: "Cierre de dos filas de dientes que se une al subir y se separa al bajar." },
    { palabra: "CANGURO", def: "Animal australiano que se desplaza a saltos y lleva a su cría en una bolsa." },
    { palabra: "CALCETÍN", def: "Prenda que cubre el pie por dentro del zapato." },
    { palabra: "CEBOLLA", def: "Hortaliza que hace llorar al cortarla." },
  ],
  D: [
    { palabra: "DELFÍN", def: "Mamífero marino muy inteligente que salta entre las olas." },
    { palabra: "DESPERTADOR", def: "Reloj que suena por la mañana para que te levantes." },
    { palabra: "DOMINÓ", def: "Juego de 28 fichas con puntos que se van uniendo por sus extremos." },
    { palabra: "DINOSAURIO", def: "Reptil gigante que se extinguió hace millones de años." },
    { palabra: "DUCHA", def: "Agua que cae desde arriba para lavarse de pie." },
    { palabra: "DIENTE", def: "Pieza dura de la boca que sirve para morder y masticar." },
  ],
  E: [
    { palabra: "ESPANTAPÁJAROS", def: "Muñeco que se coloca en el campo para asustar a los pájaros." },
    { palabra: "ESCALERA", def: "Serie de peldaños para subir o bajar de un piso a otro." },
    { palabra: "ESTRELLA", def: "Punto de luz que brilla en el cielo por la noche." },
    { palabra: "ENCHUFE", def: "Lugar de la pared donde se conecta un aparato a la corriente." },
    { palabra: "ELEFANTE", def: "Animal enorme de trompa larga y grandes orejas." },
    { palabra: "ESPONJA", def: "Objeto blando que absorbe el agua y sirve para fregar o enjabonarse." },
  ],
  F: [
    { palabra: "FAROLA", def: "Poste con una luz que ilumina la calle por la noche." },
    { palabra: "FRESA", def: "Fruta roja y pequeña con las semillas por fuera." },
    { palabra: "FLAMENCO", def: "Ave de color rosa que duerme apoyada sobre una sola pata." },
    { palabra: "FONTANERO", def: "Profesional que arregla tuberías y grifos." },
    { palabra: "FANTASMA", def: "Espíritu que, según las historias, se aparece cubierto con una sábana." },
    { palabra: "FRIGORÍFICO", def: "Electrodoméstico que mantiene fríos los alimentos.", alt: ["FRIGO"] },
  ],
  G: [
    { palabra: "GIRASOL", def: "Flor grande y amarilla que se va girando siguiendo al sol." },
    { palabra: "GALLETA", def: "Dulce pequeño, plano y crujiente, ideal para mojar en la leche." },
    { palabra: "GUITARRA", def: "Instrumento de seis cuerdas que se toca rasgueando o punteando." },
    { palabra: "GAVIOTA", def: "Ave marina blanca y gris que abunda en los puertos." },
    { palabra: "GRIFO", def: "Llave que abre y cierra el paso del agua en el lavabo." },
  ],
  H: [
    { palabra: "HELADO", def: "Postre frío que se toma en cucurucho o en tarrina." },
    { palabra: "HORMIGA", def: "Insecto pequeño que vive en colonias y carga con migas más grandes que ella." },
    { palabra: "HAMACA", def: "Red o tela colgada entre dos puntos para tumbarse." },
    { palabra: "HUEVO", def: "Lo que ponen las gallinas." },
    { palabra: "HELICÓPTERO", def: "Aparato volador con unas aspas grandes en el techo." },
    { palabra: "HOGUERA", def: "Fuego que se hace al aire libre, como la noche de San Juan." },
  ],
  I: [
    { palabra: "IGLÚ", def: "Casa hecha con bloques de hielo." },
    { palabra: "IMÁN", def: "Objeto que atrae el hierro, como los que se pegan en la nevera." },
    { palabra: "ISLA", def: "Porción de tierra rodeada de agua por todas partes." },
    { palabra: "INVIERNO", def: "La estación más fría del año." },
    { palabra: "IGUANA", def: "Reptil verde con una cresta de escamas en el lomo." },
    { palabra: "INODORO", def: "Aparato del baño donde se tira de la cadena." },
  ],
  J: [
    { palabra: "JIRAFA", def: "El animal más alto que existe, de cuello larguísimo." },
    { palabra: "JABÓN", def: "Producto que hace espuma y sirve para lavarse las manos." },
    { palabra: "JAMÓN", def: "Pata de cerdo curada que se corta en lonchas finas." },
    { palabra: "JUGUETE", def: "Objeto con el que juegan los niños." },
    { palabra: "JARDÍN", def: "Terreno junto a una casa con plantas, césped y flores." },
    { palabra: "JERSEY", def: "Prenda de punto con mangas que abriga el cuerpo." },
  ],
  L: [
    { palabra: "LIMÓN", def: "Fruta amarilla y muy ácida." },
    { palabra: "LECHUZA", def: "Ave nocturna de cara blanca en forma de corazón." },
    { palabra: "LÁPIZ", def: "Utensilio de madera con una mina dentro para escribir o dibujar." },
    { palabra: "LAVADORA", def: "Electrodoméstico que lava la ropa." },
    { palabra: "LINTERNA", def: "Luz portátil que funciona con pilas." },
    { palabra: "LOBO", def: "Animal salvaje parecido al perro que aúlla a la luna." },
  ],
  M: [
    { palabra: "MARIPOSA", def: "Insecto de alas grandes y coloridas que antes fue oruga." },
    { palabra: "MOCHILA", def: "Bolsa que se lleva a la espalda sujeta con dos asas." },
    { palabra: "MURCIÉLAGO", def: "Mamífero volador que duerme cabeza abajo." },
    { palabra: "MANDARINA", def: "Fruta parecida a la naranja, más pequeña y fácil de pelar." },
    { palabra: "MARTILLO", def: "Herramienta para clavar clavos." },
    { palabra: "MEDUSA", def: "Animal marino gelatinoso que puede picar en la playa." },
  ],
  N: [
    { palabra: "NARANJA", def: "Fruta redonda cuyo nombre también es un color." },
    { palabra: "NUBE", def: "Masa blanca o gris que flota en el cielo y a veces trae lluvia." },
    { palabra: "NIEVE", def: "Agua helada que cae del cielo en copos blancos." },
    { palabra: "NARIZ", def: "Parte de la cara con la que olemos." },
    { palabra: "NUEZ", def: "Fruto seco de cáscara dura y arrugada." },
  ],
  O: [
    { palabra: "OVEJA", def: "Animal de granja del que se obtiene la lana." },
    { palabra: "OREJA", def: "Parte del cuerpo por la que oímos." },
    { palabra: "OSO", def: "Animal grande y peludo que pasa el invierno durmiendo." },
    { palabra: "OLLA", def: "Recipiente hondo para cocinar guisos y cocidos." },
    { palabra: "ORUGA", def: "Larva que acabará convirtiéndose en mariposa." },
    { palabra: "OTOÑO", def: "Estación del año en la que se caen las hojas de los árboles." },
  ],
  P: [
    { palabra: "PARAGUAS", def: "Lo abres cuando llueve para no mojarte." },
    { palabra: "PULPO", def: "Animal marino de ocho brazos que en Galicia se toma con pimentón." },
    { palabra: "PINGÜINO", def: "Ave que no vuela y camina como si llevara traje de etiqueta." },
    { palabra: "PIJAMA", def: "Ropa que te pones para dormir." },
    { palabra: "PALOMITAS", def: "Granos de maíz que explotan al calentarlos y se comen en el cine." },
    { palabra: "PEINE", def: "Utensilio con púas para desenredar el pelo." },
  ],
  R: [
    { palabra: "RELOJ", def: "Aparato que marca la hora." },
    { palabra: "RANA", def: "Animal verde que croa y salta en las charcas." },
    { palabra: "REGALO", def: "Lo que se da en cumpleaños y Navidad, envuelto en papel." },
    { palabra: "ROSQUILLA", def: "Dulce frito o al horno con un agujero en el centro." },
    { palabra: "RADIADOR", def: "Aparato de la calefacción que da calor a las habitaciones." },
  ],
  S: [
    { palabra: "SARTÉN", def: "Recipiente plano con mango largo que se usa para freír." },
    { palabra: "SANDÍA", def: "Fruta grande, verde por fuera y roja por dentro." },
    { palabra: "SERPIENTE", def: "Reptil sin patas que se desplaza arrastrándose." },
    { palabra: "SEMÁFORO", def: "Señal de tres colores que regula el tráfico." },
    { palabra: "SOMBRERO", def: "Prenda con ala que cubre la cabeza." },
    { palabra: "SIRENA", def: "Ser fantástico, mitad mujer y mitad pez." },
  ],
  T: [
    { palabra: "TIBURÓN", def: "Gran pez de los mares con una aleta en el lomo y varias filas de dientes." },
    { palabra: "TORTILLA", def: "Plato de huevo batido y cuajado; la española lleva patata." },
    { palabra: "TOALLA", def: "Tela con la que te secas al salir de la ducha." },
    { palabra: "TORTUGA", def: "Reptil muy lento que lleva un caparazón." },
    { palabra: "TIJERAS", def: "Utensilio de dos hojas cruzadas para cortar papel o tela.", alt: ["TIJERA"] },
    { palabra: "TELARAÑA", def: "Red que teje la araña para atrapar insectos." },
  ],
  U: [
    { palabra: "UVA", def: "Fruta pequeña que crece en racimos; se comen doce en Nochevieja.", alt: ["UVAS"] },
    { palabra: "UÑA", def: "Lámina dura que hay en la punta de los dedos." },
    { palabra: "UNICORNIO", def: "Caballo fantástico con un cuerno en la frente." },
    { palabra: "UNIVERSO", def: "Todo lo que existe: planetas, estrellas y galaxias." },
    { palabra: "UNIFORME", def: "Ropa igual que llevan todos los alumnos de un colegio o los trabajadores de un oficio." },
  ],
  V: [
    { palabra: "VOLCÁN", def: "Montaña que puede expulsar lava por su cráter." },
    { palabra: "VENTANA", def: "Abertura con cristal en la pared para que entren la luz y el aire." },
    { palabra: "VACA", def: "Animal de granja que da la leche que bebemos." },
    { palabra: "VELA", def: "Cilindro de cera con una mecha que da luz al encenderla." },
    { palabra: "VIOLÍN", def: "Instrumento de cuerda que se toca con un arco apoyado en el hombro." },
    { palabra: "VERANO", def: "La estación del calor y de las vacaciones." },
  ],
  Z: [
    { palabra: "ZAPATO", def: "Calzado de calle, normalmente de piel, que se ata con cordones o hebilla." },
    { palabra: "ZANAHORIA", def: "Hortaliza naranja y alargada que les encanta a los conejos." },
    { palabra: "ZORRO", def: "Animal astuto de pelaje rojizo y cola muy peluda." },
    { palabra: "ZUMO", def: "Bebida que se obtiene exprimiendo fruta." },
    { palabra: "ZAPATILLA", def: "Calzado cómodo para estar por casa o hacer deporte." },
  ],
};

// Nivel MEDIO
export const MEDIO = {
  A: [
    { palabra: "ALBORADA", def: "Momento en que empieza a clarear el día.", alt: ["AMANECER"] },
    { palabra: "ACANTILADO", def: "Costa cortada casi en vertical sobre el mar." },
    { palabra: "ALTRUISMO", def: "Actitud de quien busca el bien de los demás aunque le cueste el suyo." },
    { palabra: "ANÉCDOTA", def: "Relato breve de un suceso curioso o divertido." },
  ],
  B: [
    { palabra: "BOCHORNO", def: "Calor sofocante y pesado de algunos días de verano." },
    { palabra: "BARULLO", def: "Confusión y ruido de mucha gente junta.", alt: ["BULLICIO"] },
    { palabra: "BALUARTE", def: "Parte de una muralla que sobresale; en sentido figurado, defensa firme de algo." },
  ],
  C: [
    { palabra: "CREPÚSCULO", def: "Claridad que queda en el cielo cuando el sol ya se ha puesto." },
    { palabra: "CÓMPLICE", def: "Persona que ayuda a otra a cometer una falta o un delito." },
    { palabra: "CENTINELA", def: "Soldado que vigila un lugar haciendo guardia." },
    { palabra: "CARCAJADA", def: "Risa fuerte y ruidosa." },
  ],
  D: [
    { palabra: "DILEMA", def: "Situación en la que hay que elegir entre dos opciones igual de complicadas." },
    { palabra: "DESIDIA", def: "Falta de cuidado, de interés o de ganas en lo que se hace.", alt: ["DEJADEZ"] },
    { palabra: "DESFILADERO", def: "Paso estrecho entre montañas." },
    { palabra: "DIÁFANO", def: "Que deja pasar la luz casi por completo; también, claro y sin obstáculos." },
  ],
  E: [
    { palabra: "EFÍMERO", def: "Que dura muy poco tiempo." },
    { palabra: "ECLIPSE", def: "Ocultación de un astro por otro, como cuando la Luna tapa el Sol." },
    { palabra: "ESCRÚPULO", def: "Duda de conciencia sobre si algo está bien; también, reparo o asco hacia algo." },
    { palabra: "ENIGMA", def: "Algo misterioso, difícil de entender o de resolver." },
  ],
  F: [
    { palabra: "FÉRTIL", def: "Dicho de una tierra: que da muchos frutos." },
    { palabra: "FILÁNTROPO", def: "Persona que ayuda generosamente a los demás, a menudo con su dinero." },
    { palabra: "FUGAZ", def: "Que pasa muy deprisa y apenas dura, como una estrella que cruza el cielo." },
    { palabra: "FALACIA", def: "Engaño o razonamiento que parece válido pero no lo es." },
  ],
  G: [
    { palabra: "GLACIAR", def: "Gran masa de hielo que se desliza muy despacio por las montañas." },
    { palabra: "GÁRGOLA", def: "Figura de piedra, a menudo monstruosa, por la que sale el agua de los tejados de las catedrales." },
    { palabra: "GULA", def: "Pecado capital de quien come o bebe en exceso." },
  ],
  H: [
    { palabra: "HECATOMBE", def: "Desastre con muchísimas víctimas o pérdidas." },
    { palabra: "HÍBRIDO", def: "Resultado de mezclar dos cosas distintas, como un coche de gasolina y electricidad." },
    { palabra: "HIPÓCRITA", def: "Persona que finge sentimientos o ideas que no tiene." },
  ],
  I: [
    { palabra: "INANICIÓN", def: "Debilidad extrema causada por la falta de alimento." },
    { palabra: "INCÓGNITA", def: "Lo que se desconoce y se quiere averiguar; en matemáticas, la x de una ecuación." },
    { palabra: "INDÓMITO", def: "Que no se deja domar ni dominar.", alt: ["INDOMABLE"] },
    { palabra: "ITINERARIO", def: "Recorrido previsto de un viaje, con sus paradas." },
  ],
  J: [
    { palabra: "JEROGLÍFICO", def: "Escritura de los antiguos egipcios hecha con dibujos y símbolos." },
    { palabra: "JÚBILO", def: "Alegría muy intensa que se nota hacia fuera." },
    { palabra: "JACTANCIA", def: "Actitud de quien presume de sus méritos con descaro." },
  ],
  L: [
    { palabra: "LETARGO", def: "Sueño profundo y prolongado, como el de algunos animales en invierno." },
    { palabra: "LABERINTO", def: "Lugar con muchos caminos cruzados en el que es fácil perderse." },
    { palabra: "LÚCIDO", def: "Que razona con claridad." },
  ],
  M: [
    { palabra: "MELANCOLÍA", def: "Tristeza vaga, tranquila y duradera." },
    { palabra: "MESETA", def: "Llanura elevada, como la del centro de la península." },
    { palabra: "MAJESTUOSO", def: "Que tiene grandeza y solemnidad." },
    { palabra: "METÁFORA", def: "Figura que llama a algo con el nombre de otra cosa parecida, como «las perlas de tu boca»." },
  ],
  N: [
    { palabra: "NOSTALGIA", def: "Pena por recordar algo querido que se ha perdido o que está lejos." },
    { palabra: "NÁUFRAGO", def: "Persona que ha sobrevivido al hundimiento de su barco." },
    { palabra: "NÓMADA", def: "Que no vive en un lugar fijo y va trasladándose de un sitio a otro." },
  ],
  O: [
    { palabra: "OASIS", def: "Lugar con agua y vegetación en mitad del desierto." },
    { palabra: "ORÁCULO", def: "Respuesta que, según los antiguos, daban los dioses; y el lugar donde se consultaba." },
    { palabra: "OBSOLETO", def: "Anticuado, que ya no se usa." },
  ],
  P: [
    { palabra: "PARADOJA", def: "Idea que parece contradictoria pero encierra algo de verdad." },
    { palabra: "PENÍNSULA", def: "Tierra rodeada de agua por todas partes menos por una." },
    { palabra: "PERSPICAZ", def: "Que se da cuenta de las cosas aunque no sean evidentes." },
    { palabra: "PIRÓMANO", def: "Persona con el impulso enfermizo de provocar incendios." },
  ],
  R: [
    { palabra: "RECOVECO", def: "Rincón escondido o vuelta estrecha de un lugar." },
    { palabra: "REMORDIMIENTO", def: "Pesar que queda por dentro después de haber hecho algo malo." },
    { palabra: "RESILIENCIA", def: "Capacidad de sobreponerse a las adversidades y salir adelante." },
  ],
  S: [
    { palabra: "SOSIEGO", def: "Tranquilidad, calma.", alt: ["SERENIDAD"] },
    { palabra: "SUBTERFUGIO", def: "Excusa o pretexto para librarse de algo." },
    { palabra: "SOLSTICIO", def: "Momento del año en que el día es el más largo o el más corto." },
    { palabra: "SARCASMO", def: "Burla cruel o ironía hiriente." },
  ],
  T: [
    { palabra: "TERTULIA", def: "Reunión habitual de personas para charlar de algún tema." },
    { palabra: "TRÉBOL", def: "Planta de hojas de tres en tres; si encuentras una de cuatro, da suerte." },
    { palabra: "TEMERARIO", def: "Que se expone a peligros sin pensarlo." },
    { palabra: "TACAÑO", def: "Que no quiere gastar dinero ni aunque lo tenga." },
  ],
  U: [
    { palabra: "UTOPÍA", def: "Proyecto o sociedad ideal que parece imposible de hacer realidad." },
    { palabra: "UBICUO", def: "Que está presente en todas partes a la vez." },
    { palabra: "UMBRAL", def: "Parte inferior de una puerta, el escalón por el que se entra." },
  ],
  V: [
    { palabra: "VÉRTIGO", def: "Sensación de que todo da vueltas, a veces al mirar desde lo alto." },
    { palabra: "VORÁGINE", def: "Remolino de agua; también, situación de mucho ajetreo y confusión." },
    { palabra: "VERDUGO", def: "Persona encargada de ejecutar las penas de muerte." },
    { palabra: "VEREDICTO", def: "Decisión final de un jurado." },
  ],
  Z: [
    { palabra: "ZOZOBRA", def: "Inquietud y angustia por algo que se teme." },
    { palabra: "ZALAMERO", def: "Que hace halagos y carantoñas exagerados." },
    { palabra: "ZAFARRANCHO", def: "Riña o jaleo; en un barco, preparación para el combate." },
  ],
};

// Nivel MUY DIFÍCIL
export const DIFICIL = {
  A: [
    { palabra: "ARREBOL", def: "Color rojizo de las nubes iluminadas por el sol al amanecer o al atardecer." },
    { palabra: "ACÚFENO", def: "Pitido o zumbido en los oídos que no procede de ningún sonido de fuera." },
    { palabra: "ALBRICIAS", def: "Exclamación de alegría por una buena noticia; antiguamente, regalo para quien la traía." },
  ],
  B: [
    { palabra: "BALADÍ", def: "De poca importancia, que no merece atención.", alt: ["BANAL"] },
    { palabra: "BISOÑO", def: "Novato, sin experiencia en un oficio o actividad." },
  ],
  C: [
    { palabra: "CACOFONÍA", def: "Repetición o encuentro de sonidos que resulta desagradable al oído." },
    { palabra: "CENOTAFIO", def: "Monumento funerario que no contiene el cuerpo de la persona a la que recuerda." },
  ],
  D: [
    { palabra: "DEFENESTRAR", def: "Arrojar a alguien por una ventana; en sentido figurado, destituirlo de golpe." },
    { palabra: "DIATRIBA", def: "Discurso o escrito violento contra alguien o algo." },
    { palabra: "DÍSCOLO", def: "Dicho sobre todo de un niño: rebelde, que no se deja dirigir." },
  ],
  E: [
    { palabra: "ENTELEQUIA", def: "Cosa irreal que solo existe en la imaginación." },
    { palabra: "EPIFANÍA", def: "Manifestación o revelación repentina de algo." },
    { palabra: "EPÍTOME", def: "Resumen de una obra; también, ejemplo perfecto de algo." },
  ],
  F: [
    { palabra: "FILÍPICA", def: "Reprimenda o discurso muy duro contra alguien." },
    { palabra: "FRUSLERÍA", def: "Cosa de poco valor o importancia.", alt: ["FRIOLERA"] },
    { palabra: "FATUO", def: "Necio y lleno de presunción." },
  ],
  G: [
    { palabra: "GALIMATÍAS", def: "Lenguaje o asunto tan enrevesado que no hay quien lo entienda." },
    { palabra: "GAZMOÑO", def: "Que finge escrúpulos y una virtud exagerada." },
  ],
  H: [
    { palabra: "HEDONISMO", def: "Doctrina que pone el placer como fin supremo de la vida." },
    { palabra: "HIERÁTICO", def: "Solemne y rígido, sin dejar ver ninguna emoción." },
    { palabra: "HALITOSIS", def: "Mal aliento." },
  ],
  I: [
    { palabra: "INEFABLE", def: "Tan extraordinario que no se puede explicar con palabras.", alt: ["INDESCRIPTIBLE"] },
    { palabra: "IGNOTO", def: "Desconocido, sin descubrir, como una tierra que nadie ha explorado." },
    { palabra: "IDIOSINCRASIA", def: "Rasgos propios y característicos de una persona o de un pueblo." },
  ],
  J: [
    { palabra: "JOFAINA", def: "Recipiente ancho y poco hondo para lavarse la cara y las manos." },
    { palabra: "JÁCARA", def: "Romance alegre que cuenta andanzas de pícaros y rufianes." },
  ],
  L: [
    { palabra: "LACÓNICO", def: "Breve: que dice mucho con muy pocas palabras." },
    { palabra: "LÓBREGO", def: "Oscuro, sombrío y triste.", alt: ["LUGUBRE"] },
  ],
  M: [
    { palabra: "MELIFLUO", def: "Excesivamente dulce, suave o delicado al hablar." },
    { palabra: "MEFÍTICO", def: "Dicho de un olor o del aire: fétido y dañino al respirarlo." },
  ],
  N: [
    { palabra: "NEFELIBATA", def: "Persona soñadora que vive en las nubes." },
    { palabra: "NIMIO", def: "Insignificante, sin ninguna importancia." },
    { palabra: "NÍVEO", def: "De nieve, o tan blanco como ella." },
  ],
  O: [
    { palabra: "OBNUBILAR", def: "Nublar la vista o el entendimiento; dejar a alguien sin poder pensar con claridad.", alt: ["OFUSCAR"] },
    { palabra: "OPROBIO", def: "Deshonra pública, vergüenza." },
    { palabra: "ONÍRICO", def: "Relativo a los sueños." },
  ],
  P: [
    { palabra: "PETRICOR", def: "Olor que desprende la tierra seca cuando empieza a llover." },
    { palabra: "PUSILÁNIME", def: "Falto de ánimo y de valor." },
    { palabra: "PROLEGÓMENO", def: "Explicación previa que expone los fundamentos de una obra; suele usarse en plural.", alt: ["PROLEGOMENOS"] },
    { palabra: "PERENDENGUE", def: "Adorno de poco valor, como un pendiente o un abalorio." },
  ],
  R: [
    { palabra: "RECALCITRANTE", def: "Que se aferra con terquedad a una opinión o a una conducta." },
    { palabra: "REFOCILARSE", def: "Regodearse, disfrutar de algo, a menudo con malicia.", alt: ["REFOCILAR"] },
    { palabra: "RESARCIR", def: "Compensar a alguien por un daño o una pérdida que ha sufrido." },
  ],
  S: [
    { palabra: "SERENDIPIA", def: "Hallazgo valioso que se produce por casualidad." },
    { palabra: "SOLIPSISMO", def: "Idea de que solo existe uno mismo y su propia conciencia." },
  ],
  T: [
    { palabra: "TAUMATURGO", def: "Persona capaz de hacer prodigios o milagros." },
    { palabra: "TRASUNTO", def: "Copia o imagen fiel de algo." },
  ],
  U: [
    { palabra: "ULULAR", def: "Dar gritos o aullidos; también, el ruido del viento al soplar." },
    { palabra: "UFANO", def: "Orgulloso y muy satisfecho de algo." },
  ],
  V: [
    { palabra: "VILIPENDIAR", def: "Despreciar o tratar a alguien con desdén." },
    { palabra: "VERICUETO", def: "Lugar estrecho y accidentado por donde es difícil andar." },
    { palabra: "VESANIA", def: "Locura, furia." },
  ],
  Z: [
    { palabra: "ZASCANDIL", def: "Persona inquieta y enredadora que va de aquí para allá sin hacer nada de provecho." },
    { palabra: "ZAFIO", def: "Grosero y tosco en el trato." },
    { palabra: "ZAHERIR", def: "Humillar a alguien reprochándole algo con burla." },
  ],
};
