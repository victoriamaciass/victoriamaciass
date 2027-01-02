import { useEffect } from 'react';
import { BOOKS_DATA } from './booksData';
import { Book } from '../types/book';
import { CATEGORIES_LIST, CategoryInfo } from './categoriesData';
import { getBookCover } from './bookCovers';
import { LEGAL_DOCUMENTS, LEGAL_ROUTES_ORDER, LegalDocumentData } from './legalDocuments';
import type { BlogArticle, BlogCategoryInfo } from '../types/blog';
import {
  BLOG_CATEGORIES,
  getBlogArticleRoute,
  getBlogCategoryBySlug,
  getPublishedArticleByRoute,
  getPublishedBlogArticles,
} from './blogData';

export interface RouteSeoData {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogUrl: string;
  ogType?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  keywords?: string;
  robots?: string;
  schemaJsonLd: object;
}

const BASE_URL = 'https://victoriamaciass.vercel.app';

/**
 * Genera el Schema.org JSON-LD para la Home
 */
function getHomeSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: `${BASE_URL}/`,
        name: 'Victoria Maciass',
        description: 'Libros y guías prácticas de cocina, salud, bienestar, mascotas, crecimiento personal y manualidades.',
        inLanguage: 'es',
        publisher: {
          '@id': `${BASE_URL}/#author`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${BASE_URL}/#author`,
        name: 'Victoria Maciass',
        url: `${BASE_URL}/`,
        image: 'https://ik.imagekit.io/hr20qlpupi/victoria/icono8-victoriamaciass.jpg',
      },
      {
        '@type': 'CollectionPage',
        '@id': `${BASE_URL}/#collection`,
        url: `${BASE_URL}/`,
        name: 'Libros y Guías Prácticas | Victoria Maciass',
        description: `Descubre ${BOOKS_DATA.length} libros y guías prácticas sobre mascotas, cocina, salud, bienestar, crecimiento personal y creatividad. Explora la biblioteca de Victoria Maciass.`,
        isPartOf: {
          '@id': `${BASE_URL}/#website`,
        },
        about: {
          '@id': `${BASE_URL}/#author`,
        },
        mainEntity: {
          '@type': 'ItemList',
          name: 'Categorías del catálogo editorial',
          numberOfItems: 6,
          itemListElement: CATEGORIES_LIST.map((cat, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: cat.title,
            url: `${BASE_URL}${cat.route}`,
          })),
        },
      },
    ],
  };
}

/**
 * Genera el Schema.org JSON-LD para una categoría
 */
function getCategorySchema(cat: CategoryInfo, books: Book[]): object {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${BASE_URL}${cat.route}#collection`,
        url: `${BASE_URL}${cat.route}`,
        name: `${cat.title} | Victoria Maciass`,
        description: cat.description,
        inLanguage: 'es',
        isPartOf: {
          '@id': `${BASE_URL}/#website`,
        },
        about: {
          '@id': `${BASE_URL}/#author`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}${cat.route}#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: cat.title,
            item: `${BASE_URL}${cat.route}`,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${BASE_URL}${cat.route}#itemlist`,
        name: cat.title,
        numberOfItems: books.length,
        itemListElement: books.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.title,
          url: `${BASE_URL}/${b.slug}`,
          image: getBookCover(b.slug, b.coverImage),
        })),
      },
    ],
  };
}

/**
 * Genera el Schema.org JSON-LD para un libro individual
 */
function getBookSchema(book: Book, preferredDescription?: string): object {
  const coverUrl = getBookCover(book.slug, book.coverImage);
  const shortDesc =
    (preferredDescription && preferredDescription.trim()) ||
    (book.synopsis && book.synopsis.trim()) ||
    `Guía práctica de ${book.title} por Victoria Maciass.`;

  const cat = CATEGORIES_LIST.find(c => c.categoryId === book.category || c.slug === book.category);
  const catTitle = cat ? cat.title : (book.categoryLabel || 'Catálogo');
  const catRoute = cat ? cat.route : `/${book.category}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Book',
        '@id': `${BASE_URL}/${book.slug}#book`,
        url: `${BASE_URL}/${book.slug}`,
        name: book.title,
        headline: book.subtitle || book.title,
        description: shortDesc,
        inLanguage: 'es',
        image: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/icono8-victoriamaciass.jpg',
        author: {
          '@type': 'Person',
          '@id': `${BASE_URL}/#author`,
          name: 'Victoria Maciass',
          url: `${BASE_URL}/`,
        },
        publisher: {
          '@type': 'Person',
          '@id': `${BASE_URL}/#author`,
          name: 'Victoria Maciass',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}/${book.slug}#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: catTitle,
            item: `${BASE_URL}${catRoute}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: book.title,
            item: `${BASE_URL}/${book.slug}`,
          },
        ],
      },
    ],
  };
}

/**
 * Genera el Schema.org JSON-LD para una página legal
 */
function getLegalSchema(doc: LegalDocumentData): object {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${BASE_URL}${doc.route}#webpage`,
        url: `${BASE_URL}${doc.route}`,
        name: doc.seoTitle,
        description: doc.seoDescription,
        inLanguage: 'es',
        dateModified: '2026-11-17',
        isPartOf: {
          '@id': `${BASE_URL}/#website`,
        },
        about: {
          '@id': `${BASE_URL}/#author`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}${doc.route}#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: doc.title,
            item: `${BASE_URL}${doc.route}`,
          },
        ],
      },
    ],
  };
}

/**
 * Genera el Schema.org JSON-LD para la página «Sobre la autora» (/sobre-la-autora)
 */
function getAboutAuthorSchema(): object {
  const pageUrl = `${BASE_URL}/sobre-la-autora`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Victoria Maciass | Autora y biblioteca de libros',
        description:
          'Conoce a Victoria Maciass, la autora detrás de una biblioteca de libros sobre salud, bienestar, emociones, mascotas, cocina, crecimiento personal y creatividad.',
        inLanguage: 'es',
        isPartOf: {
          '@id': `${BASE_URL}/#website`,
        },
        mainEntity: {
          '@id': `${BASE_URL}/#author`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${BASE_URL}/#author`,
        name: 'Victoria Maciass',
        url: pageUrl,
        image: 'https://ik.imagekit.io/hr20qlpupi/victoria/icono8-victoriamaciass.jpg',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Sobre la autora',
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

/**
 * Genera el Schema.org JSON-LD para la portada del blog (/blog)
 */
function getBlogHomeSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${BASE_URL}/blog#webpage`,
        url: `${BASE_URL}/blog`,
        name: 'Blog | Victoria Maciass',
        description:
          'Espacio editorial de Victoria Maciass organizado por categorías: mascotas, mente y emociones, crecimiento personal, cuerpo y salud, cocina y recetas, y manos y misterio.',
        inLanguage: 'es',
        isPartOf: {
          '@id': `${BASE_URL}/#website`,
        },
        about: {
          '@id': `${BASE_URL}/#author`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}/blog#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${BASE_URL}/blog`,
          },
        ],
      },
    ],
  };
}

/**
 * Genera el Schema.org JSON-LD para una categoría del blog (/blog/:categoria)
 * No emite BlogPosting ni ItemList ficticios mientras no haya artículos publicados.
 */
function getBlogCategorySchema(cat: BlogCategoryInfo): object {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${BASE_URL}${cat.route}#webpage`,
        url: `${BASE_URL}${cat.route}`,
        name: `${cat.title} — Blog | Victoria Maciass`,
        description: cat.shortDescription,
        inLanguage: 'es',
        isPartOf: {
          '@id': `${BASE_URL}/#website`,
        },
        about: {
          '@id': `${BASE_URL}/#author`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}${cat.route}#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${BASE_URL}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: cat.title,
            item: `${BASE_URL}${cat.route}`,
          },
        ],
      },
    ],
  };
}

