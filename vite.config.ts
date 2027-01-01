import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {
  BLOG_EDITORIAL_REGISTRY,
  getResolvedRelatedArticleLinks,
} from './src/data/blogEditorialRegistry';

const PUBLISHED_LINKS_VIRTUAL_ID = 'virtual:blog-published-related-links';
const RESOLVED_PUBLISHED_LINKS_ID = `\0${PUBLISHED_LINKS_VIRTUAL_ID}`;

function publishedBlogRelatedLinksPlugin(): Plugin {
  return {
    name: 'published-blog-related-links',
    resolveId(id) {
      if (id === PUBLISHED_LINKS_VIRTUAL_ID) {
        return RESOLVED_PUBLISHED_LINKS_ID;
      }
      return null;
    },
    load(id) {
      if (id !== RESOLVED_PUBLISHED_LINKS_ID) {
        return null;
      }

      const publishedRelatedLinks: Record<
        string,
        ReturnType<typeof getResolvedRelatedArticleLinks>
      > = {};

      const publishedRecords = BLOG_EDITORIAL_REGISTRY.filter(
        (record) => record.status === 'published'
      )
        .slice()
        .sort((a, b) => a.id.localeCompare(b.id));

      for (const record of publishedRecords) {
        publishedRelatedLinks[record.id] = getResolvedRelatedArticleLinks(
          record.id
        );
      }

      return [
        `export const PUBLISHED_RELATED_ARTICLE_LINKS = ${JSON.stringify(publishedRelatedLinks)};`,
        `export function getResolvedRelatedArticleLinks(sourceId) {`,
        `  if (!sourceId) return [];`,
        `  const key = sourceId.trim();`,
        `  return Object.prototype.hasOwnProperty.call(PUBLISHED_RELATED_ARTICLE_LINKS, key)`,
        `    ? PUBLISHED_RELATED_ARTICLE_LINKS[key]`,
        `    : [];`,
        `}`,
      ].join('\n');
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), publishedBlogRelatedLinksPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
      dedupe: ['react', 'react-dom'],
    },
    ssr: {
      noExternal: ['react-router-dom', 'react-router'],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
