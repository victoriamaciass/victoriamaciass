import type {
  BlogArticle,
  BlogCategoryInfo,
  BlogCategorySlug,
} from '../types/blog';
import { BLOG_ARTICLES_BATCH_1 } from './blogArticlesBatch1';

export const BLOG_CATEGORIES: BlogCategoryInfo[] = [
  {
    slug: 'mascotas',
    route: '/blog/mascotas',
    title: 'Mascotas',
    navLabel: 'Mascotas',
    shortDescription:
      'Artículos sobre convivencia, cuidados cotidianos y comprensión del comportamiento en perros, gatos y gallinas.',
    editorialIntro:
      'Este espacio reúne futuras lecturas centradas en el cuidado responsable, la convivencia y el comportamiento de los animales con los que compartimos el hogar.',
    relatedCatalogRoute: '/mascotas',
    relatedCatalogLabel: 'Ver libros de Mascotas',
  },
  {
    slug: 'mente',
    route: '/blog/mente',
    title: 'Mente y emociones',
    navLabel: 'Mente y emociones',
    shortDescription:
      'Lecturas orientadas a comprender la ansiedad, la gestión emocional, el descanso y el bienestar mental en el día a día.',
    editorialIntro:
      'Aquí se publicarán artículos divulgativos dedicados a las emociones, el manejo del estrés, la calma cotidiana y el cuidado del bienestar mental.',
    relatedCatalogRoute: '/mente-emociones',
    relatedCatalogLabel: 'Ver libros de Mente y emociones',
  },
  {
    slug: 'crecimiento',
    route: '/blog/crecimiento',
    title: 'Crecimiento personal',
    navLabel: 'Crecimiento personal',
    shortDescription:
      'Contenidos sobre hábitos, organización, motivación, atención plena y autoconocimiento aplicado a la rutina diaria.',
    editorialIntro:
      'Esta sección acogerá textos prácticos para reflexionar sobre los hábitos, la constancia, el enfoque personal y la construcción de rutinas sostenibles.',
    relatedCatalogRoute: '/crecimiento-personal',
    relatedCatalogLabel: 'Ver libros de Crecimiento personal',
  },
  {
    slug: 'cuerpo',
    route: '/blog/cuerpo',
    title: 'Cuerpo y salud',
    navLabel: 'Cuerpo y salud',
    shortDescription:
      'Artículos informativos sobre cuidado corporal, hábitos saludables, metabolismo, alimentación consciente y bienestar físico.',
    editorialIntro:
      'En esta categoría se incorporarán lecturas claras e informativas sobre el cuidado del cuerpo, la energía cotidiana y los hábitos vinculados al bienestar físico.',
    relatedCatalogRoute: '/cuerpo-salud',
    relatedCatalogLabel: 'Ver libros de Cuerpo y salud',
  },
  {
    slug: 'cocina',
    route: '/blog/cocina',
    title: 'Cocina y recetas',
    navLabel: 'Cocina y recetas',
    shortDescription:
      'Ideas de cocina doméstica, técnicas básicas, organización de menús, ingredientes cotidianos y preparaciones variadas.',
    editorialIntro:
      'Este apartado reunirá publicaciones sobre cocina práctica, aprovechamiento de ingredientes, planificación de comidas y tradiciones culinarias para el día a día.',
    relatedCatalogRoute: '/cocina',
    relatedCatalogLabel: 'Ver libros de Cocina y recetas',
  },
  {
    slug: 'manos',
    route: '/blog/manos',
    title: 'Manos y misterio',
    navLabel: 'Manos y misterio',
    shortDescription:
      'Publicaciones sobre manualidades, velas artesanales, costura doméstica y prácticas simbólicas o creativas.',
    editorialIntro:
      'Aquí aparecerán textos dedicados a la creación con las manos, los oficios cotidianos y las prácticas simbólicas abordadas desde una mirada reflexiva.',
    relatedCatalogRoute: '/manos-misterio',
    relatedCatalogLabel: 'Ver libros de Manos y misterio',
  },
];

/**
 * Fuente local única de artículos del blog.
 * Solo los registros con status === 'published' son visibles, enrutables e indexables.
 */
export const BLOG_ARTICLES: BlogArticle[] = [...BLOG_ARTICLES_BATCH_1];

export function getBlogCategoryBySlug(
  slug: string | undefined
): BlogCategoryInfo | undefined {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase().trim();
  return BLOG_CATEGORIES.find((cat) => cat.slug === normalized);
}

export function getBlogArticleRoute(
  article: Pick<BlogArticle, 'category' | 'slug'>
): string {
  return `/blog/${article.category}/${article.slug}`;
}

function sortByPublishedDateDesc(a: BlogArticle, b: BlogArticle): number {
  return b.publishedAt.localeCompare(a.publishedAt);
}

export function getPublishedBlogArticles(
  articles: BlogArticle[] = BLOG_ARTICLES
): BlogArticle[] {
  return articles
    .filter((article) => article.status === 'published')
    .slice()
    .sort(sortByPublishedDateDesc);
}

export function getPublishedArticlesByCategory(
  categorySlug: BlogCategorySlug,
  articles: BlogArticle[] = BLOG_ARTICLES
): BlogArticle[] {
  return getPublishedBlogArticles(articles).filter(
    (article) => article.category === categorySlug
  );
}

export function getPublishedArticleByRoute(
  categorySlug: string | undefined,
  articleSlug: string | undefined,
  articles: BlogArticle[] = BLOG_ARTICLES
): BlogArticle | undefined {
  if (!categorySlug || !articleSlug) return undefined;
  const cleanCategory = categorySlug.toLowerCase().trim();
  const cleanSlug = articleSlug.toLowerCase().trim();

  return articles.find(
    (article) =>
      article.status === 'published' &&
      article.category.toLowerCase() === cleanCategory &&
      article.slug.toLowerCase() === cleanSlug
  );
}

export function getRelatedBlogArticles(
  article: BlogArticle,
  limit = 3,
  articles: BlogArticle[] = BLOG_ARTICLES
): BlogArticle[] {
  return getPublishedBlogArticles(articles)
    .filter(
      (candidate) =>
        candidate.id !== article.id &&
        candidate.category === article.category
    )
    .slice(0, limit);
}

export function formatBlogDate(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const [, year, month, day] = match;
  const months = [
    'enero',
    'febrero',
    'marzo',
    'abril',
    'mayo',
    'junio',
    'julio',
    'agosto',
    'septiembre',
    'octubre',
    'noviembre',
    'diciembre',
  ];
  const monthIndex = Number(month) - 1;
  const monthName = months[monthIndex];
  if (!monthName) return isoDate;
  return `${Number(day)} de ${monthName} de ${year}`;
}
