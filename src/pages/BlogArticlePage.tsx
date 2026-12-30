import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { GlobalNavbar } from '../components/GlobalNavbar';
import { Footer } from '../components/Footer';
import { NotFoundPage } from './NotFoundPage';
import {
  formatBlogDate,
  getBlogArticleRoute,
  getBlogCategoryBySlug,
  getPublishedArticleByRoute,
  getRelatedBlogArticles,
} from '../data/blogData';
import { getResolvedRelatedArticleLinks } from '../data/blogEditorialRegistry';
import type { BlogInlineSegment } from '../types/blog';

function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isSafeInternalPath(path: string): boolean {
  return path.startsWith('/') && !path.startsWith('//');
}

function renderInlineContent(
  content: string | BlogInlineSegment[],
  keyPrefix: string
): React.ReactNode {
  if (typeof content === 'string') {
    return content;
  }

  return content.map((segment, idx) => {
    const key = `${keyPrefix}-seg-${idx}`;
    if (typeof segment === 'string') {
      return <React.Fragment key={key}>{segment}</React.Fragment>;
    }

    if (segment.kind === 'internal' && isSafeInternalPath(segment.href)) {
      return (
        <Link
          key={key}
          to={segment.href}
          className="font-medium text-[#163a2b] hover:text-[#102a1f] underline underline-offset-4 decoration-[#163a2b]/50 hover:decoration-[#163a2b] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
        >
          {segment.text}
        </Link>
      );
    }

    if (segment.kind === 'external' && isSafeExternalUrl(segment.href)) {
      return (
        <a
          key={key}
          href={segment.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#163a2b] hover:text-[#102a1f] underline underline-offset-4 decoration-[#163a2b]/50 hover:decoration-[#163a2b] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
        >
          {segment.text}
        </a>
      );
    }

    return <React.Fragment key={key}>{segment.text}</React.Fragment>;
  });
}

export const BlogArticlePage: React.FC = () => {
  const { categoria, slug } = useParams<{ categoria: string; slug: string }>();

  const category = getBlogCategoryBySlug(categoria);
  const article = getPublishedArticleByRoute(categoria, slug);

  if (!category || !article) {
    return <NotFoundPage />;
  }

  const tocItems = article.content.filter(
    (block): block is Extract<typeof block, { type: 'heading2' | 'heading3' }> =>
      block.type === 'heading2' || block.type === 'heading3'
  );
  const showToc = tocItems.length >= 2;
  const relatedArticles = getRelatedBlogArticles(article, 3);
  const resolvedEditorialLinks = getResolvedRelatedArticleLinks(article.editorialId);
  const mergedRelatedLinks = [...resolvedEditorialLinks];
  const seenRelatedUrls = new Set(mergedRelatedLinks.map((link) => link.url));
  for (const link of article.relatedLinks || []) {
    if (link.url && !seenRelatedUrls.has(link.url)) {
      seenRelatedUrls.add(link.url);
      mergedRelatedLinks.push(link);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbf9] text-stone-900 font-sans selection:bg-stone-200">
      <GlobalNavbar />

      <main className="flex-1 py-10 sm:py-14 md:py-18">
        <article className="max-w-3xl mx-auto px-5 sm:px-6">
          {/* 1. Migas de pan */}
          <nav
            aria-label="Migas de pan"
            className="mb-8 text-sm text-stone-600 font-sans"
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
              <li>
                <Link
                  to="/blog"
                  className="hover:text-[#163a2b] underline-offset-4 hover:underline transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                >
                  Blog
                </Link>
              </li>
              <li aria-hidden="true" className="text-stone-400">
                /
              </li>
              <li>
                <Link
                  to={category.route}
                  className="hover:text-[#163a2b] underline-offset-4 hover:underline transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                >
                  {category.title}
                </Link>
              </li>
              <li aria-hidden="true" className="text-stone-400">
                /
              </li>
              <li className="text-stone-900 font-medium" aria-current="page">
                {article.title}
              </li>
            </ol>
          </nav>

          {/* 2-5. Categoría, H1, fecha de publicación y actualización opcional */}
          <header className="pb-8 border-b border-stone-200/90">
            <Link
              to={category.route}
              className="inline-block text-xs font-semibold uppercase tracking-wider text-[#163a2b] hover:underline underline-offset-4 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
            >
              {category.title}
            </Link>

            <h1 className="mt-3 font-serif text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-stone-900 leading-[1.15]">
              {article.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-stone-600 font-sans">
              <span>
                Publicado el{' '}
                <time dateTime={article.publishedAt}>
                  {formatBlogDate(article.publishedAt)}
                </time>
              </span>
              {article.updatedAt && (
                <span>
                  Actualizado el{' '}
                  <time dateTime={article.updatedAt}>
                    {formatBlogDate(article.updatedAt)}
                  </time>
                </span>
              )}
            </div>
          </header>

          {/* 6. Introducción completa */}
          <p className="mt-8 text-[17px] sm:text-[18.5px] text-stone-800 leading-relaxed font-sans">
            {article.intro}
          </p>

          {/* 7. Imagen principal opcional (después de la introducción) */}
          {article.coverImage && (
            <figure className="mt-8">
              <div className="rounded-2xl overflow-hidden border border-stone-200/90 bg-stone-100">
                <img
                  src={article.coverImage.src}
                  alt={article.coverImage.alt}
                  width={article.coverImage.width}
                  height={article.coverImage.height}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-[16/9] object-cover block"
                />
              </div>
              {article.coverImage.caption && (
                <figcaption className="mt-2.5 text-sm text-stone-600 text-center">
                  {article.coverImage.caption}
                </figcaption>
              )}
            </figure>
          )}

          {/* 8. Tabla de contenidos opcional */}
          {showToc && (
            <nav
              aria-label="Tabla de contenidos"
              className="mt-8 bg-stone-100/75 border border-stone-200/90 rounded-2xl p-5 sm:p-6"
            >
              <p className="font-serif text-base font-bold text-[#163a2b] mb-3">
                En este artículo
              </p>
              <ul className="space-y-2 text-[14.5px] sm:text-[15px] text-stone-700">
                {tocItems.map((item) => (
                  <li
                    key={item.id}
                    className={item.type === 'heading3' ? 'pl-4' : ''}
                  >
                    <a
                      href={`#${item.id}`}
                      className="hover:text-[#163a2b] underline-offset-4 hover:underline transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* 9-11. Cuerpo con subtítulos H2/H3, párrafos con enlaces, listas, tablas, avisos e imágenes */}
          <div className="mt-10 space-y-5 text-[16px] sm:text-[17px] text-stone-700 leading-relaxed font-sans">
            {article.content.map((block, index) => {
              if (block.type === 'heading2') {
                return (
                  <h2
                    key={index}
                    id={block.id}
                    className="scroll-mt-24 pt-6 font-serif text-2xl sm:text-[26px] font-bold text-[#163a2b] tracking-tight leading-snug"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === 'heading3') {
                return (
                  <h3
                    key={index}
                    id={block.id}
                    className="scroll-mt-24 pt-3 font-serif text-xl sm:text-[22px] font-semibold text-stone-900 tracking-tight leading-snug"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === 'list') {
                const ListTag = block.ordered ? 'ol' : 'ul';
                const listClass = block.ordered
                  ? 'space-y-2.5 pl-6 list-decimal marker:font-semibold marker:text-[#163a2b]'
                  : 'space-y-2.5 pl-5 list-disc marker:text-[#163a2b]';

                return (
                  <ListTag key={index} className={listClass}>
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="pl-1">
                        {renderInlineContent(item, `list-${index}-${itemIdx}`)}
                      </li>
                    ))}
                  </ListTag>
                );
              }

              if (block.type === 'table') {
                return (
                  <div
                    key={index}
                    className="my-7 overflow-x-auto rounded-2xl border border-stone-200/90 bg-white shadow-2xs"
                  >
                    <table className="w-full min-w-[520px] border-collapse text-left text-[14.5px] sm:text-[15px] leading-snug">
                      {block.caption && (
                        <caption className="px-4 pt-3.5 pb-2 text-left text-xs font-semibold uppercase tracking-wider text-stone-600">
                          {block.caption}
                        </caption>
                      )}
                      <thead className="bg-stone-100/90 text-stone-900 border-b border-stone-200/90">
                        <tr>
                          {block.headers.map((header, hIdx) => (
                            <th
                              key={hIdx}
                              scope="col"
                              className="px-4 py-3 font-serif font-bold text-[#163a2b] align-bottom"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200/80 text-stone-700">
                        {block.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="align-top odd:bg-white even:bg-stone-50/40">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={
                                  cIdx === 0
                                    ? 'px-4 py-3 font-semibold text-stone-900'
                                    : 'px-4 py-3'
                                }
                              >
                                {renderInlineContent(cell, `tbl-${index}-${rIdx}-${cIdx}`)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }

              if (block.type === 'callout') {
                return (
                  <aside
                    key={index}
                    aria-label={block.title || 'Aviso informativo'}
                    className="my-6 rounded-r-xl border-l-4 border-[#163a2b] bg-stone-100/80 px-5 py-4 text-[15px] sm:text-[15.5px] text-stone-800 leading-relaxed"
                  >
                    {block.title && (
                      <p className="font-serif text-base font-bold text-[#163a2b] mb-1.5">
                        {block.title}
                      </p>
                    )}
                    <p>
                      {renderInlineContent(
                        block.segments ?? block.text,
                        `callout-${index}`
                      )}
                    </p>
                  </aside>
                );
              }

              if (block.type === 'image') {
                return (
                  <figure key={index} className="my-7">
                    <div className="rounded-2xl overflow-hidden border border-stone-200/90 bg-stone-100">
                      <img
                        src={block.src}
                        alt={block.alt}
                        width={block.width}
                        height={block.height}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-cover block"
                      />
                    </div>
                    {block.caption && (
                      <figcaption className="mt-2.5 text-sm text-stone-600 text-center">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              return (
                <p key={index}>
                  {renderInlineContent(
                    block.segments ?? block.text,
                    `p-${index}`
                  )}
                </p>
              );
            })}
          </div>

          {/* 12. Enlaces internos relacionados opcionales */}
          {mergedRelatedLinks.length > 0 && (
            <section
              aria-labelledby="enlaces-relacionados-heading"
              className="mt-12 pt-8 border-t border-stone-200/80"
            >
              <h2
                id="enlaces-relacionados-heading"
                className="font-serif text-xl font-bold text-[#163a2b] mb-4"
              >
                Lecturas y publicaciones relacionadas
              </h2>
              <ul className="space-y-2.5">
                {mergedRelatedLinks.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      to={link.url}
                      className="inline-flex items-center gap-1.5 text-[15.5px] font-medium text-[#163a2b] hover:text-[#102a1f] underline underline-offset-4 transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 13. Fuentes o referencias opcionales */}
          {article.sources && article.sources.length > 0 && (
            <section
              aria-labelledby="fuentes-heading"
              className="mt-10 pt-8 border-t border-stone-200/80"
            >
              <h2
                id="fuentes-heading"
                className="font-serif text-xl font-bold text-stone-900 mb-3"
              >
                Fuentes y referencias
              </h2>
              <ul className="space-y-2 pl-5 list-disc marker:text-stone-400 text-[14.5px] sm:text-[15px] text-stone-600">
                {article.sources.map((source, idx) => (
                  <li key={idx} className="pl-1">
                    {source.url && isSafeExternalUrl(source.url) ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#163a2b] hover:text-[#102a1f] underline underline-offset-4 transition-colors break-words"
                      >
                        <span>{source.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <span>{source.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 14. Artículos relacionados opcionales (solo reales y publicados) */}
          {relatedArticles.length > 0 && (
            <section
              aria-labelledby="articulos-relacionados-heading"
              className="mt-12 pt-8 border-t border-stone-200/80"
            >
              <h2
                id="articulos-relacionados-heading"
                className="font-serif text-xl sm:text-2xl font-bold text-[#163a2b] mb-5"
              >
                Otros artículos en {category.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedArticles.map((related) => (
                  <Link
                    key={related.id}
                    to={getBlogArticleRoute(related)}
                    className="group bg-white border border-stone-200/90 rounded-2xl p-5 hover:border-[#163a2b]/40 hover:shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                  >
                    <time
                      dateTime={related.publishedAt}
                      className="text-xs font-medium text-stone-600"
                    >
                      {formatBlogDate(related.publishedAt)}
                    </time>
                    <h3 className="mt-1.5 font-serif text-lg font-bold text-stone-900 group-hover:text-[#163a2b] transition-colors leading-snug">
                      {related.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* 15. Vuelta a la categoría */}
          <div className="mt-12 pt-8 border-t border-stone-200/90">
            <Link
              to={category.route}
              className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-[#163a2b] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Volver a {category.title}
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};
