// LA HISTORIA · TEMPORADA 2 (privado: solo lo usa el servidor).
//
// Cada capítulo tiene 3 escenas, y cada escena una decisión. Cada resultado tiene su probabilidad (p)
// y su nota: +1 (bien), 0 (regular) o -1 (mal). Al acabar el capítulo se suman las tres notas:
//   +3 → avanzas 2 capítulos · +2 → avanzas 1 · de +1 a -1 → te quedas · -2 o -3 → retrocedes 1.
// "perfil" (fuerza, astucia o inteligencia) mejora las probabilidades de esa opción para ese perfil.

export const TEMPORADA_2 = {
  id: 2,
  nombre: "El último tren de Nochevieja",
  inicio: "2026-12-14",
  final: "Suena la primera campanada. La tía Remedios se gira por fin: noventa y tres años, un moño perfecto y la sonrisa de quien se ha salido con la suya. «Llegas justo», dice, y se mete la primera uva. «Tenía que saber quién vendría a buscarme aunque estuviera muerta. Tus primos vinieron a buscar el piso.» Benigno sirve la sidra. Gonzalo, en la puerta, se ríe sin poder parar. Mientras suenan las doce, la tía te pasa el décimo por debajo de la mesa: «Para ti. Y la urna, guárdala. Algún día la usaré de verdad. Pero este año no». Feliz año.",
  capitulos: [
  {
    "titulo": "El tanatorio",
    "regreso": "Otra vez el tanatorio. Las coronas siguen ahí, y tus primos también, que es peor.",
    "escenas": [
      {
        "texto": "31 de diciembre, nueve de la mañana. Tanatorio de Villafría del Páramo. La tía Remedios, noventa y tres años, descansa en paz por fin, o eso pone la esquela. Tus primos Feli y Gonzalo ya están discutiendo junto a las coronas quién se queda con el piso. Nadie llora. El café de la máquina sabe a velatorio.",
        "opciones": [
          {
            "texto": "Dar el pésame a todo el mundo, uno por uno",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Abrazas a señoras que no conoces de nada. Una te susurra: «Remedios dejó algo para ti. Busca al notario». Ya tienes algo que hacer."
              },
              {
                "p": 0.3,
                "nota": -1,
                "texto": "Le das el pésame al viudo de otra sala. Se emociona mucho. Tú no sabes dónde meterte."
              }
            ]
          },
          {
            "texto": "Ir directo a la máquina de café",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Le das un golpe seco a la máquina y te regala dos cafés. Gonzalo te mira con un respeto nuevo."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "La máquina se traga tus monedas y Feli te cobra un euro por prestarte otro. Empieza bien el año."
              }
            ]
          },
          {
            "texto": "Fijarte en quién falta",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "Cuentas cabezas. Falta el notario, que llevaba cuarenta años sin perderse un entierro del pueblo. Raro."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "Te pones a contar y te pierdes entre tanta boina. Lo dejas."
              }
            ]
          }
        ]
      },
      {
        "texto": "El notario aparece al fin, con prisa y un paraguas que gotea. Pide silencio. «Remedios lo dejó todo escrito», dice. Lee en voz alta: el piso, para la parroquia. Las joyas, para la parroquia. Y para ti, «la urna con mis cenizas, que me llevarás a casa antes de las campanadas, ni un minuto después». Feli se atraganta con un pastelito.",
        "opciones": [
          {
            "texto": "Aceptar la urna con solemnidad",
            "perfil": null,
            "resultados": [
              {
                "p": 0.8,
                "nota": 1,
                "texto": "La recoges con las dos manos. Pesa más de lo que debería pesar una señora tan menuda."
              },
              {
                "p": 0.2,
                "nota": 0,
                "texto": "Se te resbala un poco y el notario carraspea. La agarras justo a tiempo."
              }
            ]
          },
          {
            "texto": "Preguntar por qué tú",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "El notario baja la voz: «Porque eras el único que la visitaba sin pedirle dinero». Te entrega también un sobre cerrado."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "«Eso no me corresponde», responde, y se va a por un pincho. Te quedas con la urna y con la duda."
              }
            ]
          },
          {
            "texto": "Pedir que te lean otra vez la letra pequeña",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Hay una frase más: «Si llega tarde, todo será para Feli y Gonzalo». Tus primos te miran como si fueras un jamón."
              },
              {
                "p": 0.3,
                "nota": 0,
                "texto": "El notario ya ha guardado los papeles. No te atreves a insistir."
              }
            ]
          }
        ]
      },
      {
        "texto": "Sales a la puerta a tomar aire. En la acera de enfrente, un hombre con abrigo negro y sombrero mira el tanatorio sin pestañear. Cuando ve la urna, sonríe y se toca el ala del sombrero. Luego se va, sin prisa.",
        "opciones": [
          {
            "texto": "Seguirle discretamente",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "Le ves subir a un coche negro con matrícula de otra provincia. Apuntas los números en la mano."
              },
              {
                "p": 0.5,
                "nota": -1,
                "texto": "Te descubre en la primera esquina, se gira y te dice «todavía no». Vuelves al tanatorio con escalofríos."
              }
            ]
          },
          {
            "texto": "Gritarle qué quiere",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.45,
                "nota": 1,
                "texto": "Se para, te mira largo rato y responde: «Lo mismo que tú: que llegue a tiempo». Y desaparece."
              },
              {
                "p": 0.55,
                "nota": -1,
                "texto": "Gritas tan fuerte que sale media familia. Feli dice que estás alterado y que mejor te quedes a comer. Ni hablar."
              }
            ]
          },
          {
            "texto": "Olvidarlo y buscar transporte",
            "perfil": null,
            "resultados": [
              {
                "p": 0.75,
                "nota": 1,
                "texto": "Tienes cuatrocientos kilómetros por delante y quince horas. Sacas el móvil y miras horarios."
              },
              {
                "p": 0.25,
                "nota": 0,
                "texto": "Te quedas mirando por dónde se ha ido. Se te va la mañana."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "titulo": "La estación de autobuses",
    "regreso": "La estación de autobuses, de nuevo. El mismo olor a bocadillo de tortilla y a desesperación.",
    "escenas": [
      {
        "texto": "La estación de autobuses de Villafría tiene tres andenes y un perro. En la taquilla, un cartel: «Huelga de conductores. Servicios mínimos: uno a las 12:00». La cola da la vuelta al edificio. Todo el mundo quiere llegar a casa para las uvas.",
        "opciones": [
          {
            "texto": "Colarte con la urna en brazos",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "«Es mi tía, tiene que llegar a casa», dices. La cola entera se aparta en silencio. Primera vez que la tía Remedios te hace un favor en vida, o casi."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "Un señor te dice que la suya también está muerta y lleva aquí desde las siete. Al final de la cola."
              }
            ]
          },
          {
            "texto": "Hacer cola como todo el mundo",
            "perfil": null,
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Dos horas y media de cola, pero consigues el último billete. Te sobra media hora."
              },
              {
                "p": 0.3,
                "nota": -1,
                "texto": "Cuando llegas a la ventanilla, cierran para comer. «Vuelva usted a las cuatro.»"
              }
            ]
          },
          {
            "texto": "Comprar el billete por internet",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "La web va fatal, pero a la quinta lo consigues. Asiento 13, cómo no."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "La web te pide que identifiques todos los semáforos de la foto. Fallas tres veces."
              }
            ]
          }
        ]
      },
      {
        "texto": "En el control de equipaje, el escáner pita. El guardia de seguridad mira la pantalla, mira la urna, vuelve a mirar la pantalla. «Aquí dentro hay algo metálico, caballero. Las cenizas no suelen pitar.»",
        "opciones": [
          {
            "texto": "Decir que la tía llevaba una prótesis de cadera",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "El guardia asiente con respeto. «Mi madre lleva dos», dice, y te deja pasar."
              },
              {
                "p": 0.3,
                "nota": -1,
                "texto": "«Las caderas no se incineran enteras», responde. Te lleva a un cuartito a hacer preguntas."
              }
            ]
          },
          {
            "texto": "Pedirle que no abra la urna, por respeto",
            "perfil": null,
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Duda, se santigua y te deja pasar. No quiere líos con difuntas el último día del año."
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "Llama a su supervisor. Esperas veinte minutos mirando al techo."
              }
            ]
          },
          {
            "texto": "Ofrecerte a abrirla tú mismo",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.45,
                "nota": 1,
                "texto": "La tapa está sellada con silicona. El guardia, impresionado por tu decisión, te deja pasar sin mirar."
              },
              {
                "p": 0.55,
                "nota": -1,
                "texto": "La abres de un tirón y una nube gris cubre al guardia. Estornuda dos veces. Te pide que esperes fuera."
              }
            ]
          }
        ]
      },
      {
        "texto": "Ya en el andén, ves al hombre del abrigo negro subiendo a tu mismo autobús. Se sienta al fondo, junto a la ventanilla, y abre un periódico del día anterior.",
        "opciones": [
          {
            "texto": "Sentarte justo delante de él",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "Durante el viaje, no aparta la vista de la urna. Pero tampoco se acerca. Al menos sabes dónde está."
              },
              {
                "p": 0.5,
                "nota": -1,
                "texto": "Te pasa todo el viaje tarareando villancicos al oído. Llegas con la moral por los suelos."
              }
            ]
          },
          {
            "texto": "Sentarte lejos y vigilarle por el reflejo",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "En el reflejo del cristal ves que el periódico tiene un anuncio rodeado con boli: «Se buscan herederos». Empiezas a entender."
              },
              {
                "p": 0.3,
                "nota": 0,
                "texto": "Te mareas mirando el reflejo. Cierras los ojos un rato."
              }
            ]
          },
          {
            "texto": "Preguntar al conductor quién es",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.55,
                "nota": 1,
                "texto": "«Sube todos los días 31 a la misma hora», dice el conductor. «Nunca baja en la misma parada.»"
              },
              {
                "p": 0.45,
                "nota": 0,
                "texto": "El conductor está en huelga de palabras también. Ni te mira."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "titulo": "El autobús",
    "regreso": "Otra vez en un autobús, con la urna en el regazo y la calefacción a tope.",
    "escenas": [
      {
        "texto": "El autobús avanza por la meseta helada. A tu lado, una señora con un bolso enorme mira la urna con interés. «¿Eso es un termo? ¿Lleva café?», pregunta. Te tiende un vaso de plástico.",
        "opciones": [
          {
            "texto": "Explicarle con tacto lo que es",
            "perfil": null,
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "La señora se santigua, te da el pésame y te ofrece un polvorón. Lo aceptas. Es el mejor polvorón de tu vida."
              },
              {
                "p": 0.3,
                "nota": 0,
                "texto": "No entiende nada y te cuenta su operación de vesícula durante cien kilómetros."
              }
            ]
          },
          {
            "texto": "Seguirle la corriente: «es descafeinado»",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "Ella pierde el interés de golpe: «Uy, no, descafeinado no». Y se duerme. Viaje tranquilo."
              },
              {
                "p": 0.5,
                "nota": -1,
                "texto": "«Me encanta el descafeinado», dice, y tira de la tapa. Forcejeáis. Pasáis el resto del viaje sin hablaros."
              }
            ]
          },
          {
            "texto": "Fingir que duermes",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "Ella se aburre y cambia de asiento. Tú, con los ojos entornados, ves cómo el hombre de negro escribe algo en una libreta."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "Te duermes de verdad y te despiertas con el vaso de café en la mano. Vacío, por suerte."
              }
            ]
          }
        ]
      },
      {
        "texto": "A mitad de camino, el autobús para en seco. Hay un rebaño de ovejas cruzando la carretera. Unas cuatrocientas. El pastor saluda con mucha calma.",
        "opciones": [
          {
            "texto": "Bajar a ayudar a apartar las ovejas",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Entre tú y el pastor despejáis la carretera en diez minutos. Te regala un queso. El autobús entero te aplaude."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "Una oveja te embiste por la espalda. Pierdes la dignidad y diez minutos buscando un zapato."
              }
            ]
          },
          {
            "texto": "Esperar dentro con paciencia",
            "perfil": null,
            "resultados": [
              {
                "p": 0.75,
                "nota": 1,
                "texto": "Las ovejas pasan sin prisa, pero pasan. Aprovechas para leer el sobre del notario: «Busca lo que pesa más que yo»."
              },
              {
                "p": 0.25,
                "nota": 0,
                "texto": "Detrás de las ovejas viene otro rebaño. Pierdes media hora."
              }
            ]
          },
          {
            "texto": "Preguntar al pastor si conocía a Remedios",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.55,
                "nota": 1,
                "texto": "«¿La Remedios? Me debe un cordero desde el 74», dice. «Pero era buena mujer. Lista como el hambre.»"
              },
              {
                "p": 0.45,
                "nota": 0,
                "texto": "El pastor no oye bien. Te contesta sobre el precio del pienso."
              }
            ]
          }
        ]
      },
      {
        "texto": "Parada de veinte minutos en un área de servicio. El conductor avisa: «Veinte minutos, ni uno más, que es Nochevieja». El hombre de negro baja y entra en el bar. Tienes hambre y la urna pesa.",
        "opciones": [
          {
            "texto": "Quedarte en el autobús con la urna",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Prudente. Ves desde la ventanilla al hombre de negro hablando por teléfono, mirando el reloj. «Todavía hay tiempo», le lees en los labios."
              },
              {
                "p": 0.3,
                "nota": 0,
                "texto": "Te rugen tanto las tripas que la señora del bolso te ofrece medio bocadillo de chorizo. Lo aceptas."
              }
            ]
          },
          {
            "texto": "Bajar al bar a comer algo rápido",
            "perfil": null,
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "Un bocadillo de calamares en cuatro minutos. Récord personal. Vuelves al autobús a tiempo."
              },
              {
                "p": 0.5,
                "nota": -1,
                "texto": "El camarero tarda una eternidad. Cuando sales con el bocadillo, el autobús ya está en la autovía."
              }
            ]
          },
          {
            "texto": "Seguir al hombre de negro al bar",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.45,
                "nota": 1,
                "texto": "Le oyes pedir «lo de siempre». El camarero le sirve un vaso de leche y una tila. Un villano muy raro."
              },
              {
                "p": 0.55,
                "nota": -1,
                "texto": "Te entretienes espiándole y el autobús se va sin ti. Y sin él, curiosamente."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "titulo": "El área de servicio",
    "regreso": "El área de servicio otra vez, con su máquina de peluches y su olor a gasolina y churros.",
    "escenas": [
      {
        "texto": "Te has quedado en tierra en el área de servicio del kilómetro 214, con la urna, el sobre y media barra de pan. Quedan catorce horas para las campanadas y un viento que corta las orejas.",
        "opciones": [
          {
            "texto": "Hacer autostop en la salida",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.55,
                "nota": 1,
                "texto": "A los diez minutos para un camión frigorífico con un árbol de Navidad de luces en la cabina."
              },
              {
                "p": 0.45,
                "nota": -1,
                "texto": "Pasa una hora. Te salpica un coche. Pasa otra hora. Vuelves al bar a calentarte."
              }
            ]
          },
          {
            "texto": "Preguntar en el bar si alguien va hacia el norte",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "Un camionero con bigote enorme levanta la mano sin dejar de mojar el churro. «Yo voy. Si no te importa ir con langostinos»."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "Todo el mundo va hacia el sur. Esperas a que cambie el turno de clientes."
              }
            ]
          },
          {
            "texto": "Buscar un autobús de otra compañía",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Hay uno a las cuatro con tres plazas libres. Te quedas una. El resto del día lo aprovechas para descansar."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "La única compañía que no está en huelga ha quebrado ese mismo día. Lo pone en un folio pegado con celo."
              }
            ]
          }
        ]
      },
      {
        "texto": "Mientras esperas, una niña con gorro de Papá Noel se acerca a la urna. «¿Es tu abuela?», pregunta. «Mi tía abuela», respondes. «¿Y por qué suena?» Acercas la oreja. Dentro, algo hace clic-clac al moverla.",
        "opciones": [
          {
            "texto": "Agitarla un poco para escuchar mejor",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "Clic-clac. Metal contra cerámica. Algo pequeño. Una llave, quizá. La niña asiente, muy seria: «Es una llave»."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "La agitas tanto que la madre de la niña os mira con horror y se la lleva de la mano."
              }
            ]
          },
          {
            "texto": "Decirle a la niña que son los huesitos",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.4,
                "nota": 1,
                "texto": "La niña se queda pensativa y responde: «Mi abuelo también suena así cuando se levanta». Tiene razón. Sigues a lo tuyo."
              },
              {
                "p": 0.6,
                "nota": -1,
                "texto": "La niña llora. La madre te mira como si fueras un asesino. Te escondes en el baño un buen rato."
              }
            ]
          },
          {
            "texto": "Ignorarlo, ya lo mirarás en casa",
            "perfil": null,
            "resultados": [
              {
                "p": 0.75,
                "nota": 1,
                "texto": "Hay prioridades. Lo primero es llegar. Guardas la urna en la mochila, bien abrigada."
              },
              {
                "p": 0.25,
                "nota": 0,
                "texto": "La duda te come por dentro. Te quedas un rato mirando la urna fijamente."
              }
            ]
          }
        ]
      },
      {
        "texto": "Un coche negro entra despacio en el aparcamiento. Es el mismo del tanatorio. Del asiento del copiloto baja tu primo Gonzalo, con gafas de sol en pleno diciembre.",
        "opciones": [
          {
            "texto": "Esconderte detrás de la máquina de peluches",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "Gonzalo pasa a tu lado, compra un paquete de pipas y se va sin verte. Desde tu escondite, ganas un peluche de pato sin querer."
              },
              {
                "p": 0.35,
                "nota": -1,
                "texto": "Gonzalo se para justo delante de la máquina a echar una moneda. Te ve. Huyes dejando el bocadillo."
              }
            ]
          },
          {
            "texto": "Plantarle cara",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.45,
                "nota": 1,
                "texto": "«¿Qué haces aquí?», le sueltas. Gonzalo se quita las gafas: «Yo nada, primo. Pero el del coche no es amigo mío». Y se va andando hacia la autovía."
              },
              {
                "p": 0.55,
                "nota": -1,
                "texto": "Gonzalo intenta quitarte la mochila. Forcejeáis delante de la tienda de souvenirs. Ganas, pero pierdes tiempo y un botón."
              }
            ]
          },
          {
            "texto": "Hacer una foto a la matrícula",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Es la misma que apuntaste en la mano. Ahora tienes una prueba. De qué, todavía no lo sabes."
              },
              {
                "p": 0.3,
                "nota": 0,
                "texto": "La foto sale movida. Sales tú, con cara de susto."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "titulo": "El camión",
    "regreso": "La cabina del camión otra vez, con sus langostinos detrás y su Camilo Sesto delante.",
    "escenas": [
      {
        "texto": "El camionero se llama Chato, lleva treinta años en la carretera y un cargamento de langostinos para las cenas de Nochevieja. En el salpicadero, un muñeco de un perro que asiente. «Ponte el cinturón y sujeta a la tía», dice.",
        "opciones": [
          {
            "texto": "Darle conversación todo el viaje",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Chato te cuenta su vida, su divorcio y una receta de langostinos al ajillo. A cambio, te promete llevarte hasta la capital."
              },
              {
                "p": 0.3,
                "nota": 0,
                "texto": "Hablas tanto que Chato pone la radio a todo volumen. Camilo Sesto durante doscientos kilómetros."
              }
            ]
          },
          {
            "texto": "Ofrecerte a conducir un rato",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.4,
                "nota": 1,
                "texto": "Chato duerme una siesta de veinte minutos mientras tú llevas cuarenta toneladas de marisco. Ganáis tiempo."
              },
              {
                "p": 0.6,
                "nota": -1,
                "texto": "Calas el camión en una cuesta. Chato no te vuelve a dejar ni el mechero."
              }
            ]
          },
          {
            "texto": "Mirar el mapa y buscar el camino más corto",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Encuentras un atajo por una carretera comarcal. Chato silba de admiración."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "El atajo acaba en una granja de pavos. Chato da la vuelta muy despacio, en silencio."
              }
            ]
          }
        ]
      },
      {
        "texto": "En una curva cerrada, el camión da un bandazo. La mochila sale disparada, la urna rueda por el suelo de la cabina y la tapa salta. Una nube gris lo cubre todo. Chato y tú tosiendo, el perro del salpicadero asintiendo.",
        "opciones": [
          {
            "texto": "Recoger las cenizas con las manos",
            "perfil": null,
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Las recoges como puedes. Entre el polvo gris aparece una llave pequeña con una etiqueta: «Consigna 23»."
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "Te pasas media hora recogiendo polvo. Chato te presta su aspiradora de mano."
              }
            ]
          },
          {
            "texto": "Probar una pizca para ver qué es",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.55,
                "nota": 1,
                "texto": "No es ceniza. Es arena de playa mezclada con cacao. La tía Remedios nunca estuvo aquí. ¿Dónde está entonces?"
              },
              {
                "p": 0.45,
                "nota": -1,
                "texto": "Te pasas el resto del viaje escupiendo por la ventanilla y preguntándote qué acabas de hacer."
              }
            ]
          },
          {
            "texto": "Pedirle a Chato que pare para ordenar todo",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "En el arcén, sacudes la mochila y aparece una llave dorada. Chato silba: «Tu tía era de las que esconden cosas»."
              },
              {
                "p": 0.5,
                "nota": -1,
                "texto": "Chato no puede parar: «Los langostinos no esperan». Llegas cubierto de gris como una estatua."
              }
            ]
          }
        ]
      },
      {
        "texto": "En un control de carretera, la Guardia Civil os hace parar. Un agente joven mira la cabina gris, la urna abierta y tu cara de culpable. «¿Todo bien por aquí?»",
        "opciones": [
          {
            "texto": "Contarle la verdad, toda la verdad",
            "perfil": null,
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "El agente escucha la historia completa, mira la urna y se ríe tanto que os deja pasar. «Feliz año a la tía»."
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "El agente no se cree nada y llama a su compañero. Os retienen media hora mientras deciden si eso es un delito."
              }
            ]
          },
          {
            "texto": "Dejar que Chato se encargue",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Chato y el agente se conocen. «¡Hombre, Chato!» Os regalan una caja de langostinos de su propio camión. Tú no preguntas."
              },
              {
                "p": 0.3,
                "nota": -1,
                "texto": "Resulta que Chato tiene tres multas sin pagar. Os entretienen más de una hora."
              }
            ]
          },
          {
            "texto": "Enseñar el testamento del notario",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "El agente lo lee, mira la hora y os da paso con prisa: «Pues no llega usted. Corra»."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "El testamento se ha manchado de café y no se lee bien la fecha. Hay que dar explicaciones."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "titulo": "La ciudad",
    "regreso": "Vuelves a la estación de la capital. Los cuervos siguen en la cornisa, mirando.",
    "escenas": [
      {
        "texto": "Chato te deja en la estación de tren de la capital de provincia. «Suerte, chaval. Y dale recuerdos a la tía, esté donde esté.» Hay cuervos en todas las cornisas. Son las cinco de la tarde y ya es casi de noche.",
        "opciones": [
          {
            "texto": "Despedirte de Chato con un abrazo",
            "perfil": null,
            "resultados": [
              {
                "p": 0.75,
                "nota": 1,
                "texto": "Chato te mete una bolsa de langostinos en la mochila. «Para las uvas.» Sales con fuerzas renovadas."
              },
              {
                "p": 0.25,
                "nota": 0,
                "texto": "Chato es más de apretón de manos. El momento es incómodo y largo."
              }
            ]
          },
          {
            "texto": "Pedirle que te espere por si acaso",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "«Diez minutos», dice. No los necesitas, pero saber que está ahí te da valor."
              },
              {
                "p": 0.5,
                "nota": -1,
                "texto": "«Ni hablar, que me espera mi ex para cenar», dice. Y se va pitando."
              }
            ]
          },
          {
            "texto": "Echar a correr hacia la consigna",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Corres por la estación esquivando maletas y familias. Encuentras la zona de consignas en dos minutos."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "Te resbalas en el suelo recién fregado. La limpiadora te mira con un odio infinito."
              }
            ]
          }
        ]
      },
      {
        "texto": "La zona de consignas es un pasillo con taquillas metálicas, una bombilla que parpadea y un vigilante dormido. Taquilla 23. La llave entra, pero no gira.",
        "opciones": [
          {
            "texto": "Forzarla con un buen tirón",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.45,
                "nota": 1,
                "texto": "Con un crujido, la puerta se abre. El vigilante ni se inmuta. Ronca como un oso."
              },
              {
                "p": 0.55,
                "nota": -1,
                "texto": "Rompes la llave dentro. El vigilante se despierta y te mira. Muy mal asunto."
              }
            ]
          },
          {
            "texto": "Probar a girar al revés",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.75,
                "nota": 1,
                "texto": "Al revés gira sin problema. La tía Remedios siempre hacía las cosas al revés. Debiste imaginarlo."
              },
              {
                "p": 0.25,
                "nota": 0,
                "texto": "Ni al revés ni al derecho. Pierdes diez minutos probando."
              }
            ]
          },
          {
            "texto": "Despertar al vigilante para que te ayude",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.55,
                "nota": 1,
                "texto": "El vigilante, medio dormido, le da un golpe a la taquilla con el puño y se abre. «Pasa mucho», dice. Y vuelve a dormirse."
              },
              {
                "p": 0.45,
                "nota": -1,
                "texto": "El vigilante te pide el resguardo. No tienes resguardo. Te pide que vuelvas con un resguardo."
              }
            ]
          }
        ]
      },
      {
        "texto": "Dentro de la taquilla hay un sobre amarillo. Antes de que puedas abrirlo, oyes pasos al fondo del pasillo. Unos tacones y unos mocasines. Son Feli y Gonzalo. Y detrás, el sombrero negro.",
        "opciones": [
          {
            "texto": "Guardar el sobre y salir por la otra puerta",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Sales por la puerta de servicio y te mezclas con un grupo de turistas japoneses que van a ver la catedral."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "La puerta de servicio da a un cuarto de escobas. Feli te encuentra entre fregonas."
              }
            ]
          },
          {
            "texto": "Esperar a ver qué hacen",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.55,
                "nota": 1,
                "texto": "Feli y Gonzalo abren la taquilla 24. Vacía. Discuten a gritos. El hombre de negro se aleja sonriendo."
              },
              {
                "p": 0.45,
                "nota": 0,
                "texto": "Esperas tanto que se te duermen las piernas. No pasa nada interesante."
              }
            ]
          },
          {
            "texto": "Enfrentarte a los tres",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.35,
                "nota": 1,
                "texto": "Les miras tan fijamente que Feli da un paso atrás. «Quédatela, primo. Yo me voy a cenar.» Gonzalo la sigue. El hombre de negro asiente."
              },
              {
                "p": 0.65,
                "nota": -1,
                "texto": "Gonzalo te agarra de la mochila, Feli te agarra del brazo. Al final escapas, pero sin la bolsa de langostinos."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "titulo": "El sobre amarillo",
    "regreso": "El sobre amarillo otra vez entre tus manos. Sigues sin entenderlo del todo.",
    "escenas": [
      {
        "texto": "Te escondes en la cafetería de la estación. Dentro del sobre amarillo hay tres cosas: un décimo de lotería de Navidad, una foto antigua de la tía Remedios en la playa y una nota que pone: «El último tren sale a las 20:40. No lo pierdas o será mío».",
        "opciones": [
          {
            "texto": "Comprobar el número del décimo",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "Lo buscas en el móvil. Es el 78.294. Le tocó el segundo premio en el sorteo del 22. Ahora entiendes tanto interés."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "No hay cobertura en la cafetería. Lo dejas para más tarde."
              }
            ]
          },
          {
            "texto": "Mirar bien la foto",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "En el reverso hay una fecha escrita a lápiz: ayer. La tía Remedios sale sonriendo en la playa. Ayer. Se te eriza la piel."
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "La foto es borrosa. Parece una playa cualquiera."
              }
            ]
          },
          {
            "texto": "Pedir un café y pensar con calma",
            "perfil": null,
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "El café te despeja. Haces cuentas: tienes tiempo de sobra para el tren de las 20:40. Por una vez."
              },
              {
                "p": 0.3,
                "nota": -1,
                "texto": "El café cuesta cinco euros. Te quedas sin dinero para el billete. Tienes que ir al cajero."
              }
            ]
          }
        ]
      },
      {
        "texto": "Una mujer de unos ochenta años se sienta en tu mesa sin pedir permiso. Pide un anís. «Yo conocía a tu tía», dice. «Íbamos juntas a la playa. Ahora ya no voy a ningún sitio.» Te mira la foto con ojos húmedos.",
        "opciones": [
          {
            "texto": "Escuchar su historia",
            "perfil": null,
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Te cuenta que Remedios ganó tres veces a la brisca a un obispo y que nunca se fio de los notarios. Antes de irse, te susurra: «El del sombrero no es lo que parece»."
              },
              {
                "p": 0.3,
                "nota": 0,
                "texto": "La señora se queda dormida a mitad de la historia. Pagas su anís."
              }
            ]
          },
          {
            "texto": "Preguntarle si sabe dónde está la tía",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.55,
                "nota": 1,
                "texto": "La mujer sonríe. «Donde siempre en Nochevieja, querido. Donde las campanas.» Se termina el anís de un trago y se va."
              },
              {
                "p": 0.45,
                "nota": -1,
                "texto": "La mujer se ofende: «¡Remedios está muerta, desvergonzado!» Te echan de la cafetería."
              }
            ]
          },
          {
            "texto": "Fijarte en sus manos",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Lleva un anillo idéntico al de la foto de la tía. Le preguntas y responde: «Nos los regalamos en el 62. Somos hermanas de alma»."
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "Te quedas mirándole las manos tanto rato que ella las esconde, incómoda."
              }
            ]
          }
        ]
      },
      {
        "texto": "A la salida de la cafetería, el hombre del sombrero negro te espera apoyado en una columna. Esta vez no se va. Te hace un gesto para que te acerques.",
        "opciones": [
          {
            "texto": "Acercarte y escucharle",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "«Me llamo Benigno. Trabajo para tu tía desde hace cuarenta años», dice. «Mi trabajo es asegurarme de que llegas a tiempo. Y de que tus primos no.»"
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "Te acercas y te ofrece un caramelo de violeta. Desconfías, sales corriendo y te pierdes por la ciudad."
              }
            ]
          },
          {
            "texto": "Huir por la puerta lateral",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.45,
                "nota": 1,
                "texto": "Corres hasta el andén. Cuando te giras, él te saluda desde lejos, como si estuviera contento de verte huir."
              },
              {
                "p": 0.55,
                "nota": -1,
                "texto": "La puerta lateral está cerrada. Chocas con ella delante de cuarenta personas. Una niña aplaude."
              }
            ]
          },
          {
            "texto": "Llamar a la policía",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "La policía llega en diez minutos. Benigno les enseña un papel firmado por el notario y los agentes se van. Al menos ahora sabes que es legal."
              },
              {
                "p": 0.5,
                "nota": 0,
                "texto": "La policía te tiene media hora en la comisaría de la estación tomándote declaración."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "titulo": "El tren regional",
    "regreso": "El tren regional otra vez, con su traqueteo y sus asientos de escay pegajoso.",
    "escenas": [
      {
        "texto": "A las 20:40 en punto sale el último tren regional hacia la costa. Vas en el vagón 3 con la urna en el regazo. Feli y Gonzalo suben en el vagón 5. Benigno, en el 4, en medio, como un árbitro.",
        "opciones": [
          {
            "texto": "Atrincherarte en el baño",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "Cierras con pestillo y te quedas ahí, con la urna. Durante una hora, nadie te molesta. Huele fatal, pero es seguro."
              },
              {
                "p": 0.5,
                "nota": -1,
                "texto": "A los diez minutos, el revisor fuerza la puerta porque hay cola. Te ve sentado en el retrete abrazado a una urna. No te dice nada. No hace falta."
              }
            ]
          },
          {
            "texto": "Quedarte en tu asiento a la vista",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "Con tanta gente delante, nadie se atreve a hacer nada raro. Los primos se limitan a mirarte desde la puerta del vagón."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "Te pasas el viaje en tensión, sin pegar ojo. Llegarás agotado."
              }
            ]
          },
          {
            "texto": "Ir a hablar con Benigno",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Benigno te invita a una tila. «Tus primos no saben lo del décimo», dice. «Creen que la urna lleva joyas. Déjales creerlo.»"
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "Benigno está dormido con el sombrero tapándole la cara. Ronca en tono de villancico."
              }
            ]
          }
        ]
      },
      {
        "texto": "El revisor pasa pidiendo billetes. Cuando llega a ti, mira la urna. «Los animales viajan en transportín», dice. «Y las personas, con billete. ¿Esto qué es?»",
        "opciones": [
          {
            "texto": "Decir que es tu tía y que no ocupa asiento",
            "perfil": null,
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "El revisor duda, se rasca la cabeza, y al final pica tu billete dos veces: «Uno por ti y otro por la señora». Un caballero."
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "El revisor llama a su jefe por radio. Le explicas todo otra vez a alguien al otro lado de la línea."
              }
            ]
          },
          {
            "texto": "Comprarle un billete a la tía",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Pagas un billete de jubilado. El revisor te lo da con una sonrisa: «Primera vez que lo vendo para una difunta». Lo guardas de recuerdo."
              },
              {
                "p": 0.3,
                "nota": -1,
                "texto": "El revisor dice que los jubilados necesitan carné. La tía no lleva carné. Te cobra tarifa completa y una multa."
              }
            ]
          },
          {
            "texto": "Enseñarle los papeles del notario",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "El revisor los lee con gafas de cerca y asiente. «En regla. Y feliz año a la señora.»"
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "Los papeles se han quedado en la mochila, que está en el portaequipajes, debajo de un abrigo de visón. Tardas en encontrarlos."
              }
            ]
          }
        ]
      },
      {
        "texto": "En una parada intermedia, se apagan las luces del tren. Oscuridad total. Cuando vuelven, la urna ya no está en tu regazo. Feli corre por el pasillo hacia la salida con ella en brazos.",
        "opciones": [
          {
            "texto": "Correr detrás de ella",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.55,
                "nota": 1,
                "texto": "La alcanzas en la puerta justo antes de que salte al andén. Recuperas la urna. Feli se queda en el andén, mientras el tren arranca, gritando cosas impublicables."
              },
              {
                "p": 0.45,
                "nota": -1,
                "texto": "Tropiezas con un carrito de bebé. Cuando llegas a la puerta, Feli ya está en el andén. Tienes que bajar a por ella."
              }
            ]
          },
          {
            "texto": "Decirle que dentro solo hay arena y cacao",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Feli se para en seco, abre la urna, prueba una pizca y la tira al suelo con asco. «¡Cacao!» La recoges tú, con calma."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "«¡Mentira!», grita Feli, y salta al andén con la urna. Tienes que ir tras ella."
              }
            ]
          },
          {
            "texto": "Avisar a Benigno",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Benigno se levanta, se coloca en la puerta y Feli choca con él como contra un armario. Te devuelve la urna con una reverencia."
              },
              {
                "p": 0.3,
                "nota": 0,
                "texto": "Benigno tarda en reaccionar. Para cuando se levanta, Feli está ya en el andén, perdida en la niebla. Hay que buscarla."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "titulo": "La avería",
    "regreso": "El tren averiado otra vez, en mitad de la nada, con la nieve cayendo.",
    "escenas": [
      {
        "texto": "A las 23:12, el tren se detiene en mitad de un campo nevado. Por megafonía: «Avería en la catenaria. Estimamos una hora de espera. Disculpen las molestias y feliz año». Tu pueblo está a cuatro kilómetros. Las campanadas, a cuarenta y ocho minutos.",
        "opciones": [
          {
            "texto": "Bajar del tren y echar a andar",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Saltas a la nieve con la urna en brazos. Benigno te sigue sin decir nada. El frío corta, pero avanzas."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "La nieve te llega a las rodillas. A los quinientos metros vuelves al tren, congelado y con un calcetín menos."
              }
            ]
          },
          {
            "texto": "Esperar a ver si lo arreglan",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.4,
                "nota": 1,
                "texto": "A los diez minutos, el tren arranca de nuevo. Un milagro navideño. Avanzas tres kilómetros antes de que vuelva a pararse."
              },
              {
                "p": 0.6,
                "nota": -1,
                "texto": "No lo arreglan. Pierdes veinte minutos preciosos mirando por la ventanilla."
              }
            ]
          },
          {
            "texto": "Pedir ayuda a los vecinos del vagón",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "Un grupo de mozos de un pueblo cercano tiene un tractor esperando en el paso a nivel. Te llevan en el remolque, con la urna y con Benigno."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "Todo el mundo está muy ocupado preparando las uvas en el vagón. Te ofrecen doce, pero no transporte."
              }
            ]
          }
        ]
      },
      {
        "texto": "El camino al pueblo pasa junto al cementerio. El atajo va por dentro: doscientos metros entre lápidas cubiertas de nieve. Por fuera, hay que dar una vuelta de un kilómetro.",
        "opciones": [
          {
            "texto": "Atajar por el cementerio",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.55,
                "nota": 1,
                "texto": "Cruzas entre las tumbas a buen paso. Al pasar por la de tu abuelo, juras que oyes una risa. Prefieres no detenerte."
              },
              {
                "p": 0.45,
                "nota": -1,
                "texto": "Tropiezas con una lápida y caes encima de la tumba de un tal Anselmo. Pides perdón. Pierdes tiempo pidiendo perdón."
              }
            ]
          },
          {
            "texto": "Dar la vuelta por fuera",
            "perfil": null,
            "resultados": [
              {
                "p": 0.7,
                "nota": 1,
                "texto": "Prudencia. Es más largo pero el camino está despejado. Llegas a las primeras casas del pueblo."
              },
              {
                "p": 0.3,
                "nota": 0,
                "texto": "El camino está helado. Avanzas como un pingüino durante un kilómetro."
              }
            ]
          },
          {
            "texto": "Preguntar a Benigno qué hacer",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "«Por dentro», dice Benigno. «Los muertos no muerden. Los vivos sí.» Y te guía entre las tumbas como si se las supiera de memoria."
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "Benigno se para a rezar en una tumba. No sabes en cuál. Le esperas un rato, incómodo."
              }
            ]
          }
        ]
      },
      {
        "texto": "En la puerta del cementerio te espera Gonzalo, sin gafas, tiritando de frío. «Primo, no tengo nada contra ti», dice. «Solo quiero saber qué hay en la urna. Por favor.»",
        "opciones": [
          {
            "texto": "Enseñarle lo que hay dentro",
            "perfil": null,
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Abres la urna. Arena y cacao. Gonzalo se ríe por primera vez en años. «La tía siempre nos la jugaba», dice. Y se une a ti hacia el pueblo."
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "Gonzalo no se lo cree y quiere mirarlo todo. Os entretenéis buscando joyas en la arena."
              }
            ]
          },
          {
            "texto": "Pasar de largo sin decirle nada",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "Gonzalo te ve marchar sin moverse. Desde lejos le oyes decir: «Feliz año, primo». Y parece sincero."
              },
              {
                "p": 0.5,
                "nota": -1,
                "texto": "Gonzalo te sigue, te agarra del abrigo y forcejeáis en la nieve. Benigno os separa, pero perdéis minutos."
              }
            ]
          },
          {
            "texto": "Invitarle a venir contigo",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "Gonzalo acepta. Resulta que conoce un atajo por detrás de la iglesia. Ganáis cinco minutos."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "Gonzalo acepta, pero camina muy despacio porque lleva mocasines en la nieve. Os retrasa."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "titulo": "Las campanadas",
    "regreso": "La plaza del pueblo otra vez. El reloj de la iglesia no espera a nadie.",
    "escenas": [
      {
        "texto": "23:50. Llegas a la plaza del pueblo. Hay gente con gorros de cotillón, uvas en vasos de plástico y una orquesta tocando pasodobles. La casa de la tía Remedios es la del balcón azul, al otro lado de la plaza. Hay que atravesar la multitud.",
        "opciones": [
          {
            "texto": "Abrirte paso con decisión",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Avanzas con la urna sobre la cabeza como un trofeo. La gente se aparta riendo. Llegas a la puerta en tres minutos."
              },
              {
                "p": 0.4,
                "nota": -1,
                "texto": "Te engancha la conga. Das dos vueltas a la plaza antes de poder soltarte."
              }
            ]
          },
          {
            "texto": "Rodear la plaza por los soportales",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": "Los soportales están vacíos. Llegas a la puerta de la casa con siete minutos de margen."
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "En los soportales hay un señor vomitando turrón. Tienes que esperar a que termine."
              }
            ]
          },
          {
            "texto": "Pedir paso al alcalde por el micrófono",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "El alcalde, entusiasmado, anuncia: «¡Abran paso a la Remedios, que vuelve a casa!» La plaza entera aplaude. Llegas en olor de multitudes."
              },
              {
                "p": 0.5,
                "nota": -1,
                "texto": "El alcalde no te oye por la música y te pone a cantar con la orquesta. Desafinas un pasodoble entero."
              }
            ]
          }
        ]
      },
      {
        "texto": "La puerta de la casa del balcón azul está abierta. Dentro, la mesa está puesta para dos, con dos platos de uvas y una botella de sidra. Hay una silla vacía y otra de espaldas a ti, con alguien sentado. Alguien pequeño, con un moño blanco.",
        "opciones": [
          {
            "texto": "Acercarte despacio",
            "perfil": null,
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": "Das tres pasos. La figura no se mueve. Huele a colonia de lavanda. La colonia de la tía Remedios."
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "Pisas un tablón que cruje. La figura se tensa, pero no se gira. Te detienes con el corazón desbocado."
              }
            ]
          },
          {
            "texto": "Decir «¿tía?» en voz alta",
            "perfil": "astucia",
            "resultados": [
              {
                "p": 0.55,
                "nota": 1,
                "texto": "La figura levanta una mano huesuda y señala la silla vacía: «Siéntate, que se enfrían las uvas»."
              },
              {
                "p": 0.45,
                "nota": 0,
                "texto": "No contesta. Solo oyes el reloj de la iglesia preparándose para dar los cuartos."
              }
            ]
          },
          {
            "texto": "Comprobar que no es un maniquí",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": "Rodeas la mesa y ves la cara. No es un maniquí. Te mira con los mismos ojos de la foto de ayer. Y sonríe."
              },
              {
                "p": 0.5,
                "nota": 0,
                "texto": "Es un maniquí. Detrás, en la puerta de la cocina, se oye una risa conocida."
              }
            ]
          }
        ]
      },
      {
        "texto": "Empiezan los cuartos en el reloj de la iglesia. Benigno entra por la puerta, se quita el sombrero y se coloca junto a la ventana. Gonzalo asoma la cabeza, sin entender nada. La urna sigue en tus brazos.",
        "opciones": [
          {
            "texto": "Poner la urna sobre la mesa",
            "perfil": "inteligencia",
            "resultados": [
              {
                "p": 0.6,
                "nota": 1,
                "texto": ""
              },
              {
                "p": 0.4,
                "nota": 0,
                "texto": "La urna se tambalea y se te cae al suelo. Arena y cacao por todas partes. Recogerlo te lleva un rato."
              }
            ]
          },
          {
            "texto": "Sentarte en la silla vacía",
            "perfil": null,
            "resultados": [
              {
                "p": 0.65,
                "nota": 1,
                "texto": ""
              },
              {
                "p": 0.35,
                "nota": 0,
                "texto": "La silla está coja. Te caes al suelo con la urna en brazos. Nadie se ríe, pero todos lo piensan."
              }
            ]
          },
          {
            "texto": "Coger las uvas de inmediato",
            "perfil": "fuerza",
            "resultados": [
              {
                "p": 0.5,
                "nota": 1,
                "texto": ""
              },
              {
                "p": 0.5,
                "nota": -1,
                "texto": "Te metes tres uvas a la vez antes de tiempo y te atragantas. Benigno te da palmadas en la espalda. Hay que volver a empezar."
              }
            ]
          }
        ]
      }
    ]
  }
],
};
