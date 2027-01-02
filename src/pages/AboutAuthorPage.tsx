import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GlobalNavbar } from '../components/GlobalNavbar';
import { Footer } from '../components/Footer';
import { BOOKS_DATA } from '../data/booksData';
import { CATEGORIES_LIST } from '../data/categoriesData';
import { getBookCover } from '../data/bookCovers';
import {
  BLOG_CATEGORIES,
  getBlogArticleRoute,
  getPublishedArticlesByCategory,
} from '../data/blogData';
import type { CategoryId } from '../types/book';
import type { BlogCategorySlug } from '../types/blog';

interface BookShowcaseItem {
  slug: string;
  title: string;
  categoryId: CategoryId;
  categoryTitle: string;
  coverUrl: string;
}

interface BlogHighlightItem {
  id: string;
  categorySlug: BlogCategorySlug;
  categoryTitle: string;
  categoryRoute: string;
  articleTitle: string;
  articleDescription: string;
  articleRoute: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

interface AuthorPageSelection {
  heroBooks: BookShowcaseItem[];
  universeBooks: BookShowcaseItem[];
  blogHighlights: BlogHighlightItem[];
  discoverBooks: BookShowcaseItem[];
  alsoInterestingBooks: BookShowcaseItem[];
}

// Categorías asignadas a las tres posiciones editoriales de la portada.
const HERO_CATEGORY_SLOTS: readonly CategoryId[] = [
  'cocina-recetas',
  'mascotas',
  'manualidades-esoterismo',
];

const ROTATING_BLOCK_SIZE = 6;

// Caché por carga completa de página: mantiene estables las selecciones
// durante la navegación interna y genera una nueva rotación al recargar.
let cachedAuthorPageSelection: AuthorPageSelection | null = null;

function isValidCoverUrl(url: string): boolean {
  const trimmed = url.trim();
  return trimmed.startsWith('https://') || trimmed.startsWith('/');
}

/**
 * Construye URL optimizada WebP/AVIF desde ImageKit respetando query params existentes.
 */
function buildImageKitTransform(url: string, width: number, format: 'webp' | 'auto' = 'webp'): string {
  if (!url.includes('ik.imagekit.io/')) return url;
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}tr=w-${width},f-${format},q-82`;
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
      categoryId: book.category,
      categoryTitle: cat ? cat.title : book.categoryLabel,
      coverUrl,
    });
  }

  return eligible;
}

function getEligibleBlogByCategory(): Map<BlogCategorySlug, BlogHighlightItem[]> {
  const map = new Map<BlogCategorySlug, BlogHighlightItem[]>();

  for (const blogCat of BLOG_CATEGORIES) {
    const articles = getPublishedArticlesByCategory(blogCat.slug);
    const items: BlogHighlightItem[] = [];

    for (const article of articles) {
      if (article.status !== 'published') continue;
      if (!article.slug || !article.title || !article.coverImage?.src) continue;

      items.push({
        id: article.id,
        categorySlug: blogCat.slug,
        categoryTitle: blogCat.title,
        categoryRoute: blogCat.route,
        articleTitle: article.title,
        articleDescription: article.seoDescription,
        articleRoute: getBlogArticleRoute(article),
        imageSrc: article.coverImage.src,
        imageAlt: article.coverImage.alt || article.title,
        imageWidth: article.coverImage.width || 1200,
        imageHeight: article.coverImage.height || 670,
      });
    }

    if (items.length > 0) {
      map.set(blogCat.slug, items);
    }
  }

  return map;
}

function shuffle<T>(items: T[]): T[] {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickFromCategory(
  pool: BookShowcaseItem[],
  categoryId: CategoryId,
  usedSlugs: Set<string>,
  randomized: boolean
): BookShowcaseItem | null {
  const categoryItems = pool.filter((b) => b.categoryId === categoryId);
  if (categoryItems.length === 0) return null;

  const unused = categoryItems.filter((b) => !usedSlugs.has(b.slug));
  const candidates = unused.length > 0 ? unused : categoryItems;
  const chosen = randomized ? shuffle(candidates)[0] : candidates[0];
  if (chosen) {
    usedSlugs.add(chosen.slug);
  }
  return chosen || null;
}

/**
 * Motor unificado de selección editorial para `/sobre-la-autora`.
 * - En SSG / primera hidratación (`randomized = false`): selección determinista equilibrada.
 * - En cliente (`randomized = true`): barajado Fisher–Yates sin reemplazo, garantizando
 *   que cada bloque respete sus categorías y evitando duplicar libros en toda la página.
 */
function buildAuthorPageSelection(
  bookPool: BookShowcaseItem[],
  blogMap: Map<BlogCategorySlug, BlogHighlightItem[]>,
  randomized: boolean
): AuthorPageSelection {
  const usedSlugs = new Set<string>();

  // Bloque 1: 3 libros respetando sus categorías asignadas (sin repetir)
  const heroBooks: BookShowcaseItem[] = [];
  for (const catId of HERO_CATEGORY_SLOTS) {
    const picked = pickFromCategory(bookPool, catId, usedSlugs, randomized);
    if (picked) heroBooks.push(picked);
  }

  // Bloque 3: exactamente 1 libro por cada una de las 6 categorías reales
  const universeBooks: BookShowcaseItem[] = [];
  for (const cat of CATEGORIES_LIST) {
    const picked = pickFromCategory(bookPool, cat.categoryId, usedSlugs, randomized);
    if (picked) universeBooks.push(picked);
  }

  // Bloque 4: exclusivamente publicaciones reales del blog (1 por categoría disponible)
  const blogHighlights: BlogHighlightItem[] = [];
  for (const blogCat of BLOG_CATEGORIES) {
    const candidates = blogMap.get(blogCat.slug);
    if (!candidates || candidates.length === 0) continue;
    const chosen = randomized ? shuffle(candidates)[0] : candidates[0];
    if (chosen) blogHighlights.push(chosen);
  }

  // Bloques 6A y 6B: 6 + 6 libros distintos sin solapamiento (evitando repetir portadas ya cargadas)
  const remaining = bookPool.filter((b) => !usedSlugs.has(b.slug));
  let orderedRemaining: BookShowcaseItem[];

  if (randomized) {
    orderedRemaining = shuffle(remaining);
  } else {
    // Reparto round-robin por categoría para máxima diversidad en el HTML SSG
    const byCat = new Map<CategoryId, BookShowcaseItem[]>();
    for (const item of remaining) {
      const bucket = byCat.get(item.categoryId);
      if (bucket) bucket.push(item);
      else byCat.set(item.categoryId, [item]);
    }
    const buckets = Array.from(byCat.values());
    const maxLen = buckets.reduce((acc, b) => Math.max(acc, b.length), 0);
    orderedRemaining = [];
    for (let round = 0; round < maxLen; round += 1) {
      for (const bucket of buckets) {
        if (bucket[round]) orderedRemaining.push(bucket[round]);
      }
    }
  }

  // Si por algún motivo quedaran menos de 12 libros sin usar, completar desde los no incluidos en 6A
  const discoverBooks = orderedRemaining.slice(0, ROTATING_BLOCK_SIZE);
  const discoverSlugSet = new Set(discoverBooks.map((b) => b.slug));
  const alsoPool = orderedRemaining.slice(ROTATING_BLOCK_SIZE);
  const alsoInterestingBooks = alsoPool.slice(0, ROTATING_BLOCK_SIZE);
  if (alsoInterestingBooks.length < ROTATING_BLOCK_SIZE) {
    const fallbackPool = (randomized ? shuffle(bookPool) : bookPool).filter(
      (b) => !discoverSlugSet.has(b.slug) && !alsoInterestingBooks.some((a) => a.slug === b.slug)
    );
    alsoInterestingBooks.push(
      ...fallbackPool.slice(0, ROTATING_BLOCK_SIZE - alsoInterestingBooks.length)
    );
  }

  return {
    heroBooks,
    universeBooks,
    blogHighlights,
    discoverBooks,
    alsoInterestingBooks,
  };
}

function getOrCreatePageLoadSelection(
  bookPool: BookShowcaseItem[],
  blogMap: Map<BlogCategorySlug, BlogHighlightItem[]>
): AuthorPageSelection {
  if (typeof window === 'undefined') {
    return buildAuthorPageSelection(bookPool, blogMap, false);
  }
  if (!cachedAuthorPageSelection) {
    cachedAuthorPageSelection = buildAuthorPageSelection(bookPool, blogMap, true);
  }
  return cachedAuthorPageSelection;
}

const EditorialDecorativeImage: React.FC<{
  basePath: string;
  alt: string;
  sizes: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}> = ({ basePath, alt, sizes, width, height, priority = false, className = '' }) => (
  <picture>
    <source
      type="image/webp"
      srcSet={`${basePath}-480.webp 480w, ${basePath}-760.webp 760w, ${basePath}-1040.webp 1040w`}
      sizes={sizes}
    />
    <img
      src={`${basePath}.jpg`}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`w-full aspect-[4/3] object-cover block ${className}`}
    />
  </picture>
);

const ResilientBookCover: React.FC<{
  book: BookShowcaseItem;
  alt: string;
  sizes: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
}> = ({ book, alt, sizes, loading = 'lazy', priority = false }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [book.coverUrl]);

  if (hasError || !book.coverUrl) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-[#f0ede6]">
        <span className="font-serif text-base tracking-wider text-[#163a2b]/80" aria-hidden="true">
          VM
        </span>
        <span className="mt-1.5 font-serif text-[11px] sm:text-xs font-semibold text-stone-800 leading-snug line-clamp-3">
          {book.title}
        </span>
      </div>
    );
  }

  const srcSmall = buildImageKitTransform(book.coverUrl, 240, 'webp');
  const srcLarge = buildImageKitTransform(book.coverUrl, 400, 'webp');
  const isImageKit = book.coverUrl.includes('ik.imagekit.io/');

  return (
    <img
      src={isImageKit ? srcSmall : book.coverUrl}
      srcSet={isImageKit ? `${srcSmall} 240w, ${srcLarge} 400w` : undefined}
      sizes={isImageKit ? sizes : undefined}
      alt={alt}
      width={240}
      height={360}
      loading={loading}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-full h-full object-contain block"
    />
  );
};

const ResilientBlogImage: React.FC<{
  item: BlogHighlightItem;
}> = ({ item }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [item.imageSrc]);

  if (hasError || !item.imageSrc) {
    return (
      <div className="w-full aspect-[1200/670] flex items-center justify-center p-5 text-center bg-[#efece4] text-stone-700 font-serif text-sm">
        {item.categoryTitle}
      </div>
    );
  }

  return (
    <img
      src={item.imageSrc}
      alt={item.imageAlt}
      width={item.imageWidth}
      height={item.imageHeight}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-full aspect-[1200/670] object-cover block transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
};

export const AboutAuthorPage: React.FC = () => {
  const eligibleBooks = useMemo(() => getEligibleCatalogBooks(), []);
  const eligibleBlogMap = useMemo(() => getEligibleBlogByCategory(), []);

  // Inicialización determinista para coincidir exactamente con el HTML prerenderizado (SSG)
  // y evitar discrepancias de hidratación o saltos de altura.
  const [selection, setSelection] = useState<AuthorPageSelection>(() =>
    buildAuthorPageSelection(eligibleBooks, eligibleBlogMap, false)
  );

  useEffect(() => {
    setSelection(getOrCreatePageLoadSelection(eligibleBooks, eligibleBlogMap));
  }, [eligibleBooks, eligibleBlogMap]);

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbf9] text-stone-900 font-sans selection:bg-stone-200">
      <GlobalNavbar />

      <main className="flex-1">
        {/* ====================================================================
            BLOQUE 1. PORTADA EDITORIAL
            ==================================================================== */}
        <section
          aria-labelledby="autora-hero-heading"
          className="bg-[#fbfbf9] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-22 border-b border-stone-200/80"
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

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] gap-10 lg:gap-14 items-center">
              {/* Columna de texto principal */}
              <div className="max-w-2xl">
                <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                  Autora y biblioteca editorial
                </p>

                <h1
                  id="autora-hero-heading"
                  className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-stone-900 leading-[1.06] text-balance"
                >
                  Victoria Maciass
                </h1>

                <p className="mt-4 sm:mt-5 font-serif text-lg sm:text-xl lg:text-[21px] text-stone-800 leading-snug">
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

              {/* Columna visual: fotografía editorial exclusiva + 3 libros rotativos por categoría */}
              <div className="w-full max-w-[460px] mx-auto lg:ml-auto lg:mr-0">
                <figure className="m-0">
                  <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-[#f0ede6]">
                    <EditorialDecorativeImage
                      basePath="/images/autor/escritorio-editorial"
                      alt="Escritorio editorial iluminado por luz natural con libros de lino, cuaderno abierto, taza de infusión, romero y vela de cera"
                      sizes="(max-width: 1023px) 92vw, 460px"
                      width={900}
                      height={675}
                      priority
                    />
                  </div>
                </figure>

                {selection.heroBooks.length > 0 && (
                  <div
                    id="portada-libros"
                    className="mt-5 grid grid-cols-3 gap-3 sm:gap-3.5 max-w-[390px] mx-auto"
                  >
                    {selection.heroBooks.map((book) => (
                      <Link
                        key={book.categoryId}
                        to={`/${book.slug}`}
                        title={`Ver el libro ${book.title} (${book.categoryTitle})`}
                        className="group block rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-2"
                      >
                        <div className="aspect-[2/3] w-full rounded-md overflow-hidden bg-white p-0.5 shadow-[0_8px_18px_-8px_rgba(28,25,23,0.24)] border border-stone-200/70 transition-transform duration-200 group-hover:-translate-y-1">
                          <ResilientBookCover
                            book={book}
                            alt={`Portada de ${book.title}, de Victoria Maciass`}
                            sizes="120px"
                            loading="eager"
                            priority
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
          className="bg-white py-16 sm:py-20 lg:py-24 border-b border-stone-200/80"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-10 lg:gap-16 items-start">
              {/* Fotografía editorial exclusiva (huerta, cocina y cuaderno) */}
              <div className="lg:sticky lg:top-24 w-full max-w-[440px] mx-auto lg:mx-0">
                <figure className="m-0">
                  <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-[#f0ede6]">
                    <EditorialDecorativeImage
                      basePath="/images/autor/cocina-huerta"
                      alt="Mesa de cocina mediterránea junto a una ventana al jardín con tomates recién recogidos, hierbas aromáticas, aceite de oliva y cuaderno abierto"
                      sizes="(max-width: 1023px) 92vw, 440px"
                      width={900}
                      height={675}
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
            BLOQUE 3. EL UNIVERSO EDITORIAL (1 libro aleatorio por cada categoría)
            ==================================================================== */}
        <section
          id="universo-editorial"
          aria-labelledby="universo-editorial-heading"
          className="bg-[#f4f1ea] py-16 sm:py-20 lg:py-24 border-b border-stone-200/80"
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

              {/* Muestra rotativa: exactamente 1 libro representativo por cada una de las 6 categorías */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-8 max-w-[540px] mx-auto lg:ml-auto lg:mr-0">
                  {selection.universeBooks.map((book) => (
                    <article key={book.categoryId} className="flex flex-col">
                      <Link
                        to={`/${book.slug}`}
                        className="group flex flex-col flex-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f1ea]"
                      >
                        <div className="aspect-[2/3] w-full max-w-[165px] mx-auto rounded-md overflow-hidden bg-white p-1 shadow-[0_10px_22px_-10px_rgba(28,25,23,0.24)] border border-stone-200/70 transition-transform duration-200 group-hover:-translate-y-1">
                          <ResilientBookCover
                            book={book}
                            alt={`Portada de ${book.title}, de Victoria Maciass`}
                            sizes="(max-width: 639px) 44vw, 165px"
                            loading="lazy"
                          />
                        </div>
                        <p className="mt-2.5 text-[11.5px] text-stone-600 font-sans truncate text-center">
                          {book.categoryTitle}
                        </p>
                        <h3 className="mt-0.5 font-serif text-[13.5px] sm:text-[14px] font-semibold text-stone-900 leading-snug text-center group-hover:text-[#163a2b] transition-colors line-clamp-2 min-h-[2.45rem]">
                          {book.title}
                        </h3>
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            BLOQUE 4. ARTÍCULOS DEL BLOG POR TEMÁTICA (exclusivamente blog real)
            ==================================================================== */}
        <section
          id="articulos-categorias"
          aria-labelledby="seis-caminos-heading"
          className="bg-[#fbfbf9] py-16 sm:py-20 lg:py-24 border-b border-stone-200/80"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-11 sm:mb-13">
              <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                Lecturas del blog editorial
              </p>
              <h2
                id="seis-caminos-heading"
                className="font-serif text-3xl sm:text-[34px] lg:text-[40px] font-bold tracking-tight text-stone-900 leading-[1.14] text-balance"
              >
                Un universo de libros para diferentes intereses.
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
                Junto al catálogo de libros, el blog ofrece artículos gratuitos organizados en las mismas seis temáticas para resolver dudas concretas y descubrir nuevas ideas en cada visita.
              </p>
            </div>

            {selection.blogHighlights.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {selection.blogHighlights.map((item) => (
                  <article
                    key={item.categorySlug}
                    className="flex flex-col bg-white border border-stone-200/90 rounded-2xl overflow-hidden transition-colors duration-200 hover:border-[#163a2b]/50"
                  >
                    <Link
                      to={item.articleRoute}
                      className="group flex flex-col flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#163a2b]"
                    >
                      <div className="overflow-hidden bg-[#f0ede6]">
                        <ResilientBlogImage item={item} />
                      </div>

                      <div className="flex-1 flex flex-col justify-between p-5 sm:p-6">
                        <div>
                          <p className="text-xs font-medium text-[#163a2b] font-sans">
                            {item.categoryTitle}
                          </p>

                          <h3 className="mt-1.5 font-serif text-[19px] sm:text-[20px] font-bold text-stone-900 leading-snug group-hover:text-[#163a2b] transition-colors line-clamp-2 min-h-[3.2rem]">
                            {item.articleTitle}
                          </h3>

                          <p className="mt-2.5 text-[14px] sm:text-[14.5px] text-stone-700 leading-relaxed font-sans line-clamp-3 min-h-[4.4rem]">
                            {item.articleDescription}
                          </p>
                        </div>

                        <span className="mt-5 pt-3.5 border-t border-stone-100 inline-flex items-center gap-1.5 text-sm font-semibold text-[#163a2b] group-hover:text-[#102a1f] transition-colors">
                          <span>Leer artículo</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
            BLOQUE 5. MI FORMA DE ESCRIBIR
            ==================================================================== */}
        <section
          aria-labelledby="forma-escribir-heading"
          className="bg-white py-16 sm:py-20 lg:py-24 border-b border-stone-200/80"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] gap-10 lg:gap-16 items-center">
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

              <figure className="m-0 order-1 lg:order-2 w-full max-w-[460px] mx-auto lg:ml-auto lg:mr-0">
                <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-[#f0ede6]">
                  <EditorialDecorativeImage
                    basePath="/images/autor/estudio-escritura"
                    alt="Estudio de lectura y escritura junto a la ventana con libro abierto, gafas de lectura, cuaderno verde y ramas de olivo"
                    sizes="(max-width: 1023px) 92vw, 460px"
                    width={900}
                    height={675}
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
          className="bg-[#fbfbf9] py-16 sm:py-20 lg:py-22 border-b border-stone-200/80"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                Selección del catálogo
              </p>
              <h2
                id="seleccion-libros-heading"
                className="font-serif text-3xl sm:text-[34px] lg:text-[38px] font-bold tracking-tight text-stone-900 leading-[1.14] text-balance"
              >
                Descubre algunos de mis libros
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
                Detrás de cada publicación hay un tema que me ha despertado interés y que he querido desarrollar en profundidad. Aquí tienes una selección de seis títulos de la biblioteca que se renueva en cada nueva visita.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 sm:gap-x-5 sm:gap-y-9">
              {selection.discoverBooks.map((book) => (
                <article key={book.slug} className="flex flex-col">
                  <Link
                    to={`/${book.slug}`}
                    className="group flex flex-col flex-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-4"
                  >
                    <div className="aspect-[2/3] w-full max-w-[180px] mx-auto rounded-md overflow-hidden bg-white p-1 shadow-[0_10px_22px_-10px_rgba(28,25,23,0.22)] border border-stone-200/70 transition-transform duration-200 group-hover:-translate-y-1">
                      <ResilientBookCover
                        book={book}
                        alt={`Portada del libro ${book.title}, de Victoria Maciass`}
                        sizes="(max-width: 639px) 44vw, (max-width: 1023px) 28vw, 175px"
                        loading="lazy"
                      />
                    </div>

                    <p className="mt-3 text-[11.5px] text-stone-500 font-sans truncate">
                      {book.categoryTitle}
                    </p>
                    <h3 className="mt-1 font-serif text-[14px] sm:text-[14.5px] font-bold text-stone-900 leading-snug group-hover:text-[#163a2b] transition-colors line-clamp-2 min-h-[2.55rem]">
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
          className="bg-[#f4f1ea] py-16 sm:py-20 lg:py-22"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#163a2b] font-sans mb-3">
                Más lecturas de la biblioteca
              </p>
              <h2
                id="tambien-interesarte-heading"
                className="font-serif text-3xl sm:text-[34px] lg:text-[38px] font-bold tracking-tight text-stone-900 leading-[1.14] text-balance"
              >
                También puede interesarte
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
                Otras seis publicaciones diferentes del catálogo para seguir explorando nuevas materias y enfoques cotidianos.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 sm:gap-x-5 sm:gap-y-9">
              {selection.alsoInterestingBooks.map((book) => (
                <article key={book.slug} className="flex flex-col">
                  <Link
                    to={`/${book.slug}`}
                    className="group flex flex-col flex-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f1ea]"
                  >
                    <div className="aspect-[2/3] w-full max-w-[180px] mx-auto rounded-md overflow-hidden bg-white p-1 shadow-[0_10px_22px_-10px_rgba(28,25,23,0.22)] border border-stone-200/70 transition-transform duration-200 group-hover:-translate-y-1">
                      <ResilientBookCover
                        book={book}
                        alt={`Portada del libro ${book.title}, de Victoria Maciass`}
                        sizes="(max-width: 639px) 44vw, (max-width: 1023px) 28vw, 175px"
                        loading="lazy"
                      />
                    </div>

                    <p className="mt-3 text-[11.5px] text-stone-600 font-sans truncate">
                      {book.categoryTitle}
                    </p>
                    <h3 className="mt-1 font-serif text-[14px] sm:text-[14.5px] font-bold text-stone-900 leading-snug group-hover:text-[#163a2b] transition-colors line-clamp-2 min-h-[2.55rem]">
                      {book.title}
                    </h3>
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-12 text-center">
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
          className="bg-[#163a2b] text-[#fbfbf9] py-18 sm:py-22 lg:py-26"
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
