import type { BlogArticle } from '../../types/blog';

export const BATCH_1_PART_C: BlogArticle[] = [
  // ── 081 · COCINA Y RECETAS (G1) ────────────────────────────────────────────
  {
    id: 'art-081',
    editorialId: '081',
    slug: 'organizar-despensa-semanal-rapida',
    title: 'Cómo organizar la despensa semanal para cocinar más rápido entre semana',
    seoTitle: 'Cómo organizar la despensa semanal | Victoria Maciass',
    seoDescription:
      'Guía práctica para ordenar la despensa, planificar compras, rotar productos, separar despensa, nevera y congelador, y aplicar normas seguras de conservación.',
    category: 'cocina',
    publishedAt: '2026-12-30',
    status: 'published',
    coverImage: {
      src: '/images/blog/organizar-despensa-semanal-rapida.jpg',
      alt: 'Despensa doméstica de madera organizada con tarros transparentes de pasta, arroz, legumbres y avena, latas alineadas y botellas de aceite sin alimentos perecederos fuera del frío',
      width: 1200,
      height: 670,
      caption:
        'Mantener visibles los productos secos y las conservas acelera la preparación de comidas y evita compras duplicadas.',
    },
    intro:
      'El tiempo que se pierde cocinando entre semana rara vez se debe a la técnica culinaria. Casi siempre se esfuma buscando qué hay en tres armarios distintos, comprando un paquete de arroz cuando ya quedaban dos al fondo o improvisando la cena a última hora porque faltan ingredientes frescos. Organizar la despensa por función y frecuencia de uso —separando con rigor las decisiones organizativas de las normas de seguridad alimentaria— agiliza las comidas cotidianas y reduce el desperdicio.',
    content: [
      {
        type: 'callout',
        title: 'Organización doméstica frente a seguridad alimentaria',
        text: 'El orden en armarios y estanterías mejora la visibilidad y el ahorro de tiempo, pero no sustituye las normas sanitarias de temperatura, higiene ni inspección de envases. A lo largo de esta guía se diferencian claramente ambos planos.',
      },
      {
        type: 'heading2',
        id: 'revision-inicial-de-lo-que-ya-existe',
        text: 'Revisión inicial de lo que ya existe',
      },
      {
        type: 'paragraph',
        text: 'Antes de comprar cestos, tarros o llenar la lista de la semana, conviene partir de un inventario rápido de lo que ya tienes en casa. Vaciar una balda cada vez —no toda la cocina entera a la vez— permite ver qué se usa realmente, qué se ha quedado olvidado y qué formatos ocupan espacio sin resolver comidas.',
      },
      {
        type: 'list',
        items: [
          'Separar los productos abiertos de los cerrados: los paquetes empezados deben pasar siempre a la zona prioritaria de consumo o guardarse en recipientes con cierre hermético para protegerlos de humedad e insectos.',
          'Revisar el estado físico de los envases: siguiendo las pautas de MedlinePlus (Food Safety), descarta cualquier lata abombada, tarros con grietas o tapas flojas y comprueba siempre las fechas indicadas en el envase.',
          'Detectar duplicados habituales: suelen acumularse paquetes de pasta corta, tomate triturado, arroz o botes de especias comprados «por si acaso».',
          'Retirar ingredientes que no encajan con tu cocina real: si una harina especial lleva meses intacta, planifica una preparación concreta o libérala del espacio frontal.',
        ],
      },
      {
        type: 'heading2',
        id: 'organizacion-por-categorias-y-frecuencia',
        text: 'Organización por categorías y frecuencia de uso',
      },
      {
        type: 'paragraph',
        text: 'Una despensa pensada para cocinar rápido funciona mejor cuando los alimentos se agrupan por el papel que cumplen en una comida, en lugar de ordenarse solo por tamaño de envase. Además, la altura de las baldas importa: los productos que utilizas entre lunes y viernes deben quedar a la altura de los ojos o de las manos sin necesidad de retirar otros botes para alcanzarlos.',
      },
      {
        type: 'heading3',
        id: 'distribucion-de-secos-y-conservas',
        text: 'Cómo repartir productos secos y conservas',
      },
      {
        type: 'list',
        items: [
          'Zona de acceso rápido (baldas centrales): arroz, pasta, legumbres cocidas en bote, tomate triturado, conservas de pescado, aceite de oliva y condimentos básicos que intervienen en casi cualquier cena rápida.',
          'Zona media-alta (uso semanal o quincenal): legumbres secas, harinas, cuscús, avena, frutos secos cerrados, caldos de reserva y salsas poco frecuentes.',
          'Zona inferior (mayor peso o reposición): paquetes de reserva sin abrir, botellas de agua o leche UHT cerrada y envases grandes, apoyados sobre una superficie seca y limpia lejos de calor directo.',
          'Alineación de conservas: colocar cada tipo en fila única o en un organizador escalonado evita apilar latas distintas y permite contar cuántas quedan de un solo vistazo.',
        ],
      },
      {
        type: 'heading2',
        id: 'rotacion-y-fechas-de-consumo',
        text: 'Rotación de productos y fechas de consumo',
      },
      {
        type: 'paragraph',
        text: 'El principio organizativo más eficaz para evitar desperdicio es sencillo: lo primero que entra o vence antes debe salir primero. Cuando regresas de la compra, coloca los paquetes recién adquiridos detrás de los antiguos y adelanta al frente cualquier producto ya abierto.',
      },
      {
        type: 'paragraph',
        text: 'Para los productos secos trasvasados a tarros de cristal —donde desaparece la caja original— resulta práctico anotar en una pequeña etiqueta extraíble o con rotulador borrable el tipo de alimento y la fecha orientativa del envase original. Así evitas mezclar un arroz antiguo con uno nuevo y mantienes control claro al revisar la estantería.',
      },
      {
        type: 'heading2',
        id: 'diferencias-despensa-nevera-congelador',
        text: 'Diferencias entre despensa, refrigerador y congelador',
      },
      {
        type: 'paragraph',
        text: 'Organizar bien implica también no confundir qué alimentos pertenecen a cada entorno. Dejar productos perecederos fuera del frío o amontonar comida en exceso dentro de la nevera dificulta tanto la agilidad al cocinar como la conservación segura.',
      },
      {
        type: 'table',
        caption: 'Reparto práctico y criterios de seguridad según la zona de almacenamiento',
        headers: [
          'Zona',
          'Qué guardar',
          'Criterio de orden',
          'Nota de seguridad alimentaria',
        ],
        rows: [
          [
            'Despensa seca (ambiente fresco y seco)',
            'Arroz, pasta, legumbres secas, harinas, cereales, aceites y conservas comerciales cerradas.',
            'Agrupar por función y colocar delante lo abierto o más próximo a su fecha.',
            'Alejar de fuentes de calor y humedad; comprobar integridad de latas y tapas antes de abrir.',
          ],
          [
            'Refrigerador (frío)',
            'Carnes y pescados crudos, lácteos, huevos, verduras y frutas perecederas, sobras y botes ya abiertos.',
            'Reservar una balda visible para alimentos de «uso prioritario» y evitar sobrecargar para que circule el aire.',
            'Mantener separado lo crudo de lo listo para comer; refrigerar perecederos sin demora tras la compra o cocción.',
          ],
          [
            'Congelador',
            'Raciones cocinadas, pan en rebanadas, verduras limpias congeladas, legumbres cocidas y cortes de carne o pescado.',
            'Guardar en porciones planas y etiquetadas con contenido y fecha para descongelar solo lo necesario.',
            'Permite ampliar la vida de muchos básicos sin perder seguridad siempre que se mantenga la cadena de frío y se etiquete correctamente.',
          ],
        ],
      },
      {
        type: 'heading2',
        id: 'conservacion-segura-de-alimentos',
        text: 'Normas básicas de conservación segura de alimentos',
      },
      {
        type: 'paragraph',
        text: 'Cuando la organización pasa del armario a los alimentos perecederos, los restos cocinados o las conservas, rigen los criterios de seguridad alimentaria. El manual Five Keys to Safer Food de la Organización Mundial de la Salud (OMS) resume las claves domésticas esenciales: mantener la limpieza, separar alimentos crudos y cocinados, cocinar completamente, conservar los alimentos a temperaturas seguras y utilizar agua y materias primas seguras.',
      },
      {
        type: 'list',
        items: [
          'Separación en la nevera: colocar carnes y pescados crudos en la parte baja y en recipientes cerrados o sobre bandeja, para impedir que sus jugos caigan sobre verduras, lácteos o comidas ya listas para consumir.',
          'Refrigeración oportuna: guardar los alimentos frescos y los restos cocinados cuanto antes; dividir los guisos calientes en recipientes poco profundos facilita que pierdan temperatura de manera más homogénea.',
          'Conservas comerciales abiertas: una vez abierta una lata, transferir cualquier sobrante a un recipiente limpio con tapa y guardarlo en el refrigerador con fecha, en lugar de dejarlo en la lata abierta.',
          'Precaución especial con conservas caseras: la Agencia Española de Seguridad Alimentaria y Nutrición (AESAN) advierte del riesgo de botulismo en conservas caseras mal esterilizadas y recuerda un dato decisivo: la presencia de toxinas botulínicas en una conserva no altera el olor, el sabor ni el color del alimento. Por tanto, nunca deben probarse envases sospechosos ni saltarse los tratamientos térmicos y medidas de higiene exigibles.',
          'Ante la duda, desechar: tanto los organismos sanitarios como las guías de seguridad insisten en que el aspecto o el olor por sí solos no garantizan que una sobra o conserva siga siendo segura.',
        ],
      },
      {
        type: 'heading2',
        id: 'ingredientes-versatiles-y-planificacion',
        text: 'Ingredientes versátiles y planificación de comidas y compras',
      },
      {
        type: 'paragraph',
        text: 'Una despensa ágil no busca acumular decenas de productos exóticos de un solo uso, sino reunir una base pequeña y flexible que permita combinar platos distintos sin salir a comprar cada tarde. Cuatro familias cubren la mayoría de las cenas cotidianas:',
      },
      {
        type: 'list',
        items: [
          'Proteínas de reserva: garbanzos, lentejas y alubias cocidas en tarro, junto con latas de atún, sardinas o caballa.',
          'Hidratos rápidos: arroz, pasta corta, cuscús, avena y rebanadas de pan en el congelador.',
          'Bases de sabor: tomate triturado natural, pimiento asado en bote, cebolla y ajo secos en lugar fresco y ventilado, aceite de oliva, vinagre y unos pocos condimentos de uso diario.',
          'Vegetales de apoyo: hortalizas firmes de nevera (zanahoria, calabacín, repollo) y bolsas de verduras congeladas limpias (espinacas, brócoli, judías o guisantes).',
        ],
      },
      {
        type: 'paragraph',
        text: 'Para planificar sin rigidez, suele funcionar elegir primero tres o cuatro comidas principales de la semana partiendo de lo que ya necesita salida (por ejemplo, una verdura que empieza a madurar o un bote empezado), y anotar en la lista de la compra únicamente los ingredientes que faltan para completarlas. Si buscas ampliar combinaciones cotidianas con este mismo enfoque práctico, puedes explorar ',
        segments: [
          'Para planificar sin rigidez, suele funcionar elegir primero tres o cuatro comidas principales de la semana partiendo de lo que ya necesita salida (por ejemplo, una verdura que empieza a madurar o un bote empezado), y anotar en la lista de la compra únicamente los ingredientes que faltan para completarlas. Si buscas ampliar combinaciones cotidianas con este mismo enfoque práctico, puedes explorar ',
          {
            text: 'Recetas Variadas Deliciosas',
            href: '/recetas-variadas',
            kind: 'internal',
          },
          ' en el catálogo de cocina.',
        ],
      },
      {
        type: 'heading2',
        id: 'ejemplo-practico-semanal',
        text: 'Ejemplo práctico de organización semanal entre lunes y viernes',
      },
      {
        type: 'paragraph',
        text: 'Un esquema sencillo muestra cómo el mismo fondo de despensa resuelve distintas cenas sin preparar platos complejos ni repetir siempre lo mismo:',
      },
      {
        type: 'table',
        caption: 'Ejemplo orientativo de uso escalonado de frescos y despensa',
        headers: [
          'Día',
          'Base del plato',
          'Qué prioridad resuelve',
        ],
        rows: [
          [
            'Lunes',
            'Salteado de verduras frescas más delicadas con arroz de la despensa y proteína rápida.',
            'Dar salida inmediata a los frescos que pierden textura antes.',
          ],
          [
            'Martes',
            'Pasta corta con tomate triturado en bote, pimiento asado y conserva de pescado.',
            'Cena rápida de 20 minutos usando únicamente balda central.',
          ],
          [
            'Miércoles',
            'Salteado o estofado rápido de garbanzos o lentejas de tarro con espinacas congeladas y especias.',
            'Recurso de mitad de semana sin pelar ni picar en exceso.',
          ],
          [
            'Jueves',
            'Crema o revuelto con las hortalizas más firmes de la nevera y pan del congelador.',
            'Vaciar la bandeja de «uso prioritario» antes del viernes.',
          ],
          [
            'Viernes',
            'Cuscús o arroz con restos del refrigerador que estén en buen plazo y una ensalada sencilla.',
            'Reducir desperdicio y dejar la nevera más despejada para la compra.',
          ],
        ],
      },
      {
        type: 'heading2',
        id: 'errores-frecuentes-y-mantenimiento',
        text: 'Errores frecuentes y una revisión mínima de cinco minutos',
      },
      {
        type: 'list',
        items: [
          'Comprar organizadores antes de depurar: sin saber qué categorías manejas, los cestos solo esconden desorden detrás de paredes opacas.',
          'Almacenar botes altos delante de los pequeños: hace invisibles especias, latas y sobres hasta que caducan.',
          'Reponer desde el supermercado sin mirar el móvil ni el armario: es la causa principal de acumular duplicados.',
          [
            'Intentar mantener el orden con limpiezas largas de fin de semana: resulta mucho más sostenible aplicar una pequeña rutina fija —similar al enfoque de ',
            {
              text: 'versión mínima diaria de un hábito',
              href: '/blog/crecimiento/abandonar-habito-tercera-semana',
              kind: 'internal',
            },
            '— de cinco minutos antes de hacer la lista semanal: retirar envases vencidos, adelantar lo abierto, agrupar en una cesta los frescos prioritarios y anotar solo los básicos agotados.',
          ],
        ],
      },
      {
        type: 'heading2',
        id: 'resumen-practico',
        text: 'Visibilidad primero, seguridad siempre',
      },
      {
        type: 'paragraph',
        text: 'Organizar la despensa semanal no exige una reforma estética ni decenas de tarros iguales. Basta distinguir las zonas de almacenamiento según necesiten o no refrigeración, colocar a la vista los básicos combinables, rotar lo antiguo hacia delante y revisar cinco minutos cada semana antes de comprar. Cuando la despensa trabaja a tu favor —respaldada siempre por prácticas seguras de higiene y conservación—, improvisar entre semana deja de consumir tiempo y comida.',
      },
    ],
    sources: [],
  },

  // ── 101 · MANOS Y MISTERIO (G1) ────────────────────────────────────────────
  {
    id: 'art-101',
    editorialId: '101',
    slug: 'efecto-tunel-velas-caseras-prevenir',
    title: 'Efecto túnel en velas caseras: por qué ocurre y cómo prevenirlo',
    seoTitle: 'Efecto túnel en velas caseras: causas y prevención | Victoria Maciass',
    seoDescription:
      'Por qué se forma el efecto túnel en velas artesanales, cómo influyen cera, diámetro, mecha y primer encendido, cómo hacer pruebas seguras y qué evitar.',
    category: 'manos',
    publishedAt: '2026-12-30',
    status: 'published',
    coverImage: {
      src: '/images/blog/efecto-tunel-velas-caseras-prevenir.jpg',
      alt: 'Vela artesanal encendida dentro de un recipiente de vidrio transparente intacto sobre una base de piedra en una mesa despejada, mostrando una piscina de cera uniforme hasta los bordes',
      width: 1200,
      height: 670,
      caption:
        'Un quemado equilibrado forma una piscina líquida uniforme hasta el borde del recipiente con una llama centrada y estable.',
    },
    intro:
      'Cuando una vela en recipiente se consume formando un pozo estrecho en el centro y deja un anillo grueso de cera intacta en las paredes, aparece el llamado efecto túnel. Además de desperdiciar buena parte de la cera y debilitar la proyección del aroma, puede acabar ahogando la mecha antes de tiempo. Corregir este fallo en origen requiere comprender cómo interactúan la cera, la mecha, el recipiente, la formulación y los primeros encendidos, priorizando siempre la seguridad frente al fuego.',
    content: [
      {
        type: 'heading2',
        id: 'que-es-el-efecto-tunel',
        text: 'Qué es el efecto túnel y cómo identificarlo',
      },
      {
        type: 'paragraph',
        text: 'El efecto túnel ocurre cuando el calor generado por la llama no logra fundir la superficie completa del vaso y excava un canal vertical alrededor de la mecha. Según documenta la guía técnica de CandleScience sobre efecto túnel, conviene diferenciar un ligero anillo temporal —que a veces se reduce en sesiones posteriores cuando la llama desciende un poco dentro del vaso y conserva más calor— de un túnel persistente en el que la pared de cera sigue engrosándose ciclo tras ciclo.',
      },
      {
        type: 'paragraph',
        text: 'Un síntoma habitual que acompaña al túnel severo es una llama cada vez más pequeña, inclinada o débil por falta de oxígeno y exceso de cera fundida acumulada en el fondo del hueco. Si no se corrige la causa en nuevos lotes, la vela puede apagarse sola quedando todavía buena parte de la cera pegada a los lados.',
      },
      {
        type: 'heading2',
        id: 'relacion-diametro-mecha-cera',
        text: 'Relación entre diámetro del recipiente, mecha y tipo de cera',
      },
      {
        type: 'paragraph',
        text: 'En la elaboración artesanal no existen tablas universales de mechas válidas para cualquier cera ni cualquier envase. La recomendación de diámetro interior sirve únicamente como punto de partida para iniciar pruebas, porque dos velas de idéntico tamaño pueden comportarse de forma completamente distinta según la combinación de materiales.',
      },
      {
        type: 'list',
        items: [
          'Tipo de cera: las ceras vegetales (como soja o coco), la parafina, la cera de abeja y sus mezclas poseen puntos de fusión, densidades y comportamientos capilares diferentes. Una cera de fusión más alta o más viscosa exige una llama capaz de sostener mayor calor radial.',
          'Serie y calibre de la mecha: la trenza, el grosor y el núcleo determinan la velocidad a la que la mecha absorbe la cera líquida y el tamaño de la llama. Dos marcas o series distintas con numeración parecida no son intercambiables sin probarlas.',
          'Geometría y material del recipiente: el diámetro interior manda, pero también influyen el grosor del vidrio o la cerámica, la altura y si la boca se estrecha (reteniendo más calor) o se abre hacia arriba (disipándolo antes).',
          'Vasos muy anchos: a partir de ciertos diámetros, una sola mecha suficientemente potente para llegar a las paredes podría generar una llama excesivamente alta o hollín; en esos casos se evalúa el uso de dos o más mechas bien centradas mediante pruebas reales.',
        ],
      },
      {
        type: 'paragraph',
        text: 'La guía de selección de mechas de CandleScience (Wick Guide) insiste precisamente en tratar cualquier recomendación inicial como un punto de partida orientativo: cuando la mecha queda corta de potencia tras una prueba completa, el ajuste técnico consiste en probar uno o dos calibres superiores dentro de la misma serie, nunca en copiar ciegamente el calibre usado en otra fórmula.',
      },
      {
        type: 'heading2',
        id: 'formulacion-y-primer-encendido',
        text: 'Influencia de la formulación y del primer encendido',
      },
      {
        type: 'paragraph',
        text: 'Aun con un buen envase, dos factores adicionales explican buena parte de los túneles:',
      },
      {
        type: 'heading3',
        id: 'carga-de-fragancia-y-colorantes',
        text: 'Fragancias, colorantes y tiempo de curado',
      },
      {
        type: 'paragraph',
        text: 'Las esencias aromáticas densas, determinados aceites y los colorantes concentrados modifican la combustión y pueden entorpecer parcialmente el ascenso de la cera por la mecha (efecto de obstrucción o menor tiraje). Al cambiar de aroma o subir la proporción de colorante dentro de un mismo vaso, la mecha que funcionaba en una vela neutra puede quedarse ligeramente corta. También conviene respetar el tiempo de curado recomendado por el fabricante de la cera antes de realizar la prueba definitiva.',
      },
      {
        type: 'heading3',
        id: 'memoria-de-fundido-y-entorno',
        text: 'El primer encendido y las corrientes de aire',
      },
      {
        type: 'paragraph',
        text: 'Al encender una vela por primera vez, la zona líquida que logra abrirse antes de apagarla suele condicionar el diámetro de las siguientes sesiones (lo que suele llamarse memoria de fundido). Si se apaga tras veinte minutos en un vaso ancho, es probable que la siguiente combustión siga bajando por ese mismo pozo estrecho. Además, las corrientes de aire procedentes de ventanas abiertas, ventiladores o salidas de aire desvían la llama, enfrían un lateral del recipiente y provocan un consumo asimétrico o con hollín.',
      },
      {
        type: 'heading2',
        id: 'errores-de-fabricacion-y-uso',
        text: 'Errores habituales de fabricación y de uso',
      },
      {
        type: 'list',
        items: [
          'Elegir la mecha por estética o por disponibilidad en lugar de ajustarla a la fórmula y al diámetro exacto.',
          'Desplazar o no centrar correctamente la mecha: provoca una pared gruesa en el lado opuesto y puede sobrecalentar el cristal en el lado más cercano.',
          'No recortar la mecha antes de cada encendido o, al contrario, cortarla demasiado al ras en una cera densa donde le cuesta sostener la llama.',
          'Apagar siempre la vela antes de darle tiempo suficiente para acercar la cera fundida al borde.',
          'Probar velas frente a ventanas abiertas o bajo ventiladores de techo, distorsionando tanto la prueba como el uso cotidiano.',
          'Lanzar un lote completo de regalos o unidades sin haber quemado primero una unidad de prueba de principio a fin.',
        ],
      },
      {
        type: 'heading2',
        id: 'como-probar-y-registrar-mechas',
        text: 'Cómo elegir, probar mechas y registrar los resultados',
      },
      {
        type: 'paragraph',
        text: 'La única forma fiable de evitar el túnel —y a la vez evitar una mecha excesivamente grande que caliente en exceso el recipiente— es ejecutar una prueba de quemado controlada. La guía How To Conduct a Basic Burn Test de CandleScience recomienda preparar una vela terminada y curada, utilizar regla y tijeras, realizar sesiones vigiladas y documentar cada ciclo con notas y fotografías. El objetivo no es solo ver si desaparece el túnel en la primera hora, sino comprobar el comportamiento en distintas alturas del vaso (al inicio, a mitad y al final).',
      },
      {
        type: 'table',
        caption: 'Ficha práctica de registro para una prueba de quemado segura',
        headers: [
          'Dato a registrar',
          'Qué observar en cada sesión',
          'Para qué sirve',
        ],
        rows: [
          [
            'Identificación de fórmula',
            'Tipo de cera, lote, porcentaje de fragancia, colorante, diámetro interior y serie/calibre de mecha.',
            'Reproducir exactamente la combinación ganadora y detectar qué cambio alteró el resultado.',
          ],
          [
            'Preparación previa',
            'Mecha recortada a una longitud uniforme y estado inicial de la superficie.',
            'Comparar pruebas en igualdad de condiciones sin atribuir a la mecha fallos de mantenimiento.',
          ],
          [
            'Piscina de fundido',
            'Si alcanza las paredes del envase y la profundidad aproximada al cierre de la sesión (sin pasar el límite seguro).',
            'Distinguir una mecha ligeramente corta de una sobrepotente.',
          ],
          [
            'Llama y hollín',
            'Altura estable, parpadeo, humo visible o acumulación excesiva de carbono en la punta.',
            'Confirmar que subir el calibre para evitar el túnel no ha comprometido la seguridad ni la limpieza.',
          ],
          [
            'Temperatura del recipiente',
            'Comportamiento térmico exterior del vaso y ausencia de grietas o deformaciones.',
            'Descartar mechas demasiado grandes antes de producir varias unidades.',
          ],
        ],
      },
      {
        type: 'heading2',
        id: 'que-hacer-si-ya-hay-tunel',
        text: 'Qué hacer ante una vela que ya presenta túnel y límites domésticos',
      },
      {
        type: 'paragraph',
        text: 'Si una vela terminada ya muestra un túnel marcado, es importante diferenciar qué ajustes son prudentes y qué trucos populares conviene descartar por completo:',
      },
      {
        type: 'table',
        caption: 'Actuación segura frente a prácticas desaconsejadas en velas con túnel',
        headers: [
          'Escenario',
          'Opción prudente',
          'Qué evitar',
        ],
        rows: [
          [
            'Borde leve (poca pared lateral)',
            'En un espacio sin corrientes, realizar una sesión normal vigilada respetando el tiempo máximo recomendado por el fabricante para ver si se nivela.',
            'Dejarla arder sin vigilancia o durante muchas horas seguidas intentando derretir los bordes a la fuerza.',
          ],
          [
            'Anillo grueso de cera fría',
            'Con la vela apagada y completamente fría, retirar con cuidado el exceso lateral usando una cuchara o espátula limpia hasta despejar la zona de la mecha. La cera retirada puede aprovecharse refundiéndola correctamente en otro uso.',
            'Encender velas adicionales encima, emplear sopletes o llamas sueltas cerca del vidrio o cubrir la boca con papel de aluminio sin control térmico.',
          ],
          [
            'Túnel muy profundo con mecha ahogada',
            'Retirar y reaprovechar la cera limpia y no forzar la combustión en un envase cuyo calor ya no es predecible.',
            'Meter el vaso con cera en el horno o microondas improvisando un recalentamiento que puede agrietar o estallar el recipiente o provocar quemaduras.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Las soluciones domésticas tienen un límite claro: si el problema original es una mecha claramente subdimensionada para esa cera y diámetro, recortar el borde una vez alivia la superficie temporalmente, pero el túnel volverá a formarse mientras no se corrija la combinación de materiales en una nueva elaboración.',
      },
      {
        type: 'heading2',
        id: 'seguridad-fabricacion-y-uso',
        text: 'Seguridad durante la fabricación y el uso cotidiano',
      },
      {
        type: 'callout',
        title: 'Precauciones esenciales frente a incendios y quemaduras',
        text: 'La cera es un material combustible y los recipientes de vidrio pueden romperse si se someten a choque térmico o sobrecalentamiento. No utilices procedimientos improvisados de recalentamiento, no dejes nunca una vela encendida sin supervisión y mantenla siempre sobre una superficie plana, resistente al calor y alejada de cortinas, muebles, corrientes de aire, niños y mascotas.',
      },
      {
        type: 'paragraph',
        text: 'En materia de componentes y normativa de seguridad, la U.S. Consumer Product Safety Commission (CPSC) establece requisitos estrictos para evitar riesgos en velas: por ejemplo, las mechas con núcleo metálico no pueden contener plomo por encima del 0,06 % en peso (norma 16 CFR § 1500.17(a)(13)). Por eso conviene adquirir mechas, ceras y recipientes específicamente diseñados para velas a proveedores técnicos que faciliten sus fichas y recomendaciones de uso.',
      },
      {
        type: 'paragraph',
        text: 'Cuando regales o utilices una vela terminada, añade unas pautas sencillas de cuidado: recortar la mecha antes de cada encendido, situar el vaso en una zona libre de corrientes, respetar sesiones limitadas de combustión y dejar de encenderla cuando reste poca cera en el fondo para evitar el sobrecalentamiento de la base del envase. Si quieres profundizar en el proceso completo de creación artesanal de velas y aromas, puedes consultar ',
        segments: [
          'Cuando regales o utilices una vela terminada, añade unas pautas sencillas de cuidado: recortar la mecha antes de cada encendido, situar el vaso en una zona libre de corrientes, respetar sesiones limitadas de combustión y dejar de encenderla cuando reste poca cera en el fondo para evitar el sobrecalentamiento de la base del envase. Si quieres profundizar en el proceso completo de creación artesanal de velas y aromas, puedes consultar ',
          {
            text: 'Cómo hacer velas Artesanales aromáticas',
            href: '/velas',
            kind: 'internal',
          },
          ' dentro del catálogo.',
        ],
      },
      {
        type: 'heading2',
        id: 'conclusion-practica',
        text: 'Prevenir mediante pruebas vale más que improvisar arreglos',
      },
      {
        type: 'paragraph',
        text: 'Un quemado parejo rara vez es cuestión de suerte: nace de emparejar con pruebas reales el diámetro del vaso, la cera, los aditivos y el calibre de la mecha, y de cuidar el primer encendido en un lugar tranquilo y sin corrientes. Documentar una sola unidad antes de producir un lote entero ahorra material, evita el efecto túnel desde el principio y mantiene cada vela dentro de márgenes seguros de combustión.',
      },
    ],
    sources: [],
  },
];
