import type { BlogArticle } from '../../types/blog';

export const BATCH_1_PART_B: BlogArticle[] = [
  // ── 041 · CRECIMIENTO PERSONAL (G1) ────────────────────────────────────────
  {
    id: 'art-041',
    editorialId: '041',
    slug: 'abandonar-habito-tercera-semana',
    title: 'Por qué abandonamos un hábito a la tercera semana y cómo rediseñar el listón',
    seoTitle: 'Por qué se abandona un hábito en la tercera semana | Victoria Maciass',
    seoDescription:
      'Por qué baja el impulso inicial pasadas unas semanas, qué muestra la evidencia frente al mito de los 21 días y cómo rediseñar una versión mínima sostenible.',
    category: 'crecimiento',
    publishedAt: '2026-12-30',
    status: 'published',
    coverImage: {
      src: '/images/blog/abandonar-habito-tercera-semana.jpg',
      alt: 'Escritorio doméstico con luz matinal donde una persona coloca un cuaderno abierto sin texto, un bolígrafo de madera, un vaso de agua y zapatillas de paseo junto a la silla',
      width: 1200,
      height: 670,
      caption:
        'Preparar señales sencillas y reducir el listón hace más fácil sostener un hábito cuando pasa el entusiasmo del principio.',
    },
    intro:
      'Empezar un hábito nuevo suele venir acompañado de claridad, ganas y cierta sensación de estreno. Sin embargo, pasadas las dos o tres primeras semanas, el calendario deja de sentirse novedoso, el cansancio diario reclama su sitio y muchas rutinas se abandonan casi en silencio. La «tercera semana» no es un plazo biológico universal ni una regla científica: es simplemente una referencia cotidiana muy habitual del momento en que se cruzan la pérdida de novedad y la exigencia excesiva. Comprender ese tramo permite rediseñar el plan en lugar de darlo por perdido.',
    content: [
      {
        type: 'heading2',
        id: 'motivacion-inicial-vs-mantenimiento',
        text: 'Diferencia entre motivación inicial y mantenimiento',
      },
      {
        type: 'paragraph',
        text: 'Al inicio de un cambio confiamos casi todo el esfuerzo a la motivación consciente: la ilusión de mejorar un aspecto de la salud, organizar mejor el tiempo o recuperar una afición. Esa energía es útil para dar el primer paso y tomar decisiones logísticas, pero tiene una característica incómoda: fluctúa de un día para otro según el descanso, el estrés laboral, el clima o los imprevistos.',
      },
      {
        type: 'paragraph',
        text: 'El mantenimiento a largo plazo responde a un mecanismo distinto. Como explican Benjamin Gardner, Phillippa Lally y Jane Wardle en el British Journal of General Practice (2012), un hábito consolidado no depende de renovar el entusiasmo cada mañana, sino de repetir una conducta simple en el mismo contexto hasta que la propia situación actúa como señal y facilita una respuesta cada vez más automática.',
      },
      {
        type: 'paragraph',
        text: 'Esta distinción ayuda también a desmontar una idea muy extendida: no es cierto que un hábito se forme en 21 días. Esa cifra se repite en libros de divulgación y redes sociales, pero carece de respaldo como regla general. En el estudio empírico de referencia publicado por Lally, van Jaarsveld, Potts y Wardle en el European Journal of Social Psychology (2009/2010), 96 participantes eligieron una conducta saludable cotidiana para repetir en un contexto fijo. El modelo estimó una mediana de 66 días para alcanzar la meseta de automaticidad, pero el intervalo entre personas y conductas osciló entre 18 y 254 días. Además, la complejidad importa: beber agua tras una comida se automatiza antes que incorporar una sesión prolongada de ejercicio.',
      },
      {
        type: 'paragraph',
        text: 'Años después, en una revisión conceptual publicada en Health Psychology Review (Gardner y Lally, 2022), los propios investigadores subrayaron que conviene distinguir entre la formación del impulso habitual (la señal dispara la intención) y la ejecución sostenida de comportamientos complejos, que siguen necesitando apoyo consciente y un entorno favorable.',
      },
      {
        type: 'heading2',
        id: 'dificultades-al-introducir-una-rutina',
        text: 'Dificultades habituales al introducir una nueva rutina',
      },
      {
        type: 'paragraph',
        text: 'Cuando el entusiasmo de arranque baja, aparecen obstáculos que al principio pasaban inadvertidos:',
      },
      {
        type: 'list',
        items: [
          'La brecha de recompensa: en muchos propósitos (leer, caminar, ordenar, estudiar o cuidarse), el esfuerzo ocurre hoy pero los beneficios visibles tardan semanas o meses en percibirse.',
          'La competencia por el tiempo real: un horario ideal en papel suele chocar con días de trabajo densos, compromisos familiares o cansancio acumulado.',
          'Fricción silenciosa: pequeños pasos intermedios —buscar la ropa, despejar la mesa, elegir qué cocinar o abrir una aplicación— bastan para posponer una acción cuando hay poca energía.',
          [
            'Carga emocional concurrente: en periodos de tensión sostenida conviene bajar la exigencia y priorizar lo esencial, tal como abordamos al distinguir ',
            {
              text: 'nerviosismo puntual, estrés sostenido y ansiedad',
              href: '/blog/mente/diferencia-nerviosismo-estres-ansiedad',
              kind: 'internal',
            },
            '.',
          ],
        ],
      },
      {
        type: 'heading2',
        id: 'expectativas-excesivas-y-dimensionado',
        text: 'Expectativas excesivas y objetivos mal dimensionados',
      },
      {
        type: 'paragraph',
        text: 'Un fallo frecuente al planificar es dimensionar el hábito para nuestra mejor semana del año en lugar de hacerlo para una semana normal. Si alguien lleva meses sin caminar con regularidad y se propone salir una hora diaria pase lo que pase, basta una tarde lluviosa o una reunión alargada para que la brecha entre la meta ideal y la vida cotidiana resulte frustrante.',
      },
      {
        type: 'paragraph',
        text: 'A esa desproporción se suma el pensamiento dicotómico: «si no hago los 45 minutos completos, no cuenta». Ese criterio rígido convierte un contratiempo puntual en un abandono de varios días o semanas. Lo curioso es que el estudio de Lally et al. (European Journal of Social Psychology) observó que saltarse una única oportunidad no alteró de forma significativa la trayectoria general de automatización; el problema surge cuando la interrupción se prolonga o cuando interpretamos el fallo como una prueba de incapacidad.',
      },
      {
        type: 'heading2',
        id: 'version-minima-viable-del-habito',
        text: 'Cómo establecer una versión mínima viable del hábito',
      },
      {
        type: 'paragraph',
        text: 'Rediseñar el listón consiste en definir dos versiones claras del mismo hábito: una versión habitual (para los días con margen y energía normal) y una versión mínima viable (la acción más pequeña que sigue manteniendo vivo el hábito en un día difícil). Lejos de ser una excusa para hacer menos, esa red de seguridad evita romper el vínculo con la rutina cuando llegan imprevistos.',
      },
      {
        type: 'table',
        caption: 'Ejemplos de rediseño desde una meta rígida hacia un listón sostenible',
        headers: [
          'Meta inicial ambiciosa',
          'Obstáculo habitual en la semana 3',
          'Versión mínima viable',
          'Señal de contexto sugerida',
        ],
        rows: [
          [
            'Leer 45 minutos cada noche.',
            'Cansancio ocular o sueño al llegar a la cama.',
            'Leer dos páginas o 5 minutos con el libro sobre la almohada.',
            'Justo después de cepillarse los dientes.',
          ],
          [
            'Caminar 1 hora diaria sin falta.',
            'Falta de tiempo, lluvia o jornada pesada.',
            'Dar un paseo de 10 minutos alrededor de la manzana o realizar pausas activas breves.',
            'Al cerrar la comida o terminar la jornada laboral.',
          ],
          [
            'Mantener la cocina impecable cada día.',
            'Pereza al terminar de cenar o acumulo de tareas.',
            'Despejar una sola encimera y revisar pendientes en 5 minutos.',
            'Al poner el lavavajillas o recoger el último plato.',
          ],
          [
            'Escribir 1.000 palabras diarias.',
            'Bloqueo ante la página en blanco.',
            'Abrir el documento y redactar un párrafo o un esquema de tres ideas.',
            'Tras servir el café de la mañana, antes de abrir el correo.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Dos ejemplos reales de hábitos mínimos dentro de este mismo blog son programar ',
        segments: [
          'Dos ejemplos reales de hábitos mínimos dentro de este mismo blog son programar ',
          {
            text: 'pausas breves para piernas durante la jornada sentada',
            href: '/blog/cuerpo/pausas-piernas-trabajo-sentado',
            kind: 'internal',
          },
          ' o dedicar cinco minutos fijos a ',
          {
            text: 'revisar y organizar la despensa semanal',
            href: '/blog/cocina/organizar-despensa-semanal-rapida',
            kind: 'internal',
          },
          '. Cuando la acción cabe incluso en una jornada complicada, la resistencia mental a empezarla cae de forma notable.',
        ],
      },
      {
        type: 'heading2',
        id: 'adaptar-frecuencia-y-contexto',
        text: 'Cómo adaptar la frecuencia y el contexto mediante planes concretos',
      },
      {
        type: 'paragraph',
        text: 'Además de recortar la dosis en días difíciles, conviene precisar cuándo y dónde se realizará el hábito. En psicología social, Peter Gollwitzer definió las «intenciones de implementación» en su revisión en American Psychologist (1999): planes sencillos con estructura «si ocurre la situación X, entonces haré la conducta Y». Formular esa conexión explícita delega parte del recuerdo a una señal del entorno en lugar de depender únicamente de la memoria o la fuerza de voluntad.',
      },
      {
        type: 'heading3',
        id: 'ejemplos-de-ajuste-de-frecuencia',
        text: 'No todo hábito necesita ser diario desde el primer mes',
      },
      {
        type: 'paragraph',
        text: 'Para conductas que requieren preparación logística —como cocinar por tandas, entrenar fuerza o hacer una sesión larga de estudio—, exigir siete días por semana suele provocar agotamiento prematuro. Empezar con una frecuencia realista (tres o cuatro días fijos a la semana) permite consolidar el ritmo y observar qué días funcionan mejor antes de ampliar.',
      },
      {
        type: 'heading3',
        id: 'reducir-la-friccion-del-entorno',
        text: 'Ajustar el espacio físico a tu favor',
      },
      {
        type: 'paragraph',
        text: 'El entorno cuenta tanto como el propósito. Dejar las zapatillas junto a la puerta, el cuaderno abierto sobre el escritorio, la botella de agua llena en la mesa o el libro fuera del cajón reduce las microdecisiones previas. A la inversa, si quieres reducir un hábito automático poco útil, añadir pequeños obstáculos (dejar el móvil cargando en otra habitación o cerrar sesiones que distraen) suele resultar más eficaz que confiar en la resistencia momentánea.',
      },
      {
        type: 'heading2',
        id: 'retomar-una-practica-interrumpida',
        text: 'Estrategias para retomar una práctica interrumpida',
      },
      {
        type: 'paragraph',
        text: 'Las interrupciones ocurren en la vida de cualquiera: viajes, enfermedades, picos de trabajo o cambios de horario. El verdadero punto de inflexión está en cómo se gestiona el regreso.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Evitar compensaciones bruscas: intentar recuperar tres días perdidos haciendo el triple en una sola sesión suele generar sobrecarga y rechazo.',
          'Reiniciar por la versión mínima: la primera vez que retomas tras un parón, el objetivo es exclusivamente reactivar la señal y volver a ejecutar el gesto.',
          'Revisar la causa real del corte: distinguir si fue un imprevisto puntual (no requiere rediseño) o un problema estructural del horario elegido (sí requiere cambiar la hora, el lugar o la duración).',
          'Definir un plan de contingencia sencillo: anotar por adelantado cómo adaptar la conducta cuando llegue una semana atípica reduce la sensación de estar empezando de cero cada mes.',
        ],
      },
      {
        type: 'heading2',
        id: 'medir-el-progreso-sin-obsesionarse',
        text: 'Cómo medir el progreso sin obsesionarse con las rachas',
      },
      {
        type: 'paragraph',
        text: 'Llevar un registro sencillo puede resultar útil para ver el esfuerzo real acumulado, pero las cadenas ininterrumpidas de días («no romper la racha») a veces juegan en contra: si se pierde un único día, muchas personas sienten que han tirado semanas por la borda y abandonan el registro entero.',
      },
      {
        type: 'paragraph',
        text: 'Una alternativa más equilibrada consiste en medir la frecuencia en bloques semanales o mensuales (por ejemplo, «cumplido 4 de 5 días laborables» o «18 días al mes») y registrar brevemente en qué situaciones resultó más fácil o más costoso. Eso desplaza el foco desde la perfección hacia la comprensión práctica de tu propia rutina. Quienes quieran profundizar en el desarrollo de rutinas cotidianas desde una perspectiva amplia pueden consultar también ',
        segments: [
          'Una alternativa más equilibrada consiste en medir la frecuencia en bloques semanales o mensuales (por ejemplo, «cumplido 4 de 5 días laborables» o «18 días al mes») y registrar brevemente en qué situaciones resultó más fácil o más costoso. Eso desplaza el foco desde la perfección hacia la comprensión práctica de tu propia rutina. Quienes quieran profundizar en el desarrollo de rutinas cotidianas desde una perspectiva amplia pueden consultar también ',
          {
            text: 'Hábitos Transformadores',
            href: '/habitos',
            kind: 'internal',
          },
          ' en el catálogo.',
        ],
      },
      {
        type: 'heading2',
        id: 'revisar-el-objetivo-en-lugar-de-abandonar',
        text: 'Cuándo revisar un objetivo en lugar de abandonarlo',
      },
      {
        type: 'paragraph',
        text: 'Antes de descartar un hábito que lleva varias semanas costándote, conviene separar dos preguntas distintas. La primera es de diseño: ¿me cuesta porque el horario no encaja, el listón es demasiado alto o la preparación previa es incómoda? En ese caso merece la pena reajustarlo y darle otras semanas de prueba.',
      },
      {
        type: 'paragraph',
        text: 'La segunda pregunta es de pertinencia: ¿sigue teniendo sentido para mi etapa actual? Las prioridades cambian con el tiempo. Redirigir la energía hacia una acción que responda mejor a tus necesidades presentes no es fracasar; es usar la revisión con criterio.',
      },
      {
        type: 'heading2',
        id: 'cierre-practico',
        text: 'Rediseñar antes de rendirse',
      },
      {
        type: 'paragraph',
        text: 'Cuando un hábito pierde impulso pasadas las primeras semanas, no estás fallando frente a una supuesta regla de 21 días: estás entrando en la fase real en la que el diseño importa más que el entusiasmo. Ajustar la versión mínima viable, anclarla a una señal estable, tolerar las interrupciones aisladas y medir el progreso en bloques flexibles permite sostener cambios duraderos sin depender de picos de motivación.',
      },
    ],
    sources: [],
  },

  // ── 061 · CUERPO Y SALUD (G1) ──────────────────────────────────────────────
  {
    id: 'art-061',
    editorialId: '061',
    slug: 'pausas-piernas-trabajo-sentado',
    title: 'Pausas breves para piernas si trabajas muchas horas sentado',
    seoTitle: 'Pausas breves para piernas al trabajar sentado | Victoria Maciass',
    seoDescription:
      'Guía informativa sobre cómo interrumpir el sedentarismo en el trabajo de escritorio con pausas generales, ajustes de postura y criterios para consultar a un médico.',
    category: 'cuerpo',
    publishedAt: '2026-12-30',
    status: 'published',
    coverImage: {
      src: '/images/blog/pausas-piernas-trabajo-sentado.jpg',
      alt: 'Persona de pie junto a un escritorio de madera y silla ergonómica haciendo una pausa breve para mover las piernas durante la jornada laboral',
      width: 1200,
      height: 670,
      caption:
        'Alternar ratos sentado con pausas breves de pie ayuda a romper la inmovilidad prolongada de las piernas.',
    },
    intro:
      'Terminar una jornada de oficina o teletrabajo con sensación de pesadez, rigidez o piernas cansadas es una experiencia habitual cuando se pasan horas encadenando pantallas sin levantarse. Interrumpir esa postura estática con pequeños gestos cotidianos y un ajuste ergonómico razonable contribuye al confort diario. Esta guía recoge pautas generales de bienestar laboral y movimiento suave, y distingue claramente esas rutinas de la valoración médica de cualquier afección vascular.',
    content: [
      {
        type: 'callout',
        title: 'Aviso informativo',
        text: 'El contenido de este artículo tiene finalidad exclusivamente divulgativa e informativa. No diagnostica varices ni insuficiencia venosa, no prescribe ejercicios individualizados, medias de compresión ni tratamientos médicos, y no promete prevenir ni curar enfermedades. Ante molestias persistentes o dudas sobre tu salud vascular, consulta con un profesional sanitario.',
      },
      {
        type: 'heading2',
        id: 'efectos-de-estar-sentado-mucho-tiempo',
        text: 'Efectos generales de permanecer sentado durante periodos prolongados',
      },
      {
        type: 'paragraph',
        text: 'Al estar sentado durante horas en una posición fija, las articulaciones de la cadera, la rodilla y el tobillo apenas cambian de ángulo y los músculos de las pantorrillas permanecen prácticamente inactivos. En condiciones normales, la contracción rítmica de esos músculos al caminar ayuda a impulsar la sangre de vuelta desde las piernas hacia el corazón. Cuando falta movimiento durante largos periodos, la sangre tiende a acumularse más por efecto de la gravedad, tal como describe MedlinePlus (National Library of Medicine) en sus orientaciones generales sobre cuidado venoso, lo que puede asociarse a sensación de fatiga o ligera hinchazón al final del día.',
      },
      {
        type: 'paragraph',
        text: 'No obstante, las autoridades en salud laboral ponen el acento en la falta de variación postural más que en el hecho aislado de sentarse. La Agencia Europea para la Seguridad y la Salud en el Trabajo (EU-OSHA) advierte que ni permanecer sentado sin interrupciones ni pasar de golpe a estar de pie de manera estática durante horas resulta ideal: la clave protectora para el confort musculoesquelético y el bienestar general está en cambiar de postura con regularidad.',
      },
      {
        type: 'heading2',
        id: 'importancia-de-interrumpir-el-sedentarismo',
        text: 'Por qué conviene interrumpir el sedentarismo con frecuencia',
      },
      {
        type: 'paragraph',
        text: 'Un error extendido consiste en pensar que basta una sesión larga de ejercicio al salir del trabajo para compensar ocho o nueve horas de inmovilidad casi total en la silla. Aunque la actividad física regular aporta beneficios amplios para la salud general, fragmentar los bloques continuos de asiento a lo largo de la jornada ayuda a descargar la tensión acumulada en piernas, cadera y zona lumbar.',
      },
      {
        type: 'paragraph',
        text: 'La pauta práctica que proponen numerosos marcos ergonómicos es evitar tramos prolongados sin cambiar de posición —poniéndose de pie o dando unos pasos cada cierto tiempo, con referencias habituales cercanas a los 30 minutos—. Si cuesta incorporar esa cadencia sin abandonar una tarea exigente, resulta útil aplicar la lógica de ',
        segments: [
          'La pauta práctica que proponen numerosos marcos ergonómicos es evitar tramos prolongados sin cambiar de posición —poniéndose de pie o dando unos pasos cada cierto tiempo, con referencias habituales cercanas a los 30 minutos—. Si cuesta incorporar esa cadencia sin abandonar una tarea exigente, resulta útil aplicar la lógica de ',
          {
            text: 'rediseñar una versión mínima diaria del hábito',
            href: '/blog/crecimiento/abandonar-habito-tercera-semana',
            kind: 'internal',
          },
          ': basta un corte de uno o dos minutos para romper el estatismo.',
        ],
      },
      {
        type: 'heading2',
        id: 'ejemplos-de-pausas-y-espacios-reducidos',
        text: 'Ejemplos de pausas breves y alternativas para espacios reducidos',
      },
      {
        type: 'paragraph',
        text: 'No todas las oficinas ni viviendas permiten pasear por un pasillo largo o disponer de un escritorio regulable en altura. La tabla siguiente reúne gestos cotidianos muy suaves que pueden adaptarse tanto a un estudio amplio como a un puesto pequeño o compartido, siempre sin forzar, sin dolor y deteniéndose si aparece cualquier molestia:',
      },
      {
        type: 'table',
        caption: 'Opciones generales para interrumpir la quietud de las piernas según el espacio disponible',
        headers: [
          'Situación / espacio',
          'Movimiento o pausa general',
          'Cómo integrarlo sin interrumpir el ritmo',
        ],
        rows: [
          [
            'Despacho o teletrabajo con espacio para caminar',
            'Levantarse y dar un paseo breve por la estancia o el pasillo durante 1 a 2 minutos.',
            'Aprovechar al terminar cada llamada, correo largo o bloque de concentración.',
          ],
          [
            'Oficina compartida o cubículo pequeño',
            'Ponerse de pie junto a la mesa y alternar suavemente el peso de un pie al otro.',
            'Hacerlo al leer un documento breve o atender una conversación telefónica.',
          ],
          [
            'Reunión prolongada o trayecto sentado',
            'Elevar y bajar alternadamente talones y puntas con ambos pies apoyados en el suelo.',
            'Un gesto discreto bajo la mesa para salir de la inmovilidad fija del tobillo.',
          ],
          [
            'Momento sentado con hueco bajo el escritorio',
            'Giros pausados de tobillo y extensión breve de la pierna hacia delante sin bloquear la rodilla.',
            'Alternar ambos lados despacio y volver después al apoyo completo de los pies.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Al terminar la jornada y descansar en casa, muchas personas encuentran alivio al cambiar de postura y apoyar las piernas algo elevadas sobre un cojín o reposapiés cómodo durante un rato. Estas acciones son medidas de confort general y no constituyen un protocolo terapéutico ni sustituyen la indicación de un especialista cuando existe una patología previa.',
      },
      {
        type: 'heading2',
        id: 'adaptaciones-al-trabajo-de-escritorio',
        text: 'Adaptaciones básicas del puesto de escritorio',
      },
      {
        type: 'paragraph',
        text: 'Las pausas funcionan mejor cuando la silla y la mesa no generan presión innecesaria durante el tiempo que pasas sentado. De acuerdo con las recomendaciones ergonómicas del Canadian Centre for Occupational Health and Safety (CCOHS), conviene revisar tres puntos sencillos del puesto:',
      },
      {
        type: 'list',
        items: [
          'Apoyo completo de los pies: ambos pies deben descansar planos sobre el suelo o sobre un reposapiés estable si la mesa obliga a subir la silla, procurando ángulos cómodos cercanos a 90° en caderas, rodillas y tobillos.',
          'Espacio tras las rodillas: el borde delantero del asiento no debe clavarse ni presionar la parte posterior de los muslos o las corvas.',
          'Libertad de movimiento bajo la mesa: evitar cajas, mochilas o torres de ordenador que obliguen a mantener las piernas encogidas o torcidas toda la jornada.',
          'Evitar cruzar las piernas durante mucho tiempo: cambiar el cruce ocasionalmente no suele ser un problema, pero permanecer largos periodos con una pierna sobre la otra dificulta el apoyo simétrico y puede aumentar la incomodidad.',
        ],
      },
      {
        type: 'heading2',
        id: 'organizacion-de-recordatorios',
        text: 'Cómo organizar recordatorios realistas durante la jornada',
      },
      {
        type: 'paragraph',
        text: 'Cuando alguien se sumerge en una tarea exigente, es fácil que pasen dos horas sin notar siquiera la postura. Más que llenar la pantalla de alertas molestas que terminan ignorándose, suele resultar más eficaz combinar señales suaves con hábitos ya existentes:',
      },
      {
        type: 'list',
        items: [
          'Vincular pausas a transiciones naturales: ponerse de pie cada vez que concluye una reunión, al guardar un documento importante o antes de empezar la siguiente tarea.',
          'Usar un vaso de agua más pequeño: obligarse a levantarse para rellenarlo introduce varias pausas breves de forma orgánica a lo largo de la mañana y la tarde.',
          'Reservar una señal discreta en días de mucha carga: un temporizador silencioso o aviso de escritorio con un mensaje breve como «cambiar postura», que pueda posponerse unos minutos si coincide con una llamada.',
          'Alternar tareas sentado y de pie cuando sea viable: ordenar papeles, pensar un esquema o responder mensajes de voz breves de pie ofrece variedad sin alterar el trabajo de pantalla.',
        ],
      },
      {
        type: 'heading3',
        id: 'ejemplo-en-una-jornada-habitual',
        text: 'Cómo encaja en una jornada habitual sin perder concentración',
      },
      {
        type: 'paragraph',
        text: 'En un día típico de oficina o teletrabajo, interrumpir el tiempo sentado no implica fragmentar cada reunión ni salir constantemente del edificio. Por ejemplo, alguien puede levantarse un minuto para llenar el vaso tras el primer bloque de correos, realizar dos minutos de caminata por el pasillo al concluir la reunión de media mañana, salir a dar un breve paseo si el horario de comida lo permite y aprovechar la tarde para atender de pie alguna llamada corta o mover suavemente los tobillos bajo la mesa durante una videollamada extensa. La regularidad de esos pequeños cambios suele resultar mucho más fácil de mantener que esperar al final del día para compensar ocho horas inmóvil.',
      },
      {
        type: 'heading2',
        id: 'errores-habituales',
        text: 'Errores habituales al intentar cuidar las piernas en la oficina',
      },
      {
        type: 'list',
        items: [
          'Sustituir ocho horas sentado por ocho horas de pie inmóvil: un escritorio elevable ayuda cuando permite alternar ambas posiciones, no cuando impone otra postura rígida.',
          'Usar el borde de la silla mal ajustado o un reposapiés inestable: produce tensión en gemelos y muslos sin aportar descanso real.',
          'Esperar a sentir dolor o entumecimiento para moverse: la pausa es más cómoda cuando se realiza antes de acumular rigidez.',
          'Interpretar el alivio pasajero como un tratamiento: si existen síntomas persistentes, ningún cambio ergonómico reemplaza el diagnóstico médico.',
        ],
      },
      {
        type: 'heading2',
        id: 'molestias-persistentes-y-cuando-consultar',
        text: 'Molestias persistentes, señales de alarma y diferencia con el tratamiento vascular',
      },
      {
        type: 'paragraph',
        text: 'El bienestar postural en el trabajo y el tratamiento de problemas vasculares pertenecen a planos distintos. Las pausas y los ajustes de silla pueden mejorar la comodidad cotidiana tras horas frente al ordenador, pero no permiten diagnosticar, prevenir de forma garantizada ni tratar varices o insuficiencia venosa.',
      },
      {
        type: 'paragraph',
        text: 'Tal como indica el servicio público de salud británico NHS (National Health Service), las varices son frecuentes y en muchos casos no revisten gravedad, pero conviene pedir cita con el médico si ocasionan dolor, molestias repetidas o cambios en la piel. En concreto, es recomendable consultar ante cualquiera de estas situaciones:',
      },
      {
        type: 'list',
        items: [
          'Pesadez, calambres nocturnos, dolor o hinchazón en tobillos y pantorrillas que se repiten habitualmente o no ceden tras el reposo.',
          'Venas dilatadas visibles que producen picor, ardor, sensibilidad o molestias crecientes.',
          'Cambios en la piel de la parte inferior de la pierna: sequedad intensa, enrojecimiento persistente, oscurecimiento o heridas que tardan en cicatrizar.',
          'Señales que requieren valoración médica rápida: hinchazón súbita (especialmente si aparece solo en una pierna), dolor intenso en la pantorrilla, aumento de calor local o enrojecimiento marcado, o sangrado procedente de una vena.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Solo un profesional sanitario puede explorar las piernas, valorar los antecedentes personales e indicar si procede una prueba o un tratamiento específico. Como lectura complementaria de carácter informativo en la biblioteca de la autora, puedes consultar ',
        segments: [
          'Solo un profesional sanitario puede explorar las piernas, valorar los antecedentes personales e indicar si procede una prueba o un tratamiento específico. Como lectura complementaria de carácter informativo en la biblioteca de la autora, puedes consultar ',
          {
            text: 'Método Varices',
            href: '/varices',
            kind: 'internal',
          },
          '.',
        ],
      },
      {
        type: 'heading2',
        id: 'resumen-final',
        text: 'Moverse con regularidad, sin complicaciones',
      },
      {
        type: 'paragraph',
        text: 'No hacen falta equipos sofisticados ni rutinas largas para reducir la rigidez de pasar muchas horas frente a una pantalla: revisar el apoyo de los pies y la altura del asiento, alternar la postura con pequeños cortes de uno o dos minutos y utilizar movimientos suaves cuando no puedas levantarte ya mejora el confort cotidiano. Y siempre que las molestias se repitan o aparezcan señales de cambio en las piernas, la decisión más prudente es acudir a valoración médica.',
      },
    ],
    sources: [],
  },
];
