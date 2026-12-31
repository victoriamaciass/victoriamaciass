import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { GlobalNavbar } from '../components/GlobalNavbar';
import { Footer } from '../components/Footer';
import { NotFoundPage } from './NotFoundPage';
import type { BlogCategorySlug } from '../types/blog';
import {
  formatBlogDate,
  getBlogArticleRoute,
  getBlogCategoryBySlug,
  getPublishedArticlesByCategory,
} from '../data/blogData';

interface BlogCategoryPageProps {
  categorySlug: BlogCategorySlug;
}

export const BlogCategoryPage: React.FC<BlogCategoryPageProps> = ({
  categorySlug,
}) => {
  const category = getBlogCategoryBySlug(categorySlug);

  if (!category) {
    return <NotFoundPage />;
  }

  const articles = getPublishedArticlesByCategory(category.slug);
  const featuredArticles = articles.filter((article) => article.featured);
  const regularArticles =
    featuredArticles.length > 0
      ? articles.filter((article) => !article.featured)
      : articles;

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbf9] text-stone-900 font-sans selection:bg-stone-200">
      <GlobalNavbar />

      <main className="flex-1 py-10 sm:py-14 md:py-18">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Migas de pan */}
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
              <li className="text-stone-900 font-medium" aria-current="page">
                {category.title}
              </li>
            </ol>
          </nav>

          {/* Cabecera de la categoría */}
          <header className="max-w-3xl pb-10 border-b border-stone-200/90">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-stone-900 leading-[1.15]">
              {category.title}
            </h1>
            <p className="mt-4 text-[16px] sm:text-[17.5px] text-stone-700 leading-relaxed font-sans">
              {category.editorialIntro}
            </p>
          </header>

          {/* Zona reservada para artículos destacados (solo se muestra si existen) */}
          {featuredArticles.length > 0 && (
            <section
              aria-labelledby="articulos-destacados-heading"
              className="py-10 sm:py-12 border-b border-stone-200/80"
            >
              <h2
                id="articulos-destacados-heading"
                className="font-serif text-2xl font-bold text-[#163a2b] tracking-tight mb-6"
              >
                Artículos destacados
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredArticles.map((article, idx) => {
                  const articleRoute = getBlogArticleRoute(article);
                  return (
                    <article
                      key={article.id}
                      className="flex flex-col justify-between bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-2xs hover:border-[#163a2b]/40 hover:shadow-sm transition-all"
                    >
                      {article.coverImage && (
                        <Link to={articleRoute} className="block bg-stone-100">
                          <img
                            src={article.coverImage.src}
                            alt={article.coverImage.alt}
                            width={article.coverImage.width}
                            height={article.coverImage.height}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full aspect-[16/9] object-cover block"
                          />
                        </Link>
                      )}
                      <div className="flex-1 flex flex-col justify-between p-6">
                        <div>
                          <time
                            dateTime={article.publishedAt}
                            className="text-xs font-medium text-stone-600"
                          >
                            {formatBlogDate(article.publishedAt)}
                          </time>
                          <h3 className="mt-2 font-serif text-xl sm:text-[22px] font-bold text-stone-900 leading-snug">
                            <Link
                              to={articleRoute}
                              className="hover:text-[#163a2b] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] rounded"
                            >
                              {article.title}
                            </Link>
                          </h3>
                          <p className="mt-2.5 text-[15px] text-stone-600 leading-relaxed">
                            {article.seoDescription}
                          </p>
                        </div>

                        <Link
                          to={articleRoute}
                          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#163a2b] hover:text-[#102a1f] transition-colors"
                        >
                          Leer artículo
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Listado de artículos de la categoría */}
          <section
            aria-labelledby="listado-articulos-heading"
            className="py-10 sm:py-12"
          >
            <h2
              id="listado-articulos-heading"
              className="font-serif text-2xl font-bold text-[#163a2b] tracking-tight mb-6"
            >
              Artículos en {category.title}
            </h2>

            {articles.length === 0 ? (
              <div className="bg-stone-100/70 border border-stone-200/90 rounded-2xl px-6 py-10 sm:px-8 sm:py-12 text-center">
                <p className="font-serif text-lg sm:text-xl font-semibold text-stone-800">
                  Todavía no hay artículos publicados en esta categoría.
                </p>
                <p className="mt-2 max-w-xl mx-auto text-[14.5px] sm:text-[15.5px] text-stone-600 leading-relaxed">
                  Los contenidos de {category.title} se mostrarán aquí en cuanto estén disponibles.
                </p>
              </div>
            ) : regularArticles.length > 0 ? (
              <div className="space-y-5">
                {regularArticles.map((article, idx) => {
                  const articleRoute = getBlogArticleRoute(article);
                  return (
                    <article
                      key={article.id}
                      className="bg-white border border-stone-200/90 rounded-2xl p-6 shadow-2xs hover:border-[#163a2b]/40 hover:shadow-sm transition-all"
                    >
                      <div className="flex flex-col sm:flex-row gap-5">
                        {article.coverImage && (
                          <Link
                            to={articleRoute}
                            className="sm:w-52 shrink-0 rounded-xl overflow-hidden bg-stone-100 block"
                          >
                            <img
                              src={article.coverImage.src}
                              alt={article.coverImage.alt}
                              width={article.coverImage.width}
                              height={article.coverImage.height}
                              loading={featuredArticles.length === 0 && idx === 0 ? 'eager' : 'lazy'}
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-full aspect-[16/10] sm:h-full object-cover block"
                            />
                          </Link>
                        )}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <time
                              dateTime={article.publishedAt}
                              className="text-xs font-medium text-stone-600"
                            >
                              {formatBlogDate(article.publishedAt)}
                            </time>
                            <h3 className="mt-2 font-serif text-xl sm:text-[22px] font-bold text-stone-900 leading-snug">
                              <Link
                                to={articleRoute}
                                className="hover:text-[#163a2b] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b] rounded"
                              >
                                {article.title}
                              </Link>
                            </h3>
                            <p className="mt-2 text-[15px] text-stone-600 leading-relaxed">
                              {article.seoDescription}
                            </p>
                          </div>

                          <Link
                            to={articleRoute}
                            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#163a2b] hover:text-[#102a1f] transition-colors"
                          >
                            Leer artículo
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : null}
          </section>

          {/* Navegación de regreso y enlace al catálogo relacionado */}
          <div className="pt-8 border-t border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-[#163a2b] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Volver al blog
            </Link>

            <Link
              to={category.relatedCatalogRoute}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white hover:bg-stone-100 border border-stone-300/90 text-stone-800 text-sm font-semibold rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
            >
              <BookOpen className="w-4 h-4 text-[#163a2b]" aria-hidden="true" />
              {category.relatedCatalogLabel}
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
