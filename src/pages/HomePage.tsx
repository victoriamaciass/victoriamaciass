import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { GlobalNavbar } from '../components/GlobalNavbar';
import { CatalogSearchSection } from '../components/CatalogSearchSection';
import { HomeBlogSection } from '../components/HomeBlogSection';
import { Footer } from '../components/Footer';
import { BOOKS_DATA } from '../data/booksData';

interface CategoryEditorialBlock {
  id: string;
  title: string;
  bookCount: string;
  route: string;
  description: string;
  forWhom: string;
  highlights: Array<{ label: string; to: string }>;
  buttonLabel: string;
}

interface KitchenSeriesBlock {
  title: string;
  countLabel: string;
  description: string;
  examples: string;
  links: Array<{ label: string; to: string }>;
}

interface BlogLineBlock {
  title: string;
  route: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
  linkLabel?: string;
  linkTo?: string;
}

export const HomePage: React.FC = () => {
  const categories: CategoryEditorialBlock[] = [
    {
      id: 'mascotas',
      title: 'Mascotas',
      bookCount: '3 libros',
      route: '/mascotas',
      description:
        'Publicaciones centradas en la convivencia diaria con animales domésticos y de corral. Reúne guías accesibles sobre alojamiento, ventilación, alimentación, rutinas, comunicación y cuidados básicos pensadas para quienes buscan comprender mejor las necesidades cotidianas de sus animales sin recurrir a tecnicismos innecesarios.',
      forWhom: 'Quienes crían aves en casa, conviven con gatos o desean mejorar la educación y el vínculo con su perro.',
      highlights: [
        { label: 'La Guía De Las Gallinas', to: '/gallinas' },
        { label: 'El Arte de Amar a un Gato', to: '/gatos' },
        { label: 'Adiestramiento Canino', to: '/perros' },
      ],
      buttonLabel: 'Ver los libros de Mascotas',
    },
    {
      id: 'mente-emociones',
      title: 'Mente y emociones',
      bookCount: '4 libros',
      route: '/mente-emociones',
      description:
        'Un espacio editorial dedicado al manejo cotidiano de la ansiedad, los hábitos de descanso y la lectura pausada. Incluye tres volúmenes complementarios con distintos ángulos sobre la ansiedad —desde las crisis agudas hasta el bienestar emocional posterior— y una obra de cuentos clásicos breves para compartir antes de dormir.',
      forWhom: 'Lectores que buscan claridad frente al nerviosismo diario o relatos tranquilos para leer en familia con niños y adultos.',
      highlights: [
        { label: 'Libérate de la Ansiedad', to: '/ansiedad-liberate' },
        { label: 'El Libro de los Sueños', to: '/suenos' },
      ],
      buttonLabel: 'Ver los libros de Mente y emociones',
    },
    {
      id: 'crecimiento-personal',
      title: 'Crecimiento personal',
      bookCount: '4 libros',
      route: '/crecimiento-personal',
      description:
        'Guías orientadas a los hábitos, la motivación, la disciplina mental y la numerología. Conviven propuestas prácticas para ordenar el tiempo, sostener acciones diarias y empezar en la meditación y la atención plena con un acercamiento divulgativo al simbolismo de los números.',
      forWhom: 'Personas interesadas en estructurar sus rutinas, cultivar calma mental o explorar el lenguaje simbólico con criterio.',
      highlights: [
        { label: 'Hábitos Transformadores', to: '/habitos' },
        { label: 'Despertando la Mente', to: '/mente' },
      ],
      buttonLabel: 'Ver los libros de Crecimiento personal',
    },
    {
      id: 'cuerpo-salud',
      title: 'Cuerpo y salud',
      bookCount: '8 libros',
      route: '/cuerpo-salud',
      description:
        'La segunda área más amplia de la biblioteca. Reúne ocho guías informativas centradas en temas concretos de cuidado corporal y alimentación: dos publicaciones sobre hábitos de desintoxicación (una general y otra orientada también a la pérdida de peso), junto con libros monográficos sobre metabolismo, celulitis, varices, sudoración excesiva, salud reproductiva y fertilidad, y alimentación cetogénica. Cada volumen aborda su temática desde la divulgación y la revisión de hábitos cotidianos.',
      forWhom: 'Quienes buscan una guía informativa dedicada a un tema específico de alimentación, piel, circulación, energía o salud reproductiva.',
      highlights: [
        { label: 'Domina tu Metabolismo', to: '/metabolismo' },
        { label: 'Método Varices', to: '/varices' },
      ],
      buttonLabel: 'Ver los libros de Cuerpo y salud',
    },
    {
      id: 'cocina-recetas',
      title: 'Cocina y recetas',
      bookCount: '18 libros',
      route: '/cocina',
      description:
        'El núcleo más extenso del catálogo, organizado en tres bloques reales: cocina saludable (6 libros), cocina mediterránea y española (3 libros) y recetas generales para la casa (9 libros). Pensado para variar el menú semanal con ingredientes accesibles, desde ensaladas y quinoa hasta arroces, carnes o freidora de aire.',
      forWhom: 'Cocinas domésticas que buscan ideas prácticas y ordenadas por estilo, técnica o tipo de ingrediente principal.',
      highlights: [
        { label: '150 Ensaladas y más', to: '/ensaladas-150' },
        { label: 'El Arte de la Paella', to: '/arte-paella' },
      ],
      buttonLabel: 'Ver los libros de Cocina y recetas',
    },
    {
      id: 'manos-misterio',
      title: 'Manos y misterio',
      bookCount: '3 libros',
      route: '/manos-misterio',
      description:
        'Una colección dedicada al trabajo manual y a las tradiciones simbólicas. Reúne técnicas paso a paso para elaborar velas aromáticas, aprender costura práctica desde cero y acercarse a rituales de reflexión personal desde una mirada creativa, serena y respetuosa con la experiencia del lector.',
      forWhom: 'Aficionados al oficio artesanal, a la confección doméstica o a las prácticas simbólicas cotidianas.',
      highlights: [
        { label: 'Velas Artesanales Aromáticas', to: '/velas' },
        { label: 'La costura que querías aprender', to: '/costura' },
      ],
      buttonLabel: 'Ver los libros de Manos y misterio',
    },
  ];

  const kitchenSeries: KitchenSeriesBlock[] = [
    {
      title: 'Cocina saludable',
      countLabel: '6 libros',
      description:
        'Agrupa seis recetarios centrados en ensaladas, platos con quinoa, recetas fitness, propuestas para bajar de peso y aderezos caseros. Su enfoque práctico permite variar las combinaciones cotidianas y organizar comidas para distintos momentos del día a partir de ingredientes habituales.',
      examples:
        'Incluye desde ensaladas con verduras, frutas, legumbres o proteínas hasta menús planificados y salsas para acompañar distintos platos.',
      links: [
        { label: '150 Ensaladas', to: '/ensaladas-150' },
        { label: 'Recetas con Quinoa', to: '/recetas-quinoa' },
      ],
    },
    {
      title: 'Cocina mediterránea y española',
      countLabel: '3 libros',
      description:
        'Reúne tres libros dedicados al arroz en la tradición mediterránea y española: dos centrados en paellas —con versiones valencianas, marineras, vegetarianas e internacionales— y uno enfocado en arroces melosos, caldosos, fideuás y preparaciones al horno.',
      examples:
        'Recoge variedades de arroz, combinaciones de ingredientes, técnicas de preparación y propuestas tanto clásicas como creativas.',
      links: [
        { label: 'El Arte de la Paella', to: '/arte-paella' },
      ],
    },
    {
      title: 'Recetas generales',
      countLabel: '9 libros',
      description:
        'Es el bloque más numeroso de la sección culinaria, con nueve libros orientados a las comidas de diario. Reúne monográficos de carnes rojas y pollo, recetarios variados, cocina española, freidora de aire, elaboración de galletas y una guía informativa sobre alimentación y sistema inmunológico.',
      examples:
        'Una colección pensada para consultar según el ingrediente principal, la técnica de cocción o el tipo de preparación que buscas.',
      links: [
        { label: 'Freidora de aire', to: '/freidora-aire' },
        { label: 'Recetas variadas', to: '/recetas-variadas' },
      ],
    },
  ];

  const blogLines: BlogLineBlock[] = [
    {
      title: 'Blog de Mascotas',
      route: '/blog/mascotas',
      description: 'Consultas puntuales de manejo y convivencia.',
    },
    {
      title: 'Blog de Mente y emociones',
      route: '/blog/mente',
      description: 'Dudas específicas sobre estrés, tensión y descanso.',
    },
    {
      title: 'Blog de Crecimiento personal',
      route: '/blog/crecimiento',
      description: 'Enfoques breves para sostener rutinas y cambios.',
    },
    {
      title: 'Blog de Cuerpo y salud',
      route: '/blog/cuerpo',
      description: 'Ajustes cotidianos ligados a hábitos físicos.',
    },
    {
      title: 'Blog de Cocina',
      route: '/blog/cocina',
      description: 'Organización, despensa y resolución práctica.',
    },
    {
      title: 'Blog de Manos y misterio',
      route: '/blog/manos',
      description: 'Trucos técnicos y dudas frecuentes de taller.',
    },
  ];

  const faqs: FaqItem[] = [
    {
      question: '¿Cuántos libros forman la biblioteca y cómo están organizados?',
      answer:
        `La biblioteca reúne ${BOOKS_DATA.length} libros y guías prácticas distribuidos en seis áreas temáticas: Mascotas (3), Mente y emociones (4), Crecimiento personal (4), Cuerpo y salud (8), Cocina y recetas (18) y Manos y misterio (3). Puedes recorrer cada sección desde esta página, filtrar dentro de Cocina según sus tres series (6 de cocina saludable, 3 de cocina mediterránea y española y 9 de recetas generales) o utilizar el buscador superior para localizar un tema concreto por palabra clave.`,
    },
    {
      question: '¿En qué se diferencia leer un artículo del blog de consultar un libro?',
      answer:
        'Los artículos del blog son lecturas breves y gratuitas pensadas para resolver una duda concreta del día a día sin necesidad de leer un volumen entero. Los libros, en cambio, desarrollan cada tema con mayor extensión, secuencia y estructura, ya sea un recetario completo, un manual de cuidado animal o una guía paso a paso para trabajar un hábito o un proyecto artesanal.',
      linkLabel: 'Ir al blog editorial',
      linkTo: '/blog',
    },
    {
      question: '¿Dónde puedo ver el contenido y adquirir cada libro?',
      answer:
        'Cada título cuenta con su propia ficha dentro de la biblioteca, donde se presenta su temática, su enfoque principal y las áreas o apartados que abarca. En esa misma página se muestran los enlaces disponibles a las plataformas de adquisición correspondientes para consultar el formato y condiciones vigentes.',
    },
    {
      question: 'Si hay varios libros sobre ansiedad o desintoxicación, ¿cómo sé cuál elegir?',
      answer:
        'En el apartado de orientación de esta página hemos resumido el enfoque principal de los tres libros sobre ansiedad y de los dos libros sobre desintoxicación. Así puedes distinguir si buscas abordar la ansiedad y los ataques de pánico, centrarte en hábitos físicos y relajación, trabajar la etapa posterior en relaciones y propósito, o diferenciar entre una guía general de hábitos y un plan con recetas y ejercicio.',
      linkLabel: 'Ver la comparativa de orientación',
      linkTo: '#orientacion',
    },
    {
      question: '¿Las guías de salud, ansiedad o cuidado animal sustituyen la atención profesional?',
      answer:
        'No. Todas las publicaciones de Victoria Maciass tienen carácter informativo, educativo o divulgativo. No sustituyen el diagnóstico, tratamiento ni seguimiento de médicos, psicólogos, nutricionistas o veterinarios ante síntomas persistentes o situaciones que requieran valoración especializada.',
    },
    {
      question: '¿Se necesita experiencia previa para aprovechar los libros de cocina o manualidades?',
      answer:
        'Las guías culinarias y artesanales están redactadas con lenguaje directo y explicaciones pensadas para el entorno doméstico. Permiten empezar desde lo básico —tanto en ensaladas, arroces o freidora de aire como en velas aromáticas y costura— e ir avanzando al ritmo de cada lector.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#fbfbf9] text-stone-900 font-sans selection:bg-stone-200">
      {/* Barra de Navegación Global (Header) */}
      <GlobalNavbar />

      <main>
        {/* ====================================================================
            0. BUSCADOR GLOBAL DEL CATÁLOGO (inmediatamente tras cabecera, antes del H1)
            ==================================================================== */}
        <CatalogSearchSection />

        {/* ====================================================================
            1. HERO EDITORIAL (identidad y propósito de la biblioteca)
            ==================================================================== */}
        <section className="py-14 sm:py-18 md:py-24 border-b border-stone-200/80">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold tracking-tight text-stone-900 leading-[1.12]">
              Libros y guías prácticas sobre cocina, salud, mascotas y bienestar
            </h1>

            <p className="mt-3 sm:mt-3.5 text-xs sm:text-[14px] font-semibold tracking-[0.16em] uppercase text-stone-600 font-sans">
              Victoria Maciass · Biblioteca editorial
            </p>

            <p className="mt-5 sm:mt-6 text-xl sm:text-2xl md:text-[26px] text-stone-800 leading-snug font-serif italic max-w-2xl mx-auto">
              &ldquo;Guías reales para cuidar tu cuerpo, tu mente, tus animales y tu mesa.&rdquo;
            </p>

            <div className="mt-5 sm:mt-6 space-y-4 text-[16px] sm:text-[17px] md:text-[18px] text-stone-700 leading-relaxed max-w-2xl mx-auto font-sans">
              <p>
                {`Victoria Maciass reúne ${BOOKS_DATA.length} libros y guías prácticas organizados en seis áreas temáticas, pensados para responder con claridad a preguntas reales del día a día: desde planificar las comidas de la semana o cuidar a un animal doméstico hasta ordenar rutinas de bienestar o iniciarse en un oficio artesanal.`}
              </p>
              <p>
                Además del catálogo completo, la biblioteca incorpora un blog editorial de lectura abierta que amplía cuestiones concretas sin sustituir la estructura de cada libro. Esta portada funciona como mapa de entrada para orientarte, comparar títulos cercanos y decidir qué leer tanto en tu primera visita como cuando vuelves buscando un tema nuevo.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#categorias"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 sm:py-4 text-[15px] sm:text-[16px] font-semibold text-white bg-[#163a2b] hover:bg-[#102a1f] rounded-xl transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-2 font-sans tracking-wide"
              >
                <span>Explorar la biblioteca</span>
                <ArrowDown className="w-4 h-4 stroke-[2.2]" />
              </a>

              <a
                href="#orientacion"
                className="inline-flex items-center gap-2 px-5 py-3 text-[15px] sm:text-[16px] font-semibold text-stone-800 hover:text-stone-950 transition-colors font-sans"
              >
                <span>Cómo elegir por dónde empezar</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ====================================================================
            2. QUÉ ES Y CÓMO ESTÁ ORGANIZADA ESTA BIBLIOTECA
            ==================================================================== */}
        <section className="py-16 sm:py-20 bg-white border-b border-stone-200/80">
          <div className="max-w-4xl mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-xs sm:text-[14px] font-semibold tracking-widest uppercase text-stone-600 block mb-2 font-sans">
                Propuesta editorial
              </span>
              <h2 className="font-serif text-[26px] sm:text-[30px] md:text-[34px] font-bold text-stone-900 leading-snug">
                Qué es y cómo está organizada esta biblioteca
              </h2>
            </div>

            <div className="mt-7 max-w-3xl mx-auto space-y-4 text-[15px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
              <p>
                Cuando alguien busca información práctica sobre alimentación, descanso, convivencia con animales o manualidades, suele encontrarse con dos extremos poco útiles: consejos sueltos sin orden ni contexto, o textos técnicos pensados únicamente para especialistas. Esta biblioteca nace como un punto intermedio: un catálogo ordenado por temas cotidianos, con lenguaje directo y una estructura fácil de consultar.
              </p>
              <p>
                En lugar de mezclar todas las obras en un listado único, cada publicación forma parte de una colección temática y dispone de una ficha propia donde puedes revisar su enfoque antes de decidirte. Si ya tienes una pregunta específica en mente, puedes escribirla en el buscador superior; si prefieres comparar opciones con calma, el recorrido por categorías y la{' '}
                <a
                  href="#orientacion"
                  className="font-semibold text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                >
                  guía de orientación
                </a>{' '}
                te ayudan a situar cada libro, mientras que el{' '}
                <Link
                  to="/blog"
                  className="font-semibold text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                >
                  blog editorial
                </Link>{' '}
                ofrece lecturas breves para empezar sin compromiso.
              </p>
              <p>
                En cada ficha de libro encontrarás una presentación honesta de su alcance, los temas que desarrolla y el perfil de lector al que resulta más útil, junto con los enlaces disponibles para acceder a la publicación. De este modo puedes alternar con facilidad entre una lectura rápida en el blog y una guía extensa en libro, sabiendo en todo momento qué aporta cada formato y cómo encaja dentro de las seis colecciones de Victoria Maciass.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-[#fbfbf9] border border-stone-200/90 rounded-xl p-6">
                <p className="font-serif text-lg sm:text-xl font-bold text-stone-900">
                  {`${BOOKS_DATA.length} libros temáticos`}
                </p>
                <p className="mt-2 text-[14px] sm:text-[15px] text-stone-700 leading-relaxed font-sans">
                  Cada título desarrolla un tema concreto con estructura propia, ya sea un recetario doméstico o una guía práctica de consulta.
                </p>
              </div>

              <div className="bg-[#fbfbf9] border border-stone-200/90 rounded-xl p-6">
                <p className="font-serif text-lg sm:text-xl font-bold text-stone-900">
                  6 áreas diferenciadas
                </p>
                <p className="mt-2 text-[14px] sm:text-[15px] text-stone-700 leading-relaxed font-sans">
                  Separación clara entre animales, mente y emociones, crecimiento personal, cuidado físico, cocina y trabajos manuales o simbólicos.
                </p>
              </div>

              <div className="bg-[#fbfbf9] border border-stone-200/90 rounded-xl p-6">
                <p className="font-serif text-lg sm:text-xl font-bold text-stone-900">
                  Blog como lectura de apoyo
                </p>
                <p className="mt-2 text-[14px] sm:text-[15px] text-stone-700 leading-relaxed font-sans">
                  Artículos focalizados en dudas puntuales que acompañan las seis líneas temáticas del catálogo y facilitan una primera aproximación.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. SEIS ÁREAS TEMÁTICAS (mapa de navegación del catálogo)
            ==================================================================== */}
        <section id="categorias" className="py-16 sm:py-22 md:py-24 max-w-5xl mx-auto px-6">
          <div className="mb-12 sm:mb-16 text-center max-w-2xl mx-auto">
            <span className="text-xs sm:text-[14px] font-semibold tracking-widest uppercase text-stone-600 block mb-2 font-sans">
              Catálogo temático
            </span>
            <h2 className="font-serif text-[26px] sm:text-[30px] md:text-[32px] lg:text-[34px] font-bold text-stone-900 leading-snug">
              Seis áreas prácticas organizadas para orientar tu búsqueda
            </h2>
            <p className="mt-4 text-[15px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
              Explora qué tipo de consultas resuelve cada colección, cuántos libros incluye actualmente y algunos títulos representativos para acceder directamente a su ficha.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {categories.map((cat) => (
              <article
                key={cat.id}
                className="bg-white border border-stone-200/90 rounded-2xl p-7 sm:p-9 flex flex-col justify-between shadow-2xs hover:border-stone-400 hover:shadow-md transition-all duration-200"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl sm:text-[28px] lg:text-[30px] font-bold text-stone-900 tracking-tight leading-snug">
                      {cat.title}
                    </h3>
                    <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone-500 shrink-0 font-sans">
                      {cat.bookCount}
                    </span>
                  </div>

                  <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[16px] md:text-[17px] text-stone-700 leading-relaxed font-sans">
                    {cat.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-stone-100 space-y-3">
                    <p className="text-[14px] sm:text-[15px] text-stone-800 leading-normal font-sans">
                      <strong className="font-semibold text-stone-900">Para quién:</strong>{' '}
                      <span className="text-stone-700">{cat.forWhom}</span>
                    </p>

                    <p className="text-[14px] sm:text-[15px] text-stone-800 leading-relaxed font-sans">
                      <strong className="font-semibold text-stone-900">Ejemplos del catálogo:</strong>{' '}
                      {cat.highlights.map((item, idx) => (
                        <React.Fragment key={item.to}>
                          {idx > 0 && <span className="text-stone-400"> · </span>}
                          <Link
                            to={item.to}
                            className="text-[#163a2b] font-medium underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                          >
                            {item.label}
                          </Link>
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    to={cat.route}
                    className="inline-flex items-center gap-2 text-[15px] sm:text-[16px] font-semibold text-stone-900 hover:text-[#163a2b] transition-colors group font-sans"
                  >
                    <span>{cat.buttonLabel}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ====================================================================
            4. ARTÍCULOS DEL BLOG (hasta 3 artículos publicados aleatorios)
            ==================================================================== */}
        <HomeBlogSection />

        {/* ====================================================================
            5. SUBSECCIÓN ESPECIAL DE COCINA (división real 6 / 3 / 9 = 18)
            ==================================================================== */}
        <section className="py-16 sm:py-24 bg-[#f5f4ef] border-y border-stone-200/80">
          <div className="max-w-5xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <span className="text-xs sm:text-[14px] font-semibold tracking-widest uppercase text-stone-600 block mb-2.5 font-sans">
                Subsección especial
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-bold text-stone-900 tracking-tight leading-tight">
                Libros de cocina y recetas
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17px] md:text-[18px] text-stone-700 leading-relaxed font-sans">
                La sección gastronómica reúne 18 libros distribuidos en tres bloques según el estilo de cocina y la ocasión: seis títulos de cocina saludable, tres centrados en la tradición mediterránea y española y nueve recetarios generales para resolver el día a día en casa. Esta organización permite ir directamente a lo que encaja con tu mesa sin perder tiempo recorriendo volúmenes que no buscas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {kitchenSeries.map((series) => (
                <article
                  key={series.title}
                  className="bg-white border border-stone-200 rounded-xl p-6 sm:p-7 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3 mb-2.5">
                      <h3 className="font-serif text-[21px] sm:text-[22px] lg:text-[24px] font-bold text-stone-900 leading-snug">
                        {series.title}
                      </h3>
                      <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 shrink-0 font-sans">
                        {series.countLabel}
                      </span>
                    </div>
                    <p className="text-[14px] sm:text-[15px] text-stone-700 leading-relaxed font-sans">
                      {series.description}
                    </p>
                    <p className="mt-3 text-[13.5px] sm:text-[14px] text-stone-600 leading-relaxed font-sans">
                      {series.examples}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-100 text-[14px] font-sans">
                    <span className="font-semibold text-stone-900 mr-1.5">Ver:</span>
                    {series.links.map((item, idx) => (
                      <React.Fragment key={item.to}>
                        {idx > 0 && <span className="text-stone-400"> · </span>}
                        <Link
                          to={item.to}
                          className="text-[#163a2b] font-medium underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </React.Fragment>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="bg-white/80 border border-stone-200/90 rounded-xl p-5 sm:p-6 mb-10 max-w-4xl">
              <p className="text-[14.5px] sm:text-[15.5px] text-stone-700 leading-relaxed font-sans">
                <strong className="font-semibold text-stone-900">Cómo combinar las tres colecciones en la semana:</strong>{' '}
                muchos lectores alternan entre los bloques según el momento y el tiempo disponible. Entre semana suelen encajar las recetas de ensaladas, quinoa o aderezos junto con las opciones rápidas de pollo o freidora de aire del bloque general. El fin de semana o cuando se cocina para varias personas, la serie mediterránea y española ofrece margen para detenerse en las distintas variedades y técnicas del arroz.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <Link
                to="/cocina"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] sm:text-[16px] font-semibold text-white bg-stone-900 hover:bg-stone-800 rounded-xl transition-colors shadow-2xs font-sans focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2"
              >
                <span>Ver todos los libros de cocina</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-[14px] text-stone-600 font-sans">
                Acceso a los 18 recetarios organizados por colección.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. ORIENTACIÓN PRÁCTICA: CÓMO ELEGIR POR DÓNDE EMPEZAR
            ==================================================================== */}
        <section id="orientacion" className="py-16 sm:py-22 max-w-5xl mx-auto px-6 border-b border-stone-200/80">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <span className="text-xs sm:text-[14px] font-semibold tracking-widest uppercase text-stone-600 block mb-2 font-sans">
              Guía de lectura
            </span>
            <h2 className="font-serif text-[26px] sm:text-[32px] md:text-[36px] font-bold text-stone-900 leading-snug">
              Cómo elegir por dónde empezar
            </h2>
            <p className="mt-4 text-[15px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
              Si llegas con una necesidad puntual —por ejemplo, mejorar la ventilación de un gallinero o evitar que una vela casera forme túnel—, un artículo breve del blog suele ser la entrada más ágil. Si en cambio buscas una estructura completa para seguir paso a paso, conviene ir directamente a un libro monográfico. En dos familias concretas del catálogo existen varios títulos cercanos; aclarar su diferencia evita elegir el volumen equivocado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
            <article className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 shadow-2xs">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
                Los tres libros sobre ansiedad
              </h3>
              <p className="mt-3 text-[15px] text-stone-700 leading-relaxed font-sans">
                Aunque comparten temática, cada libro responde a un momento y a una necesidad distintos. Su lectura tiene fines informativos y de apoyo cotidiano, y no reemplaza la orientación de un profesional de la salud mental cuando se requiere valoración clínica.
              </p>
              <ul className="mt-5 space-y-3.5 text-[14.5px] sm:text-[15px] text-stone-700 leading-relaxed font-sans">
                <li>
                  <Link
                    to="/ansiedad-vida"
                    className="font-semibold text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                  >
                    Una Vida sin Ansiedad ni Ataques de Pánico
                  </Link>
                  : enfocado en comprender la ansiedad y los ataques de pánico, reconocer sus desencadenantes y afrontar el miedo a que los episodios se repitan.
                </li>
                <li>
                  <Link
                    to="/ansiedad-liberate"
                    className="font-semibold text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                  >
                    Libérate de la Ansiedad
                  </Link>
                  : aborda la ansiedad desde el cuidado físico y los hábitos diarios —alimentación, sueño, ejercicio y técnicas de relajación—.
                </li>
                <li>
                  <Link
                    to="/ansiedad-control"
                    className="font-semibold text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                  >
                    Cómo Controlar La Ansiedad
                  </Link>
                  : orientado a la etapa posterior, cuando la ansiedad empieza a estar bajo control: reconstruir relaciones, comunicar lo que sientes, poner límites sanos y encontrar un nuevo propósito.
                </li>
              </ul>
            </article>

            <article className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 shadow-2xs">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
                Los dos libros sobre desintoxicación
              </h3>
              <p className="mt-3 text-[15px] text-stone-700 leading-relaxed font-sans">
                Dentro de Cuerpo y salud conviven dos títulos que suelen confundirse por su nombre. Elegir entre uno u otro depende de si buscas una guía general de hábitos de alimentación, hidratación, descanso y bienestar mental, o un plan práctico que incorpora recetas y ejercicio pensando también en el peso.
              </p>
              <ul className="mt-5 space-y-3.5 text-[14.5px] sm:text-[15px] text-stone-700 leading-relaxed font-sans">
                <li>
                  <Link
                    to="/desintoxica"
                    className="font-semibold text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                  >
                    Desintoxica tu cuerpo y mente
                  </Link>
                  : una propuesta centrada en hábitos generales de alimentación, hidratación, descanso y bienestar mental, desde una perspectiva sostenible y sin plantear limpiezas restrictivas.
                </li>
                <li>
                  <Link
                    to="/desintoxicar-peso"
                    className="font-semibold text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                  >
                    Desintoxicar el cuerpo y bajar de peso al mismo tiempo
                  </Link>
                  : un plan de acción que suma recetas, planificación alimentaria, hidratación y ejercicio con el objetivo de avanzar hacia un peso saludable de forma progresiva, alejándose de dietas extremas.
                </li>
              </ul>
            </article>
          </div>

          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 mb-4 leading-snug">
              Mapa rápido según lo que necesitas
            </h3>
            <div className="overflow-x-auto bg-white border border-stone-200/90 rounded-2xl shadow-2xs">
              <table className="w-full text-left border-collapse font-sans">
                <thead>
                  <tr className="border-b border-stone-200 bg-[#f5f4ef]/80">
                    <th className="px-5 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone-600">
                      Si buscas…
                    </th>
                    <th className="px-5 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone-600">
                      Área recomendada
                    </th>
                    <th className="px-5 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-stone-600">
                      Punto de partida
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-[14px] sm:text-[15px] text-stone-700">
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-stone-900">
                      Mejorar la convivencia o el cuidado de aves, perros o gatos
                    </td>
                    <td className="px-5 py-3.5">
                      <Link to="/mascotas" className="text-[#163a2b] font-medium hover:underline">
                        Mascotas
                      </Link>
                    </td>
                    <td className="px-5 py-3.5">
                      Elige el monográfico del animal o empieza por el{' '}
                      <Link to="/blog/mascotas" className="text-[#163a2b] hover:underline">
                        blog de mascotas
                      </Link>
                      .
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-stone-900">
                      Comprender la ansiedad diaria o leer cuentos tranquilos
                    </td>
                    <td className="px-5 py-3.5">
                      <Link to="/mente-emociones" className="text-[#163a2b] font-medium hover:underline">
                        Mente y emociones
                      </Link>
                    </td>
                    <td className="px-5 py-3.5">
                      Revisa la comparativa superior de los tres libros de ansiedad o{' '}
                      <Link to="/suenos" className="text-[#163a2b] hover:underline">
                        El Libro de los Sueños
                      </Link>
                      .
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-stone-900">
                      Ordenar rutinas, iniciarte en meditación o explorar numerología
                    </td>
                    <td className="px-5 py-3.5">
                      <Link to="/crecimiento-personal" className="text-[#163a2b] font-medium hover:underline">
                        Crecimiento personal
                      </Link>
                    </td>
                    <td className="px-5 py-3.5">
                      Empieza por{' '}
                      <Link to="/habitos" className="text-[#163a2b] hover:underline">
                        Hábitos Transformadores
                      </Link>{' '}
                      o{' '}
                      <Link to="/mente" className="text-[#163a2b] hover:underline">
                        Despertando la Mente
                      </Link>
                      .
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-stone-900">
                      Consultar un tema concreto de cuerpo, circulación o alimentación
                    </td>
                    <td className="px-5 py-3.5">
                      <Link to="/cuerpo-salud" className="text-[#163a2b] font-medium hover:underline">
                        Cuerpo y salud
                      </Link>
                    </td>
                    <td className="px-5 py-3.5">
                      Accede directamente al libro monográfico del tema que te interesa.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-stone-900">
                      Planificar comidas saludables, paellas o recetas rápidas
                    </td>
                    <td className="px-5 py-3.5">
                      <Link to="/cocina" className="text-[#163a2b] font-medium hover:underline">
                        Cocina y recetas
                      </Link>
                    </td>
                    <td className="px-5 py-3.5">
                      Filtra entre los bloques 6 saludable, 3 mediterránea o 9 generales.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-stone-900">
                      Aprender costura, velas aromáticas o prácticas simbólicas
                    </td>
                    <td className="px-5 py-3.5">
                      <Link to="/manos-misterio" className="text-[#163a2b] font-medium hover:underline">
                        Manos y misterio
                      </Link>
                    </td>
                    <td className="px-5 py-3.5">
                      Visita{' '}
                      <Link to="/velas" className="text-[#163a2b] hover:underline">
                        velas artesanales
                      </Link>{' '}
                      o{' '}
                      <Link to="/costura" className="text-[#163a2b] hover:underline">
                        costura práctica
                      </Link>
                      .
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-[14.5px] sm:text-[15.5px] text-stone-700 leading-relaxed font-sans max-w-3xl">
              Una forma sencilla de acertar a la primera consiste en seguir dos pasos breves: primero decide si te conviene una respuesta concreta y rápida —lo que encontrarás en el blog— o un desarrollo completo en libro; después, cuando el tema cuente con varios volúmenes próximos como ocurre con ansiedad, desintoxicación o cocina, abre solo la ficha que mejor coincida con tu objetivo actual.
            </p>
          </div>
        </section>

        {/* ====================================================================
            7. EL BLOG COMO COMPLEMENTO DE LOS LIBROS
            ==================================================================== */}
        <section className="py-16 sm:py-22 bg-white border-b border-stone-200/80">
          <div className="max-w-5xl mx-auto px-6">
            <div className="max-w-3xl mb-10 sm:mb-12">
              <span className="text-xs sm:text-[14px] font-semibold tracking-widest uppercase text-stone-600 block mb-2 font-sans">
                Lectura complementaria
              </span>
              <h2 className="font-serif text-[26px] sm:text-[32px] md:text-[36px] font-bold text-stone-900 leading-snug">
                El blog como complemento de los libros
              </h2>
              <p className="mt-4 text-[15px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
                El blog cumple una función editorial distinta a la del catálogo: en lugar de recorrer un tema completo de principio a fin, cada artículo se detiene en una pregunta concreta que suele quedar abierta en el día a día. Así, una lectura breve puede aclarar un detalle práctico, desmontar un malentendido habitual o ayudar a tomar una decisión puntual sin exigir la dedicación de un libro entero.
              </p>
              <p className="mt-3 text-[15px] sm:text-[16px] text-stone-700 leading-relaxed font-sans">
                Las guías extensas del catálogo aportan el contexto amplio, el orden progresivo y el conjunto de recursos —como recetarios completos o manuales monográficos— que un artículo corto no pretende abarcar. Por eso ambos formatos se leen en paralelo: cuando un artículo despierta la necesidad de profundizar, remite a la categoría o al libro correspondiente; y cuando alguien ya conoce un libro, el blog ofrece entradas puntuales para seguir aplicando ideas.
              </p>
              <p className="mt-3 text-[15px] sm:text-[16px] text-stone-700 leading-relaxed font-sans">
                Para facilitar ese recorrido entre lecturas breves y libros, el archivo del blog mantiene los seis accesos temáticos de la biblioteca:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {blogLines.map((line) => (
                <Link
                  key={line.route}
                  to={line.route}
                  className="bg-[#fbfbf9] border border-stone-200/90 rounded-xl p-5 sm:p-6 hover:border-stone-400 hover:shadow-sm transition-all duration-200 group flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-serif text-lg sm:text-[19px] font-bold text-stone-900 group-hover:text-[#163a2b] transition-colors">
                      {line.title}
                    </h3>
                    <p className="mt-2 text-[14px] text-stone-700 leading-relaxed font-sans">
                      {line.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#163a2b] font-sans">
                    <span>Explorar línea</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-[15px] sm:text-[16px] font-semibold text-stone-900 hover:text-[#163a2b] transition-colors font-sans group"
              >
                <span>Visitar el índice completo del blog</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* ====================================================================
            8. SOBRE LA AUTORA Y ENFOQUE EDITORIAL (honesto, sin credenciales inventadas)
            ==================================================================== */}
        <section className="py-16 sm:py-20 max-w-3xl mx-auto px-6 border-b border-stone-200/80">
          <div className="text-center mb-6">
            <span className="text-xs sm:text-[14px] font-semibold tracking-widest uppercase text-stone-600 block mb-2 font-sans">
              Identidad y criterio
            </span>
            <h2 className="font-serif text-[26px] sm:text-[32px] font-bold text-stone-900 leading-snug">
              Sobre la autora y enfoque editorial
            </h2>
          </div>

          <div className="space-y-4 text-[15px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
            <p className="font-serif text-lg sm:text-xl text-stone-900 leading-relaxed text-center mb-6">
              Victoria Maciass es el nombre editorial que firma los libros y los artículos reunidos en esta biblioteca.
            </p>
            <p>
              Más que responder a una biografía personal, la identidad del proyecto se reconoce en los temas que agrupa: asuntos cotidianos que suelen aparecer dispersos y que aquí conviven en un mismo catálogo. Al reunir cocina, cuidado animal, hábitos, bienestar emocional, temas corporales y oficios manuales bajo una misma firma, la intención es que el lector encuentre un tono cercano, tranquilo y consistente al pasar de una lectura a otra.
            </p>
            <p>
              La biblioteca sigue creciendo con nuevas entradas en el blog junto a los libros ya publicados, manteniendo la misma transparencia sobre su alcance y sin atribuir a Victoria Maciass credenciales ni trayectorias externas que no forman parte de este espacio.
            </p>
          </div>
        </section>

        {/* ====================================================================
            9. PREGUNTAS FRECUENTES SOBRE LA BIBLIOTECA
            ==================================================================== */}
        <section className="py-16 sm:py-22 max-w-4xl mx-auto px-6 border-b border-stone-200/80">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs sm:text-[14px] font-semibold tracking-widest uppercase text-stone-600 block mb-2 font-sans">
              Dudas habituales
            </span>
            <h2 className="font-serif text-[26px] sm:text-[32px] md:text-[34px] font-bold text-stone-900 leading-snug">
              Preguntas frecuentes sobre la biblioteca
            </h2>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group bg-white border border-stone-200/90 rounded-xl px-6 py-5 shadow-2xs open:border-stone-400 transition-colors"
              >
                <summary className="font-serif text-lg sm:text-[19px] font-bold text-stone-900 cursor-pointer list-none flex items-start justify-between gap-4 leading-snug">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="text-stone-500 text-xl leading-none font-sans shrink-0 mt-0.5 transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-3 pt-3 border-t border-stone-100 text-[15px] sm:text-[16px] text-stone-700 leading-relaxed font-sans space-y-2.5">
                  <p>{faq.answer}</p>
                  {faq.linkLabel && faq.linkTo && (
                    <p>
                      {faq.linkTo.startsWith('#') ? (
                        <a
                          href={faq.linkTo}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                        >
                          <span>{faq.linkLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <Link
                          to={faq.linkTo}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
                        >
                          <span>{faq.linkLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ====================================================================
            10. CIERRE EDITORIAL (sin H2 de relleno)
            ==================================================================== */}
        <section className="py-16 sm:py-20 max-w-2xl mx-auto px-6 text-center">
          <p className="font-serif text-2xl sm:text-[30px] md:text-[32px] font-bold text-stone-900 leading-snug tracking-tight">
            Cada libro, una nueva forma de descubrir.
          </p>
          <p className="mt-4 text-[15px] sm:text-[17px] text-stone-700 leading-relaxed max-w-xl mx-auto font-sans">
            Ya sea para resolver una duda de hoy, probar una receta distinta en casa o sentarte a leer con más tiempo, esta biblioteca está pensada para acompañarte en lo cotidiano.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-[15px] font-semibold font-sans">
            <a
              href="#categorias"
              className="inline-flex items-center gap-1.5 text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
            >
              <span>Volver a las categorías</span>
            </a>
            <span className="text-stone-300" aria-hidden="true">
              ·
            </span>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-stone-800 hover:text-[#163a2b] underline underline-offset-4 decoration-stone-300 hover:decoration-[#163a2b] transition-colors"
            >
              <span>Leer artículos del blog</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
