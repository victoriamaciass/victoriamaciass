declare module 'virtual:blog-published-related-links' {
  import type { BlogRelatedLink } from './types/blog';

  export const PUBLISHED_RELATED_ARTICLE_LINKS: Readonly<
    Record<string, BlogRelatedLink[]>
  >;

  export function getResolvedRelatedArticleLinks(
    sourceId: string | undefined
  ): BlogRelatedLink[];
}
