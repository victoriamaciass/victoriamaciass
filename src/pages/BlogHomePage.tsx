import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { GlobalNavbar } from '../components/GlobalNavbar';
import { Footer } from '../components/Footer';
import {
  BLOG_CATEGORIES,
  formatBlogDate,
  getBlogArticleRoute,
  getBlogCategoryBySlug,
  getPublishedBlogArticles,
} from '../data/blogData';

export const BlogHomePage: React.FC = () => {
  const publishedArticles = getPublishedBlogArticles();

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
              <li className="text-stone-900 font-medium" aria-current="page">
                Blog
              </li>
            </ol>
          </nav>

          {/* Cabecera editorial */}
          <header className="max-w-3xl pb-10 sm:pb-12 border-b border-stone-200/90">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-bold tracking-tight text-stone-900 leading-[1.14]">
              Blog de Victoria Maciass
            </h1>
            <p className="mt-5 text-[16px] sm:text-[18px] text-stone-700 leading-relaxed font-sans">
              Un espacio editorial dedicado a lecturas prácticas y divulgativas en torno a las seis áreas temáticas de la biblioteca: mascotas, bienestar emocional, crecimiento personal, cuidado del cuerpo, cocina doméstica y creación manual.
            </p>
            <p className="mt-3 text-[15px] sm:text-[16px] text-stone-600 leading-relaxed font-sans">
              Cada artículo se publicará de forma independiente dentro de su categoría correspondiente, complementando la consulta del catálogo de libros y guías prácticas.
            </p>
          </header>

          {/* Categorías del blog */}
          <section
            aria-labelledby="blog-categorias-heading"
            className="py-12 sm:py-14 border-b border-stone-200/80"
          >
            <div className="max-w-2xl mb-8">
              <h2
                id="blog-categorias-heading"
                className="font-serif text-2xl sm:text-[28px] font-bold text-[#163a2b] tracking-tight leading-snug"
              >
                Categorías del blog
              </h2>
              <p className="mt-2 text-[15px] sm:text-[16px] text-stone-600 leading-relaxed">
                Explora los seis apartados temáticos preparados para organizar las publicaciones por interés.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {BLOG_CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  to={category.route}
                  className="group flex flex-col justify-between bg-white border border-stone-200/90 rounded-2xl p-6 shadow-2xs hover:border-[#163a2b]/40 hover:shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                >
                  <div>
                    <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-[#163a2b] transition-colors leading-snug">
                      {category.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] sm:text-[15px] text-stone-600 leading-relaxed">
                      {category.shortDescription}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#163a2b] group-hover:text-[#102a1f] transition-colors">
                    Explorar categoría
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Últimos artículos */}
          <section
            aria-labelledby="ultimos-articulos-heading"
            className="py-12 sm:py-14"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2
                  id="ultimos-articulos-heading"
                  className="font-serif text-2xl sm:text-[28px] font-bold text-[#163a2b] tracking-tight leading-snug"
                >
                  Últimos artículos
                </h2>
                <p className="mt-2 text-[15px] sm:text-[16px] text-stone-600 leading-relaxed">
                  Publicaciones recientes ordenadas cronológicamente.
                </p>
              </div>
            </div>

            {publishedArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {publishedArticles.map((article) => {
                  const category = getBlogCategoryBySlug(article.category);
                  const articleRoute = getBlogArticleRoute(article);
                  return (
                    <article
                      key={article.id}
                      className="flex flex-col justify-between bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-2xs hover:border-[#163a2b]/40 hover:shadow-sm transition-all"
                    >
                      {article.coverImage && (
                        <Link to={articleRoute} className="block overflow-hidden bg-stone-100">
                          <img
                            src={article.coverImage.src}
                            alt={article.coverImage.alt}
                            width={article.coverImage.width}
                            height={article.coverImage.height}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full aspect-[16/9] object-cover block"
                          />
                        </Link>
                      )}
                      <div className="flex-1 flex flex-col justify-between p-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-stone-600">
                            {category && (
                              <Link
                                to={category.route}
                                className="text-[#163a2b] hover:underline underline-offset-4 uppercase tracking-wider font-semibold"
                              >
                                {category.title}
                              </Link>
                            )}
                            <span aria-hidden="true" className="text-stone-300">
                              •
                            </span>
                            <time dateTime={article.publishedAt}>
                              {formatBlogDate(article.publishedAt)}
                            </time>
                          </div>

                          <h3 className="mt-3 font-serif text-xl sm:text-[22px] font-bold text-stone-900 leading-snug">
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
            ) : (
              <div className="bg-stone-100/70 border border-stone-200/90 rounded-2xl px-6 py-10 sm:px-8 sm:py-12 text-center">
                <p className="font-serif text-lg sm:text-xl font-semibold text-stone-800">
                  Aún no hay artículos publicados.
                </p>
                <p className="mt-2 max-w-xl mx-auto text-[14.5px] sm:text-[15.5px] text-stone-600 leading-relaxed">
                  Esta sección está preparada para incorporar nuevas lecturas cuando estén revisadas y listas para su publicación.
                </p>
              </div>
            )}
          </section>

          {/* Enlace discreto de regreso al catálogo */}
          <div className="pt-8 border-t border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-[15px] text-stone-600">
              ¿Buscas una guía completa o un recetario? Explora el catálogo principal de publicaciones.
            </p>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#163a2b] hover:bg-[#102a1f] text-white text-sm font-semibold rounded-xl transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#163a2b]"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              Ir al catálogo de libros
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
