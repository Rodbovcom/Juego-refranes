// LA HISTORIA (privado: solo lo usa el servidor).
//
// Una temporada = una historia por etapas. Cada día, cada jugador toma UNA decisión.
// Cada opción tiene resultados con su probabilidad (p, sumando 1) y su avance
// (+2, +1, 0, -1, -2 etapas). El primer resultado de cada opción es el bueno.
// "perfil" (fuerza, astucia o inteligencia) mejora las probabilidades de esa opción
// para quien eligió ese perfil. "regreso" se muestra si llegas a la etapa retrocediendo.
// Para abrir una temporada nueva: cambia id, nombre, inicio y etapas.

export const TEMPORADA = {
  id: 1,
  nombre: "Donde ya sabes",
  inicio: "2026-11-11", // primer día que se puede jugar (hora peninsular, desde las 2:00)
  final: "Se gira despacio. Sonríe como si nunca te hubieras ido. «Sabía que encontrarías el camino», dice. El mar sigue meciéndose, una y otra vez. Y esta vez, por fin, lo recuerdas todo.",
  etapas: [
  {
    "titulo": "La habitación",
    "texto": "Despiertas en una habitación a oscuras. No recuerdas tu nombre ni cómo has llegado hasta aquí. Huele a humedad y, en algún lugar, zumba una nevera. Bajo la puerta se cuela un hilo de luz. Te duele la cabeza como si alguien te la hubiera golpeado desde dentro.",
    "regreso": "Otra vez la oscuridad, el olor a humedad, el zumbido. Pero ahora sabes algo que antes no sabías: hay una salida.",
    "opciones": [
      {
        "texto": "Buscar el interruptor a tientas",
        "perfil": null,
        "resultados": [
          {
            "p": 0.9,
            "avance": 1,
            "texto": "Tus dedos encuentran el interruptor. La bombilla parpadea y la habitación aparece: desnuda, ajena, pero real. Ves la puerta y no lo piensas dos veces."
          },
          {
            "p": 0.1,
            "avance": 0,
            "texto": "Tropiezas con algo metálico y caes al suelo. Cuando te levantas, has perdido la orientación por completo. Tendrás que intentarlo mañana."
          }
        ]
      },
      {
        "texto": "Abrir la puerta de un tirón",
        "perfil": "fuerza",
        "resultados": [
          {
            "p": 0.6,
            "avance": 2,
            "texto": "La puerta cede con un crujido y la luz del pasillo te ciega. Avanzas sin detenerte, dejando atrás la habitación y casi todo lo demás."
          },
          {
            "p": 0.4,
            "avance": 0,
            "texto": "El pomo se te queda en la mano. Sigues encerrado, con la respiración agitada y la cabeza a punto de estallar."
          }
        ]
      },
      {
        "texto": "Quedarte quieto y escuchar",
        "perfil": "inteligencia",
        "resultados": [
          {
            "p": 0.75,
            "avance": 1,
            "texto": "En el silencio distingues pasos en el piso de arriba y una sirena lejana. Estás en una ciudad. Te levantas con cuidado y encuentras la salida."
          },
          {
            "p": 0.25,
            "avance": 0,
            "texto": "Escuchas tanto rato que vuelves a quedarte dormido. Despiertas igual de perdido."
          }
        ]
      }
    ]
  },
  {
    "titulo": "La nota",
    "texto": "En la mesa del recibidor hay una nota escrita a mano: «Te espero donde ya sabes. No tardes». La letra te resulta familiar, aunque no sabrías decir de quién es. Al lado, un vaso de agua a medio beber, como si alguien acabara de irse.",
    "regreso": "Vuelves a la mesa del recibidor. La nota sigue ahí, esperando a que la entiendas.",
    "opciones": [
      {
        "texto": "Guardar la nota y salir sin pensarlo",
        "perfil": "fuerza",
        "resultados": [
          {
            "p": 0.65,
            "avance": 2,
            "texto": "Te la metes en el bolsillo y sigues adelante. Ya tendrás tiempo de entenderla por el camino."
          },
          {
            "p": 0.35,
            "avance": -1,
            "texto": "Sales tan deprisa que en el rellano te das cuenta de que no sabes adónde ir. Vuelves a la habitación a buscar algo que te oriente."
          }
        ]
      },
      {
        "texto": "Examinar la letra con calma",
        "perfil": "inteligencia",
        "resultados": [
          {
            "p": 0.85,
            "avance": 1,
            "texto": "Hay algo en esa caligrafía, en cómo cierra las oes, que te encoge el pecho. Alguien que te conoce bien te está esperando."
          },
          {
            "p": 0.15,
            "avance": 0,
            "texto": "Cuanto más la miras, menos entiendes. Te quedas sentado con la nota entre los dedos hasta que se hace tarde."
          }
        ]
      },
      {
        "texto": "Registrar los cajones en busca de pistas",
        "perfil": "astucia",
        "resultados": [
          {
            "p": 0.7,
            "avance": 1,
            "texto": "En un cajón encuentras un billete de tren arrugado con destino a la costa. Lo guardas junto a la nota."
          },
          {
            "p": 0.3,
            "avance": -1,
            "texto": "Solo encuentras facturas a un nombre que no reconoces. ¿De verdad es tu casa? La duda te devuelve, mareado, a la cama."
          }
        ]
      }
    ]
  },
  {
    "titulo": "El pasillo",
    "texto": "Al fondo del pasillo, una ventana deja entrar una luz blanca, demasiado intensa. Al mirarla, por un instante, ves una playa vacía: arena gris, un cielo bajo y el mar meciéndose despacio, como si respirara. Parpadeas y el pasillo regresa, con su bombilla zumbando y su papel despegado.",
    "regreso": "El pasillo de nuevo. La luz del fondo sigue ahí, como si te hubiera estado esperando.",
    "opciones": [
      {
        "texto": "Acercarte a la luz",
        "perfil": "inteligencia",
        "resultados": [
          {
            "p": 0.6,
            "avance": 2,
            "texto": "La visión se vuelve nítida: hay una caseta de madera junto a la orilla. Ahora sabes qué buscar."
          },
          {
            "p": 0.4,
            "avance": -1,
            "texto": "La luz te ciega y te tambaleas. Cuando recuperas la vista, estás otra vez junto a la mesa de la nota."
          }
        ]
      },
      {
        "texto": "Apartar la mirada y seguir",
        "perfil": null,
        "resultados": [
          {
            "p": 0.95,
            "avance": 1,
            "texto": "Decides que las visiones pueden esperar. Bajas la vista y llegas a la puerta de la calle."
          },
          {
            "p": 0.05,
            "avance": 0,
            "texto": "La playa no se te va de la cabeza. Te quedas inmóvil en el pasillo más tiempo del que querrías."
          }
        ]
      },
      {
        "texto": "Cerrar los ojos e intentar recordar",
        "perfil": "astucia",
        "resultados": [
          {
            "p": 0.55,
            "avance": 2,
            "texto": "Por un segundo recuerdas una risa junto al mar. No sabes de quién, pero ya no tienes dudas: es allí."
          },
          {
            "p": 0.45,
            "avance": -1,
            "texto": "Solo consigues que vuelva el dolor de cabeza. Retrocedes hasta el recibidor para sentarte un rato."
          }
        ]
      }
    ]
  },
  {
    "titulo": "El portal",
    "texto": "Cierras la puerta a tu espalda y bajas hasta el portal. Te palpas los bolsillos: las llaves se han quedado dentro. Fuera cae una lluvia densa, furiosa, que convierte la calle en un río gris. Qué raro: hace unos minutos entraba en el piso un sol de mediodía.",
    "regreso": "Vuelves a empujar la puerta del portal. La lluvia no ha dejado de caer ni un segundo.",
    "opciones": [
      {
        "texto": "Salir corriendo bajo la lluvia",
        "perfil": "fuerza",
        "resultados": [
          {
            "p": 0.7,
            "avance": 1,
            "texto": "Corres pegado a las fachadas hasta la esquina. Llegas empapado, pero en marcha."
          },
          {
            "p": 0.3,
            "avance": -1,
            "texto": "Resbalas en el primer charco y te haces daño en la muñeca. Subes a casa a pedir ayuda, aunque sabes que no puedes entrar."
          }
        ]
      },
      {
        "texto": "Llamar a algún timbre",
        "perfil": "astucia",
        "resultados": [
          {
            "p": 0.55,
            "avance": 2,
            "texto": "Te abre una vecina mayor y, sin preguntar nada, te presta un paraguas. «Otra vez sin llaves, ¿eh?», dice. Te conoce. Sales con una sensación extraña en el pecho."
          },
          {
            "p": 0.45,
            "avance": -1,
            "texto": "Nadie contesta. Subes y bajas la escalera probando puertas hasta que te quedas sin aliento."
          }
        ]
      },
      {
        "texto": "Esperar a que amaine",
        "perfil": null,
        "resultados": [
          {
            "p": 0.9,
            "avance": 1,
            "texto": "Esperas bajo el dintel. La lluvia afloja lo justo para cruzar la calle."
          },
          {
            "p": 0.1,
            "avance": 0,
            "texto": "No para. Se te hace de noche en el portal, mirando caer el agua."
          }
        ]
      }
    ]
  },
  {
    "titulo": "La tasca",
    "texto": "En la esquina hay un café con aspecto de tasca de los ochenta. Un anciano juega solo al dominó, golpeando las fichas contra el mármol. En un rincón parpadea una tragaperras y la radio da el parte del tiempo. El anciano levanta la vista un segundo de más cuando entras. El camarero, seco, te pone delante un café que no has pedido.",
    "regreso": "Vuelves a la tasca. El camarero ni se inmuta. El anciano del dominó, en cambio, deja una ficha en el aire al verte entrar otra vez.",
    "opciones": [
      {
        "texto": "Preguntar al anciano del dominó por la playa",
        "perfil": "astucia",
        "resultados": [
          {
            "p": 0.7,
            "avance": 2,
            "texto": "El anciano coloca una ficha sin mirarte. «La de la caseta de madera está en Corveira, al final de la línea de la costa. Tú ya lo sabías», dice, y sigue jugando."
          },
          {
            "p": 0.3,
            "avance": -1,
            "texto": "El anciano sigue a lo suyo, como si no existieras. Sales a la lluvia sin respuesta y acabas otra vez en tu portal."
          }
        ]
      },
      {
        "texto": "Comer algo y recuperar fuerzas",
        "perfil": null,
        "resultados": [
          {
            "p": 0.9,
            "avance": 1,
            "texto": "Un pincho de tortilla y un café te devuelven el cuerpo. Pagas con unas monedas que encuentras en el bolsillo y sigues."
          },
          {
            "p": 0.1,
            "avance": 0,
            "texto": "El camarero te mira raro cuando buscas con qué pagar. No llevas nada. Te toca fregar vasos hasta que cierra."
          }
        ]
      },
      {
        "texto": "Enseñar la nota al camarero",
        "perfil": "inteligencia",
        "resultados": [
          {
            "p": 0.6,
            "avance": 2,
            "texto": "Lee la nota y frunce el ceño. «Esta letra la conozco. Veníais mucho los dos. Coge el tren de las siete», dice, y te devuelve el papel."
          },
          {
            "p": 0.4,
            "avance": -1,
            "texto": "El camarero niega con la cabeza y te pide que te vayas. La lluvia te arrastra de vuelta al portal."
          }
        ]
      }
    ]
  },
  {
    "titulo": "La estación",
    "texto": "La estación está casi vacía. El tablero anuncia el último tren hacia la costa dentro de diez minutos. En la taquilla no hay nadie. En el andén, un revisor fuma bajo la marquesina y te observa sin disimulo.",
    "regreso": "Otra vez el vestíbulo de la estación. El tablero parpadea con el mismo destino: la costa.",
    "opciones": [
      {
        "texto": "Subir al tren sin billete",
        "perfil": "fuerza",
        "resultados": [
          {
            "p": 0.6,
            "avance": 2,
            "texto": "Te cuelas en el último vagón justo cuando se cierran las puertas. El tren arranca y la ciudad se queda atrás."
          },
          {
            "p": 0.4,
            "avance": -1,
            "texto": "El revisor te alcanza en el andén y te acompaña a la salida. Vuelves a la tasca a pensar qué hacer."
          }
        ]
      },
      {
        "texto": "Hablar con el revisor",
        "perfil": "astucia",
        "resultados": [
          {
            "p": 0.8,
            "avance": 1,
            "texto": "Le cuentas lo poco que sabes. Mira la nota, suspira y te hace un gesto: «Sube. Hoy no he visto nada»."
          },
          {
            "p": 0.2,
            "avance": 0,
            "texto": "Te escucha con desconfianza y te pide la documentación. Mientras buscas, el tren se va."
          }
        ]
      },
      {
        "texto": "Buscar el billete por los bolsillos",
        "perfil": "inteligencia",
        "resultados": [
          {
            "p": 0.7,
            "avance": 1,
            "texto": "Lo encuentras en el bolsillo interior, doblado en cuatro. Es de hoy. Alguien lo compró pensando en ti."
          },
          {
            "p": 0.3,
            "avance": -1,
            "texto": "No está. Lo dejaste en casa, con las llaves. Vuelves sobre tus pasos hasta la tasca."
          }
        ]
      }
    ]
  },
  {
    "titulo": "El tren",
    "texto": "El tren avanza junto al mar. En el asiento de enfrente, una mujer te observa como si te conociera. Tiene un libro cerrado en el regazo y las manos quietas sobre la portada. Por la ventana, el agua gris se confunde con el cielo.",
    "regreso": "De nuevo en un vagón, con el traqueteo y el mar al otro lado del cristal. Esta vez no piensas dormirte.",
    "opciones": [
      {
        "texto": "Preguntarle si te conoce",
        "perfil": "astucia",
        "resultados": [
          {
            "p": 0.65,
            "avance": 2,
            "texto": "«Claro que sí», dice despacio. «Cogíais este tren todos los veranos.» No dice nada más, pero ya no hace falta."
          },
          {
            "p": 0.35,
            "avance": -1,
            "texto": "Ella se levanta y se cambia de vagón. Te sientes tan expuesto que bajas en la siguiente parada y tienes que volver a la estación."
          }
        ]
      },
      {
        "texto": "Dejar que el paisaje te hable",
        "perfil": "inteligencia",
        "resultados": [
          {
            "p": 0.85,
            "avance": 1,
            "texto": "Reconoces una curva, un muro de piedra, un faro a lo lejos. La memoria empieza a abrirse como una ventana atascada."
          },
          {
            "p": 0.15,
            "avance": 0,
            "texto": "El traqueteo te adormece. Despiertas al final de la línea y tienes que esperar al tren de vuelta."
          }
        ]
      },
      {
        "texto": "Mirar el título del libro",
        "perfil": null,
        "resultados": [
          {
            "p": 0.8,
            "avance": 1,
            "texto": "«Donde ya sabes», pone en la portada. Ella sonríe al ver tu cara. Te bajas en Corveira con el corazón desbocado."
          },
          {
            "p": 0.2,
            "avance": 0,
            "texto": "Ella lo guarda en el bolso antes de que puedas leerlo. El viaje se te hace eterno."
          }
        ]
      }
    ]
  },
  {
    "titulo": "Corveira",
    "texto": "Corveira: casas blancas, redes secándose al sol y olor a sal. La lluvia se ha quedado atrás. Desde la estación, una calle baja hacia el puerto y otra sube hacia el faro.",
    "regreso": "Vuelves a la plaza de Corveira. Las redes siguen secándose y el faro te mira desde lo alto.",
    "opciones": [
      {
        "texto": "Bajar al puerto",
        "perfil": null,
        "resultados": [
          {
            "p": 0.9,
            "avance": 1,
            "texto": "Un pescador remienda una red. Sin levantar la vista, señala el camino de la costa: «La caseta está pasado el acantilado»."
          },
          {
            "p": 0.1,
            "avance": 0,
            "texto": "El puerto está desierto. Das vueltas entre las barcas hasta que cae la tarde."
          }
        ]
      },
      {
        "texto": "Subir hacia el faro",
        "perfil": "fuerza",
        "resultados": [
          {
            "p": 0.6,
            "avance": 2,
            "texto": "Desde arriba lo ves todo: el acantilado, la playa y, al fondo, la caseta de madera. Bajas casi corriendo."
          },
          {
            "p": 0.4,
            "avance": -1,
            "texto": "La cuesta es más dura de lo que parecía. Te mareas y tienes que volver a la estación a descansar."
          }
        ]
      },
      {
        "texto": "Preguntar en la tienda de ultramarinos",
        "perfil": "astucia",
        "resultados": [
          {
            "p": 0.7,
            "avance": 1,
            "texto": "La tendera te reconoce al instante. «¡Por fin! Te está esperando desde hace días.» Te indica el sendero."
          },
          {
            "p": 0.3,
            "avance": -1,
            "texto": "La tendera te confunde con otra persona y te echa con malos modos. Vuelves al andén sin saber adónde ir."
          }
        ]
      }
    ]
  },
  {
    "titulo": "El acantilado",
    "texto": "El sendero bordea el acantilado. El viento empuja con fuerza y abajo el mar rompe contra las rocas con un estruendo sordo. A lo lejos, sobre la arena, ves por fin la caseta de madera.",
    "regreso": "El acantilado otra vez. El viento no ha amainado y la caseta parece igual de lejos.",
    "opciones": [
      {
        "texto": "Atajar por las rocas",
        "perfil": "fuerza",
        "resultados": [
          {
            "p": 0.55,
            "avance": 2,
            "texto": "Saltas de roca en roca con el corazón en la boca y llegas a la arena en la mitad de tiempo."
          },
          {
            "p": 0.45,
            "avance": -2,
            "texto": "Una roca se mueve bajo tu pie. Te salvas de milagro, pero tienes que volver al pueblo a curarte las heridas."
          }
        ]
      },
      {
        "texto": "Seguir el sendero",
        "perfil": null,
        "resultados": [
          {
            "p": 0.95,
            "avance": 1,
            "texto": "Paso a paso, sin mirar abajo. El sendero desciende por fin hasta la playa."
          },
          {
            "p": 0.05,
            "avance": 0,
            "texto": "El viento es tan fuerte que tienes que resguardarte detrás de una roca hasta que se hace de noche."
          }
        ]
      },
      {
        "texto": "Esperar a que el viento afloje",
        "perfil": "inteligencia",
        "resultados": [
          {
            "p": 0.75,
            "avance": 1,
            "texto": "Aprovechas una tregua del viento para cruzar el tramo más estrecho. Llegas sin un rasguño."
          },
          {
            "p": 0.25,
            "avance": -1,
            "texto": "El viento no afloja. Vuelves al pueblo a esperar a que pase el temporal."
          }
        ]
      }
    ]
  },
  {
    "titulo": "La caseta",
    "texto": "La caseta tiene la puerta entornada. Dentro, dos tazas sobre una mesa, una manta doblada y una foto boca abajo. Huele a café recién hecho, aunque no hay nadie.",
    "regreso": "Vuelves a la caseta. Las dos tazas siguen sobre la mesa, la foto sigue boca abajo.",
    "opciones": [
      {
        "texto": "Dar la vuelta a la foto",
        "perfil": null,
        "resultados": [
          {
            "p": 0.65,
            "avance": 2,
            "texto": "Eres tú, abrazado a alguien junto a la orilla. Recuerdas su nombre de golpe, como una ola que te alcanza."
          },
          {
            "p": 0.35,
            "avance": -1,
            "texto": "No te atreves. Sales de la caseta y vagas por la playa hasta volver al pie del acantilado."
          }
        ]
      },
      {
        "texto": "Sentarte a esperar",
        "perfil": "inteligencia",
        "resultados": [
          {
            "p": 0.85,
            "avance": 1,
            "texto": "Te sientas. El silencio de la caseta te devuelve, una a una, las piezas que faltaban."
          },
          {
            "p": 0.15,
            "avance": 0,
            "texto": "Esperas horas. Nadie aparece. Te quedas dormido con la manta sobre los hombros."
          }
        ]
      },
      {
        "texto": "Registrar la caseta",
        "perfil": "astucia",
        "resultados": [
          {
            "p": 0.7,
            "avance": 1,
            "texto": "En una caja encuentras cartas con tu letra. Las has escrito tú. Ahora entiendes la nota."
          },
          {
            "p": 0.3,
            "avance": -1,
            "texto": "Revuelves todo y no encuentras nada. Te sientes un intruso en tu propia vida y sales de allí."
          }
        ]
      }
    ]
  },
  {
    "titulo": "Los recuerdos",
    "texto": "Los recuerdos vuelven en oleadas: una discusión, un portazo, una noche de tormenta y un golpe. Ahora sabes por qué olvidaste. Y sabes que quien te espera lo recuerda todo.",
    "regreso": "Los recuerdos vuelven a apretar. Esta vez no te pillan por sorpresa.",
    "opciones": [
      {
        "texto": "Aceptar lo que pasó",
        "perfil": "inteligencia",
        "resultados": [
          {
            "p": 0.8,
            "avance": 1,
            "texto": "Respiras hondo. Lo que pasó, pasó. Lo importante es que alguien sigue esperándote."
          },
          {
            "p": 0.2,
            "avance": 0,
            "texto": "Te cuesta. Te quedas sentado en la arena hasta que el sol se pone."
          }
        ]
      },
      {
        "texto": "Apartarlo y seguir adelante",
        "perfil": "fuerza",
        "resultados": [
          {
            "p": 0.6,
            "avance": 2,
            "texto": "Decides que el pasado puede esperar. Caminas hacia la orilla con paso firme."
          },
          {
            "p": 0.4,
            "avance": -2,
            "texto": "Por mucho que lo apartes, el recuerdo te alcanza. Vuelves a la caseta, incapaz de seguir."
          }
        ]
      },
      {
        "texto": "Escribir una respuesta a la nota",
        "perfil": "astucia",
        "resultados": [
          {
            "p": 0.7,
            "avance": 1,
            "texto": "«Ya sé dónde. Ya estoy aquí», escribes en el reverso. Te guardas el papel y bajas a la orilla."
          },
          {
            "p": 0.3,
            "avance": -1,
            "texto": "No encuentras las palabras. Arrugas el papel y vuelves a la caseta a pensar."
          }
        ]
      }
    ]
  },
  {
    "titulo": "La orilla",
    "texto": "La playa, por fin. La de la visión: arena gris, cielo bajo y el mar meciéndose despacio. Al borde del agua, alguien de espaldas mira el horizonte. No se gira, pero sabe que estás ahí.",
    "regreso": "Vuelves a la orilla. La figura sigue allí, de espaldas, frente al mar.",
    "opciones": [
      {
        "texto": "Decir su nombre",
        "perfil": null,
        "resultados": [
          {
            "p": 0.7,
            "avance": 1,
            "texto": ""
          },
          {
            "p": 0.3,
            "avance": -1,
            "texto": "La voz no te sale. Retrocedes sin hacer ruido y vuelves a los recuerdos que aún te pesan."
          }
        ]
      },
      {
        "texto": "Acercarte en silencio",
        "perfil": "inteligencia",
        "resultados": [
          {
            "p": 0.85,
            "avance": 1,
            "texto": ""
          },
          {
            "p": 0.15,
            "avance": 0,
            "texto": "Te detienes a unos pasos. Te falta valor para el último tramo. Mañana."
          }
        ]
      },
      {
        "texto": "Esperar a que se gire",
        "perfil": "astucia",
        "resultados": [
          {
            "p": 0.6,
            "avance": 1,
            "texto": ""
          },
          {
            "p": 0.4,
            "avance": 0,
            "texto": "Esperas. La figura no se mueve. El mar sigue a lo suyo."
          }
        ]
      }
    ]
  }
],
};
