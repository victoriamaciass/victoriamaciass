export type BlogCategorySlug =
  | 'mascotas'
  | 'mente'
  | 'crecimiento'
  | 'cuerpo'
  | 'cocina'
  | 'manos';

export type BlogArticleStatus = 'planned' | 'draft' | 'published';

export type BlogEditorialGroup = 'G1' | 'G2' | 'G3' | 'G4';

export type BlogInlineSegment =
  | string
  | {
      text: string;
      href: string;
      kind: 'internal' | 'external';
    };

export type BlogListItem = string | BlogInlineSegment[];

export type BlogTableCell = string | BlogInlineSegment[];

export type BlogContentBlock =
  | {
      type: 'heading2';
      id: string;
      text: string;
    }
  | {
      type: 'heading3';
      id: string;
      text: string;
    }
  | {
      type: 'paragraph';
      text: string;
      segments?: BlogInlineSegment[];
    }
  | {
      type: 'list';
      ordered?: boolean;
      items: BlogListItem[];
    }
  | {
      type: 'table';
      caption?: string;
      headers: string[];
      rows: BlogTableCell[][];
    }
  | {
      type: 'callout';
      title?: string;
      text: string;
      segments?: BlogInlineSegment[];
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      caption?: string;
      width?: number;
      height?: number;
    };

export interface BlogRelatedLink {
  label: string;
  url: string;
  kind: 'article' | 'book' | 'category';
}

export interface BlogSource {
  label: string;
  url?: string;
}

export interface BlogCategoryInfo {
  slug: BlogCategorySlug;
  route: string;
  title: string;
  navLabel: string;
  shortDescription: string;
  editorialIntro: string;
  relatedCatalogRoute: string;
  relatedCatalogLabel: string;
}

export interface BlogArticle {
  id: string;
  /** Identificador editorial opcional ('001'–'120') para resolver enlaces desde el registro central */
  editorialId?: string;
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription: string;
  category: BlogCategorySlug;
  /** Fecha de publicación en formato ISO YYYY-MM-DD */
  publishedAt: string;
  /** Fecha opcional de actualización en formato ISO YYYY-MM-DD */
  updatedAt?: string;
  status: BlogArticleStatus;
  featured?: boolean;
  coverImage?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    caption?: string;
  };
  intro: string;
  content: BlogContentBlock[];
  relatedLinks?: BlogRelatedLink[];
  sources?: BlogSource[];
}

export interface BlogEditorialRecord {
  /** ID editorial único ('001'–'120'), independiente de la posición en el array */
  id: string;
  category: BlogCategorySlug;
  group: BlogEditorialGroup;
  title: string;
  slug: string;
  /** Propuesta editorial de palabra clave pendiente de validación */
  proposedKeyword: string;
  /** IDs editoriales de artículos relacionados dentro del blog */
  relatedArticleIds: readonly string[];
  /** Rutas reales de libros o categorías del catálogo relacionadas */
  relatedCatalogRoutes: readonly string[];
  status: BlogArticleStatus;
}

export interface ResolvedBlogEditorialRecord extends BlogEditorialRecord {
  /** Ruta definitiva calculada a partir de categoría y slug */
  route: string;
}

