import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GlobalNavbar } from '../components/GlobalNavbar';
import { Footer } from '../components/Footer';
import { BOOKS_DATA } from '../data/booksData';
import { CATEGORIES_LIST } from '../data/categoriesData';
import { getBookCover } from '../data/bookCovers';

interface BookShowcaseItem {
  slug: string;
  title: string;
  categoryTitle: string;
  coverUrl: string;
}

interface AuthorCategoryCard {
  index: string;
  slug: string;
  route: string;
  title: string;
  bookCount: number;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

function resolveBookItem(slug: string): BookShowcaseItem | null {
  const book = BOOKS_DATA.find((b) => b.slug === slug);
  if (!book) return null;
  const cat = CATEGORIES_LIST.find((c) => c.categoryId === book.category);
  const coverUrl = getBookCover(book.slug, book.coverImage);
  return {
    slug: book.slug,
    title: book.title,
    categoryTitle: cat ? cat.title : book.categoryLabel,
    coverUrl,
  };
}

function countBooksInCategory(slug: string): number {
  const cat = CATEGORIES_LIST.find((c) => c.slug === slug);
  if (!cat) return 0;
  return BOOKS_DATA.filter((b) => b.category === cat.categoryId).length;
}

const ROTATING_BLOCK_SIZE = 6;

interface RotatingBooksSelection {
  discover: BookShowcaseItem[];
  alsoInteresting: BookShowcaseItem[];
}

// Caché en memoria por carga de página: mantiene estables las selecciones
// durante la navegación interna y genera una nueva combinación al recargar.
let cachedPageLoadSelection: RotatingBooksSelection | null = null;

function isValidCoverUrl(url: string): boolean {
  const trimmed = url.trim();
  return trimmed.startsWith('https://') || trimmed.startsWith('/');
}

function getEligibleCatalogBooks(): BookShowcaseItem[] {
  const seenSlugs = new Set<string>();
  const eligible: BookShowcaseItem[] = [];

  for (const book of BOOKS_DATA) {
    const slug = book.slug?.trim();
    const title = book.title?.trim();
    if (!slug || !title) continue;

    const normalizedSlug = slug.toLowerCase();
    if (seenSlugs.has(normalizedSlug)) continue;

    const coverUrl = getBookCover(slug, book.coverImage);
    if (!isValidCoverUrl(coverUrl)) continue;

    const cat = CATEGORIES_LIST.find((c) => c.categoryId === book.category);
    seenSlugs.add(normalizedSlug);
    eligible.push({
      slug,
      title,
      categoryTitle: cat ? cat.title : book.categoryLabel,
      coverUrl,
    });
  }

  return eligible;
}

/**
 * Selección inicial determinista para SSG y primera hidratación de React.
 * Reparte las 12 publicaciones de forma equilibrada entre las seis categorías.
 */
function buildDeterministicSelection(pool: BookShowcaseItem[]): RotatingBooksSelection {
  const byCategory = new Map<string, BookShowcaseItem[]>();
  for (const item of pool) {
    const bucket = byCategory.get(item.categoryTitle);
    if (bucket) {
      bucket.push(item);
    } else {
      byCategory.set(item.categoryTitle, [item]);
    }
  }

  const ordered: BookShowcaseItem[] = [];
  const buckets = Array.from(byCategory.values());
  const maxLen = buckets.reduce((acc, b) => Math.max(acc, b.length), 0);
  for (let round = 0; round < maxLen; round += 1) {
    for (const bucket of buckets) {
      if (bucket[round]) {
        ordered.push(bucket[round]);
      }
    }
  }

  return {
    discover: ordered.slice(0, ROTATING_BLOCK_SIZE),
    alsoInteresting: ordered.slice(ROTATING_BLOCK_SIZE, ROTATING_BLOCK_SIZE * 2),
  };
}

/**
 * Barajado Fisher–Yates sin reemplazo para garantizar 12 libros distintos
 * (6 en el primer bloque y 6 distintos en el segundo).
 */
function buildRandomSelection(pool: BookShowcaseItem[]): RotatingBooksSelection {
  const shuffled = pool.slice();
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return {
    discover: shuffled.slice(0, ROTATING_BLOCK_SIZE),
    alsoInteresting: shuffled.slice(ROTATING_BLOCK_SIZE, ROTATING_BLOCK_SIZE * 2),
  };
}

function getOrCreatePageLoadSelection(pool: BookShowcaseItem[]): RotatingBooksSelection {
  if (typeof window === 'undefined') {
    return buildDeterministicSelection(pool);
  }
  if (!cachedPageLoadSelection) {
    cachedPageLoadSelection = buildRandomSelection(pool);
  }
  return cachedPageLoadSelection;
}

const ResilientBookCover: React.FC<{
  book: BookShowcaseItem;
  alt: string;
  loading?: 'eager' | 'lazy';
  className?: string;
}> = ({ book, alt, loading = 'lazy', className = 'w-full h-full object-cover block' }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [book.coverUrl]);

