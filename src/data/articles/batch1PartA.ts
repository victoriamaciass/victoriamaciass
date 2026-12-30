import type { BlogArticle } from '../../types/blog';

export const BATCH_1_PART_A: BlogArticle[] = [
  // ── 001 · MASCOTAS (G1) ────────────────────────────────────────────────────
  {
    id: 'art-001',
    editorialId: '001',
    slug: 'ventilar-gallinero-sin-corrientes',
    title: 'Cómo ventilar un gallinero sin generar corrientes directas',
    seoTitle: 'Cómo ventilar un gallinero sin corrientes | Victoria Maciass',
    seoDescription:
      'Guía práctica para renovar el aire de un gallinero sin corrientes sobre las perchas: humedad, condensación, diseño por tipo de estructura y comprobaciones reales.',
    category: 'mascotas',
    publishedAt: '2026-12-30',
    status: 'published',
    coverImage: {
      src: '/images/blog/ventilar-gallinero-sin-corrientes.jpg',
      alt: 'Gallinero doméstico de madera sobre terreno elevado y seco con aberturas de ventilación altas protegidas con malla metálica sobre las perchas',
      width: 1200,
      height: 670,
      caption:
        'Aberturas superiores protegidas con malla rígida permiten la salida del aire húmedo sin exponer las perchas al viento directo.',
    },
    intro:
      'Cuando llegan los primeros fríos, el impulso más habitual es cerrar cada rendija del gallinero para intentar conservar calor. El resultado suele ser el contrario del que se busca: un interior sellado acumula vapor de agua, condensación y gases irritantes que comprometen el bienestar respiratorio y el aislamiento natural del plumaje. Esta guía explica cómo diseñar, ajustar y comprobar la ventilación de distintos tipos de gallineros para mantener el aire seco y limpio durante todo el año sin someter a las aves a corrientes directas.',
    content: [
      {
        type: 'heading2',
        id: 'por-que-importa-renovar-el-aire',
        text: 'Relación entre ventilación, humedad, condensación y calidad del aire',
      },
      {
        type: 'paragraph',
        text: 'Un gallinero no es un dormitorio hermético pensado para retener temperatura a toda costa, sino un refugio que debe aportar oxígeno, evacuar dióxido de carbono, reducir polvo y arrastrar el exceso de humedad y olores. Tal como resume la guía de Cooperative Extension (eXtension Poultry), mantener ese intercambio continuo es necesario en cualquier época del año, aunque en verano se sume además la función de evacuar el exceso de calor.',
      },
      {
        type: 'paragraph',
        text: 'La fuente principal de humedad dentro del recinto son las propias aves: respiran de manera constante y depositan estiércol con alto contenido de agua durante toda la noche, a lo que pueden añadirse salpicaduras o fugas en los bebederos y la humedad procedente del suelo si el emplazamiento drena mal. Cuando el aire interior se templa ligeramente por el calor corporal del grupo y absorbe ese vapor, tiende a ascender. Si encuentra una salida alta, escapa hacia el exterior; si el techo y las paredes están sellados, se enfría al chocar con las superficies frías y condensa en forma de gotas o escarcha.',
      },
      {
        type: 'paragraph',
        text: 'A su vez, la humedad atrapada termina humedeciendo la cama. Sobre una yacija mojada, la actividad bacteriana transforma con mayor rapidez los compuestos nitrogenados del estiércol en amoniaco. En consecuencia, humedad y mala calidad del aire suelen avanzar juntas: resolver solo una limpieza puntual sin mejorar la renovación de aire hace que el problema reaparezca en pocos días. Las orientaciones de University of Minnesota Extension insisten precisamente en combinar el manejo del estiércol con una ventilación constante durante los meses fríos para proteger a las gallinas del estrés por frío y de la humedad.',
      },
      {
        type: 'heading2',
        id: 'ventilacion-insuficiente-vs-corrientes-directas',
        text: 'Diferencias entre ventilación insuficiente y corrientes directas',
      },
      {
        type: 'paragraph',
        text: 'Confundir renovación de aire con corriente de aire es el error conceptual más frecuente al construir o adaptar un gallinero doméstico. Las gallinas adultas toleran mucho mejor un ambiente frío pero seco que un flujo rápido de aire frío incidiendo directamente sobre su cuerpo mientras duermen.',
      },
      {
        type: 'paragraph',
        text: 'Existe ventilación adecuada cuando el aire exterior entra de forma difusa, se mezcla con el aire interior por encima de la zona ocupada y sale de manera continua por la parte superior arrastrando vapor y gases. Existe corriente directa cuando el viento atraviesa el recinto a la altura de las perchas o del suelo, abriendo el plumaje y rompiendo la capa aislante que las aves retienen pegada al cuerpo. Cuando además hay humedad ambiental elevada, esa combinación agrava notablemente la pérdida de calor corporal.',
      },
      {
        type: 'paragraph',
        text: 'De ahí que tanto Penn State Extension como Virginia Cooperative Extension definan el alojamiento avícola adecuado como un espacio seco y libre de corrientes, pero equipado con aberturas practicables y salidas elevadas que permitan ajustar la entrada de aire según el tiempo exterior.',
      },
      {
        type: 'heading2',
        id: 'ubicacion-y-distribucion-de-aberturas',
        text: 'Ubicación y distribución de las aberturas respecto a las perchas',
      },
      {
        type: 'paragraph',
        text: 'El principio físico más útil para ventilar sin electricidad en gallineros domésticos es el efecto chimenea: el aire algo más templado y húmedo que asciende desde las aves sale por puntos elevados (bajo los aleros, en la parte alta de las paredes o en la cumbrera), permitiendo que entre aire más fresco sin crear una ráfaga horizontal sobre los dormideros.',
      },
      {
        type: 'heading3',
        id: 'regla-practica-de-alturas',
        text: 'La referencia de las perchas',
      },
      {
        type: 'paragraph',
        text: 'Antes de abrir huecos o instalar rejillas, conviene situar mentalmente —o marcar con tiza en la pared— la altura aproximada a la que quedan las cabezas de las gallinas cuando están posadas. Las aberturas permanentes destinadas a funcionar también en invierno deben situarse claramente por encima de esa línea. Si las ventanas bajas se abren en verano, durante las noches frías o ventosas conviene cerrarlas o protegerlas sin anular la franja superior de ventilación.',
      },
      {
        type: 'heading3',
        id: 'orientacion-aleros-y-proteccion',
        text: 'Orientación, aleros y malla frente a depredadores',
      },
      {
        type: 'paragraph',
        text: 'Un buen alero cumple una doble función: desvía la lluvia para que no moje las paredes ni la cama y permite dejar una abertura continua en la parte alta con menor exposición a rachas frontales. Todos los huecos permanentes deben cubrirse por el interior o el exterior con malla metálica rígida de paso pequeño, bien fijada con listones o arandelas; la malla hexagonal fina para gallineros no basta frente a depredadores persistentes.',
      },
      {
        type: 'paragraph',
        text: 'Respecto a la orientación del edificio, conviene colocar el gallinero sobre terreno algo elevado y bien drenado —evitando charcos que alimenten la humedad ambiental— y proteger las aberturas principales del lado por el que suelen entrar los vientos dominantes y la lluvia de tu zona.',
      },
      {
        type: 'heading2',
        id: 'factores-y-tipos-de-gallinero',
        text: 'Cómo influyen el tamaño, las aves, los materiales, el tejado y el clima',
      },
      {
        type: 'paragraph',
        text: 'No existe una medida única de abertura que sirva igual para cuatro gallinas en un clima seco que para veinte aves en una región lluviosa y fría. El diseño real depende de variables que se condicionan entre sí: la densidad de animales (a más aves por metro cuadrado, más vapor y estiércol por noche), el volumen interior (los techos muy bajos dificultan mantener el aire húmedo por encima de las perchas), el material de cubierta (una chapa metálica sin barrera condensará antes que un tejado de madera) y el clima local.',
      },
      {
        type: 'table',
        caption: 'Comparativa orientativa según el tipo de construcción',
        headers: [
          'Tipo de estructura',
          'Reto principal',
          'Configuración recomendada',
          'Precaución clave',
        ],
        rows: [
          [
            'Gallinero pequeño elevado (2 a 6 aves)',
            'Poco volumen interior; es fácil que las aberturas queden demasiado cerca de la percha.',
            'Franja alta bajo el alero en la fachada más resguardada y contraventana abatible en un lateral para el verano.',
            'Comprobar que la percha quede más baja que la abertura superior y que el suelo elevado no deje rendijas abiertas bajo las aves.',
          ],
          [
            'Cobertizo o caseta adaptada (6 a 15 aves)',
            'Puede acumular humedad si se construyó como trastero sin salida en la parte alta.',
            'Ventilación cruzada elevada en paredes opuestas por encima de los dormideros, más ventanas practicables con malla para épocas templadas.',
            'Evitar crear un pasillo de aire frente a la puerta o entre dos ventanas colocadas justo a la altura de las perchas.',
          ],
          [
            'Construcción mayor o nave doméstica',
            'La ventilación pasiva simple puede quedarse corta en días calmados, húmedos o muy calurosos.',
            'Aberturas de alero combinadas con salida en cumbrera y, si la carga animal o el clima lo exigen, evaluación técnica de ventilación forzada.',
            'No improvisar extractores ni sellar entradas sin calcular el recorrido completo del aire para evitar zonas muertas o sobrepresión.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'También influye la raza y el estado físico de las aves. Como señala University of Minnesota Extension, las razas pesadas y de doble propósito con crestas pequeñas suelen tolerar mejor el frío que las aves ligeras de cresta grande, pero todas dependen de mantenerse secas y bien alimentadas. Si quieres profundizar en el manejo general del recinto, la alimentación y la rutina cotidiana del gallinero, puedes consultar La Guía De Las Gallinas en el catálogo de publicaciones.',
        segments: [
          'También influye la raza y el estado físico de las aves. Como señala University of Minnesota Extension, las razas pesadas y de doble propósito con crestas pequeñas suelen tolerar mejor el frío que las aves ligeras de cresta grande, pero todas dependen de mantenerse secas y bien alimentadas. Si quieres profundizar en el manejo general del recinto, la alimentación y la rutina cotidiana del gallinero, puedes consultar ',
          {
            text: 'La Guía De Las Gallinas',
            href: '/gallinas',
            kind: 'internal',
          },
          ' en el catálogo de publicaciones.',
        ],
      },
      {
        type: 'heading2',
        id: 'adaptaciones-por-estacion-y-clima',
        text: 'Adaptaciones para invierno, verano, lluvia y viento',
      },
      {
        type: 'paragraph',
        text: 'Un gallinero fácil de mantener no exige reconstrucciones cada tres meses, sino paneles, contraventanas o láminas desmontables que permitan regular cuánto aire pasa y desde qué lado, manteniendo siempre abierta la evacuación superior.',
      },
      {
        type: 'table',
        caption: 'Ajustes prácticos según las condiciones meteorológicas',
        headers: [
          'Escenario',
          'Qué ajustar',
          'Qué mantener intacto',
        ],
        rows: [
          [
            'Invierno frío y seco',
            'Cerrar ventanas laterales bajas que incidan sobre las perchas y reducir la abertura en el lado más expuesto.',
            'Aberturas superiores protegidas del viento directo para evacuar vapor y gases cada noche.',
          ],
          [
            'Lluvia persistente y humedad ambiental',
            'Usar viseras o faldones sobre las rejillas altas y revisar canalones y drenaje exterior para que el agua no empape el suelo.',
            'Renovación continua superior y retirada regular de cama húmeda bajo las perchas o junto al bebedero.',
          ],
          [
            'Viento fuerte o temporal',
            'Colocar paneles regulables en la fachada batida por las rachas para frenar el empuje frontal.',
            'Dejar despejada la salida opuesta (sotavento) para que siga escapando el aire húmedo sin sellar el edificio.',
          ],
          [
            'Verano y calor intenso',
            'Abrir ventanas protegidas con malla para ampliar la circulación cruzada y priorizar sombra natural o artificial sobre la cubierta.',
            'Agua fresca accesible y control de la densidad de aves para reducir el estrés térmico nocturno.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'En instalaciones pequeñas conviene resistir la tentación de sellar una entrada de aire únicamente porque entra una ráfaga en un día de temporal. Si bloqueas temporalmente la pared más castigada, asegúrate de que el aire puede seguir entrando de forma suave y saliendo por la fachada protegida o bajo el alero opuesto. Sellar todas las aberturas para ganar un par de grados suele provocar condensación severa al amanecer.',
      },
      {
        type: 'heading2',
        id: 'errores-habituales-y-como-corregirlos',
        text: 'Errores habituales y cómo corregirlos',
      },
      {
        type: 'list',
        items: [
          'Sellar el gallinero entero en invierno: atrapa vapor y favorece escarcha y olores intensos. Solución: reabrir una franja permanente bajo el alero o en la parte alta de las paredes, por encima de las perchas.',
          'Colocar la percha demasiado cerca del techo: deja a las aves justo en el recorrido de salida del aire o cerca de la condensación metálica. Solución: bajar la barra de descanso o habilitar un respiradero en una cota superior y más alejada.',
          'Dejar bebederos dentro de un recinto pequeño y húmedo: aumenta el agua evaporada y el riesgo de derrames sobre la cama. Solución: elevar ligeramente el bebedero sobre una base drenante o ubicarlo en la zona exterior cubierta.',
          'Enfrentar dos ventanas bajas abiertas de noche: genera una corriente transversal directa sobre los dormideros. Solución: cerrar al anochecer la hoja inferior de barlovento o desviar el aire con un deflector por encima de la línea de descanso.',
          'Instalar fuentes de calor improvisadas en un espacio mal ventilado y con polvo: además de no resolver la humedad, incrementa el riesgo de incendio en presencia de paja o viruta seca.',
          'Olvidar la gestión de la cama: ninguna abertura compensa por sí sola una yacija saturada de agua y estiércol acumulado durante semanas.',
        ],
      },
      {
        type: 'heading2',
        id: 'comprobaciones-practicas-y-sus-limitaciones',
        text: 'Comprobaciones prácticas y limitaciones de la observación sin instrumentos',
      },
      {
        type: 'paragraph',
        text: 'Observar el gallinero a primera hora de la mañana —cuando las aves han pasado toda la noche dentro— aporta pistas útiles sobre si el intercambio de aire se queda corto: gotas de condensación o escarcha en las superficies interiores, madera oscurecida por humedad, cama apelmazada con rapidez o polvo persistente suspendido al abrir la puerta.',
      },
      {
        type: 'paragraph',
        text: 'Para detectar corrientes directas en un día ventoso puede resultar práctico suspender una tira ligera de papel fino o una cinta a la altura de las perchas durante unos minutos con las puertas cerradas como quedan de noche. Si se agita con fuerza de forma continua hacia el interior, existe un flujo directo que conviene desviar antes de la próxima noche fría.',
      },
      {
        type: 'callout',
        title: 'Limitación importante sobre el olfato y la calidad del aire',
        text: 'El olfato humano no sustituye una medición fiable. La nariz se habitúa rápidamente al olor de amoniaco al permanecer cerca del gallinero y, además, las personas presentan distinta sensibilidad individual. Si al abrir la puerta percibes olor picante o irritación en los ojos, el problema ya suele requerir una mejora inmediata de ventilación e higiene; pero la ausencia de olor fuerte tampoco garantiza por sí sola que la humedad relativa o la concentración de gases sean óptimas durante toda la noche.',
      },
      {
        type: 'paragraph',
        text: 'Cuando las dudas persisten o el recinto alberga un número elevado de aves, merece la pena pasar de la observación básica a mediciones objetivas. Un termo-higrómetro económico situado lejos del bebedero permite comparar la humedad relativa interior frente a la exterior a lo largo de varios días. En situaciones de irritación ocular repetida, síntomas respiratorios en el grupo o construcciones cerradas de mayor tamaño, conviene recurrir a medidores específicos de gases o pedir asesoramiento a un veterinario aviar o a un técnico agrícola cualificado.',
      },
      {
        type: 'heading2',
        id: 'sintesis-practica',
        text: 'Qué priorizar antes de hacer cualquier reforma',
      },
      {
        type: 'paragraph',
        text: 'Ventilar bien un gallinero consiste en mantener una salida elevada permanente y una entrada suave protegida del viento directo, apoyadas en una cama seca y un entorno bien drenado. Antes de abrir nuevos huecos o comprar equipos, observa dónde descansan las aves, comprueba por dónde entra la lluvia o el viento dominante y realiza ajustes progresivos de temporada en temporada. Si notas humedad persistente o molestias respiratorias en el lote, prioriza siempre verificar las condiciones con instrumentos adecuados y orientación veterinaria.',
      },
    ],
    sources: [],
  },

  // ── 021 · MENTE Y EMOCIONES (G1) ───────────────────────────────────────────
  {
    id: 'art-021',
    editorialId: '021',
    slug: 'diferencia-nerviosismo-estres-ansiedad',
    title: 'Diferencia entre nerviosismo puntual, estrés sostenido y ansiedad',
    seoTitle: 'Nerviosismo, estrés y ansiedad: diferencias claras | Victoria Maciass',
    seoDescription:
      'Guía divulgativa sobre las diferencias y solapamientos entre nerviosismo puntual, estrés sostenido y ansiedad, ejemplos cotidianos, autocuidado y cuándo pedir ayuda.',
    category: 'mente',
    publishedAt: '2026-12-30',
    status: 'published',
    coverImage: {
      src: '/images/blog/diferencia-nerviosismo-estres-ansiedad.jpg',
      alt: 'Mujer descansando con serenidad junto a una ventana luminosa en un salón cotidiano mientras sostiene una taza de cerámica',
      width: 1200,
      height: 670,
      caption:
        'Comprender qué tipo de tensión atravesamos ayuda a responder con más calma y decidir si conviene pedir apoyo profesional.',
    },
    intro:
      'En el día a día solemos mezclar las palabras nervios, estrés y ansiedad como si nombraran exactamente la misma experiencia. Sin embargo, distinguir entre una activación pasajera ante un reto concreto, la sobrecarga mantenida por una situación exigente y una preocupación persistente permite ajustar mejor cómo cuidarnos y reconocer cuándo un malestar merece atención profesional.',
    content: [
      {
        type: 'callout',
        title: 'Alcance informativo',
        text: 'Este artículo tiene carácter exclusivamente divulgativo. No constituye una herramienta de autodiagnóstico ni sustituye la valoración de un médico o de un profesional de la salud mental.',
      },
      {
        type: 'heading2',
        id: 'nerviosismo-ante-una-situacion-concreta',
        text: 'Qué caracteriza el nerviosismo ante una situación concreta',
      },
      {
        type: 'paragraph',
        text: 'El nerviosismo puntual es una respuesta habitual de activación ante un acontecimiento cercano y perfectamente identificable: hablar ante varias personas, acudir a una entrevista, esperar una noticia importante o afrontar un examen. El organismo libera energía adicional para concentrar la atención y prepararse para responder a ese reto.',
      },
      {
        type: 'paragraph',
        text: 'Lo que suele caracterizarlo es su vínculo temporal estrecho con la situación. Pueden aparecer inquietud estomacal, manos frías, aceleración pasajera del pulso o necesidad de repasar mentalmente los detalles antes de empezar. Una vez que el episodio termina, la activación tiende a descender progresivamente y la persona recupera su ritmo habitual sin que el malestar se quede instalado durante semanas.',
      },
      {
        type: 'heading2',
        id: 'que-es-el-estres-sostenido',
        text: 'Cómo se manifiesta el estrés sostenido y qué factores lo mantienen',
      },
      {
        type: 'paragraph',
        text: 'La Organización Mundial de la Salud (OMS) define el estrés como un estado de preocupación o tensión mental provocado por una situación difícil. Se trata de una reacción humana natural que nos empuja a atender exigencias y amenazas de la vida cotidiana; el problema aparece cuando esa presión no es un pico breve, sino una demanda que se prolonga sin márgenes suficientes de recuperación.',
      },
      {
        type: 'paragraph',
        text: 'Entre los factores externos que suelen sostener el estrés se encuentran las cargas laborales continuadas, la incertidumbre económica, los conflictos familiares persistentes, la falta de descanso acumulado o el cuidado prolongado de otra persona. A menudo el desgaste no se percibe de golpe, sino como una suma gradual de señales: irritabilidad más frecuente, dificultad para desconectar al terminar la jornada, tensión en hombros o mandíbula, cansancio que no mejora con una noche de sueño o sensación de ir siempre con el tiempo justo.',
      },
      {
        type: 'heading2',
        id: 'que-caracteriza-la-ansiedad',
        text: 'Qué caracteriza la ansiedad y cómo puede afectar al día a día',
      },
      {
        type: 'paragraph',
        text: 'Según explica el portal de salud pública MedlinePlus (National Library of Medicine), la ansiedad conlleva un sentimiento de miedo, temor o inquietud que, aunque puede surgir en respuesta al estrés, resulta problemática cuando persiste o resulta desproporcionada. A diferencia del nerviosismo frente a un reto inmediato, la ansiedad suele mirar hacia delante: anticipa posibles problemas difusos y puede mantenerse activa incluso cuando la situación externa ya se ha resuelto o no existe un peligro real en ese momento.',
      },
      {
        type: 'paragraph',
        text: 'Conviene mantener un matiz esencial: sentir ansiedad ocasionalmente forma parte de la vida humana y no equivale a tener un trastorno. El National Institute of Mental Health (NIMH) distingue esa inquietud pasajera de los trastornos de ansiedad (como el trastorno de ansiedad generalizada, el trastorno de pánico o la ansiedad social), en los que el miedo o la preocupación no remiten, tienden a empeorar con el tiempo y terminan interfiriendo en el trabajo, los estudios, el sueño o las relaciones.',
      },
      {
        type: 'heading2',
        id: 'comparacion-y-coincidencias',
        text: 'Diferencias, solapamientos y ejemplos cotidianos',
      },
      {
        type: 'paragraph',
        text: 'En la práctica real estas tres experiencias no siempre aparecen separadas en compartimentos estancos. Una etapa prolongada de estrés puede desencadenar preocupación anticipatoria; del mismo modo, alguien que atraviesa un periodo de ansiedad puede notar con más intensidad los nervios antes de una tarea concreta. Por eso ningún síntoma aislado sirve por sí solo para establecer una frontera rígida ni para diagnosticarse.',
      },
      {
        type: 'table',
        caption: 'Orientación comparativa general (no diagnóstica)',
        headers: [
          'Aspecto',
          'Nerviosismo puntual',
          'Estrés sostenido',
          'Ansiedad persistente',
        ],
        rows: [
          [
            'Desencadenante habitual',
            'Reto o acontecimiento concreto e inmediato.',
            'Demanda o presión externa mantenida en el tiempo.',
            'Anticipación o preocupación interna que puede seguir sin un factor externo claro.',
          ],
          [
            'Evolución temporal',
            'Breve; cede al concluir la situación.',
            'Continúa mientras dura la carga o falta descanso.',
            'Se prolonga semanas o meses y cuesta desactivarla.',
          ],
          [
            'Foco de la mente',
            'El momento concreto que toca afrontar.',
            'Las tareas, problemas o exigencias acumuladas.',
            'Escenarios futuros, dudas constantes o temor a que ocurra algo malo.',
          ],
          [
            'Ejemplo cotidiano',
            'Inquietud antes de una presentación que desaparece al terminar de hablar.',
            'Meses de sobrecarga laboral con agotamiento, irritabilidad y sueño ligero.',
            'Preocupación diaria difícil de frenar incluso durante fines de semana tranquilos, acompañada de evitación.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'También comparten muchas manifestaciones corporales: palpitaciones, opresión ligera, sudoración, molestias digestivas, tensión muscular, insomnio o dificultad para concentrarse. Que el cuerpo reaccione de manera parecida en situaciones distintas explica por qué conviene mirar siempre el contexto completo —duración, impacto real y posibilidad de recuperación— y no guiarse únicamente por una sensación puntual.',
      },
      {
        type: 'heading3',
        id: 'como-se-ven-en-situaciones-reales',
        text: 'Cómo se diferencian en dos escenas cotidianas',
      },
      {
        type: 'paragraph',
        text: 'Imagina dos personas que llevan una semana durmiendo mal y notando tensión en la nuca. En el primer caso, acaba de cerrarse un trimestre muy exigente en el trabajo con horas extra y un imprevisto familiar: cuando por fin termina la entrega y descansa dos días seguidos, la tensión cede y el sueño mejora progresivamente. En el segundo caso, las tareas habituales están bajo control y no existe una urgencia inmediata, pero la mente salta continuamente hacia posibles errores futuros, cuesta conciliar el sueño aunque haya tranquilidad y aparecen dudas repetidas sobre actividades cotidianas. Aunque las molestias físicas sean parecidas, el contexto y la evolución apuntan a dinámicas distintas que merecen respuestas diferentes.',
      },
      {
        type: 'heading3',
        id: 'por-que-importa-evitar-etiquetas-precipitadas',
        text: 'Por qué conviene evitar etiquetas precipitadas',
      },
      {
        type: 'paragraph',
        text: 'Etiquetar cualquier periodo incómodo como un trastorno puede aumentar innecesariamente el temor a las propias sensaciones corporales; en el extremo opuesto, normalizar durante meses un desgaste intenso bajo la idea de «son solo nervios» puede retrasar el acceso a una ayuda que aliviaría mucho el día a día. Observar con serenidad durante cuánto tiempo ocurre y cuánto interfiere en el descanso o en las actividades diarias resulta más útil que buscar un nombre definitivo por cuenta propia.',
      },
      {
        type: 'heading2',
        id: 'factores-que-intensifican-el-malestar',
        text: 'Factores que pueden intensificar el malestar',
      },
      {
        type: 'paragraph',
        text: 'Independientemente de si predomina la presión externa o la preocupación interna, ciertos hábitos cotidianos amplifican la sensación de alerta y dificultan que el organismo recupere calma:',
      },
      {
        type: 'list',
        items: [
          'Privación continuada de sueño: dormir poco reduce el margen de tolerancia emocional y mantiene más elevada la sensibilidad ante contratiempos menores.',
          'Consumo elevado de estimulantes: dosis altas de cafeína o bebidas energéticas pueden potenciar la inquietud física y las palpitaciones.',
          'Aislamiento y falta de apoyo: sostener problemas complejos en silencio suele favorecer la rumiación y la sensación de falta de salida.',
          'Hiperconexión informativa y falta de pausas: pasar de una obligación o pantalla a otra sin pequeños cortes impide que el sistema de alerta baje de intensidad.',
          'Autoexigencia rígida: intentar rendir al máximo en periodos de desgaste suele añadir culpa al cansancio ya existente.',
        ],
      },
      {
        type: 'heading2',
        id: 'estrategias-de-autocuidado-con-fundamento',
        text: 'Estrategias generales de autocuidado con respaldo institucional',
      },
      {
        type: 'paragraph',
        text: 'El autocuidado no sustituye la psicoterapia ni el tratamiento médico cuando estos resultan necesarios, pero constituye una base útil para regular la tensión diaria y apoyar la recuperación. Tanto la guía ilustrada de la OMS Doing What Matters in Times of Stress como las orientaciones de NIMH sobre cuidado de la salud mental destacan prácticas sencillas y repetibles:',
      },
      {
        type: 'list',
        items: [
          'Anclarse en el presente (grounding): cuando la mente salta hacia escenarios futuros, redirigir la atención a sensaciones físicas concretas —el apoyo de los pies, los sonidos del entorno o una respiración lenta— ayuda a interrumpir la escalada momentánea.',
          'Tomar distancia de pensamientos intrusivos: observar una preocupación como un pensamiento que pasa («estoy teniendo la idea de que…») en lugar de tratarla automáticamente como una certeza reduce su poder para arrastrar la conducta.',
          'Proteger pilares básicos: horarios regulares de sueño, alimentación equilibrada, moderación con la cafeína y movimiento físico habitual en la medida de las posibilidades de cada persona.',
          [
            'Mantener rutinas pequeñas y asumibles: en épocas difíciles funciona mejor sostener gestos mínimos constantes que imponerse grandes cambios de golpe, como explicamos al abordar ',
            {
              text: 'por qué decaen los hábitos y cómo rediseñar el listón',
              href: '/blog/crecimiento/abandonar-habito-tercera-semana',
              kind: 'internal',
            },
            '.',
          ],
          'Apoyo social y límites realistas: hablar con personas de confianza y priorizar tareas según lo que realmente depende de uno en cada momento.',
        ],
      },
      {
        type: 'heading2',
        id: 'cuando-pedir-ayuda-profesional',
        text: 'Cuándo conviene pedir ayuda profesional y qué señales requieren atención',
      },
      {
        type: 'paragraph',
        text: 'No hace falta esperar a sentirse completamente desbordado ni encajar en una etiqueta clínica para consultar. Acudir al médico de atención primaria o a un psicólogo permite valorar el conjunto de síntomas, descartar causas físicas (como alteraciones tiroideas, anemia o efectos de medicamentos) y acordar el apoyo adecuado.',
      },
      {
        type: 'list',
        items: [
          'El malestar, la tensión o la preocupación persisten durante semanas sin ceder tras descansar o resolverse el problema inicial.',
          'El sueño, la alimentación o la concentración se deterioran de forma continuada.',
          'Comienzas a evitar lugares, conversaciones, trayectos o responsabilidades por miedo a sentir malestar.',
          'Aparecen episodios intensos y repetidos de falta de aire, palpitaciones, mareos o sensación de pérdida de control.',
          'Sientes un agotamiento emocional creciente o pérdida de interés en actividades que antes resultaban gratificantes.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Ante síntomas físicos intensos o repentinos —como dolor opresivo en el pecho o dificultad respiratoria marcada— debe buscarse atención médica urgente para descartar una emergencia física. Si en algún momento surgen pensamientos de desesperanza intensa o de autolesión, es prioritario contactar de inmediato con los servicios de emergencia o las líneas de ayuda en crisis disponibles en tu país.',
      },
      {
        type: 'paragraph',
        text: 'Si deseas ampliar la lectura sobre comprensión emocional y manejo cotidiano de la ansiedad desde un enfoque divulgativo, en el catálogo está disponible ',
        segments: [
          'Si deseas ampliar la lectura sobre comprensión emocional y manejo cotidiano de la ansiedad desde un enfoque divulgativo, en el catálogo está disponible ',
          {
            text: 'Una Vida sin Ansiedad ni Ataques de Pánico',
            href: '/ansiedad-vida',
            kind: 'internal',
          },
          '.',
        ],
      },
      {
        type: 'heading2',
        id: 'reflexion-final',
        text: 'Mirar el contexto antes de ponerse una etiqueta',
      },
      {
        type: 'paragraph',
        text: 'Poner palabras precisas a lo que sentimos no busca encerrar a nadie en una categoría rígida, sino facilitar decisiones proporcionadas: descansar y descargar peso cuando predomina el estrés, prepararse y dejar pasar la ola en un nerviosismo puntual o pedir acompañamiento especializado cuando la preocupación se vuelve persistente y recorta la vida diaria. Escuchar la duración y el impacto real del malestar es el punto de partida más sensato.',
      },
    ],
    sources: [],
  },
];
