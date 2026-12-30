import type { BlogArticle } from '../types/blog';

/**
 * Primer lote editorial (Semana 1 — seis artículos, uno por categoría).
 * IDs editoriales: 001, 021, 041, 061, 081 y 101.
 * No incluye imágenes inventadas, fechas de actualización ficticias ni enlaces
 * a artículos que todavía permanecen en estado 'planned'.
 */
export const BLOG_ARTICLES_BATCH_1: BlogArticle[] = [
  // ── 001 · MASCOTAS (G1) ────────────────────────────────────────────────────
  {
    id: 'art-001',
    editorialId: '001',
    slug: 'ventilar-gallinero-sin-corrientes',
    title: 'Cómo ventilar un gallinero sin generar corrientes directas',
    seoTitle: 'Cómo ventilar un gallinero sin corrientes | Victoria Maciass',
    seoDescription:
      'Aprende a ventilar un gallinero sin corrientes sobre las perchas para controlar humedad y amoniaco, con ajustes de invierno y verano y pruebas sencillas.',
    category: 'mascotas',
    publishedAt: '2026-12-30',
    status: 'published',
    intro:
      'Cuando bajan las temperaturas, el impulso más común es cerrar cada rendija del gallinero para conservar algo de calor. Sin embargo, un espacio sellado retiene rápidamente vapor de agua y gases que perjudican a las aves mucho más que el frío seco. Ventilar bien no consiste en abrir el recinto al viento, sino en renovar el aire de forma constante por encima de la zona donde duermen.',
    content: [
      {
        type: 'paragraph',
        text: 'Antes de hacer reformas, conviene partir de una idea realista: no existe una fórmula universal de ventilación válida para todos los gallineros. El tamaño del recinto, el número de aves, el material del tejado, el clima local y la orientación frente al viento dominante obligan a ajustar las aberturas con observación y margen de prueba.',
      },
      {
        type: 'heading2',
        id: 'por-que-la-humedad-dana-mas-que-el-frio',
        text: 'Por qué la humedad daña más que el frío',
      },
      {
        type: 'paragraph',
        text: 'Las gallinas adultas cuentan con un plumaje denso diseñado para aislar del frío si se mantiene seco. Lo que realmente genera problemas en invierno es la combinación de aire húmedo, condensación y gases irritantes. A través de la respiración y de las deyecciones —que contienen alrededor de un 70 % de agua—, el grupo libera vapor de manera continua durante toda la noche, a lo que se suman los posibles derrames de los bebederos.',
      },
      {
        type: 'paragraph',
        text: 'Cuando el gallinero se cierra herméticamente, ese vapor asciende, choca contra el techo y las paredes frías y se convierte en agua líquida o escarcha. La humedad elevada favorece la aparición de cama apelmazada, aumenta el riesgo de congelación en crestas y barbillas durante las heladas y acelera la acumulación de amoniaco procedente del estiércol. El aire exterior frío, aunque resulte desagradable al tacto, suele ser más seco: al entrar suavemente y templarse dentro del gallinero, adquiere capacidad para absorber esa humedad y arrastrarla hacia fuera.',
      },
      {
        type: 'list',
        items: [
          'El plumaje seco aísla; el aire saturado de humedad reduce esa protección natural.',
          'La condensación en superficies frías es una señal directa de aire viciado atrapado.',
          'Un recinto sellado concentra amoniaco y vapores que irritan ojos y vías respiratorias.',
        ],
      },
      {
        type: 'heading2',
        id: 'donde-ubicar-las-aberturas-respecto-a-las-perchas',
        text: 'Dónde ubicar las aberturas respecto a las perchas',
      },
      {
        type: 'paragraph',
        text: 'La diferencia práctica entre ventilación y corriente de aire está en la altura y la trayectoria. Hay ventilación cuando el aire húmedo y caliente escapa por la parte alta y entra aire fresco de manera difusa sin golpear el cuerpo de las aves. Hay corriente cuando una ráfaga atraviesa el interior justo a la altura de las perchas o del suelo donde descansan.',
      },
      {
        type: 'paragraph',
        text: 'Por ese motivo, los puntos principales de renovación suelen colocarse bajo los aleros o cerca de la parte superior de las paredes, siempre por encima de la cabeza de la gallina cuando está posada. El aire templado y húmedo tiende a subir de forma natural —el llamado efecto chimenea— y sale por la zona más elevada, evitando que las plumas se abran por efecto del viento directo.',
      },
      {
        type: 'list',
        items: [
          'Prioriza aberturas altas: en la parte superior de las paredes o bajo el alero, protegidas de la lluvia con malla metálica rígida para impedir la entrada de depredadores.',
          'Evita enfrentar ventanas abiertas a la altura de los dormideros, ya que crean un túnel de viento nocturno.',
          'Si existen rendijas inferiores junto a la puerta o las paredes, séllalas antes de reducir la ventilación superior.',
          'Orienta los huecos permanentes al lado resguardado de los vientos dominantes de tu zona.',
        ],
      },
      {
        type: 'heading2',
        id: 'ajustes-estacionales-para-invierno-y-verano',
        text: 'Ajustes estacionales para invierno y verano',
      },
      {
        type: 'paragraph',
        text: 'Un diseño flexible facilita adaptar el mismo gallinero sin improvisaciones cuando cambia la estación. La regla de base es no cerrar nunca del todo las salidas superiores durante el invierno, aunque se reduzca parcialmente la entrada en los lados más expuestos a temporales.',
      },
      {
        type: 'heading3',
        id: 'en-meses-frios',
        text: 'En meses fríos',
      },
      {
        type: 'list',
        items: [
          'Mantén despejadas las aberturas altas protegidas del viento directo; usa contraventanas o paneles abatibles solo en la fachada batida por la lluvia o el vendaval.',
          'Retira con regularidad las deyecciones bajo las perchas o gestiona la cama para que permanezca suelta y seca, reduciendo la fuente de vapor.',
          'Coloca los bebederos de modo que no encharquen el interior; si el diseño lo permite, mantener el agua en el parque exterior disminuye la humedad nocturna dentro del refugio.',
          'Evita improvisar lámparas de calor en espacios cerrados con polvo y cama seca, ya que aumentan notablemente el riesgo de incendio.',
        ],
      },
      {
        type: 'heading3',
        id: 'en-meses-calurosos',
        text: 'En meses calurosos',
      },
      {
        type: 'list',
        items: [
          'Abre ventanas protegidas con malla metálica para favorecer una circulación cruzada más amplia durante el día y en noches templadas.',
          'Añade sombra sobre la cubierta y la fachada soleada antes de confiar únicamente en el movimiento del aire interior.',
          'Comprueba al anochecer que las brisas nocturnas más frescas renuevan el aire acumulado tras la tarde sin dejar expuestas las perchas a cambios bruscos.',
        ],
      },
      {
        type: 'heading2',
        id: 'comprobaciones-rapidas-sin-medidores',
        text: 'Comprobaciones rápidas sin medidores',
      },
      {
        type: 'paragraph',
        text: 'No hace falta instalar sensores desde el primer día para detectar si la renovación de aire se queda corta. Una revisión sencilla a primera hora de la mañana —justo antes de abrir la puerta y con las aves todavía dentro o recién salidas— ofrece información muy clara.',
      },
      {
        type: 'list',
        items: [
          'Prueba del olfato: según las guías de extensión de Penn State, el ser humano suele empezar a percibir el olor acre del amoniaco entre 20 y 30 ppm. Si al asomarte notas picor en los ojos o un aroma fuerte, la ventilación es insuficiente.',
          'Condensación y escarcha: las gotas en cristales, la madera oscurecida por humedad o la escarcha en el interior del techo indican que el vapor no logra escapar.',
          'Estado de la cama: si la viruta o la paja se apelmaza con rapidez y huele a cerrado, revisa tanto el intercambio de aire como posibles fugas en bebederos.',
          'Prueba de la cinta en las perchas: cuelga un trozo fino de papel o hilo ligero a la altura donde duermen las gallinas en un día ventoso. Si se mueve con fuerza de lado a lado, entra una corriente directa que conviene desviar.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Un pequeño ajuste guiado por estas señales —abrir un respiro adicional bajo el alero opuesto al viento o bloquear una rendija baja— suele marcar una diferencia inmediata en la sequedad del refugio y en el descanso nocturno del grupo.',
      },
    ],
    relatedLinks: [
      {
        label: 'Lectura complementaria: La Guía De Las Gallinas',
        url: '/gallinas',
        kind: 'book',
      },
    ],
    sources: [
      {
        label: 'University of Minnesota Extension — Caring for chickens in cold weather',
        url: 'https://extension.umn.edu/small-scale-poultry/caring-chickens-cold-weather',
      },
      {
        label: 'Penn State Extension — Small-Scale Poultry Housing',
        url: 'https://extension.psu.edu/small-scale-poultry-housing',
      },
    ],
  },

  // ── 021 · MENTE Y EMOCIONES (G1) ───────────────────────────────────────────
  {
    id: 'art-021',
    editorialId: '021',
    slug: 'diferencia-nerviosismo-estres-ansiedad',
    title: 'Diferencia entre nerviosismo puntual, estrés sostenido y ansiedad',
    seoTitle: 'Nerviosismo, estrés y ansiedad: diferencias claras | Victoria Maciass',
    seoDescription:
      'Comprende en qué se diferencian el nerviosismo puntual, el estrés sostenido y la ansiedad, qué síntomas comparten y cuándo conviene pedir ayuda profesional.',
    category: 'mente',
    publishedAt: '2026-12-30',
    status: 'published',
    intro:
      'En el lenguaje diario solemos usar las palabras nervios, estrés y ansiedad como si describieran exactamente lo mismo. Aunque comparten sensaciones físicas parecidas, nombrarlas con precisión ayuda a entender qué está ocurriendo, sin alarmarse antes de tiempo ni restar importancia a un malestar que lleva meses instalado. Esta guía ofrece una comparación divulgativa y no sustituye una evaluación clínica.',
    content: [
      {
        type: 'paragraph',
        text: 'Tanto la respuesta de alerta como la preocupación tienen una función biológica normal: preparan al cuerpo para reaccionar ante un desafío. Lo que cambia de un estado a otro es sobre todo el desencadenante, la duración y el grado en que la reacción interfiere con la vida cotidiana.',
      },
      {
        type: 'heading2',
        id: 'el-nerviosismo-ante-un-reto-concreto',
        text: 'El nerviosismo ante un reto concreto',
      },
      {
        type: 'paragraph',
        text: 'El nerviosismo puntual es una activación breve ligada a un acontecimiento identificable e inmediato: hablar en público, acudir a una entrevista, esperar un resultado importante o iniciar un cambio relevante. El cuerpo libera energía extra para enfocar la atención y afrontar ese momento.',
      },
      {
        type: 'paragraph',
        text: 'Su rasgo distintivo es que tiende a ceder en cuanto pasa la situación. Pueden aparecer mariposas en el estómago, manos frías, respiración algo más rápida o ganas de repasar detalles, pero la persona recupera su ritmo habitual poco después sin que el estado quede fijado durante semanas.',
      },
      {
        type: 'heading2',
        id: 'que-define-al-estres-sostenido',
        text: 'Qué define al estrés sostenido',
      },
      {
        type: 'paragraph',
        text: 'La Organización Mundial de la Salud describe el estrés como un estado de preocupación o tensión mental generado por una situación difícil. Cuando la presión externa se mantiene en el tiempo —una sobrecarga laboral continua, un conflicto familiar prolongado, problemas económicos o cuidar a otra persona sin descanso—, esa respuesta deja de ser un pico breve y se convierte en estrés sostenido.',
      },
      {
        type: 'paragraph',
        text: 'Según señala la American Psychological Association (APA), el estrés suele estar conectado con un desencadenante externo concreto, aunque ese factor pueda durar días o meses. Al acumularse, el cansancio físico y mental erosiona la capacidad de desconexión: aparecen irritabilidad, tensión muscular en cuello y hombros, dificultad para conciliar el sueño, dolores de cabeza o problemas para concentrarse.',
      },
      {
        type: 'heading2',
        id: 'cuando-hablamos-de-ansiedad',
        text: 'Cuándo hablamos de ansiedad',
      },
      {
        type: 'paragraph',
        text: 'A diferencia del estrés, que suele responder a una exigencia presente y reconocible, la ansiedad se caracteriza por preocupaciones persistentes y excesivas que no desaparecen incluso cuando no existe un factor estresante inmediato o el problema ya ha pasado. Funciona como una alarma interna orientada hacia el futuro y hacia posibles amenazas difusas.',
      },
      {
        type: 'paragraph',
        text: 'Sentir ansiedad en determinados momentos también forma parte de la experiencia humana. El National Institute of Mental Health (NIMH) diferencia esa reacción pasajera de los trastornos de ansiedad: en estos últimos, el miedo o la preocupación se vuelven desproporcionados, se prolongan durante meses y limitan actividades habituales como trabajar, estudiar, dormir o mantener relaciones sociales.',
      },
      {
        type: 'heading3',
        id: 'comparacion-rapida-entre-los-tres-estados',
        text: 'Comparación rápida entre los tres estados',
      },
      {
        type: 'list',
        items: [
          'Nerviosismo puntual — Desencadenante: un reto concreto y cercano. Duración: breve; disminuye al terminar la situación. Impacto habitual: molestia pasajera que no bloquea el día a día.',
          'Estrés sostenido — Desencadenante: presión o demanda externa prolongada. Duración: persiste mientras se mantiene la carga o la falta de recuperación. Impacto habitual: desgaste, irritabilidad, fatiga y dificultad para desconectar.',
          'Ansiedad persistente — Desencadenante: interno o anticipatorio; puede mantenerse sin causa externa clara. Duración: semanas o meses. Impacto habitual: preocupación difícil de frenar, alerta constante y posibles conductas de evitación.',
          'Síntomas físicos compartidos: tensión muscular, insomnio, palpitaciones, molestias digestivas, cansancio y fallos de atención. Por eso las sensaciones por sí solas no permiten distinguirlos ni autodiagnosticarse.',
        ],
      },
      {
        type: 'heading2',
        id: 'criterios-para-pedir-ayuda-profesional',
        text: 'Criterios para pedir ayuda profesional',
      },
      {
        type: 'paragraph',
        text: 'No es necesario encajar en una etiqueta rígida ni esperar a sentirse desbordado para consultar con un médico o un profesional de la salud mental. La orientación especializada resulta especialmente útil para descartar causas físicas de síntomas similares y diseñar estrategias adaptadas a cada persona.',
      },
      {
        type: 'list',
        items: [
          'La preocupación, la tensión o el agotamiento se mantienen durante varias semanas sin ceder tras descansar o resolver la situación inicial.',
          'El sueño, el apetito o la capacidad de concentración se deterioran de forma sostenida.',
          'Empiezas a evitar lugares, conversaciones, tareas o compromisos cotidianos para esquivar el malestar.',
          'Los síntomas físicos (opresión, falta de aire, palpitaciones, mareos) resultan intensos, repetidos o te generan temor constante.',
          'Percibes que el estado de ánimo se ha vuelto plano, irritable o que ya no disfrutas de actividades que antes te daban alivio.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Comprender si atraviesas un pico de nervios, una etapa de carga acumulada o una preocupación más arraigada no sirve para colgarse un diagnóstico en casa, sino para elegir el siguiente paso con más calma y, si hace falta, pedir acompañamiento profesional con criterios claros.',
      },
    ],
    relatedLinks: [
      {
        label: 'Lectura complementaria: Una Vida sin Ansiedad ni Ataques de Pánico',
        url: '/ansiedad-vida',
        kind: 'book',
      },
    ],
    sources: [
      {
        label: 'Organización Mundial de la Salud (OMS) — Stress (Preguntas y respuestas)',
        url: 'https://www.who.int/news-room/questions-and-answers/item/stress',
      },
      {
        label: 'American Psychological Association (APA) — What’s the difference between stress and anxiety?',
        url: 'https://www.apa.org/topics/stress/anxiety-difference',
      },
      {
        label: 'National Institute of Mental Health (NIMH) — Anxiety Disorders',
        url: 'https://www.nimh.nih.gov/health/topics/anxiety-disorders',
      },
    ],
  },

  // ── 041 · CRECIMIENTO PERSONAL (G1) ────────────────────────────────────────
  {
    id: 'art-041',
    editorialId: '041',
    slug: 'abandonar-habito-tercera-semana',
    title: 'Por qué abandonamos un hábito a la tercera semana y cómo rediseñar el listón',
    seoTitle: 'Por qué se abandona un hábito en la tercera semana | Victoria Maciass',
    seoDescription:
      'Por qué decae la motivación tras las primeras semanas, qué dice la investigación frente al mito de los 21 días y cómo rediseñar una versión mínima sostenible.',
    category: 'crecimiento',
    publishedAt: '2026-12-30',
    status: 'published',
    intro:
      'Las dos primeras semanas de un propósito suelen avanzar con cierta soltura: hay entusiasmo, una agenda recién estrenada y la sensación de estar empezando de cero. Luego llega un tramo incómodo —a menudo alrededor de la tercera semana— en el que el esfuerzo deja de parecer nuevo y todavía no se ha vuelto automático. Entender por qué ocurre ese bajón evita interpretar como falta de voluntad lo que casi siempre es un problema de diseño.',
    content: [
      {
        type: 'heading2',
        id: 'la-caida-tras-la-novedad',
        text: 'La caída tras la novedad',
      },
      {
        type: 'paragraph',
        text: 'Durante mucho tiempo se ha repetido que bastan 21 días para consolidar un hábito nuevo. Conviene dejarlo claro: esa cifra no es una regla científica universal. La idea se popularizó a mediados del siglo XX a partir de observaciones anecdóticas del cirujano plástico Maxwell Maltz sobre el tiempo de adaptación a cambios físicos, pero no describe el proceso real de automatización de conductas cotidianas.',
      },
      {
        type: 'paragraph',
        text: 'La investigación en psicología de la salud ofrece una imagen mucho más flexible. En un estudio clásico publicado en el European Journal of Social Psychology (Lally et al., 2010), 96 voluntarios intentaron incorporar una conducta saludable diaria en un contexto estable. El tiempo medio estimado para alcanzar un nivel estable de automaticidad fue de 66 días, y el rango real varió enormemente entre personas y conductas: desde 18 días hasta 254 días. Los gestos simples se integran antes; los que exigen más tiempo o esfuerzo requieren bastante más recorrido.',
      },
      {
        type: 'paragraph',
        text: 'La tercera semana resulta traicionera justo por esa distancia entre expectativa y realidad: la novedad ya se ha agotado, los resultados visibles todavía son pequeños y muchas personas se frustran pensando que ya debería resultar fácil.',
      },
      {
        type: 'heading2',
        id: 'confundir-intensidad-con-constancia',
        text: 'Confundir intensidad con constancia',
      },
      {
        type: 'paragraph',
        text: 'Cuando el impulso inicial es alto, el listón suele fijarse pensando en una semana ideal: entrenar una hora diaria, leer cincuenta páginas cada noche, cocinar todo desde cero o escribir dos horas antes de trabajar. Ese plan funciona mientras coinciden la energía, el tiempo libre y la motivación.',
      },
      {
        type: 'paragraph',
        text: 'En cuanto aparece un día caótico, un resfriado o una reunión alargada, el objetivo ambicioso choca con la vida real. Ahí entra la lógica del todo o nada: si no puedo cumplir la versión completa, doy el día por perdido. Un dato relevante del estudio de Lally es que saltarse una única ocasión no arruinó de forma significativa el proceso de formación del hábito; lo que suele frenarlo es convertir un tropiezo aislado en abandono definitivo.',
      },
      {
        type: 'list',
        items: [
          'Un listón alto exige motivación elevada todos los días, un recurso que oscila por naturaleza.',
          'La constancia depende más de repetir la señal y la acción en el mismo contexto que de lograr sesiones espectaculares.',
          'Fallas de diseño —no de carácter— aparecen cuando el hábito no cabe en una semana normal.',
        ],
      },
      {
        type: 'heading2',
        id: 'redefinir-la-version-minima-diaria',
        text: 'Redefinir la versión mínima diaria',
      },
      {
        type: 'paragraph',
        text: 'Bajar el listón a propósito durante un bache no significa conformarse, sino proteger la continuidad del comportamiento mientras se consolida. Una versión mínima diaria define la acción más pequeña que sigue contando como cumplimiento incluso en un mal día.',
      },
      {
        type: 'list',
        items: [
          'Si el objetivo era leer 45 minutos: la versión mínima pueden ser dos páginas o cinco minutos con el libro abierto antes de apagar la luz.',
          'Si querías caminar una hora diaria: el mínimo puede ser dar una vuelta de diez minutos tras la comida, con calzado preparado junto a la puerta.',
          'Si buscabas ordenar la casa cada tarde: el mínimo puede ser despejar una sola encimera durante cinco minutos antes de cenar.',
          'Cuando el día acompaña y tienes margen, alargas la sesión sin obligación; cuando viene complicado, cumples el mínimo y mantienes vivo el enlace con tu rutina.',
        ],
      },
      {
        type: 'paragraph',
        text: 'También ayuda anclar ese gesto a algo que ya haces siempre en el mismo lugar o momento (después del café de la mañana, al cerrar el portátil, al terminar de cenar), en lugar de depender únicamente de la fuerza de voluntad al final del día.',
      },
      {
        type: 'heading2',
        id: 'que-revisar-antes-de-abandonar',
        text: 'Qué revisar antes de abandonar',
      },
      {
        type: 'paragraph',
        text: 'Si notas que un hábito se está desinflando justo pasadas las primeras semanas, haz una pequeña auditoría práctica antes de darlo por imposible:',
      },
      {
        type: 'list',
        items: [
          'La fricción previa: ¿cuántos pasos te separan de empezar? Reducir preparativos —dejar el material a la vista o listo la noche anterior— suele pesar más que buscar inspiración.',
          'El momento elegido: ¿realmente encaja con tu energía real o lo colocaste en una hora llena de interrupciones?',
          'La expectativa de plazo: ¿estabas midiendo tu progreso como si tuviera que automatizarse en tres semanas exactas?',
          'El sentido del hábito: ¿responde a una necesidad actual tuya o lo elegiste por comparación con lo que hacen otras personas?',
        ],
      },
      {
        type: 'paragraph',
        text: 'A veces la conclusión honesta será ajustar el horario y recortar la exigencia; otras, sustituir el propósito por una alternativa más realista. En ambos casos, rediseñar el listón antes de renunciar convierte un tropiezo frecuente en una decisión consciente.',
      },
    ],
    relatedLinks: [
      {
        label: 'Lectura complementaria: Hábitos Transformadores',
        url: '/habitos',
        kind: 'book',
      },
    ],
    sources: [
      {
        label: 'Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010). How are habits formed: Modelling habit formation in the real world. European Journal of Social Psychology, 40(6), 998–1009.',
        url: 'https://doi.org/10.1002/ejsp.674',
      },
    ],
  },

  // ── 061 · CUERPO Y SALUD (G1) ──────────────────────────────────────────────
  {
    id: 'art-061',
    editorialId: '061',
    slug: 'pausas-piernas-trabajo-sentado',
    title: 'Pausas breves para piernas si trabajas muchas horas sentado',
    seoTitle: 'Pausas breves para piernas al trabajar sentado | Victoria Maciass',
    seoDescription:
      'Orientaciones ergonómicas y pausas suaves para aliviar la sensación de pesadez tras horas sentado, junto con señales para consultar a un profesional.',
    category: 'cuerpo',
    publishedAt: '2026-12-30',
    status: 'published',
    intro:
      'Pasar buena parte de la jornada frente al ordenador sin apenas moverse del asiento suele terminar en rigidez, hormigueo ligero o sensación de piernas cargadas al final de la tarde. Este artículo ofrece pautas generales de postura y pausas cotidianas para interrumpir el estatismo; tiene carácter exclusivamente informativo y no sustituye la valoración de un profesional sanitario ni constituye una prescripción individual.',
    content: [
      {
        type: 'heading2',
        id: 'que-ocurre-al-estar-sentado-mucho-tiempo',
        text: 'Qué ocurre al estar sentado mucho tiempo',
      },
      {
        type: 'paragraph',
        text: 'Cuando las piernas permanecen inmóviles durante horas y flexionadas en un ángulo fijo, los músculos de la pantorrilla apenas se contraen. Esa contracción muscular actúa de apoyo habitual para favorecer el retorno de la sangre desde las extremidades inferiores hacia el corazón. Al permanecer mucho tiempo en la misma postura estática, la circulación local puede volverse algo más lenta y aparecer sensación de pesadez, fatiga o ligera hinchazón vespertina.',
      },
      {
        type: 'paragraph',
        text: 'Las instituciones de salud laboral —como la Agencia Europea para la Seguridad y la Salud en el Trabajo (EU-OSHA) y el Centro Canadiense de Salud y Seguridad Ocupacional (CCOHS)— señalan que el problema principal no es sentarse en sí, sino la permanencia prolongada y continua en una única posición. Por su parte, la configuración de la silla también influye: un asiento demasiado alto que deja los pies sin apoyo o un borde delantero que presiona la parte posterior de las rodillas incrementa la incomodidad.',
      },
      {
        type: 'list',
        items: [
          'Procura apoyar ambos pies planos en el suelo o en un reposapiés estable.',
          'Deja un pequeño espacio libre entre el borde de la silla y la parte posterior de la rodilla para evitar presión continua.',
          'Evita pasar largos periodos con las piernas cruzadas o encogidas debajo del asiento.',
          'Recuerda que los hábitos posturales mejoran el confort diario, pero no prometen prevenir ni curar trastornos vasculares.',
        ],
      },
      {
        type: 'heading2',
        id: 'recordatorios-para-levantarse',
        text: 'Recordatorios para levantarse',
      },
      {
        type: 'paragraph',
        text: 'Las referencias ergonómicas europeas recomiendan limitar los bloques de postura sentada continua y alternar con pequeños cambios de posición. Como orientación práctica general, muchas personas encuentran útil interrumpir el tiempo de asiento cada 30 minutos aproximadamente para ponerse de pie o dar unos pasos breves.',
      },
      {
        type: 'paragraph',
        text: 'No siempre hace falta un cronómetro estricto ni salir de la oficina durante diez minutos. Funciona igual de bien asociar el movimiento a tareas reales que ya interrumpen la pantalla:',
      },
      {
        type: 'list',
        items: [
          'Colocar el vaso o la botella de agua ligeramente lejos para tener que levantarse al rellenarla.',
          'Ponerse de pie brevemente al atender llamadas telefónicas cortas o al terminar una videollamada.',
          'Aprovechar el final de cada bloque de trabajo concentrado para caminar un par de minutos hasta otra estancia o el pasillo.',
          'Alternar, si el puesto lo permite, entre ratos sentado y periodos cortos de pie, sin sustituir una postura estática larga por otra igual de rígida.',
        ],
      },
      {
        type: 'heading2',
        id: 'movilidad-suave-en-el-sitio',
        text: 'Movilidad suave en el sitio',
      },
      {
        type: 'paragraph',
        text: 'En momentos en los que no resulta posible levantarse —por ejemplo durante una reunión larga o un trayecto—, cambiar ligeramente el apoyo de los pies ayuda a salir de la inmovilidad absoluta. Los siguientes movimientos son gestos cotidianos muy suaves que deben realizarse siempre sin forzar, sin dolor y deteniéndose si aparece cualquier molestia:',
      },
      {
        type: 'list',
        items: [
          'Elevación alterna de talones y puntas: con ambos pies apoyados, levantar despacio los talones dejando las puntas en el suelo y luego invertir el apoyo levantando las puntas.',
          'Giros lentos de tobillo: despegar ligeramente un pie del suelo y dibujar círculos amplios y pausados hacia un lado y hacia el otro.',
          'Cambio de ángulo de las rodillas: estirar las piernas unos instantes hacia delante bajo la mesa y volver después a la posición apoyada habitual.',
          'Cambios periódicos de postura: variar ligeramente el peso sobre la silla y evitar bloquear siempre las piernas en el mismo punto.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Estos gestos no sustituyen la actividad física regular fuera de la jornada ni constituyen un programa terapéutico personalizado, sino que simplemente rompen la quietud prolongada entre una pausa y otra.',
      },
      {
        type: 'heading2',
        id: 'cuando-consultar-por-molestias-persistentes',
        text: 'Cuándo consultar por molestias persistentes',
      },
      {
        type: 'paragraph',
        text: 'Sentir las piernas algo cansadas al final de un día muy sedentario suele aliviarse al caminar un poco o descansar. En cambio, conviene distinguir esa molestia pasajera de los signos que requieren valoración médica para descartar problemas circulatorios u otras causas:',
      },
      {
        type: 'list',
        items: [
          'Pesadez, dolor o hinchazón en los tobillos y pantorrillas que se repiten casi todos los días o no mejoran tras el reposo.',
          'Aparición o empeoramiento de venas dilatadas visibles acompañadas de picor, ardor o calambres frecuentes.',
          'Cambios en la piel de la parte baja de la pierna, como sequedad marcada, descamación, oscurecimiento o heridas que tardan en cerrar.',
          'Señales de atención rápida: hinchazón repentina —sobre todo si afecta a una sola pierna—, enrojecimiento localizado, aumento de calor al tacto o dolor intenso en la pantorrilla. Ante estos síntomas se debe solicitar evaluación médica sin demora.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Un profesional sanitario es quien puede valorar tu historia clínica, examinar las piernas y decidir si procede alguna prueba o medida específica.',
      },
    ],
    relatedLinks: [
      {
        label: 'Lectura complementaria: Método Varices',
        url: '/varices',
        kind: 'book',
      },
    ],
    sources: [
      {
        label: 'EU-OSHA — Musculoskeletal disorders and prolonged static sitting',
        url: 'https://oshwiki.osha.europa.eu/en/themes/musculoskeletal-disorders-and-prolonged-static-sitting',
      },
      {
        label: 'CCOHS — Working in a Sitting Position',
        url: 'https://www.ccohs.ca/oshanswers/ergonomics/sitting/sitting_position.html',
      },
      {
        label: 'NHS — Varicose veins',
        url: 'https://www.nhs.uk/conditions/varicose-veins/',
      },
    ],
  },

  // ── 081 · COCINA Y RECETAS (G1) ────────────────────────────────────────────
  {
    id: 'art-081',
    editorialId: '081',
    slug: 'organizar-despensa-semanal-rapida',
    title: 'Cómo organizar la despensa semanal para cocinar más rápido entre semana',
    seoTitle: 'Cómo organizar la despensa semanal | Victoria Maciass',
    seoDescription:
      'Ordena la despensa en zonas claras, controla caducidades con seguridad y gana agilidad para resolver cenas entre semana sin improvisar ni desperdiciar comida.',
    category: 'cocina',
    publishedAt: '2026-12-30',
    status: 'published',
    intro:
      'La mayoría de las veces no tardamos tanto en cocinar por la dificultad de la receta, sino por abrir tres armarios distintos buscando qué queda, descubrir un bote caducado al fondo y darnos cuenta de que falta el ingrediente principal. Un orden sencillo por zonas y una revisión de cinco minutos bastan para acelerar las comidas de lunes a viernes.',
    content: [
      {
        type: 'heading2',
        id: 'que-revisar-antes-de-comprar',
        text: 'Qué revisar antes de comprar',
      },
      {
        type: 'paragraph',
        text: 'El primer paso ocurre antes de pisar el supermercado o hacer la lista. Revisar rápidamente la nevera y los armarios evita duplicar paquetes de arroz o pasta mientras faltan frescos para los primeros días de la semana.',
      },
      {
        type: 'list',
        items: [
          'Abre primero la zona de frescos: verduras, frutas, lácteos, huevos y sobras cocinadas que necesiten salida inmediata en las próximas 48 horas.',
          'Comprueba las tres bases que suelen agotarse sin aviso: legumbres en bote o secas, tomate triturado o conservas de pescado, y cereales (arroz, pasta, avena o cuscús).',
          'Anota solo lo que completa comidas reales para la semana en curso, en lugar de rellenar huecos vacíos por inercia.',
          'Si encuentras alimentos cocinados guardados en la nevera, ten presente la referencia de seguridad del USDA FSIS: las sobras refrigeradas a 4 °C o menos se deben consumir en un plazo de 3 a 4 días; pasado ese margen conviene desecharlas aunque mantengan buen aspecto.',
        ],
      },
      {
        type: 'heading2',
        id: 'orden-por-caducidad-y-visibilidad',
        text: 'Orden por caducidad y visibilidad',
      },
      {
        type: 'paragraph',
        text: 'Un armario bonito pero profundo suele esconder justo aquello que había que gastar antes. Lo más eficaz para cocinar deprisa es agrupar por función en tres grandes bloques —bases secas, conservas y frescos— y aplicar un criterio visual inmediato: lo que caduca antes o ya está abierto siempre delante.',
      },
      {
        type: 'list',
        items: [
          'Bases secas (pasta, arroz, legumbres secas, harinas, semillas): usa recipientes transparentes o deja visible el cierre y coloca los paquetes recién comprados detrás de los antiguos.',
          'Conservas en lata o tarro (tomate, legumbres cocidas, atún, caldos, verduras en conserva): alinéalas por tipo sin apilar demasiadas filas distintas. Según las pautas del USDA FSIS, descarta cualquier lata abombada, oxidada, con fugas o con abolladuras profundas en las juntas.',
          'Conservas ya abiertas: no guardes restos dentro de la lata metálica abierta en la nevera; pásalos a un recipiente limpio con tapa hermética y anota la fecha para darles salida en pocos días.',
          'Frescos y refrigerados: reserva una bandeja o balda a la altura de los ojos para los alimentos que deben consumirse primero. Para evitar contaminación cruzada, mantén carnes y pescados crudos en la parte inferior y sobre un plato o recipiente que recoja posibles líquidos.',
          'Regla de las dos horas al cocinar y guardar: no dejes alimentos perecederos o comidas preparadas a temperatura ambiente más de 2 horas (o 1 hora si hace más de 32 °C / 90 °F).',
        ],
      },
      {
        type: 'heading2',
        id: 'basicos-versatiles-que-desbloquean-cenas',
        text: 'Básicos versátiles que desbloquean cenas',
      },
      {
        type: 'paragraph',
        text: 'Una despensa ágil no necesita cuarenta especias exóticas ni ingredientes de un solo uso. Funciona mucho mejor con un puñado de básicos combinables que permiten montar una comida completa en veinte minutos aunque el día se haya complicado:',
      },
      {
        type: 'list',
        items: [
          'Proteínas de despensa: garbanzos, lentejas y alubias cocidas en bote, además de latas de atún, sardinas o caballa en aceite de oliva o al natural.',
          'Bases rápidas: arroz redondo o basmati, pasta corta, cuscús, copos de avena y pan integral congelado en rebanadas.',
          'Fondos de sabor: tomate triturado natural, pimiento asado en frasco, cebolla y ajo, aceite de oliva, vinagre, limón y dos o tres condimentos que uses a menudo (pimentón, orégano, comino o pimienta).',
          'Verduras de apoyo: zanahorias, calabacines o pimientos en la nevera, y un par de bolsas de verduras congeladas limpias (brócoli, espinacas, judías verdes o guisantes) para resolver acompañamientos sin pelar ni cortar.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Con esas cuatro familias a la vista es fácil encajar combinaciones repetibles: salteado de legumbres con tomate y espinacas, arroz con conserva de pescado y verduras, crema rápida o tostadas completas con huevo y hortalizas.',
      },
      {
        type: 'heading2',
        id: 'cinco-minutos-de-revision-semanal',
        text: 'Cinco minutos de revisión semanal',
      },
      {
        type: 'paragraph',
        text: 'La organización se mantiene sin esfuerzo si no intenta ser una limpieza general de fin de semana. Basta elegir un día fijo —por ejemplo, el domingo por la tarde o la víspera de la compra— y seguir cuatro gestos breves:',
      },
      {
        type: 'list',
        items: [
          'Retira de la nevera los restos que hayan superado su plazo y limpia cualquier derrame en las baldas.',
          'Mueve al frente dos o tres alimentos próximos a caducar o que lleven tiempo empezados y decide en qué comida concreta los usarás.',
          'Agrupa en un pequeño cesto de "uso prioritario" las verduras ya algo maduras o los botes abiertos.',
          'Anota los dos o tres básicos que realmente falten para la lista siguiente; evita reordenar toda la cocina si no hace falta.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Al cabo de unas semanas, saber exactamente qué hay en cada zona reduce las compras impulsivas, disminuye el desperdicio y acorta de manera notable el tiempo que separa volver a casa de tener la cena en la mesa.',
      },
    ],
    relatedLinks: [
      {
        label: 'Lectura complementaria: Recetas Variadas Deliciosas',
        url: '/recetas-variadas',
        kind: 'book',
      },
    ],
    sources: [
      {
        label: 'USDA Food Safety and Inspection Service (FSIS) — Steps to Keep Food Safe',
        url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/steps-keep-food-safe',
      },
    ],
  },

  // ── 101 · MANOS Y MISTERIO (G1) ────────────────────────────────────────────
  {
    id: 'art-101',
    editorialId: '101',
    slug: 'efecto-tunel-velas-caseras-prevenir',
    title: 'Efecto túnel en velas caseras: por qué ocurre y cómo prevenirlo',
    seoTitle: 'Efecto túnel en velas caseras: causas y prevención | Victoria Maciass',
    seoDescription:
      'Descubre por qué las velas caseras hacen túnel, cómo influye el diámetro frente a la mecha, cómo actuar con seguridad y cómo evitarlo en próximos lotes.',
    category: 'manos',
    publishedAt: '2026-12-30',
    status: 'published',
    intro:
      'Uno de los fallos más frecuentes al hacer o encender velas en vaso es que la llama se hunda por el centro dejando una pared gruesa de cera sin fundir pegada al recipiente. El resultado desperdicia aroma y acorta la vida útil de la vela. Afortunadamente, entender la causa —casi siempre ligada al primer encendido o al tamaño de la mecha— permite prevenirlo con rigor y actuar sin asumir riesgos.',
    content: [
      {
        type: 'heading2',
        id: 'que-provoca-el-tunel-en-el-primer-encendido',
        text: 'Qué provoca el túnel en el primer encendido',
      },
      {
        type: 'paragraph',
        text: 'Las velas presentan un comportamiento conocido en el oficio como memoria de fundido: la zona líquida que logra formarse en el primer uso suele marcar el camino que seguirá la llama en los siguientes encendidos. Si la vela se apaga demasiado pronto, cuando la cera líquida apenas rodea la mecha, el pozo queda estrecho y en las próximas sesiones la llama tiende a descender por ese mismo hueco en vez de ensancharlo.',
      },
      {
        type: 'paragraph',
        text: 'El ambiente también interviene. Una corriente de aire procedente de una ventana abierta, un ventilador o una rejilla de climatización desvía la llama hacia un lado o enfría la superficie, provocando que un borde quede sin derretir y que la vela empiece a consumirse de forma irregular o con hollín.',
      },
      {
        type: 'list',
        items: [
          'En el primer encendido conviene dejar que el pozo de cera fundida avance hasta acercarse al borde del recipiente antes de apagar.',
          'Al mismo tiempo, por seguridad frente al sobrecalentamiento del envase, no se recomienda mantener una vela encendida más de 4 horas seguidas.',
          'Sitúa siempre la vela en una superficie plana, resistente al calor y lejos de corrientes de aire, cortinas u objetos inflamables.',
        ],
      },
      {
        type: 'heading2',
        id: 'relacion-entre-diametro-y-mecha',
        text: 'Relación entre diámetro y mecha',
      },
      {
        type: 'paragraph',
        text: 'Cuando el efecto túnel aparece incluso después de un primer encendido largo y en una habitación sin corrientes, el motivo más probable es que la mecha resulte pequeña para el diámetro y la fórmula del vaso. En la práctica artesanal no existe una tabla universal de mechas válida para todas las ceras ni todos los recipientes: el diámetro interno es solo el punto de partida.',
      },
      {
        type: 'paragraph',
        text: 'Según explican las guías técnicas de CandleScience, la misma mecha puede comportarse de forma muy distinta al cambiar cualquiera de estos factores:',
      },
      {
        type: 'list',
        items: [
          'Tipo de cera: las ceras vegetales (como soja o coco), la parafina y la cera de abeja tienen puntos de fusión y viscosidades diferentes.',
          'Porcentaje de fragancia y colorantes: una carga aromática densa o determinados pigmentos pueden frenar el flujo capilar en la mecha y reducir la potencia de la llama.',
          'Geometría del envase: los vasos más anchos o con boca más cerrada retienen o disipan el calor de modo desigual.',
          'Mechas dobles o múltiples: en recipientes de gran diámetro a menudo no basta aumentar indefinidamente una sola mecha; conviene evaluar configuraciones equilibradas mediante pruebas de quemado.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Si tras una sesión adecuada de prueba queda una pared gruesa en los bordes, el ajuste técnico consiste en probar uno o dos tamaños superiores dentro de la misma serie de mechas y repetir la observación, nunca dar por buena una combinación sin verificarla.',
      },
      {
        type: 'heading2',
        id: 'como-corregir-un-tunel-ya-formado-con-seguridad',
        text: 'Cómo corregir un túnel ya formado con seguridad',
      },
      {
        type: 'paragraph',
        text: 'Cuando una vela terminada ya tiene un túnel profundo, la prioridad es mantener la integridad del vaso y evitar accidentes. Por internet circulan atajos llamativos —como encender velas adicionales encima, usar llamas sueltas o cubrir el recipiente con papel de aluminio sin control—, pero conviene descartarlos: pueden sobrecalentar el cristal, ahogar o disparar la llama, provocar quemaduras o incendiar la cera.',
      },
      {
        type: 'list',
        items: [
          'Si el túnel es muy leve (apenas un borde fino), un encendido normal y vigilado de hasta 3 o 4 horas en una estancia sin corrientes puede nivelar poco a poco la superficie.',
          'Si hay un borde alto de cera fría, apaga la vela, deja que se enfríe por completo y recorta con cuidado el exceso lateral usando una cuchara o espátula limpia hasta dejar la superficie más nivelada alrededor de la mecha (sin enterrar el pabilo). Puedes aprovechar esos trozos sobrantes en un quemador de esencias adecuado o fundiéndolos de nuevo al baño María en otro proyecto.',
          'Si la mecha ha quedado ahogada bajo un hoyo muy profundo y apenas se sostiene, es más seguro retirar la cera para reutilizarla que forzar la combustión en un vaso que ya no quema bien.',
          'Recuerda las precauciones básicas de la National Candle Association (NCA): recorta la mecha a unos 6 mm (1/4 de pulgada) antes de cada encendido, respeta el máximo de 4 horas continuas, mantén la llama alejada de corrientes y no dejes nunca una vela encendida sin vigilancia.',
        ],
      },
      {
        type: 'heading2',
        id: 'prevencion-en-nuevos-lotes',
        text: 'Prevención en nuevos lotes',
      },
      {
        type: 'paragraph',
        text: 'Si elaboras varias velas del mismo formato, registrar cada prueba te ahorra material y evita repetir el defecto en todo el lote. Antes de verter diez vasos iguales, prepara una sola unidad de ensayo con la fórmula exacta que vas a emplear.',
      },
      {
        type: 'list',
        items: [
          'Anota en una ficha sencilla: tipo de cera, diámetro interior del envase, serie y número de mecha, porcentaje de fragancia, colorante y temperatura de vertido.',
          'Realiza una prueba de quemado completa en sesiones de hasta 4 horas, observando la profundidad y anchura del pozo de cera, la estabilidad de la llama y la temperatura exterior del vaso.',
          'Si al finalizar la sesión la mecha no logra fundir de borde a borde, sube un calibre en la misma serie y vuelve a probar antes de escalar el lote.',
          'Incluye una breve nota de cuidado al regalar o entregar tus velas indicando recortar la mecha y dejar fundir la superficie en el primer uso dentro de un máximo de 4 horas.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Comprobar una sola vela con calma antes de producir varias es el método más fiable —y el más seguro— para conseguir un quemado parejo de principio a fin.',
      },
    ],
    relatedLinks: [
      {
        label: 'Lectura complementaria: Cómo hacer velas Artesanales aromáticas',
        url: '/velas',
        kind: 'book',
      },
    ],
    sources: [
      {
        label: 'CandleScience — What is tunneling and how do I fix it?',
        url: 'https://support.candlescience.com/what-is-tunneling-and-how-do-i-fix-it-rJniDBAe',
      },
      {
        label: 'CandleScience — How to Conduct a Burn Test',
        url: 'https://www.candlescience.com/learning/how-to-conduct-a-burn-test/',
      },
      {
        label: 'CandleScience — Wick Guide',
        url: 'https://www.candlescience.com/learning/wick-guide/',
      },
      {
        label: 'National Candle Association (NCA) — Expert Tips',
        url: 'https://candles.org/expert-tips/',
      },
    ],
  },
];