  if (hasError || !book.coverUrl) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#f0ede6] border border-stone-200/80">
        <span className="font-serif text-lg tracking-wider text-[#163a2b]/80" aria-hidden="true">
          VM
        </span>
        <span className="mt-2 font-serif text-xs sm:text-[13px] font-semibold text-stone-800 leading-snug line-clamp-3">
          {book.title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={book.coverUrl}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

const HERO_COVER_SLUGS = ['arte-paella', 'gatos', 'velas'] as const;

const UNIVERSE_COVER_SLUGS = [
  'gallinas',
  'ansiedad-liberate',
  'habitos',
  'metabolismo',
  'ensaladas-150',
  'costura',
] as const;

const AUTHOR_CATEGORIES: AuthorCategoryCard[] = [
  {
    index: '01',
    slug: 'mascotas',
    route: '/mascotas',
    title: 'Mascotas',
    bookCount: countBooksInCategory('mascotas'),
    description:
      'Publicaciones dedicadas al cuidado, comportamiento y convivencia con nuestros animales. Una colección para quienes desean conocerlos mejor y atender sus necesidades.',
    imageSrc: '/images/blog/ventilar-gallinero-sin-corrientes.jpg',
    imageAlt: 'Gallinero de madera en un jardín rodeado de vegetación natural',
  },
  {
    index: '02',
    slug: 'mente-emociones',
    route: '/mente-emociones',
    title: 'Mente y emociones',
    bookCount: countBooksInCategory('mente-emociones'),
    description:
      'Libros que exploran el bienestar emocional, la ansiedad y la comprensión de nuestros pensamientos y sentimientos.',
    imageSrc: '/images/autor/categoria-mente-emociones.jpg',
    imageAlt: 'Rincón sereno junto a una ventana con luz natural, butaca de lino y una infusión caliente',
  },
  {
    index: '03',
    slug: 'crecimiento-personal',
    route: '/crecimiento-personal',
    title: 'Crecimiento personal',
    bookCount: countBooksInCategory('crecimiento-personal'),
    description:
      'Ideas, conocimientos y herramientas para reflexionar sobre nuestros hábitos, desarrollar nuevas perspectivas y avanzar en el aprendizaje personal.',
    imageSrc: '/images/autor/categoria-crecimiento-personal.jpg',
    imageAlt: 'Escritorio iluminado por la luz de la mañana con cuadernos de lino abiertos y un bolígrafo',
  },
  {
    index: '04',
    slug: 'cuerpo-salud',
    route: '/cuerpo-salud',
    title: 'Cuerpo y salud',
    bookCount: countBooksInCategory('cuerpo-salud'),
    description:
      'Publicaciones relacionadas con la nutrición, el cuidado corporal, el metabolismo y diferentes aspectos del bienestar físico.',
    imageSrc: '/images/autor/categoria-cuerpo-salud.jpg',
    imageAlt: 'Infusión de hierbas en tetera de cristal junto a cítricos, frutos rojos y almendras naturales',
  },
  {
    index: '05',
    slug: 'cocina',
    route: '/cocina',
    title: 'Cocina y recetas',
    bookCount: countBooksInCategory('cocina'),
    description:
      'Recetas, alimentación y propuestas culinarias para disfrutar de la cocina y descubrir nuevas formas de preparar los alimentos.',
    imageSrc: '/images/blog/organizar-despensa-semanal-rapida.jpg',
    imageAlt: 'Despensa de madera ordenada con frascos de legumbres, pasta, conservas y aceite de oliva',
  },
  {
    index: '06',
    slug: 'manos-misterio',
    route: '/manos-misterio',
    title: 'Manos y misterio',
    bookCount: countBooksInCategory('manos-misterio'),
    description:
      'Un espacio para la creatividad, las manualidades, las actividades hechas a mano y la exploración de temas relacionados con el simbolismo y el misterio.',
    imageSrc: '/images/blog/efecto-tunel-velas-caseras-prevenir.jpg',
    imageAlt: 'Vela artesanal encendida en vaso de cristal sobre posavasos de pizarra en mesa de madera',
  },
];

export const AboutAuthorPage: React.FC = () => {
  const heroCovers = HERO_COVER_SLUGS.map(resolveBookItem).filter(
    (item): item is BookShowcaseItem => item !== null
  );
  const universeCovers = UNIVERSE_COVER_SLUGS.map(resolveBookItem).filter(
    (item): item is BookShowcaseItem => item !== null
  );
  const eligibleBooks = useMemo(() => getEligibleCatalogBooks(), []);
  // Inicialización determinista para coincidir exactamente con el HTML prerenderizado (SSG).
  const [rotatingSelection, setRotatingSelection] = useState<RotatingBooksSelection>(() =>
    buildDeterministicSelection(eligibleBooks)
  );

  useEffect(() => {
    setRotatingSelection(getOrCreatePageLoadSelection(eligibleBooks));
  }, [eligibleBooks]);

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbf9] text-stone-900 font-sans selection:bg-stone-200">
      <GlobalNavbar />

      <main className="flex-1">
        {/* ====================================================================
            BLOQUE 1. PORTADA EDITORIAL
            ==================================================================== */}
        <section
          aria-labelledby="autora-hero-heading"
          className="bg-[#fbfbf9] pt-8 pb-16 sm:pt-12 sm:pb-22 lg:pt-14 lg:pb-24 border-b border-stone-200/80"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            {/* Migas de pan discretas */}
            <nav
              aria-label="Migas de pan"
              className="mb-8 sm:mb-10 text-xs sm:text-sm text-stone-600 font-sans"
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    to="/"
                    className="hover:text-[#163a2b] underline-offset-4 hover:underline transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                  >
                    Inicio
                  </Link>
                </li>
                <li aria-hidden="true" className="text-stone-400">
                  /
                </li>
                <li className="text-stone-900 font-medium" aria-current="page">
                  Sobre la autora
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-10 lg:gap-14 items-center">
              {/* Columna de texto principal */}
              <div className="max-w-2xl">
                <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                  Autora y biblioteca editorial
                </p>

                <h1
                  id="autora-hero-heading"
                  className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight text-stone-900 leading-[1.06] text-balance"
                >
                  Victoria Maciass
                </h1>

                <p className="mt-4 sm:mt-5 font-serif text-lg sm:text-xl lg:text-[22px] text-stone-800 leading-snug">
                  Autora de libros sobre salud, bienestar, animales, cocina, crecimiento personal y mucho más.
                </p>

                <p className="mt-5 text-[15.5px] sm:text-[17px] text-stone-700 leading-[1.78] font-sans">
                  La curiosidad es el punto de partida de muchos descubrimientos. Me gusta aprender, explorar diferentes disciplinas y convertir los conocimientos que encuentro en publicaciones claras, prácticas y cercanas. Esta biblioteca reúne una parte de ese recorrido.
                </p>

                <blockquote className="mt-7 py-4 border-y border-stone-200/90">
                  <p className="font-serif text-lg sm:text-[19px] font-semibold text-stone-900 leading-snug italic">
                    Una curiosidad que no entiende de fronteras. Una biblioteca con muchos caminos por descubrir.
                  </p>
                </blockquote>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5">
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold text-white bg-[#163a2b] hover:bg-[#102a1f] rounded-xl transition-colors shadow-2xs whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-2"
                  >
                    <span>Explorar la biblioteca</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  <a
                    href="#seleccion-libros"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[15px] font-semibold text-stone-800 hover:text-[#163a2b] transition-colors whitespace-nowrap shrink-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                  >
                    <span>Descubrir los libros</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Columna visual: fotografía ambiental editorial + tres portadas reales */}
              <div className="relative">
                <figure className="m-0">
                  <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-[#f0ede6]">
                    <img
                      src="/images/autor/escritorio-editorial.jpg"
                      alt="Escritorio editorial iluminado por luz natural con libros de lino, cuaderno abierto, taza de infusión, romero y vela de cera"
                      width={1200}
                      height={896}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[4/3] object-cover block"
                    />
                  </div>
                </figure>

                {heroCovers.length > 0 && (
                  <div className="mt-5 grid grid-cols-3 gap-3.5 sm:gap-4 px-1 sm:px-3">
                    {heroCovers.map((book) => (
                      <Link
                        key={book.slug}
                        to={`/${book.slug}`}
                        title={`Ver el libro ${book.title}`}
                        className="group block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-2"
                      >
                        <div className="aspect-[2/3] w-full rounded-lg overflow-hidden bg-[#f0ede6] shadow-[0_10px_24px_-10px_rgba(28,25,23,0.28)] transition-transform duration-200 group-hover:-translate-y-1">
                          <ResilientBookCover
                            book={book}
                            alt={`Portada de ${book.title}, de Victoria Maciass`}
                            loading="eager"
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            BLOQUE 2. DETRÁS DE LA AUTORA
            ==================================================================== */}
        <section
          aria-labelledby="detras-autora-heading"
          className="bg-white py-16 sm:py-22 lg:py-26 border-b border-stone-200/80"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-10 lg:gap-16 items-start">
              {/* Fotografía ambiental (huerta, cocina y cuaderno) */}
              <div className="lg:sticky lg:top-24">
                <figure className="m-0">
                  <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-[#f0ede6]">
                    <img
                      src="/images/autor/cocina-huerta.jpg"
                      alt="Mesa de cocina mediterránea junto a una ventana al jardín con tomates recién recogidos, hierbas aromáticas, aceite de oliva y cuaderno abierto"
                      width={1100}
                      height={821}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[4/3] object-cover block"
                    />
                  </div>
                  <figcaption className="mt-3 font-serif italic text-[13px] text-stone-500 leading-relaxed">
                    Huerta, ingredientes naturales y cuadernos de notas: aprender desde lo cotidiano.
                  </figcaption>
                </figure>

                <div className="mt-6 pt-5 border-t border-stone-200/85 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] text-stone-600 font-sans tabular-nums">
                  <span className="font-semibold text-stone-900">{BOOKS_DATA.length} publicaciones</span>
                  <span aria-hidden="true" className="text-stone-300">·</span>
                  <span>{CATEGORIES_LIST.length} áreas temáticas</span>
                  <span aria-hidden="true" className="text-stone-300">·</span>
                  <span>Blog editorial gratuito</span>
                </div>
              </div>

              {/* Relato editorial */}
              <div className="max-w-[65ch]">
                <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                  Detrás de la autora
                </p>

                <h2
                  id="detras-autora-heading"
                  className="font-serif text-3xl sm:text-[34px] lg:text-[38px] font-bold tracking-tight text-stone-900 leading-[1.16] text-balance"
                >
                  Una mente curiosa, muchos intereses y una misma pasión por aprender.
                </h2>

                <div className="mt-7 space-y-5 text-[16px] sm:text-[17px] text-stone-700 leading-[1.82] font-sans">
                  <p className="first-letter:float-left first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.88] first-letter:mr-2.5 first-letter:mt-1 first-letter:text-[#163a2b]">
                    Soy Victoria Maciass y siempre he sentido una especial curiosidad por comprender cómo funcionan las cosas y qué podemos aprender de nuestras propias experiencias.
                  </p>
                  <p>
                    No me gusta limitarme a un solo tema. A lo largo de los años me he interesado por la nutrición, la salud, el bienestar emocional, la cocina, los animales, las actividades creativas y muchas otras materias que han despertado mi atención.
                  </p>
                  <p>
                    Algunos de estos intereses nacieron de experiencias personales. Otros surgieron de la necesidad de aprender algo nuevo, resolver una duda o descubrir una manera diferente de hacer las cosas.
                  </p>
                  <p>
                    Mi interés por la salud, por ejemplo, está relacionado con experiencias propias con el peso, la ansiedad y el estrés. Estas vivencias despertaron mi deseo de profundizar en la nutrición y el bienestar, y me llevaron a estudiar y formarme en diferentes áreas.
                  </p>
                  <p>
                    La cocina es otra de mis grandes aficiones. Disfruto preparando recetas con ingredientes naturales y aprovechando los productos de mi pequeña huerta. Me gusta conocer los alimentos, experimentar con ellos y descubrir nuevas posibilidades.
                  </p>
                  <p>
                    También me interesan los animales, su comportamiento y sus necesidades. Y encuentro espacio para otras inquietudes como la costura, las manualidades, las velas, el simbolismo y los temas relacionados con el misterio.
                  </p>
                  <p>
                    No considero que todos estos intereses tengan que estar separados. Para mí representan distintas formas de aprender, experimentar y conocer mejor el mundo que nos rodea.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            BLOQUE 3. EL UNIVERSO EDITORIAL
            ==================================================================== */}
        <section
          aria-labelledby="universo-editorial-heading"
          className="bg-[#f4f1ea] py-16 sm:py-22 lg:py-26 border-b border-stone-200/80"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                  El universo editorial
                </p>

                <h2
                  id="universo-editorial-heading"
                  className="font-serif text-3xl sm:text-[34px] lg:text-[38px] font-bold tracking-tight text-stone-900 leading-[1.16] text-balance"
                >
                  ¿Qué tienen en común todos mis libros?
                </h2>

                <div className="mt-6 space-y-4 text-[15.5px] sm:text-[16.5px] text-stone-700 leading-[1.8] font-sans">
                  <p>
                    A primera vista, hablar de nutrición, aprender a cuidar de un perro, preparar una receta, comprender las emociones o descubrir una actividad creativa puede parecer una mezcla de intereses sin relación.
                  </p>
                  <p>
                    Sin embargo, todos estos temas tienen algo en común: el deseo de aprender y encontrar conocimientos que podamos incorporar a nuestra vida.
                  </p>
                  <p>
                    Mi biblioteca nace precisamente de esa idea.
                  </p>
                  <p>
                    Cada libro se centra en una materia concreta. Algunos abordan cuestiones relacionadas con el cuidado personal y los hábitos cotidianos; otros exploran el mundo animal, la alimentación, las emociones o las actividades creativas.
                  </p>
                  <p>
                    No intento reunir todos estos conocimientos en una única disciplina. Prefiero dar a cada tema su propio espacio, desarrollarlo con atención y convertirlo en una publicación independiente.
                  </p>
                  <p>
                    Por eso, la biblioteca de Victoria Maciass no se limita a una temática. Es un conjunto de intereses que refleja diferentes facetas de la vida cotidiana.
                  </p>
                </div>
              </div>

              {/* Composición escalonada de portadas reales (una por cada categoría) */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-6 lg:pb-6">
                  {universeCovers.map((book, idx) => (
                    <Link
                      key={book.slug}
                      to={`/${book.slug}`}
                      className={`group block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f1ea] ${
                        idx % 3 === 1 ? 'sm:translate-y-6' : ''
                      }`}
                    >
                      <div className="aspect-[2/3] w-full rounded-lg overflow-hidden bg-white shadow-[0_14px_30px_-12px_rgba(28,25,23,0.28)] transition-transform duration-200 group-hover:-translate-y-1.5">
                        <ResilientBookCover
                          book={book}
                          alt={`Portada de ${book.title}, de Victoria Maciass`}
                          loading="lazy"
                        />
                      </div>
                      <p className="mt-2.5 text-xs text-stone-600 font-sans truncate">
                        {book.categoryTitle}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            BLOQUE 4. SEIS CAMINOS PARA DESCUBRIR LA BIBLIOTECA
            ==================================================================== */}
        <section
          aria-labelledby="seis-caminos-heading"
          className="bg-[#fbfbf9] py-16 sm:py-22 lg:py-26 border-b border-stone-200/80"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12 sm:mb-14">
              <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                Seis caminos editoriales
              </p>
              <h2
                id="seis-caminos-heading"
                className="font-serif text-3xl sm:text-[34px] lg:text-[40px] font-bold tracking-tight text-stone-900 leading-[1.14] text-balance"
              >
                Un universo de libros para diferentes intereses.
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
                Cada persona busca respuestas, conocimientos o inspiración en lugares diferentes. Por eso, mi biblioteca está organizada en distintas áreas temáticas que permiten encontrar fácilmente aquello que más interesa a cada lector.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {AUTHOR_CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  to={category.route}
                  className="group flex flex-col bg-white border border-stone-200/90 rounded-2xl overflow-hidden transition-colors duration-200 hover:border-[#163a2b]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-2"
                >
                  <div className="overflow-hidden bg-[#f0ede6]">
                    <img
                      src={category.imageSrc}
                      alt={category.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[4/3] object-cover block transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between p-6">
                    <div>
                      <p className="text-xs text-stone-500 font-sans tabular-nums">
                        {category.index}
                        <span aria-hidden="true" className="mx-1.5 text-stone-300">·</span>
                        {category.bookCount} {category.bookCount === 1 ? 'libro' : 'libros'}
                      </p>

                      <h3 className="mt-2 font-serif text-[22px] font-bold text-stone-900 leading-snug group-hover:text-[#163a2b] transition-colors">
                        {category.title}
                      </h3>

                      <p className="mt-2.5 text-[14.5px] sm:text-[15px] text-stone-700 leading-relaxed font-sans">
                        {category.description}
                      </p>
                    </div>

                    <span className="mt-6 pt-4 border-t border-stone-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#163a2b] group-hover:text-[#102a1f] transition-colors">
                      <span>Ver {category.title}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            BLOQUE 5. MI FORMA DE ESCRIBIR
            ==================================================================== */}
        <section
          aria-labelledby="forma-escribir-heading"
          className="bg-white py-16 sm:py-22 lg:py-26 border-b border-stone-200/80"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-10 lg:gap-16 items-center">
              <div className="max-w-[64ch] order-2 lg:order-1">
                <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                  Mi forma de escribir
                </p>

                <h2
                  id="forma-escribir-heading"
                  className="font-serif text-3xl sm:text-[34px] lg:text-[38px] font-bold tracking-tight text-stone-900 leading-[1.16] text-balance"
                >
                  Libros para aprender, descubrir y poner en práctica.
                </h2>

                <div className="mt-6 space-y-5 text-[16px] sm:text-[17px] text-stone-700 leading-[1.82] font-sans">
                  <p>
                    Cuando preparo una publicación, me gusta que el lector pueda encontrar algo más que una acumulación de información.
                  </p>
                  <p>
                    Busco que los contenidos tengan una estructura clara, que los conceptos se expliquen de manera comprensible y que el conocimiento pueda trasladarse, cuando corresponda, a situaciones de la vida cotidiana.
                  </p>
                  <p>
                    No creo en las fórmulas universales ni en las promesas milagrosas. Cada persona tiene sus circunstancias y cada materia requiere su propio enfoque.
                  </p>
                  <p>
                    Por eso, mis libros intentan mantener un equilibrio entre información, claridad y utilidad. Me interesa que puedan consultarse, que despierten nuevas preguntas y que ayuden al lector a profundizar en los temas que le interesan.
                  </p>
                  <p>
                    Mi intención es compartir conocimientos de una manera cercana, sin complicar innecesariamente las cosas y sin perder de vista la importancia de aprender de forma continua.
                  </p>
                </div>
              </div>

              <figure className="m-0 order-1 lg:order-2">
                <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-[#f0ede6]">
                  <img
                    src="/images/autor/estudio-escritura.jpg"
                    alt="Estudio de lectura y escritura junto a la ventana con libro abierto, gafas de lectura, cuaderno verde y ramas de olivo"
                    width={1100}
                    height={821}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover block"
                  />
                </div>
                <figcaption className="mt-3 font-serif italic text-[13px] text-stone-500 leading-relaxed">
                  Estructura clara, lectura cercana y contenidos pensados para consultarse una y otra vez.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ====================================================================
            BLOQUE 6A. DESCUBRE ALGUNOS DE MIS LIBROS (selección rotativa: 6)
            ==================================================================== */}
        <section
          id="seleccion-libros"
          aria-labelledby="seleccion-libros-heading"
          className="bg-[#fbfbf9] py-16 sm:py-22 lg:py-24 border-b border-stone-200/80"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-11 sm:mb-13">
              <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                Selección del catálogo
              </p>
              <h2
                id="seleccion-libros-heading"
                className="font-serif text-3xl sm:text-[34px] lg:text-[40px] font-bold tracking-tight text-stone-900 leading-[1.14] text-balance"
              >
                Descubre algunos de mis libros
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
                Detrás de cada publicación hay un tema que me ha despertado interés y que he querido desarrollar en profundidad. Aquí tienes una selección de seis títulos de la biblioteca que se renueva en cada nueva visita.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-9 sm:gap-x-8 sm:gap-y-11">
              {rotatingSelection.discover.map((book) => (
                <article key={book.slug} className="flex flex-col">
                  <Link
                    to={`/${book.slug}`}
                    className="group flex flex-col flex-1 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-4"
                  >
                    <div className="aspect-[2/3] w-full rounded-lg overflow-hidden bg-[#f0ede6] shadow-[0_14px_28px_-12px_rgba(28,25,23,0.24)] transition-transform duration-200 group-hover:-translate-y-1.5">
                      <ResilientBookCover
                        book={book}
                        alt={`Portada del libro ${book.title}, de Victoria Maciass`}
                        loading="lazy"
                      />
                    </div>

                    <p className="mt-3.5 text-xs text-stone-500 font-sans truncate">
                      {book.categoryTitle}
                    </p>
                    <h3 className="mt-1 font-serif text-[16px] sm:text-[18px] font-bold text-stone-900 leading-snug group-hover:text-[#163a2b] transition-colors line-clamp-2 min-h-[2.7rem] sm:min-h-[3.1rem]">
                      {book.title}
                    </h3>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            BLOQUE 6B. TAMBIÉN PUEDE INTERESARTE (6 libros distintos sin repetir)
            ==================================================================== */}
        <section
          id="tambien-puede-interesarte"
          aria-labelledby="tambien-interesarte-heading"
          className="bg-[#f4f1ea] py-16 sm:py-22 lg:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-11 sm:mb-13">
              <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                Más lecturas de la biblioteca
              </p>
              <h2
                id="tambien-interesarte-heading"
                className="font-serif text-3xl sm:text-[34px] lg:text-[40px] font-bold tracking-tight text-stone-900 leading-[1.14] text-balance"
              >
                También puede interesarte
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
                Otras seis publicaciones diferentes del catálogo para seguir explorando nuevas materias y enfoques cotidianos.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-9 sm:gap-x-8 sm:gap-y-11">
              {rotatingSelection.alsoInteresting.map((book) => (
                <article key={book.slug} className="flex flex-col">
                  <Link
                    to={`/${book.slug}`}
                    className="group flex flex-col flex-1 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f1ea]"
                  >
                    <div className="aspect-[2/3] w-full rounded-lg overflow-hidden bg-white shadow-[0_14px_28px_-12px_rgba(28,25,23,0.24)] transition-transform duration-200 group-hover:-translate-y-1.5">
                      <ResilientBookCover
                        book={book}
                        alt={`Portada del libro ${book.title}, de Victoria Maciass`}
                        loading="lazy"
                      />
                    </div>

                    <p className="mt-3.5 text-xs text-stone-600 font-sans truncate">
                      {book.categoryTitle}
                    </p>
                    <h3 className="mt-1 font-serif text-[16px] sm:text-[18px] font-bold text-stone-900 leading-snug group-hover:text-[#163a2b] transition-colors line-clamp-2 min-h-[2.7rem] sm:min-h-[3.1rem]">
                      {book.title}
                    </h3>
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-[15px] sm:text-[16px] font-semibold text-white bg-[#163a2b] hover:bg-[#102a1f] rounded-xl transition-colors shadow-2xs whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f1ea]"
              >
                <span>Explorar todos los libros</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ====================================================================
            BLOQUE 7. CIERRE PERSONAL
            ==================================================================== */}
        <section
          aria-labelledby="cierre-personal-heading"
          className="bg-[#163a2b] text-[#fbfbf9] py-18 sm:py-24 lg:py-28"
        >
          <div className="max-w-2xl mx-auto px-5 sm:px-6 text-center">
            <div aria-hidden="true" className="w-12 h-px bg-[#d6e0d9]/40 mx-auto mb-8" />

            <h2
              id="cierre-personal-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#fbfbf9] leading-[1.15] text-balance"
            >
              Siempre hay algo nuevo por descubrir.
            </h2>

            <div className="mt-7 space-y-5 text-[16px] sm:text-[17.5px] text-[#e8ede9] leading-[1.82] font-sans tracking-[0.005em]">
              <p>
                Me gusta pensar que aprender no tiene un punto final. Siempre existe un tema que despierta nuestra curiosidad, una idea que nos hace reflexionar o algo nuevo que podemos incorporar a nuestra vida.
              </p>
              <p>
                Si compartes esa inquietud, te invito a recorrer esta biblioteca, descubrir sus diferentes temas y encontrar aquellas publicaciones que conecten con tus propios intereses.
              </p>
              <p>
                Gracias por acercarte a este pequeño universo editorial.
              </p>
            </div>

            <p className="mt-9 font-serif text-2xl sm:text-[26px] italic font-medium text-[#fbfbf9] tracking-wide">
              Victoria Maciass
            </p>

            <div className="mt-10">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-[15px] sm:text-[16px] font-semibold text-[#163a2b] bg-[#fbfbf9] hover:bg-[#ebe7dc] rounded-xl transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fbfbf9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#163a2b]"
              >
                <span>Entrar en la biblioteca</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