/**
 * Genera el Schema.org JSON-LD para un artículo real publicado del blog.
 */
function getBlogArticleSchema(article: BlogArticle, cat: BlogCategoryInfo): object {
  const articleUrl = `${BASE_URL}${getBlogArticleRoute(article)}`;
  const blogPosting: Record<string, unknown> = {
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    url: articleUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    headline: article.title,
    description: article.seoDescription,
    inLanguage: 'es',
    datePublished: article.publishedAt,
    articleSection: cat.title,
    author: {
      '@type': 'Person',
      '@id': `${BASE_URL}/#author`,
      name: 'Victoria Maciass',
      url: `${BASE_URL}/`,
    },
    publisher: {
      '@type': 'Person',
      '@id': `${BASE_URL}/#author`,
      name: 'Victoria Maciass',
    },
  };

  if (article.updatedAt) {
    blogPosting.dateModified = article.updatedAt;
  }
  if (article.coverImage?.src) {
    blogPosting.image = article.coverImage.src.startsWith('/')
      ? `${BASE_URL}${article.coverImage.src}`
      : article.coverImage.src;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      blogPosting,
      {
        '@type': 'BreadcrumbList',
        '@id': `${articleUrl}#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${BASE_URL}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: cat.title,
            item: `${BASE_URL}${cat.route}`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };
}

/**
 * Obtiene los metadatos SEO unificados para cualquier ruta de la aplicación.
 * Esta es la ÚNICA FUENTE DE VERDAD para el prerenderizado y la navegación en React.
 */
function getSeoForRouteInternal(pathname: string): RouteSeoData | undefined {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  // 1. HOME
  if (cleanPath === '/') {
    return {
      title: 'Libros y Guías Prácticas | Victoria Maciass',
      description: `Descubre ${BOOKS_DATA.length} libros y guías prácticas sobre mascotas, cocina, salud, bienestar, crecimiento personal y creatividad. Explora la biblioteca de Victoria Maciass.`,
      canonical: `${BASE_URL}/`,
      ogTitle: 'Libros y Guías Prácticas | Victoria Maciass',
      ogDescription: `Descubre ${BOOKS_DATA.length} libros y guías prácticas sobre mascotas, cocina, salud, bienestar, crecimiento personal y creatividad. Explora la biblioteca de Victoria Maciass.`,
      ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/icono8-victoriamaciass.jpg',
      ogUrl: `${BASE_URL}/`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      schemaJsonLd: getHomeSchema(),
    };
  }

  // 2. CATEGORÍA: MASCOTAS
  if (cleanPath === '/mascotas') {
    const books = BOOKS_DATA.filter(b => b.category === 'mascotas');
    const cat = CATEGORIES_LIST.find(c => c.slug === 'mascotas')!;
    return {
      title: 'Libros sobre Mascotas: Perros, Gatos y Gallinas | Victoria Maciass',
      description: 'Descubre libros y guías prácticas sobre perros, gatos y gallinas. Aprende sobre sus cuidados, comportamiento, educación y convivencia.',
      canonical: `${BASE_URL}/mascotas`,
      ogTitle: 'Libros sobre Mascotas: Perros, Gatos y Gallinas | Victoria Maciass',
      ogDescription: 'Descubre libros y guías prácticas sobre perros, gatos y gallinas. Aprende sobre sus cuidados, comportamiento, educación y convivencia.',
      ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/1-gallinas-libro.jpg',
      ogUrl: `${BASE_URL}/mascotas`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      keywords: 'libros sobre mascotas, libros sobre perros, libros sobre gatos, libros sobre gallinas, guías de cuidado animal, adiestramiento canino, comportamiento de los gatos, cría de gallinas, Victoria Maciass',
      schemaJsonLd: getCategorySchema(cat, books),
    };
  }

  // 3. CATEGORÍA: MENTE Y EMOCIONES
  if (cleanPath === '/mente-emociones') {
    const books = BOOKS_DATA.filter(b => b.category === 'salud-mental');
    const cat = CATEGORIES_LIST.find(c => c.slug === 'mente-emociones')!;
    return {
      title: 'Libros de Salud Mental, Emociones y Bienestar | Victoria Maciass',
      description: 'Descubre libros y guías prácticas sobre ansiedad, ataques de pánico, gestión de las emociones y bienestar mental. Explora las publicaciones de Victoria Maciass.',
      canonical: `${BASE_URL}/mente-emociones`,
      ogTitle: 'Libros de Salud Mental, Emociones y Bienestar | Victoria Maciass',
      ogDescription: 'Descubre libros y guías prácticas sobre ansiedad, ataques de pánico, gestión de las emociones y bienestar mental. Explora las publicaciones de Victoria Maciass.',
      ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/3-ansiedad1-libro.jpg',
      ogUrl: `${BASE_URL}/mente-emociones`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      schemaJsonLd: getCategorySchema(cat, books),
    };
  }

  // 4. CATEGORÍA: CRECIMIENTO PERSONAL
  if (cleanPath === '/crecimiento-personal') {
    const books = BOOKS_DATA.filter(b => b.category === 'desarrollo-personal');
    const cat = CATEGORIES_LIST.find(c => c.slug === 'crecimiento-personal')!;
    return {
      title: 'Libros de Crecimiento Personal y Desarrollo Personal | Victoria Maciass',
      description: 'Descubre libros de crecimiento personal sobre hábitos, motivación, desarrollo de la mente y numerología. Explora guías y publicaciones de Victoria Maciass.',
      canonical: `${BASE_URL}/crecimiento-personal`,
      ogTitle: 'Libros de Crecimiento Personal | Victoria Maciass',
      ogDescription: 'Explora libros sobre hábitos, motivación, desarrollo de la mente y numerología. Descubre la colección de crecimiento personal de Victoria Maciass.',
      ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/11--habitos-libro.jpg',
      ogUrl: `${BASE_URL}/crecimiento-personal`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      schemaJsonLd: getCategorySchema(cat, books),
    };
  }

  // 5. CATEGORÍA: CUERPO Y SALUD
  if (cleanPath === '/cuerpo-salud') {
    const books = BOOKS_DATA.filter(b => b.category === 'salud-cuerpo');
    const cat = CATEGORIES_LIST.find(c => c.slug === 'cuerpo-salud')!;
    return {
      title: 'Libros de Salud, Cuidado del Cuerpo y Bienestar Físico | Victoria Maciass',
      description: 'Descubre 8 libros y guías prácticas sobre salud corporal, varices, metabolismo, celulitis, sudoración excesiva, fertilidad, dieta keto y desintoxicación con Victoria Maciass.',
      canonical: `${BASE_URL}/cuerpo-salud`,
      ogTitle: 'Libros de Salud, Cuidado del Cuerpo y Bienestar Físico | Victoria Maciass',
      ogDescription: 'Descubre 8 libros y guías prácticas sobre salud corporal, varices, metabolismo, celulitis, sudoración excesiva, fertilidad, dieta keto y desintoxicación con Victoria Maciass.',
      ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/6-varices-libro.jpg',
      ogUrl: `${BASE_URL}/cuerpo-salud`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      schemaJsonLd: getCategorySchema(cat, books),
    };
  }

  // 6. CATEGORÍA: COCINA Y RECETAS
  if (cleanPath === '/cocina') {
    const books = BOOKS_DATA.filter(b => b.category === 'cocina-recetas');
    const cat = CATEGORIES_LIST.find(c => c.slug === 'cocina')!;
    return {
      title: 'Libros de Cocina y Recetas: Recetarios Variados | Victoria Maciass',
      description: 'Descubre 18 libros de cocina y recetas: ensaladas, quinoa, carnes, pollo, paellas, arroces, galletas y cocina saludable. Explora los recetarios de Victoria Maciass.',
      canonical: `${BASE_URL}/cocina`,
      ogTitle: 'Libros de Cocina y Recetas: Recetarios Variados | Victoria Maciass',
      ogDescription: 'Descubre 18 libros de cocina y recetas: ensaladas, quinoa, carnes, pollo, paellas, arroces, galletas y cocina saludable. Explora los recetarios de Victoria Maciass.',
      ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/8-paella-arte-libro-600.jpg',
      ogUrl: `${BASE_URL}/cocina`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      schemaJsonLd: getCategorySchema(cat, books),
    };
  }

  // 7. CATEGORÍA: MANOS Y MISTERIO
  if (cleanPath === '/manos-misterio') {
    const books = BOOKS_DATA.filter(b => b.category === 'manualidades-esoterismo');
    const cat = CATEGORIES_LIST.find(c => c.slug === 'manos-misterio')!;
    return {
      title: 'Libros de Manualidades, Costura y Artesanía | Victoria Maciass',
      description: 'Descubre libros sobre manualidades, velas artesanales, costura y conjuros conscientes. Explora la colección creativa de Victoria Maciass.',
      canonical: `${BASE_URL}/manos-misterio`,
      ogTitle: 'Libros de Manualidades, Artesanía y Misterio | Victoria Maciass',
      ogDescription: 'Explora publicaciones sobre creatividad manual, elaboración de velas artesanales, costura y prácticas simbólicas.',
      ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/17-velas.jpg',
      ogUrl: `${BASE_URL}/manos-misterio`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      schemaJsonLd: getCategorySchema(cat, books),
    };
  }

  // 7a. PÁGINA «SOBRE LA AUTORA» (/sobre-la-autora)
  if (cleanPath === '/sobre-la-autora') {
    const description =
      'Conoce a Victoria Maciass, la autora detrás de una biblioteca de libros sobre salud, bienestar, emociones, mascotas, cocina, crecimiento personal y creatividad.';
    return {
      title: 'Victoria Maciass | Autora y biblioteca de libros',
      description,
      canonical: `${BASE_URL}/sobre-la-autora`,
      ogTitle: 'Victoria Maciass | Autora y biblioteca de libros',
      ogDescription: description,
      ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/icono8-victoriamaciass.jpg',
      ogUrl: `${BASE_URL}/sobre-la-autora`,
      ogType: 'profile',
      twitterCard: 'summary_large_image',
      robots: 'index, follow',
      schemaJsonLd: getAboutAuthorSchema(),
    };
  }

  // 7b. PÁGINAS LEGALES (4 RUTAS)
  const legalSlugCandidate = cleanPath.replace(/^\//, '');
  if ((LEGAL_ROUTES_ORDER as string[]).includes(legalSlugCandidate)) {
    const legalDoc = LEGAL_DOCUMENTS[legalSlugCandidate as keyof typeof LEGAL_DOCUMENTS];
    return {
      title: legalDoc.seoTitle,
      description: legalDoc.seoDescription,
      canonical: `${BASE_URL}${legalDoc.route}`,
      ogTitle: legalDoc.seoTitle,
      ogDescription: legalDoc.seoDescription,
      ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/icono8-victoriamaciass.jpg',
      ogUrl: `${BASE_URL}${legalDoc.route}`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      robots: 'noindex, follow',
      schemaJsonLd: getLegalSchema(legalDoc),
    };
  }

  // 7c. BLOG EDITORIAL (/blog, /blog/:categoria, /blog/:categoria/:slug publicados)
  if (cleanPath === '/blog') {
    return {
      title: 'Blog | Victoria Maciass',
      description:
        'Explora el blog de Victoria Maciass organizado en seis categorías temáticas: mascotas, mente y emociones, crecimiento personal, cuerpo y salud, cocina y recetas, y manos y misterio.',
      canonical: `${BASE_URL}/blog`,
      ogTitle: 'Blog | Victoria Maciass',
      ogDescription:
        'Explora el blog de Victoria Maciass organizado en seis categorías temáticas.',
      ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/icono8-victoriamaciass.jpg',
      ogUrl: `${BASE_URL}/blog`,
      ogType: 'website',
      twitterCard: 'summary_large_image',
      robots: 'noindex, follow',
      schemaJsonLd: getBlogHomeSchema(),
    };
  }

  if (cleanPath.startsWith('/blog/')) {
    const blogSegments = cleanPath.slice('/blog/'.length).split('/').filter(Boolean);

    if (blogSegments.length === 1) {
      const blogCategory = getBlogCategoryBySlug(blogSegments[0]);
      if (blogCategory) {
        return {
          title: `${blogCategory.title} — Blog | Victoria Maciass`,
          description: blogCategory.shortDescription,
          canonical: `${BASE_URL}${blogCategory.route}`,
          ogTitle: `${blogCategory.title} — Blog | Victoria Maciass`,
          ogDescription: blogCategory.shortDescription,
          ogImage: 'https://ik.imagekit.io/hr20qlpupi/victoria/icono8-victoriamaciass.jpg',
          ogUrl: `${BASE_URL}${blogCategory.route}`,
          ogType: 'website',
          twitterCard: 'summary_large_image',
          robots: 'noindex, follow',
          schemaJsonLd: getBlogCategorySchema(blogCategory),
        };
      }
      return undefined;
    }

    if (blogSegments.length === 2) {
      const [categorySlug, articleSlug] = blogSegments;
      const blogCategory = getBlogCategoryBySlug(categorySlug);
      const publishedArticle = getPublishedArticleByRoute(categorySlug, articleSlug);
      if (blogCategory && publishedArticle) {
        const articleUrl = `${BASE_URL}${getBlogArticleRoute(publishedArticle)}`;
        const title = publishedArticle.seoTitle || `${publishedArticle.title} | Victoria Maciass`;
        const image = publishedArticle.coverImage?.src
          ? publishedArticle.coverImage.src.startsWith('/')
            ? `${BASE_URL}${publishedArticle.coverImage.src}`
            : publishedArticle.coverImage.src
          : 'https://ik.imagekit.io/hr20qlpupi/victoria/icono8-victoriamaciass.jpg';
        return {
          title,
          description: publishedArticle.seoDescription,
          canonical: articleUrl,
          ogTitle: title,
          ogDescription: publishedArticle.seoDescription,
          ogImage: image,
          ogUrl: articleUrl,
          ogType: 'article',
          twitterCard: 'summary_large_image',
          robots: 'index, follow',
          schemaJsonLd: getBlogArticleSchema(publishedArticle, blogCategory),
        };
      }
      return undefined;
    }

    return undefined;
  }

  // 8. FICHAS INDIVIDUALES DE LIBRO (40 LIBROS)
  const bookSlug = cleanPath.replace(/^\//, '');
  const book = BOOKS_DATA.find(b => b.slug.toLowerCase() === bookSlug.toLowerCase());
  if (book) {
    const coverUrl = getBookCover(book.slug, book.coverImage);
    const firstWords =
      (book.synopsis && book.synopsis.trim()) ||
      `Guía práctica de ${book.title} por Victoria Maciass.`;

    if (book.slug === 'gallinas') {
      return {
        title: 'La Guía De Las Gallinas | Crianza y Cuidados – Victoria Maciass',
        description: 'Descubre cómo criar gallinas en casa: razas, alimentación, gallinero, reproducción, salud y puesta de huevos. Una guía de Victoria Maciass.',
        canonical: `${BASE_URL}/gallinas`,
        ogTitle: 'La Guía De Las Gallinas | Crianza y Cuidados – Victoria Maciass',
        ogDescription: 'Descubre cómo criar gallinas en casa: razas, alimentación, gallinero, reproducción, salud y puesta de huevos. Una guía de Victoria Maciass.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/1-gallinas-libro.jpg',
        ogUrl: `${BASE_URL}/gallinas`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'gatos') {
      return {
        title: 'El Arte de Amar a un Gato | Comportamiento y Cuidados',
        description: 'Aprende a comprender el comportamiento de tu gato, cuidar su bienestar y mejorar la convivencia. Una guía práctica de Victoria Maciass.',
        canonical: `${BASE_URL}/gatos`,
        ogTitle: 'El Arte de Amar a un Gato | Comportamiento y Cuidados',
        ogDescription: 'Aprende a comprender el comportamiento de tu gato, cuidar su bienestar y mejorar la convivencia. Una guía práctica de Victoria Maciass.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/20-gatos-libro.jpg',
        ogUrl: `${BASE_URL}/gatos`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'perros') {
      return {
        title: 'Adiestramiento Canino: Guía Completa para Entrenar a tu Perro',
        description: 'Descubre cómo educar a tu perro, comprender su comportamiento y trabajar la obediencia, la socialización y los problemas de conducta.',
        canonical: `${BASE_URL}/perros`,
        ogTitle: 'Adiestramiento Canino: Guía Completa para Entrenar a tu Perro',
        ogDescription: 'Descubre cómo educar a tu perro, comprender su comportamiento y trabajar la obediencia, la socialización y los problemas de conducta.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/2-perros-libro.jpg',
        ogUrl: `${BASE_URL}/perros`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'ansiedad-vida') {
      return {
        title: 'Una Vida sin Ansiedad ni Ataques de Pánico | Victoria Maciass',
        description: 'Comprende la ansiedad y los ataques de pánico, reconoce sus desencadenantes y descubre herramientas para afrontar el miedo y recuperar confianza en tu vida cotidiana.',
        canonical: `${BASE_URL}/ansiedad-vida`,
        ogTitle: 'Una Vida sin Ansiedad ni Ataques de Pánico | Victoria Maciass',
        ogDescription: 'Comprende la ansiedad y los ataques de pánico, reconoce sus desencadenantes y descubre herramientas para afrontar el miedo y recuperar confianza en tu vida cotidiana.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/3-ansiedad1-libro.jpg',
        ogUrl: `${BASE_URL}/ansiedad-vida`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        keywords: 'cómo superar la ansiedad y los ataques de pánico, cómo controlar los ataques de pánico, comprender la ansiedad, síntomas de los ataques de pánico, cómo manejar la ansiedad, técnicas de respiración para la ansiedad, terapia cognitivo-conductual para la ansiedad, terapia de exposición, terapia de aceptación y compromiso, estrategias para prevenir la ansiedad, recuperar la tranquilidad emocional',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'ansiedad-liberate') {
      return {
        title: 'Libérate de la Ansiedad | Alimentación, Sueño y Relajación',
        description: 'Descubre cómo los hábitos de alimentación, el sueño, el ejercicio y las técnicas de relajación pueden ayudarte a comprender y afrontar la ansiedad desde el cuidado del cuerpo.',
        canonical: `${BASE_URL}/ansiedad-liberate`,
        ogTitle: 'Libérate de la Ansiedad | Alimentación, Sueño y Relajación',
        ogDescription: 'Descubre cómo los hábitos de alimentación, el sueño, el ejercicio y las técnicas de relajación pueden ayudarte a comprender y afrontar la ansiedad desde el cuidado del cuerpo.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/4-ansiedad2-libro.jpg',
        ogUrl: `${BASE_URL}/ansiedad-liberate`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        keywords: 'cómo reducir la ansiedad de forma natural, alimentación y ansiedad, cómo dormir mejor con ansiedad, ejercicio para reducir la ansiedad, técnicas de relajación para la ansiedad, respiración consciente, relación entre cuerpo y mente, ansiedad e insomnio, hábitos saludables para el bienestar emocional, mindfulness para la ansiedad, cómo controlar la ansiedad en el día a día, relajación muscular progresiva, rutinas para una mente tranquila',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'ansiedad-control') {
      return {
        title: 'Cómo Controlar La Ansiedad: Relaciones y Bienestar | Victoria Maciass',
        description: 'Aprende a reconstruir tus relaciones después de la ansiedad, comunicar lo que sientes, establecer límites sanos, recuperar la confianza y encontrar un nuevo propósito.',
        canonical: `${BASE_URL}/ansiedad-control`,
        ogTitle: 'Cómo Controlar La Ansiedad: Relaciones y Bienestar | Victoria Maciass',
        ogDescription: 'Aprende a reconstruir tus relaciones, recuperar la confianza y encontrar un propósito después de la ansiedad.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/5-ansiedad3-libro.jpg',
        ogUrl: `${BASE_URL}/ansiedad-control`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        twitterTitle: 'Cómo Controlar La Ansiedad: Relaciones y Bienestar | Victoria Maciass',
        twitterDescription: 'Una guía para reconstruir las relaciones, fortalecer la confianza personal y recuperar el propósito después de la ansiedad.',
        keywords: 'cómo controlar la ansiedad en las relaciones, cómo reconstruir relaciones después de la ansiedad, ansiedad y relaciones personales, cómo hablar de la ansiedad con la pareja, cómo explicar la ansiedad a la familia, cómo establecer límites sanos, ansiedad y culpa, recuperar la confianza después de la ansiedad, autocompasión y ansiedad, cómo recuperar la autoestima después de la ansiedad, propósito de vida después de la ansiedad, grupos de apoyo para la ansiedad, ansiedad en las relaciones familiares, ansiedad y crianza de los hijos, ansiedad y trabajo, cómo convivir con la ansiedad',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'suenos') {
      return {
        title: 'El Libro de los Sueños | Cuentos para Dormir y Leer en Familia',
        description: 'Descubre 93 cuentos clásicos, fábulas y aventuras para leer en familia, fomentar la imaginación, compartir valores y crear momentos especiales antes de dormir.',
        canonical: `${BASE_URL}/suenos`,
        ogTitle: 'El Libro de los Sueños | Cuentos para Dormir y Leer en Familia',
        ogDescription: '93 cuentos clásicos, fábulas y aventuras para compartir en familia, despertar la imaginación y disfrutar de la lectura antes de dormir.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/9-cuentos-libro.jpg',
        ogUrl: `${BASE_URL}/suenos`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        twitterTitle: 'El Libro de los Sueños | Cuentos para Dormir y Leer en Familia',
        twitterDescription: 'Una colección de 93 cuentos, fábulas y aventuras para imaginar, aprender y compartir momentos de lectura en familia.',
        keywords: 'cuentos para dormir niños, cuentos para leer en familia, libro de cuentos infantiles, cuentos clásicos adaptados, cuentos cortos para dormir, lectura en voz alta para niños, historias para leer antes de dormir, libros para niños de 3 a 12 años, cuentos con moraleja, cuentos para fomentar la imaginación, cuentos para desarrollar la inteligencia emocional, libros infantiles para regalar, cuentos de valores para niños, lectura nocturna infantil, historias para padres, abuelos y nietos, fomento de la lectura infantil, cuentos de fantasía y aventuras, cuentos infantiles sobre emociones, libros para compartir en familia',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'velas') {
      return {
        title: 'Cómo Hacer Velas Aromáticas | Guía de Velas Artesanales',
        description: 'Aprende cómo hacer velas aromáticas y artesanales paso a paso. Descubre tipos de cera, mechas, fragancias, aceites esenciales y técnicas de elaboración.',
        canonical: `${BASE_URL}/velas`,
        ogTitle: 'Cómo hacer velas Artesanales aromáticas',
        ogDescription: 'Aprende cómo hacer velas aromáticas y artesanales paso a paso. Descubre tipos de cera, mechas, fragancias, aceites esenciales y técnicas de elaboración.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/17-velas.jpg',
        ogUrl: `${BASE_URL}/velas`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'costura') {
      return {
        title: 'Aprender a Coser desde Cero | Guía de Costura',
        description: 'Aprende costura desde cero, conoce las telas, herramientas, patrones y puntadas básicas, y descubre cómo crear tus propias prendas paso a paso.',
        canonical: `${BASE_URL}/costura`,
        ogTitle: 'La costura que querías aprender',
        ogDescription: 'Aprende costura desde cero, conoce las telas, herramientas, patrones y puntadas básicas, y descubre cómo crear tus propias prendas paso a paso.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/21-costura-libro.jpg',
        ogUrl: `${BASE_URL}/costura`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'habitos') {
      return {
        title: 'Hábitos Transformadores: Crea Rutinas y Mejora tu Vida | Victoria Maciass',
        description: 'Descubre cómo crear hábitos saludables, mejorar tu productividad, gestionar el tiempo y construir rutinas para tu crecimiento personal y profesional.',
        canonical: `${BASE_URL}/habitos`,
        ogTitle: 'Hábitos Transformadores: Crea Rutinas y Mejora tu Vida | Victoria Maciass',
        ogDescription: 'Aprende a identificar tus hábitos, crear rutinas saludables y mejorar tu organización, productividad y crecimiento personal.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/11--habitos-libro.jpg',
        ogUrl: `${BASE_URL}/habitos`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        twitterTitle: 'Hábitos Transformadores: Crea Rutinas y Mejora tu Vida | Victoria Maciass',
        twitterDescription: 'Una guía práctica para comprender los hábitos, organizar tus rutinas y avanzar hacia tus objetivos personales y profesionales.',
        keywords: 'cómo crear hábitos saludables y transformadores, cómo cambiar hábitos, cómo crear buenos hábitos, formación de hábitos, ciencia de los hábitos, psicología de los hábitos, plasticidad cerebral y hábitos, cómo crear rutinas saludables, hábitos para el crecimiento personal, hábitos para mejorar la productividad, gestión del tiempo y productividad, hábitos para el éxito profesional, hábitos financieros saludables, hábitos para mejorar las relaciones, cómo mantener los buenos hábitos, estrategias para cambiar comportamientos, desarrollo personal y hábitos',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'motivacion') {
      return {
        title: 'Motivación y Transformación Positiva: Crecimiento Personal | Victoria Maciass',
        description: 'Descubre cómo fortalecer tu motivación, definir metas, superar obstáculos y crear hábitos positivos con esta guía de autoconocimiento y crecimiento personal.',
        canonical: `${BASE_URL}/motivacion`,
        ogTitle: 'Motivación y Transformación Positiva | Victoria Maciass',
        ogDescription: 'Un recorrido por la motivación, el autoconocimiento, los hábitos positivos y las estrategias para impulsar tu crecimiento personal y profesional.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/12--motivacion-libro.jpg',
        ogUrl: `${BASE_URL}/motivacion`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        twitterTitle: 'Motivación y Transformación Positiva | Victoria Maciass',
        twitterDescription: 'Descubre herramientas para fortalecer tu motivación, superar obstáculos y avanzar en tu transformación personal.',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'mente') {
      return {
        title: 'Despertando la Mente: Meditación para Principiantes | Victoria Maciass',
        description: 'Aprende meditación desde cero con ejercicios de respiración, mindfulness, meditación guiada y atención plena para integrar la práctica en tu vida diaria.',
        canonical: `${BASE_URL}/mente`,
        ogTitle: 'Despertando la Mente | Guía Práctica de Meditación para Principiantes',
        ogDescription: 'Descubre la meditación de la respiración, mindfulness, escáner corporal y ejercicios prácticos para incorporar la atención plena a tu vida cotidiana.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/10-meditacion1-libro.jpg',
        ogUrl: `${BASE_URL}/mente`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        twitterTitle: 'Despertando la Mente: Meditación para Principiantes',
        twitterDescription: 'Una guía práctica para comenzar a meditar, explorar distintas técnicas y desarrollar una práctica consciente en tu día a día.',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'numeros') {
      return {
        title: 'La Magia de los Números: Guía de Numerología y Autoconocimiento | Victoria Maciass',
        description: 'Descubre la numerología, calcula tu mapa personal y explora el significado de los números, los ciclos de vida y su simbolismo para conocerte mejor.',
        canonical: `${BASE_URL}/numeros`,
        ogTitle: 'La Magia de los Números: Guía de Numerología y Autoconocimiento | Victoria Maciass',
        ogDescription: 'Descubre la numerología, calcula tu mapa personal y explora el significado de los números, los ciclos de vida y su simbolismo para conocerte mejor.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/13-numerologia-libro.jpg',
        ogUrl: `${BASE_URL}/numeros`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'varices') {
      return {
        title: 'Método Varices: Guía sobre Prevención, Tratamientos y Salud Venosa | Victoria Maciass',
        description: 'Conoce las varices, sus factores de riesgo, prevención y opciones de tratamiento. Una guía sobre salud venosa, cuidados y bienestar de las piernas.',
        canonical: `${BASE_URL}/varices`,
        ogTitle: 'Método Varices: Guía sobre Prevención, Tratamientos y Salud Venosa | Victoria Maciass',
        ogDescription: 'Conoce las varices, sus factores de riesgo, prevención y opciones de tratamiento. Una guía sobre salud venosa, cuidados y bienestar de las piernas.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/6-varices-libro.jpg',
        ogUrl: `${BASE_URL}/varices`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'sudoracion') {
      return {
        title: 'Sudoración Excesiva: Guía para Comprender y Controlar la Hiperhidrosis | Victoria Maciass',
        description: 'Conoce las causas de la hiperhidrosis, sus tratamientos, cuidados diarios y estrategias para afrontar la sudoración excesiva y mejorar tu bienestar.',
        canonical: `${BASE_URL}/sudoracion`,
        ogTitle: 'Sudoración Excesiva: Guía para Comprender y Controlar la Hiperhidrosis | Victoria Maciass',
        ogDescription: 'Conoce las causas de la hiperhidrosis, sus tratamientos, cuidados diarios y estrategias para afrontar la sudoración excesiva y mejorar tu bienestar.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/7-sudor-libro.jpg',
        ogUrl: `${BASE_URL}/sudoracion`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'celulitis') {
      return {
        title: 'Celulitis Bajo Control: Guía para Comprender y Cuidar la Piel | Victoria Maciass',
        description: 'Comprende las causas de la celulitis y descubre estrategias de alimentación, ejercicio, hidratación y cuidados de la piel para mejorar su apariencia.',
        canonical: `${BASE_URL}/celulitis`,
        ogTitle: 'Celulitis Bajo Control: Guía para Comprender y Cuidar la Piel | Victoria Maciass',
        ogDescription: 'Comprende las causas de la celulitis y descubre estrategias de alimentación, ejercicio, hidratación y cuidados de la piel para mejorar su apariencia.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/8-celulitis-libro.jpg?updatedAt=1794004358519',
        ogUrl: `${BASE_URL}/celulitis`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'metabolismo') {
      return {
        title: 'Domina tu Metabolismo: Alimentación, Energía y Peso Saludable | Victoria Maciass',
        description: 'Comprende cómo funciona el metabolismo y descubre cómo influyen la alimentación, el ejercicio, las hormonas, el sueño y los hábitos en el gasto energético.',
        canonical: `${BASE_URL}/metabolismo`,
        ogTitle: 'Domina tu Metabolismo: Alimentación, Energía y Peso Saludable | Victoria Maciass',
        ogDescription: 'Comprende cómo funciona el metabolismo y descubre cómo influyen la alimentación, el ejercicio, las hormonas, el sueño y los hábitos en el gasto energético.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/14-metabolismo-libro.jpg',
        ogUrl: `${BASE_URL}/metabolismo`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'desintoxica') {
      return {
        title: 'Desintoxica tu Cuerpo y Mente: Alimentación y Bienestar | Victoria Maciass',
        description: 'Descubre cómo mejorar tu alimentación, hidratación, descanso y bienestar mental con una guía práctica para construir hábitos saludables y sostenibles.',
        canonical: `${BASE_URL}/desintoxica`,
        ogTitle: 'Desintoxica tu Cuerpo y Mente: Alimentación y Bienestar | Victoria Maciass',
        ogDescription: 'Descubre cómo mejorar tu alimentación, hidratación, descanso y bienestar mental con una guía práctica para construir hábitos saludables y sostenibles.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/15-detox1-libro.jpg',
        ogUrl: `${BASE_URL}/desintoxica`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'desintoxicar-peso') {
      return {
        title: 'Desintoxicar el Cuerpo y Bajar de Peso: Recetas y Ejercicio | Victoria Maciass',
        description: 'Descubre recetas saludables, planes de alimentación, ejercicio e hidratación para mejorar tus hábitos y avanzar hacia un peso saludable de forma sostenible.',
        canonical: `${BASE_URL}/desintoxicar-peso`,
        ogTitle: 'Desintoxicar el Cuerpo y Bajar de Peso: Recetas y Ejercicio | Victoria Maciass',
        ogDescription: 'Descubre recetas saludables, planes de alimentación, ejercicio e hidratación para mejorar tus hábitos y avanzar hacia un peso saludable de forma sostenible.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/16-detox2-libro.jpg',
        ogUrl: `${BASE_URL}/desintoxicar-peso`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'fertilidad') {
      return {
        title: 'Fertilidad Consciente: Guía de Fertilidad Femenina y Masculina | Victoria Maciass',
        description: 'Comprende tu fertilidad, conoce sus factores, mejora tus hábitos y explora opciones médicas y emocionales con una guía clara, humana y basada en evidencia.',
        canonical: `${BASE_URL}/fertilidad`,
        ogTitle: 'Fertilidad Consciente: Guía de Fertilidad Femenina y Masculina | Victoria Maciass',
        ogDescription: 'Comprende tu fertilidad, conoce sus factores, mejora tus hábitos y explora opciones médicas y emocionales con una guía clara, humana y basada en evidencia.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/19-embarazo-libro.jpg',
        ogUrl: `${BASE_URL}/fertilidad`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'keto') {
      return {
        title: 'Guía Práctica Keto Paso a Paso: alimentación cetogénica | Victoria Maciass',
        description: 'Comprende la cetosis, conoce los alimentos de la dieta keto y aprende a organizar menús, afrontar dificultades y valorar sus precauciones.',
        canonical: `${BASE_URL}/keto`,
        ogTitle: 'Guía Práctica Keto Paso a Paso: alimentación cetogénica | Victoria Maciass',
        ogDescription: 'Comprende la cetosis, conoce los alimentos de la dieta keto y aprende a organizar menús, afrontar dificultades y valorar sus precauciones.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/22-keto-paso-a-paso-600.jpg',
        ogUrl: `${BASE_URL}/keto`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        robots: 'index, follow',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'conjuros') {
      return {
        title: 'El Arte de los Conjuros Conscientes: Rituales y Transformación Personal | Victoria Maciass',
        description: 'Descubre rituales conscientes para cultivar el amor propio, la abundancia, la confianza y la transformación personal mediante intención, simbolismo y acciones reales.',
        canonical: `${BASE_URL}/conjuros`,
        ogTitle: 'El Arte de los Conjuros Conscientes: Rituales y Transformación Personal | Victoria Maciass',
        ogDescription: 'Descubre rituales conscientes para cultivar el amor propio, la abundancia, la confianza y la transformación personal mediante intención, simbolismo y acciones reales.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/18-conjuros-libro.jpg',
        ogUrl: `${BASE_URL}/conjuros`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'ensaladas-sabores') {
      return {
        title: 'Recetas de Ensaladas con Sabores Deliciosos | Victoria Maciass',
        description: 'Aprende a preparar ensaladas con ingredientes frescos, aderezos caseros y técnicas de combinación. Incluye 52 recetas clásicas, creativas y de verduras y frutas.',
        canonical: `${BASE_URL}/ensaladas-sabores`,
        ogTitle: 'Recetas de Ensaladas con Sabores Deliciosos | Victoria Maciass',
        ogDescription: 'Aprende a preparar ensaladas con ingredientes frescos, aderezos caseros y técnicas de combinación. Incluye 52 recetas clásicas, creativas y de verduras y frutas.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/1-ensaladas-recetas-libro-600.jpg',
        ogUrl: `${BASE_URL}/ensaladas-sabores`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'ensaladas-150') {
      return {
        title: '+150 Recetas de Ensaladas Refrescantes y Deliciosas | Victoria Maciass',
        description: 'Descubre 156 recetas de ensaladas verdes, vegetales, legumbres, proteínas, frutas e inspiración internacional, con consejos sobre ingredientes y preparación.',
        canonical: `${BASE_URL}/ensaladas-150`,
        ogTitle: '+150 Recetas de Ensaladas Refrescantes y Deliciosas | Victoria Maciass',
        ogDescription: 'Descubre 156 recetas de ensaladas verdes, vegetales, legumbres, proteínas, frutas e inspiración internacional, con consejos sobre ingredientes y preparación.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/2-ensaladas-recetas-libro-600.jpg',
        ogUrl: `${BASE_URL}/ensaladas-150`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'recetas-bajar-peso') {
      return {
        title: 'Recetas para Bajar de Peso: 100 Recetas y Menús | Victoria Maciass',
        description: 'Descubre 100 recetas para bajar de peso, menús organizados, ideas de ingredientes bajos en calorías y consejos de alimentación consciente.',
        canonical: `${BASE_URL}/recetas-bajar-peso`,
        ogTitle: 'Recetas para Bajar de Peso: 100 Recetas y Menús | Victoria Maciass',
        ogDescription: 'Descubre 100 recetas para bajar de peso, menús organizados, ideas de ingredientes bajos en calorías y consejos de alimentación consciente.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/5-recetas-bajar-de-peso-libro-600.jpg',
        ogUrl: `${BASE_URL}/recetas-bajar-peso`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'recetas-fitness') {
      return {
        title: 'Recetas Fitness: Alimentación Saludable y Recetas Fáciles | Victoria Maciass',
        description: 'Descubre recetas fitness para desayunos, snacks, almuerzos, cenas y postres. Aprende nutrición básica, planificación de comidas y alimentación para entrenar.',
        canonical: `${BASE_URL}/recetas-fitness`,
        ogTitle: 'Recetas Fitness: Alimentación Saludable y Recetas Fáciles | Victoria Maciass',
        ogDescription: 'Descubre recetas fitness para desayunos, snacks, almuerzos, cenas y postres. Aprende nutrición básica, planificación de comidas y alimentación para entrenar.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/12-fitness-dieta-libro-600.jpg',
        ogUrl: `${BASE_URL}/recetas-fitness`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'recetas-quinoa') {
      return {
        title: 'Recetas con Quinoa: 100 Ideas para Desayunos, Comidas y Cenas | Victoria Maciass',
        description: 'Descubre 100 recetas con quinoa para desayunos, almuerzos, cenas, snacks y postres. Explora platos internacionales, opciones veganas e ideas para organizar tus comidas.',
        canonical: `${BASE_URL}/recetas-quinoa`,
        ogTitle: 'Recetas con Quinoa: 100 Ideas para Desayunos, Comidas y Cenas | Victoria Maciass',
        ogDescription: 'Descubre 100 recetas con quinoa para desayunos, almuerzos, cenas, snacks y postres. Explora platos internacionales, opciones veganas e ideas para organizar tus comidas.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/13-quinoa-libro-600.jpg',
        ogUrl: `${BASE_URL}/recetas-quinoa`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'aderezos') {
      return {
        title: 'Aderezos para Cocinar: Salsas Caseras y Recetas para Cada Plato | Victoria Maciass',
        description: 'Descubre recetas de aderezos y salsas caseras para ensaladas, carnes, pescados, verduras, pastas, arroces, sopas y postres.',
        canonical: `${BASE_URL}/aderezos`,
        ogTitle: 'Aderezos para Cocinar: Salsas Caseras y Recetas para Cada Plato | Victoria Maciass',
        ogDescription: 'Descubre recetas de aderezos y salsas caseras para ensaladas, carnes, pescados, verduras, pastas, arroces, sopas y postres.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/17-aderezos-libro-600.jpg',
        ogUrl: `${BASE_URL}/aderezos`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'arte-paella') {
      return {
        title: 'El Arte de la Paella: Tradición, Recetas y Cultura Gastronómica | Victoria Maciass',
        description: 'Descubre la tradición de la paella, las variedades de arroz, los ingredientes, las recetas valencianas, marineras, vegetarianas y sus versiones internacionales.',
        canonical: `${BASE_URL}/arte-paella`,
        ogTitle: 'El Arte de la Paella: Tradición, Recetas y Cultura Gastronómica | Victoria Maciass',
        ogDescription: 'Descubre la tradición de la paella, las variedades de arroz, los ingredientes, las recetas valencianas, marineras, vegetarianas y sus versiones internacionales.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/8-paella-arte-libro-600.jpg',
        ogUrl: `${BASE_URL}/arte-paella`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'paellas-100') {
      return {
        title: 'Más de 100 Recetas de Paellas: Ideas para Cocinar y Compartir | Victoria Maciass',
        description: 'Descubre más de 100 recetas de paellas y amplía tus ideas para cocinar arroz. Un recetario variado con propuestas tradicionales y creativas.',
        canonical: `${BASE_URL}/paellas-100`,
        ogTitle: 'Más de 100 Recetas de Paellas: Ideas para Cocinar y Compartir | Victoria Maciass',
        ogDescription: 'Descubre más de 100 recetas de paellas y amplía tus ideas para cocinar arroz. Un recetario variado con propuestas tradicionales y creativas.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/9-paellas-100-libro-600.jpg',
        ogUrl: `${BASE_URL}/paellas-100`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'arroces-alma') {
      return {
        title: 'Arroces con Alma: Recetas Melosas, Caldosos y Fideuás | Victoria Maciass',
        description: 'Descubre más de 40 recetas de arroces melosos, caldosos, fideuás y platos de horno, junto con propuestas internacionales y consejos de cocina.',
        canonical: `${BASE_URL}/arroces-alma`,
        ogTitle: 'Arroces con Alma: Recetas Melosas, Caldosos y Fideuás | Victoria Maciass',
        ogDescription: 'Descubre más de 40 recetas de arroces melosos, caldosos, fideuás y platos de horno, junto con propuestas internacionales y consejos de cocina.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/18-arroces-con-alma-libro-600.jpg',
        ogUrl: `${BASE_URL}/arroces-alma`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'carnes-rojas') {
      return {
        title: 'Recetas de Carnes Rojas: Cortes, Técnicas y Platos del Mundo | Victoria Maciass',
        description: 'Descubre recetas de carnes rojas, cortes de res y ternera, técnicas de cocción, marinados, asados, guisos y platos de distintas gastronomías.',
        canonical: `${BASE_URL}/carnes-rojas`,
        ogTitle: 'Recetas de Carnes Rojas: Cortes, Técnicas y Platos del Mundo | Victoria Maciass',
        ogDescription: 'Descubre recetas de carnes rojas, cortes de res y ternera, técnicas de cocción, marinados, asados, guisos y platos de distintas gastronomías.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/3-recetas-carne-libro-600.jpg',
        ogUrl: `${BASE_URL}/carnes-rojas`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'sabores-irresistibles') {
      return {
        title: 'Sabores Irresistibles: 84 Recetas Saludables y Menús Variados | Victoria Maciass',
        description: 'Descubre 84 recetas para desayunos, almuerzos y cenas, con opciones vegetarianas, veganas y platos variados. Incluye nutrición básica y planificación semanal.',
        canonical: `${BASE_URL}/sabores-irresistibles`,
        ogTitle: 'Sabores Irresistibles: 84 Recetas Saludables y Menús Variados | Victoria Maciass',
        ogDescription: 'Descubre 84 recetas para desayunos, almuerzos y cenas, con opciones vegetarianas, veganas y platos variados. Incluye nutrición básica y planificación semanal.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/6-sabores-irresistibles-libro-600.jpg',
        ogUrl: `${BASE_URL}/sabores-irresistibles`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'recetas-pollo') {
      return {
        title: 'Recetas de Pollo: Ideas Creativas y Preparaciones Variadas | Victoria Maciass',
        description: 'Descubre recetas de pollo tradicionales, al horno y a la parrilla, con marinados, acompañamientos e inspiración de distintas cocinas del mundo.',
        canonical: `${BASE_URL}/recetas-pollo`,
        ogTitle: 'Recetas de Pollo: Ideas Creativas y Preparaciones Variadas | Victoria Maciass',
        ogDescription: 'Descubre recetas de pollo tradicionales, al horno y a la parrilla, con marinados, acompañamientos e inspiración de distintas cocinas del mundo.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/4-recetas-pollo-libro-600.jpg',
        ogUrl: `${BASE_URL}/recetas-pollo`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'recetas-variadas') {
      return {
        title: 'Recetas Variadas Deliciosas: Más de 170 Recetas | Victoria Maciass',
        description: 'Explora más de 170 recetas de verduras, carnes, pescados, platos vegetarianos, horno, parrilla, cocina internacional, sopas, ensaladas y postres.',
        canonical: `${BASE_URL}/recetas-variadas`,
        ogTitle: 'Recetas Variadas Deliciosas: Más de 170 Recetas | Victoria Maciass',
        ogDescription: 'Explora más de 170 recetas de verduras, carnes, pescados, platos vegetarianos, horno, parrilla, cocina internacional, sopas, ensaladas y postres.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/7-recetas-variadas-libro-600.jpg',
        ogUrl: `${BASE_URL}/recetas-variadas`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'cocina-deliciosa') {
      return {
        title: 'Recetas de Cocina Deliciosa: 75 Recetas para Crear Menús Variados | Victoria Maciass',
        description: 'Descubre 75 recetas de platos principales, postres, sopas, ensaladas, entrantes y guarniciones con ingredientes y preparaciones variadas.',
        canonical: `${BASE_URL}/cocina-deliciosa`,
        ogTitle: 'Recetas de Cocina Deliciosa: 75 Recetas para Crear Menús Variados | Victoria Maciass',
        ogDescription: 'Descubre 75 recetas de platos principales, postres, sopas, ensaladas, entrantes y guarniciones con ingredientes y preparaciones variadas.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/10-recetas-variadas-deliciosas-libro-600.jpg',
        ogUrl: `${BASE_URL}/cocina-deliciosa`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'cocina-espanol') {
      return {
        title: 'Libro de Cocina en Español: Recetas y Gastronomía | Victoria Maciass',
        description: 'Explora recetas de desayunos, tapas, arroces, sopas, mariscos, carnes, guisos, platos vegetarianos, postres y especialidades regionales españolas.',
        canonical: `${BASE_URL}/cocina-espanol`,
        ogTitle: 'Libro de Cocina en Español: Recetas y Gastronomía | Victoria Maciass',
        ogDescription: 'Explora recetas de desayunos, tapas, arroces, sopas, mariscos, carnes, guisos, platos vegetarianos, postres y especialidades regionales españolas.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/11-libro-de-cocina-600.jpg',
        ogUrl: `${BASE_URL}/cocina-espanol`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'freidora-aire') {
      return {
        title: 'Recetas Freidora de Aire: 90 Recetas y Guía de Uso | Victoria Maciass',
        description: 'Descubre 90 recetas para freidora de aire: aperitivos, carnes, pescados, verduras, postres, panes y desayunos. Incluye mantenimiento y guía de tiempos.',
        canonical: `${BASE_URL}/freidora-aire`,
        ogTitle: 'Recetas Freidora de Aire: 90 Recetas y Guía de Uso | Victoria Maciass',
        ogDescription: 'Descubre 90 recetas para freidora de aire: aperitivos, carnes, pescados, verduras, postres, panes y desayunos. Incluye mantenimiento y guía de tiempos.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/14-freidera-recetas-libro-600.jpg',
        ogUrl: `${BASE_URL}/freidora-aire`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'galletas-epicas') {
      return {
        title: 'Galletas Épicas: Ciencia, Técnicas y Recetas de Repostería | Victoria Maciass',
        description: 'Explora la ciencia de las galletas, aprende sobre ingredientes, horneado y texturas, y descubre propuestas de sabores, decoración y empaquetado.',
        canonical: `${BASE_URL}/galletas-epicas`,
        ogTitle: 'Galletas Épicas: Ciencia, Técnicas y Recetas de Repostería | Victoria Maciass',
        ogDescription: 'Explora la ciencia de las galletas, aprende sobre ingredientes, horneado y texturas, y descubre propuestas de sabores, decoración y empaquetado.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/15-galletas-libro-600.jpg',
        ogUrl: `${BASE_URL}/galletas-epicas`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    if (book.slug === 'sistema-inmunologico') {
      return {
        title: 'Protege tu Sistema Inmunológico: Alimentación y Bienestar | Victoria Maciass',
        description: 'Conoce el sistema inmunológico y explora la relación entre nutrición, descanso, actividad física, suplementos, dieta antiinflamatoria y dieta FODMAP.',
        canonical: `${BASE_URL}/sistema-inmunologico`,
        ogTitle: 'Protege tu Sistema Inmunológico: Alimentación y Bienestar | Victoria Maciass',
        ogDescription: 'Conoce el sistema inmunológico y explora la relación entre nutrición, descanso, actividad física, suplementos, dieta antiinflamatoria y dieta FODMAP.',
        ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/16-sistema-inmunologico-libro-600.jpg',
        ogUrl: `${BASE_URL}/sistema-inmunologico`,
        ogType: 'book',
        twitterCard: 'summary_large_image',
        schemaJsonLd: getBookSchema(book),
      };
    }

    return {
      title: `${book.title} — Victoria Maciass`,
      description: firstWords,
      canonical: `${BASE_URL}/${book.slug}`,
      ogTitle: `${book.title} — Victoria Maciass`,
      ogDescription: firstWords,
      ogImage: coverUrl || 'https://ik.imagekit.io/hr20qlpupi/victoria/icono8-victoriamaciass.jpg',
      ogUrl: `${BASE_URL}/${book.slug}`,
      ogType: 'book',
      twitterCard: 'summary_large_image',
      schemaJsonLd: getBookSchema(book),
    };
  }

  return undefined;
}

export function getSeoForRoute(pathname: string): RouteSeoData | undefined {
  const seo = getSeoForRouteInternal(pathname);
  if (!seo || seo.ogType !== 'book') return seo;
  const graph = (seo.schemaJsonLd as { '@graph'?: Array<Record<string, unknown>> })['@graph'];
  const bookNode = graph?.find((n) => n['@type'] === 'Book');
  if (bookNode && seo.description && seo.description.trim()) {
    bookNode.description = seo.description.trim();
  }
  return seo;
}

/**
 * Lista de todas las rutas públicas del sitio (Home, 6 categorías, 40 libros y 4 páginas legales)
 */
export function getAllPublicRoutes(): string[] {
  const routes = ['/'];
  for (const cat of CATEGORIES_LIST) {
    routes.push(cat.route);
  }
  for (const book of BOOKS_DATA) {
    routes.push(`/${book.slug}`);
  }
  routes.push('/sobre-la-autora');
  for (const legalSlug of LEGAL_ROUTES_ORDER) {
    routes.push(`/${legalSlug}`);
  }
  routes.push('/blog');
  for (const blogCat of BLOG_CATEGORIES) {
    routes.push(blogCat.route);
  }
  for (const article of getPublishedBlogArticles()) {
    routes.push(getBlogArticleRoute(article));
  }
  return routes;
}

/**
 * Hook de React para sincronizar los metadatos y JSON-LD durante la navegación interna.
 * Utiliza exactamente la misma fuente de verdad que el prerenderizado estático.
 */
export function useApplyRouteSeo(pathname: string) {
  useEffect(() => {
    const seo = getSeoForRoute(pathname);
    if (!seo) return;

    // Title
    document.title = seo.title;

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', seo.canonical);
    }

    // Robots (permite noindex, follow específico en páginas legales sin perder index, follow en el resto)
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', seo.robots || 'index, follow');

    // Meta Keywords
    if (seo.keywords) {
      let metaKw = document.querySelector('meta[name="keywords"]');
      if (!metaKw) {
        metaKw = document.createElement('meta');
        metaKw.setAttribute('name', 'keywords');
        document.head.appendChild(metaKw);
      }
      metaKw.setAttribute('content', seo.keywords);
    } else if (pathname.startsWith('/blog') || pathname.replace(/\/+$/, '') === '/sobre-la-autora') {
      const existingMetaKw = document.querySelector('meta[name="keywords"]');
      if (existingMetaKw) {
        existingMetaKw.remove();
      }
    }

    // Open Graph
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.ogTitle);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.ogDescription);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', seo.ogUrl);

    let ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', seo.ogImage);

    let ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) ogType.setAttribute('content', seo.ogType || 'website');

    // Twitter Card
    let twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', seo.twitterTitle || seo.ogTitle);

    let twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', seo.twitterDescription || seo.ogDescription);

    let twImage = document.querySelector('meta[name="twitter:image"]');
    if (twImage) twImage.setAttribute('content', seo.ogImage);

    // Schema.org JSON-LD unificado (reutiliza el nodo existente y elimina duplicados)
    const schemaScriptId = 'unified-route-jsonld';
    let scriptElement = document.getElementById(schemaScriptId) as HTMLScriptElement | null;
    const allJsonLdScripts = Array.from(
      document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')
    );
    if (!scriptElement && allJsonLdScripts.length > 0) {
      scriptElement = allJsonLdScripts[0];
      scriptElement.id = schemaScriptId;
    }
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = schemaScriptId;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    for (const existing of allJsonLdScripts) {
      if (existing !== scriptElement) {
        existing.remove();
      }
    }
    scriptElement.textContent = JSON.stringify(seo.schemaJsonLd);
  }, [pathname]);
}
