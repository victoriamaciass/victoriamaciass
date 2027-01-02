import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  BLOG_ARTICLES,
  getBlogArticleRoute,
  getPublishedBlogArticles,
} from '../data/blogData';
import type { BlogArticle } from '../types/blog';

const MAX_HOME_BLOG_ARTICLES = 3;
const LAST_SELECTION_STORAGE_KEY = 'vm_home_blog_last_ids';

// Caché aislada por carga completa de página: mantiene estables los 3 artículos
// durante la navegación SPA y genera una nueva rotación al recargar Home.
let cachedHomeBlogSelection: BlogArticle[] | null = null;

function getEligiblePublishedArticles(articles: BlogArticle[]): BlogArticle[] {
  const seen = new Set<string>();
  return getPublishedBlogArticles(articles).filter((article) => {
    if (article.status !== 'published') return false;
    if (!article.id || !article.slug || !article.category || !article.title) {
      return false;
    }
    if (seen.has(article.id)) return false;
    seen.add(article.id);
    return true;
  });
}

function getSelectionSignature(articles: BlogArticle[]): string {
  return articles
    .map((article) => article.id)
    .sort()
    .join('|');
}

function readLastSelectionSignature(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(LAST_SELECTION_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeLastSelectionSignature(signature: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(LAST_SELECTION_STORAGE_KEY, signature);
  } catch {
    // Ignorar errores de acceso a sessionStorage
  }
}

export function selectRandomPublishedArticles(
  articles: BlogArticle[] = BLOG_ARTICLES,
  limit = MAX_HOME_BLOG_ARTICLES
): BlogArticle[] {
  const pool = getEligiblePublishedArticles(articles);
  const shuffled = pool.slice();
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, Math.min(limit, shuffled.length));
}

function getOrCreateHomeBlogSelection(): BlogArticle[] {
  if (cachedHomeBlogSelection) {
    return cachedHomeBlogSelection;
  }

  const pool = getEligiblePublishedArticles(BLOG_ARTICLES);
  const limit = Math.min(MAX_HOME_BLOG_ARTICLES, pool.length);
  const previousSignature = readLastSelectionSignature();

  let chosen = selectRandomPublishedArticles(BLOG_ARTICLES, limit);
  // Si existen suficientes combinaciones posibles, evitar repetir exactamente
  // el mismo conjunto de la carga anterior en recargas consecutivas.
  if (previousSignature && pool.length > limit) {
    for (let attempt = 0; attempt < 6; attempt += 1) {
      if (getSelectionSignature(chosen) !== previousSignature) {
        break;
      }
      chosen = selectRandomPublishedArticles(BLOG_ARTICLES, limit);
    }
  }

  cachedHomeBlogSelection = chosen;
  writeLastSelectionSignature(getSelectionSignature(chosen));
  return chosen;
}

function getArticleExcerpt(article: BlogArticle): string {
  const cleanDescription = article.seoDescription?.trim();
  if (cleanDescription) return cleanDescription;
  const cleanIntro = article.intro?.trim() || '';
  if (cleanIntro.length <= 155) return cleanIntro;
  return `${cleanIntro.slice(0, 152).replace(/\s+\S*$/, '')}…`;
}

export const HomeBlogSection: React.FC = () => {
  // Inicialización determinista durante SSG y primera hidratación para evitar
  // discrepancias entre el HTML prerenderizado y React en cliente.
  // Si ya existe caché en la navegación SPA actual, se reutiliza sin parpadeos.
  const [articles, setArticles] = useState<BlogArticle[]>(() => {
    if (typeof window !== 'undefined' && cachedHomeBlogSelection) {
      return cachedHomeBlogSelection;
    }
    return getEligiblePublishedArticles(BLOG_ARTICLES).slice(0, MAX_HOME_BLOG_ARTICLES);
  });
  const hasSelectedRef = useRef(false);

  useEffect(() => {
    if (hasSelectedRef.current) return;
    hasSelectedRef.current = true;
    const selected = getOrCreateHomeBlogSelection();
    setArticles((current) =>
      current.length === selected.length &&
      current.every((item, idx) => item.id === selected[idx]?.id)
        ? current
        : selected
    );
  }, []);

  if (articles.length === 0) {
    return null;
  }

  const gridClass =
    articles.length === 1
      ? 'grid grid-cols-1 max-w-md mx-auto gap-6 lg:gap-8'
      : articles.length === 2
        ? 'grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto gap-6 lg:gap-8'
        : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8';

  return (
    <section
      id="articulos-blog"
      aria-labelledby="home-blog-heading"
      className="py-16 sm:py-22 md:py-24 max-w-5xl mx-auto px-6 border-t border-stone-200/80"
    >
      <div className="mb-10 sm:mb-12 text-center max-w-2xl mx-auto">
        <h2
          id="home-blog-heading"
          className="font-serif text-[26px] sm:text-[30px] md:text-[32px] lg:text-[34px] font-bold text-stone-900 leading-snug tracking-tight"
        >
          Artículos del blog
        </h2>
      </div>

      <div className={gridClass}>
        {articles.map((article) => {
          const articleRoute = getBlogArticleRoute(article);
          const excerpt = getArticleExcerpt(article);

          return (
            <article
              key={article.id}
              className="flex flex-col justify-between bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-2xs hover:border-[#163a2b]/40 hover:shadow-md transition-all duration-200"
            >
              {article.coverImage && (
                <Link
                  to={articleRoute}
                  className="block overflow-hidden bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#163a2b]"
                >
                  <img
                    src={article.coverImage.src}
                    alt={article.coverImage.alt}
                    width={article.coverImage.width}
                    height={article.coverImage.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto aspect-[16/9] object-cover block"
                  />
                </Link>
              )}

              <div className="flex-1 flex flex-col justify-between p-6">
                <div>
                  <h3 className="font-serif text-xl sm:text-[22px] font-bold text-stone-900 leading-snug">
                    <Link
                      to={articleRoute}
                      className="hover:text-[#163a2b] transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-[15px] text-stone-700 leading-relaxed font-sans">
                    {excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-1">
                  <Link
                    to={articleRoute}
                    className="inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-semibold text-[#163a2b] hover:text-[#102a1f] transition-colors group font-sans rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163a2b]"
                  >
                    <span>Leer artículo</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
